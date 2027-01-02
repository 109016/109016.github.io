package com.lumi.mmd.engine.util

import kotlinx.cinterop.BetaInteropApi
import kotlinx.cinterop.ExperimentalForeignApi
import kotlinx.cinterop.addressOf
import kotlinx.cinterop.convert
import kotlinx.cinterop.usePinned
import platform.CoreFoundation.CFStringConvertEncodingToNSStringEncoding
import platform.Foundation.NSData
import platform.Foundation.NSString
import platform.Foundation.NSStringEncoding
import platform.Foundation.create
import platform.Foundation.dataUsingEncoding
import platform.posix.memcpy

/**
 * iOS 端的文本编码实现：走 Foundation 的 NSString / CFString 编码转换。
 *
 * CFStringEncoding 的原始数值（见 CFStringEncodingExt.h），避免 cinterop 常量命名差异：
 *  Shift-JIS 0x0A01 / GB18030 0x0632 / Big5 0x0A03 / EUC-KR 0x0941 /
 *  UTF-8 0x08000100 / UTF-16LE 0x14000100 / ISOLatin1 0x0201
 */
@OptIn(ExperimentalForeignApi::class, BetaInteropApi::class)
actual object PlatformTextCodec {
    actual fun decodeStrict(cs: MmdCharset, bytes: ByteArray, offset: Int, length: Int): String? {
        if (length <= 0) return ""
        return decodeWith(cs, bytes, offset, length)
    }

    actual fun decode(cs: MmdCharset, bytes: ByteArray, offset: Int, length: Int): String {
        if (length <= 0) return ""
        return when (cs) {
            MmdCharset.UTF8 -> bytes.decodeToString(offset, offset + length)
            MmdCharset.UTF16LE -> decodeUtf16le(bytes, offset, length)
            MmdCharset.LATIN1 -> decodeLatin1(bytes, offset, length)
            else -> decodeWith(cs, bytes, offset, length) ?: decodeLossyMultiByte(cs, bytes, offset, length)
        }
    }

    actual fun encodeLossy(s: String, cs: MmdCharset): ByteArray = when (cs) {
        MmdCharset.UTF8 -> s.encodeToByteArray()
        MmdCharset.UTF16LE -> encodeUtf16le(s)
        MmdCharset.LATIN1 -> encodeLatin1(s)
        else -> {
            val enc = nsEncoding(cs)
            val data = NSString.create(string = s).dataUsingEncoding(enc, allowLossyConversion = true)
            data?.toByteArray() ?: ByteArray(0)
        }
    }

    actual fun canEncode(s: String, cs: MmdCharset): Boolean = when (cs) {
        MmdCharset.UTF8, MmdCharset.UTF16LE -> true
        MmdCharset.LATIN1 -> s.all { it.code <= 0xFF }
        else -> {
            val enc = nsEncoding(cs)
            NSString.create(string = s).dataUsingEncoding(enc, allowLossyConversion = false) != null
        }
    }

    private fun nsEncoding(cs: MmdCharset): NSStringEncoding = when (cs) {
        MmdCharset.UTF8 -> CFStringConvertEncodingToNSStringEncoding(0x08000100u).convert()
        MmdCharset.UTF16LE -> CFStringConvertEncodingToNSStringEncoding(0x14000100u).convert()
        MmdCharset.LATIN1 -> CFStringConvertEncodingToNSStringEncoding(0x00000201u).convert()
        MmdCharset.SJIS -> CFStringConvertEncodingToNSStringEncoding(0x00000A01u).convert()
        MmdCharset.GBK -> CFStringConvertEncodingToNSStringEncoding(0x00000632u).convert()
        MmdCharset.BIG5 -> CFStringConvertEncodingToNSStringEncoding(0x00000A03u).convert()
        MmdCharset.EUCKR -> CFStringConvertEncodingToNSStringEncoding(0x00000941u).convert()
    }

    private fun decodeWith(cs: MmdCharset, bytes: ByteArray, offset: Int, length: Int): String? {
        val enc = nsEncoding(cs)
        val data = bytes.usePinned { pinned ->
            NSData.create(bytes = pinned.addressOf(offset), length = length.convert())
        }
        return NSString.create(data = data, encoding = enc)?.toString()
    }

    /** 整体解码失败时逐字节兜底：能成对的字符照常解码，坏字节替换成 U+FFFD。 */
    private fun decodeLossyMultiByte(cs: MmdCharset, bytes: ByteArray, offset: Int, length: Int): String {
        val sb = StringBuilder(length)
        var i = offset
        val end = offset + length
        while (i < end) {
            val c = bytes[i].toInt() and 0xFF
            if (c < 0x80) {
                sb.append(c.toChar())
                i++
                continue
            }
            if (isLead(cs, c) && i + 1 < end) {
                val s = decodeWith(cs, bytes, i, 2)
                if (!s.isNullOrEmpty() && s != "\uFFFD") {
                    sb.append(s)
                    i += 2
                    continue
                }
            }
            sb.append('\uFFFD')
            i++
        }
        return sb.toString()
    }

    private fun isLead(cs: MmdCharset, c: Int): Boolean = when (cs) {
        MmdCharset.SJIS -> c in 0x81..0x9F || c in 0xE0..0xFC
        MmdCharset.GBK -> c in 0x81..0xFE
        MmdCharset.BIG5 -> c in 0x81..0xFE
        MmdCharset.EUCKR -> c in 0xA1..0xFE
        else -> false
    }

    private fun NSData.toByteArray(): ByteArray {
        val n = length.toInt()
        if (n <= 0) return ByteArray(0)
        val out = ByteArray(n)
        out.usePinned { pinned -> memcpy(pinned.addressOf(0), bytes, length) }
        return out
    }
}

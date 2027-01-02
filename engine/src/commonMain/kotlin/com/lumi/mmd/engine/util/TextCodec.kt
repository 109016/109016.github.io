package com.lumi.mmd.engine.util

/**
 * MMD 生态里常见的几种文本编码。
 *
 * 取代原来的 java.nio.charset.Charset：Kotlin/Native 没有 java.*，各编码的实际转换交给
 * [PlatformTextCodec]（iOS 用 Foundation，JVM 调试用 java.nio.charset）。
 */
enum class MmdCharset { UTF8, UTF16LE, LATIN1, SJIS, GBK, BIG5, EUCKR }

/** 各平台的文本编解码实现。 */
expect object PlatformTextCodec {
    /** 严格解码：遇到非法字节序列返回 null。 */
    fun decodeStrict(cs: MmdCharset, bytes: ByteArray, offset: Int, length: Int): String?

    /** 宽松解码：非法字节替换为 U+FFFD，不抛异常。 */
    fun decode(cs: MmdCharset, bytes: ByteArray, offset: Int, length: Int): String

    /** 编码；当前编码表示不了的字符按平台惯例替换。 */
    fun encodeLossy(s: String, cs: MmdCharset): ByteArray

    /** 该编码能否无损表示 [s] 里的全部字符。 */
    fun canEncode(s: String, cs: MmdCharset): Boolean
}

/** MMD 生态里常见的几种文本编码及自动判别。 */
object TextCodec {
    val UTF8: MmdCharset = MmdCharset.UTF8
    val UTF16LE: MmdCharset = MmdCharset.UTF16LE
    val LATIN1: MmdCharset = MmdCharset.LATIN1

    /** Shift-JIS（带 NEC/IBM 扩展字符）。 */
    val SJIS: MmdCharset = MmdCharset.SJIS
    val GBK: MmdCharset = MmdCharset.GBK
    val BIG5: MmdCharset? = MmdCharset.BIG5
    val EUCKR: MmdCharset? = MmdCharset.EUCKR

    /** 严格解码：遇到非法字节返回 null。 */
    fun decodeStrict(bytes: ByteArray, offset: Int, length: Int, cs: MmdCharset): String? {
        if (length <= 0) return ""
        return when (cs) {
            UTF8 -> if (isValidUtf8(bytes, offset, length)) decode(bytes, offset, length, UTF8) else null
            LATIN1 -> decode(bytes, offset, length, LATIN1)
            UTF16LE -> if (length % 2 == 0) decode(bytes, offset, length, UTF16LE) else null
            else -> PlatformTextCodec.decodeStrict(cs, bytes, offset, length)
        }
    }

    private fun isCont(b: Byte) = (b.toInt() and 0xC0) == 0x80

    /** 严格 UTF-8 合法性校验（拒绝过长编码、代理区与超出 U+10FFFF 的序列）。 */
    internal fun isValidUtf8(b: ByteArray, off: Int, len: Int): Boolean {
        var i = off
        val end = off + len
        while (i < end) {
            val c = b[i].toInt() and 0xFF
            when {
                c < 0x80 -> i++
                c in 0xC2..0xDF -> {
                    if (i + 1 >= end || !isCont(b[i + 1])) return false
                    i += 2
                }
                c == 0xE0 -> {
                    if (i + 2 >= end) return false
                    val c1 = b[i + 1].toInt() and 0xFF
                    if (c1 !in 0xA0..0xBF || !isCont(b[i + 2])) return false
                    i += 3
                }
                c in 0xE1..0xEC || c == 0xEE || c == 0xEF -> {
                    if (i + 2 >= end || !isCont(b[i + 1]) || !isCont(b[i + 2])) return false
                    i += 3
                }
                c == 0xED -> {
                    if (i + 2 >= end) return false
                    val c1 = b[i + 1].toInt() and 0xFF
                    if (c1 !in 0x80..0x9F || !isCont(b[i + 2])) return false
                    i += 3
                }
                c == 0xF0 -> {
                    if (i + 3 >= end) return false
                    val c1 = b[i + 1].toInt() and 0xFF
                    if (c1 !in 0x90..0xBF || !isCont(b[i + 2]) || !isCont(b[i + 3])) return false
                    i += 4
                }
                c in 0xF1..0xF3 -> {
                    if (i + 3 >= end || !isCont(b[i + 1]) || !isCont(b[i + 2]) || !isCont(b[i + 3])) return false
                    i += 4
                }
                c == 0xF4 -> {
                    if (i + 3 >= end) return false
                    val c1 = b[i + 1].toInt() and 0xFF
                    if (c1 !in 0x80..0x8F || !isCont(b[i + 2]) || !isCont(b[i + 3])) return false
                    i += 4
                }
                else -> return false
            }
        }
        return true
    }

    fun decodeStrict(bytes: ByteArray, cs: MmdCharset): String? =
        PlatformTextCodec.decodeStrict(cs, bytes, 0, bytes.size)

    /** 宽松解码：非法字节替换为 U+FFFD。UTF-8 / UTF-16LE / Latin-1 用 stdlib 实现，其余交给平台。 */
    fun decode(bytes: ByteArray, offset: Int = 0, length: Int = bytes.size - offset, cs: MmdCharset = UTF8): String {
        if (length <= 0) return ""
        return when (cs) {
            UTF8 -> bytes.decodeToString(offset, offset + length)
            UTF16LE -> decodeUtf16le(bytes, offset, length)
            LATIN1 -> decodeLatin1(bytes, offset, length)
            else -> PlatformTextCodec.decode(cs, bytes, offset, length)
        }
    }

    /** 编码成字节（不能表示的字符按平台惯例替换）。 */
    fun encode(s: String, cs: MmdCharset = UTF8): ByteArray = when (cs) {
        UTF8 -> s.encodeToByteArray()
        UTF16LE -> encodeUtf16le(s)
        LATIN1 -> encodeLatin1(s)
        else -> PlatformTextCodec.encodeLossy(s, cs)
    }

    /** 该编码能否无损表示 [s]。 */
    fun canEncode(s: String, cs: MmdCharset): Boolean = when (cs) {
        UTF8, UTF16LE -> true
        LATIN1 -> s.all { it.code <= 0xFF }
        else -> PlatformTextCodec.canEncode(s, cs)
    }

    fun isAscii(bytes: ByteArray, offset: Int = 0, length: Int = bytes.size): Boolean {
        for (i in offset until offset + length) if (bytes[i] < 0) return false
        return true
    }

    /**
     * 给一段未知编码的文本（文件名、.x/.obj/.vpd 内容等）打分并选出最可信的解码结果。
     * 顺序：ASCII → 严格 UTF-8 → 在 Shift-JIS / GBK(/Big5/EUC-KR) 中按"可疑字符"计分取最优。
     */
    fun decodeAuto(bytes: ByteArray, offset: Int = 0, length: Int = bytes.size, preferGbk: Boolean = false): String {
        if (length <= 0) return ""
        var off = offset
        var len = length
        // BOM
        if (len >= 3 && bytes[off] == 0xEF.toByte() && bytes[off + 1] == 0xBB.toByte() && bytes[off + 2] == 0xBF.toByte()) {
            return decode(bytes, off + 3, len - 3, UTF8)
        }
        if (len >= 2 && bytes[off] == 0xFF.toByte() && bytes[off + 1] == 0xFE.toByte()) {
            off += 2; len -= 2
            return decode(bytes, off, len, UTF16LE)
        }
        if (isAscii(bytes, off, len)) return decode(bytes, off, len, LATIN1)
        decodeStrict(bytes, off, len, UTF8)?.let { return it }

        var best: String? = null
        var bestScore = Int.MAX_VALUE
        val candidates = ArrayList<MmdCharset>(4)
        if (preferGbk) { candidates.add(GBK); candidates.add(SJIS) } else { candidates.add(SJIS); candidates.add(GBK) }
        BIG5?.let { candidates.add(it) }
        EUCKR?.let { candidates.add(it) }
        for ((rank, cs) in candidates.withIndex()) {
            val s = decode(bytes, off, len, cs)
            val score = suspicion(s) * 8 + rank
            if (score < bestScore) { bestScore = score; best = s }
        }
        return best ?: decode(bytes, off, len, LATIN1)
    }

    /** 越大越像乱码。 */
    private fun suspicion(s: String): Int {
        var score = 0
        for (ch in s) {
            val c = ch.code
            when {
                c == 0xFFFD -> score += 40                      // 无法解码
                c in 0xFF61..0xFF9F -> score += 6               // 半角片假名：GBK 被当成 SJIS 的典型症状
                c in 0xE000..0xF8FF -> score += 20              // 私用区
                c in 0x80..0x9F -> score += 20                  // C1 控制字符
                c in 0x3040..0x30FF -> score -= 1               // 平/片假名：很像真日文
                c in 0x4E00..0x9FFF -> score += 0               // 常用汉字
                c in 0x3400..0x4DBF -> score += 3               // 扩展 A：生僻
                c in 0xAC00..0xD7A3 -> score += 1               // 谚文
                c > 0x2E80 -> score += 1
            }
        }
        return score
    }

    /** 把 "a\b/c" 这类路径统一为 '/' 分隔，并去掉首尾空白/引号。 */
    fun normalizePath(p: String): String {
        var s = p.trim().trim('"')
        s = s.replace('\\', '/')
        while (s.startsWith("./")) s = s.substring(2)
        return s
    }
}

// ---------------------------------------------------------------- 简单编码的公共实现
// Kotlin/Native 的 stdlib 没有 java.nio.charset，UTF-8 / UTF-16LE / Latin-1 直接在这里手写，
// 保证 iOS 与 JVM 行为一致（多字节编码 SJIS / GBK / Big5 / EUC-KR 才交给 PlatformTextCodec）。

internal fun decodeLatin1(bytes: ByteArray, offset: Int, length: Int): String {
    val chars = CharArray(length)
    for (i in 0 until length) chars[i] = (bytes[offset + i].toInt() and 0xFF).toChar()
    return chars.concatToString()
}

internal fun encodeLatin1(s: String): ByteArray {
    val out = ByteArray(s.length)
    for (i in s.indices) out[i] = (s[i].code and 0xFF).toByte()
    return out
}

internal fun decodeUtf16le(bytes: ByteArray, offset: Int, length: Int): String {
    val n = length / 2
    if (n <= 0) return ""
    val chars = CharArray(n)
    for (i in 0 until n) {
        val lo = bytes[offset + i * 2].toInt() and 0xFF
        val hi = bytes[offset + i * 2 + 1].toInt() and 0xFF
        chars[i] = (lo or (hi shl 8)).toChar()
    }
    return chars.concatToString()
}

internal fun encodeUtf16le(s: String): ByteArray {
    val out = ByteArray(s.length * 2)
    for (i in s.indices) {
        val c = s[i].code
        out[i * 2] = (c and 0xFF).toByte()
        out[i * 2 + 1] = ((c ushr 8) and 0xFF).toByte()
    }
    return out
}

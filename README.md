<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0b1020">
<meta name="color-scheme" content="dark light">
<title>智能AI助手</title>
<style>
:root{
  --bg:#f5f7fb; --bg2:#ffffff; --bg3:#eef1f7; --line:#e3e8f0; --line2:#edf0f6;
  --fg:#1a2230; --fg2:#5a6a80; --fg3:#94a1b3;
  --pri:#3d6bff; --pri2:#6d8dff; --acc:#8b5cf6;
  --ok:#16a34a; --warn:#d97706; --err:#dc2626;
  --code:#0f172a;
  --panel:rgba(255,255,255,.82);
  --card:#ffffff;
  --user-bubble:linear-gradient(135deg,#3d6bff,#6d8dff);
  --shadow:0 10px 34px -18px rgba(23,43,99,.25);
  --shadow-lg:0 24px 70px -30px rgba(23,43,99,.35);
  --r:14px;
  --mono:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace;
}
html[data-theme="dark"]{
  --bg:#0b1020; --bg2:#111832; --bg3:#1a2340; --line:#243052; --line2:#1c2745;
  --fg:#e8edf8; --fg2:#9aa8c7; --fg3:#5c6b8c;
  --pri:#5b8cff; --pri2:#8aa6ff; --acc:#a78bfa;
  --ok:#4ade80; --warn:#fbbf24; --err:#f87171;
  --code:#0a0f1f;
  --panel:rgba(17,24,50,.82);
  --card:#141c38;
  --user-bubble:linear-gradient(135deg,#3d6bff,#7c5cff);
  --shadow:0 10px 34px -18px rgba(0,0,0,.6);
  --shadow-lg:0 24px 70px -30px rgba(0,0,0,.7);
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{height:100%;margin:0}
body{
  background:var(--bg);color:var(--fg);
  font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  overflow:hidden;transition:background .3s,color .3s;
}
body::before{
  content:"";position:fixed;inset:0;z-index:0;pointer-events:none;
  background:
    radial-gradient(42% 34% at 12% 0%,color-mix(in srgb,var(--pri) 14%,transparent),transparent 70%),
    radial-gradient(36% 30% at 92% 100%,color-mix(in srgb,var(--acc) 12%,transparent),transparent 70%);
}
::selection{background:color-mix(in srgb,var(--pri) 30%,transparent)}
button,input,textarea,select{font-family:inherit;font-size:inherit;color:inherit}
::-webkit-scrollbar{width:7px;height:7px}
::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--fg3) 45%,transparent);border-radius:8px}
::-webkit-scrollbar-track{background:transparent}

#app{position:relative;display:flex;height:100dvh;width:100%}

/* ===== 侧边栏 ===== */
#sidebar{
  width:280px;flex:0 0 280px;background:var(--panel);backdrop-filter:blur(28px) saturate(1.6);
  border-right:1px solid var(--line);display:flex;flex-direction:column;transition:transform .25s ease;z-index:70;
}
.brand{display:flex;align-items:center;gap:11px;padding:18px 16px 14px}
.logo{
  width:38px;height:38px;border-radius:12px;flex:0 0 38px;display:grid;place-items:center;
  font:700 15px/1 var(--mono);color:#fff;
  background:linear-gradient(135deg,var(--pri),var(--acc));
  box-shadow:0 8px 20px -8px color-mix(in srgb,var(--pri) 80%,transparent);
}
.brand b{font-size:16px;letter-spacing:.3px;display:block}
.brand span{display:block;font-size:11.5px;color:var(--fg3)}
.newchat{
  margin:4px 14px 10px;padding:11px 14px;border:0;border-radius:12px;cursor:pointer;
  display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:#fff;
  background:linear-gradient(135deg,var(--pri),var(--acc));
  box-shadow:0 10px 24px -10px color-mix(in srgb,var(--pri) 75%,transparent);
  transition:.2s cubic-bezier(.22,1,.36,1);
}
.newchat:hover{filter:brightness(1.08);transform:translateY(-1px)}
.newchat:active{transform:scale(.98)}
.side-label{padding:6px 18px 4px;font-size:11px;letter-spacing:1px;color:var(--fg3);text-transform:uppercase}
#sessions{flex:1;overflow-y:auto;padding:2px 10px 8px}
.sess{
  padding:10px 12px;border-radius:11px;cursor:pointer;margin-bottom:2px;position:relative;
  display:flex;align-items:center;gap:9px;font-size:13.5px;color:var(--fg2);transition:.15s;
}
.sess:hover{background:color-mix(in srgb,var(--fg) 6%,transparent);color:var(--fg)}
.sess.on{background:color-mix(in srgb,var(--pri) 12%,transparent);color:var(--fg);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pri) 25%,transparent)}
.sess .t{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sess .x{opacity:0;background:none;border:0;cursor:pointer;color:var(--fg3);font-size:14px;padding:0 2px;transition:.15s}
.sess:hover .x{opacity:1}
.sess .x:hover{color:var(--err)}
.side-foot{border-top:1px solid var(--line);padding:10px}
.user-card{
  display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:8px;
  background:color-mix(in srgb,var(--bg3) 60%,transparent);border-radius:12px;
}
.user-card .avatar{
  width:34px;height:34px;border-radius:50%;flex:0 0 34px;display:grid;place-items:center;
  font-size:14px;font-weight:700;color:#fff;background:linear-gradient(135deg,var(--acc),var(--pri));
}
.user-card .uinfo{flex:1;min-width:0}
.user-card .uinfo b{display:block;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.user-card .uinfo span{font-size:11px;color:var(--fg3)}
.user-card button{
  background:none;border:1px solid var(--line);border-radius:9px;color:var(--fg2);
  font-size:12px;padding:4px 9px;cursor:pointer;transition:.15s;
}
.user-card button:hover{color:var(--pri);border-color:var(--pri)}
.sf-btn{
  width:100%;padding:9px 12px;background:none;border:0;border-radius:10px;cursor:pointer;
  text-align:left;color:var(--fg2);font-size:13.5px;display:flex;align-items:center;gap:9px;transition:.15s;
}
.sf-btn:hover{background:color-mix(in srgb,var(--fg) 6%,transparent);color:var(--fg)}

/* ===== 主区域 ===== */
#main{flex:1;display:flex;flex-direction:column;min-width:0;position:relative}
#top{
  height:58px;flex:0 0 58px;border-bottom:1px solid var(--line);
  display:flex;align-items:center;padding:0 14px;gap:10px;
  background:var(--panel);backdrop-filter:blur(24px) saturate(1.5);position:relative;z-index:5;
}
.icon-btn{
  background:none;border:0;border-radius:10px;cursor:pointer;color:var(--fg2);
  width:36px;height:36px;display:grid;place-items:center;font-size:17px;transition:.15s;
}
.icon-btn:hover{background:color-mix(in srgb,var(--fg) 7%,transparent);color:var(--fg)}
#top .tt{flex:1;min-width:0;font-size:14.5px;font-weight:600;color:var(--fg);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pill{
  font-size:11.5px;padding:4px 11px;border-radius:99px;white-space:nowrap;
  border:1px solid color-mix(in srgb,var(--ok) 35%,transparent);color:var(--ok);
  background:color-mix(in srgb,var(--ok) 10%,transparent);
  display:inline-flex;align-items:center;gap:6px;
}
.pill::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--ok);animation:dotPulse 2.2s infinite}
@keyframes dotPulse{0%,100%{opacity:1}50%{opacity:.35}}

#statusBar{
  display:flex;gap:8px;align-items:center;padding:7px 16px;font-size:11.5px;color:var(--fg3);
  border-bottom:1px solid var(--line2);background:color-mix(in srgb,var(--bg2) 55%,transparent);flex-wrap:wrap;
}
#statusBar span{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--bg3) 70%,transparent)}
#statusBar b{color:var(--fg2);font-weight:600}
#statusBar .ok{color:var(--ok)}
#statusBar .err{color:var(--err)}
#btnRefreshBal{background:none;border:1px solid var(--line);border-radius:99px;color:var(--fg3);font-size:11px;padding:2px 10px;cursor:pointer}
#btnRefreshBal:hover{color:var(--pri);border-color:var(--pri)}

#chat{flex:1;overflow-y:auto;overflow-x:hidden;padding:24px 0 10px;scroll-behavior:smooth}
.wrap{max-width:840px;margin:0 auto;padding:0 18px}

/* 欢迎页 */
#empty{max-width:680px;margin:7vh auto;padding:40px 26px;text-align:center;animation:msgIn .5s cubic-bezier(.22,1,.36,1) both}
#empty .logo{width:60px;height:60px;flex:0 0 60px;font-size:19px;border-radius:18px;margin:0 auto;position:relative;isolation:isolate}
#empty .logo::before{content:"";position:absolute;inset:-14px;border-radius:28px;background:conic-gradient(from 0deg,transparent,color-mix(in srgb,var(--pri) 80%,transparent),transparent 40%);animation:spin 7s linear infinite;filter:blur(10px);opacity:.6;z-index:-1}
@keyframes spin{to{transform:rotate(1turn)}}
#empty h1{font-size:26px;margin:22px 0 8px;letter-spacing:.3px}
#empty p{color:var(--fg2);margin:0 0 26px;font-size:14px}
.chips{display:flex;flex-wrap:wrap;gap:9px;justify-content:center}
.chip{
  padding:9px 16px;border:1px solid var(--line);background:var(--card);border-radius:99px;cursor:pointer;
  font-size:13.5px;color:var(--fg2);transition:.2s cubic-bezier(.22,1,.36,1);box-shadow:var(--shadow);
}
.chip:hover{border-color:var(--pri);color:var(--pri);transform:translateY(-2px)}

/* 消息 */
.msg{display:flex;gap:12px;margin-bottom:24px;animation:msgIn .35s cubic-bezier(.22,1,.36,1) both}
@keyframes msgIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.msg .av{
  width:32px;height:32px;flex:0 0 32px;border-radius:10px;display:grid;place-items:center;
  font:600 12px/1 var(--mono);margin-top:2px;
}
.msg.user{flex-direction:row-reverse}
.msg.user .av{background:color-mix(in srgb,var(--bg3) 80%,transparent);color:var(--fg2);border:1px solid var(--line)}
.msg.ai .av{background:linear-gradient(135deg,var(--pri),var(--acc));color:#fff;box-shadow:0 6px 16px -6px color-mix(in srgb,var(--pri) 80%,transparent)}
.msg .body{flex:1;min-width:0}
.msg .who{font-size:12px;color:var(--fg3);margin-bottom:5px;display:flex;align-items:center;gap:8px}
.msg.user .body{display:flex;flex-direction:column;align-items:flex-end}
.msg.user .who{justify-content:flex-end}
.msg.user .acts{justify-content:flex-end}
.bubble{
  border-radius:var(--r);overflow:hidden;max-width:82%;
  background:var(--user-bubble);color:#fff;padding:11px 15px;
  border-bottom-right-radius:6px;box-shadow:var(--shadow);
}
.msg.user .bubble p{margin:0;white-space:pre-wrap;word-break:break-word}
.msg.ai .md{max-width:94%}
.acts{display:flex;gap:6px;margin-top:8px;opacity:0;transition:.15s;flex-wrap:wrap;align-items:center}
.msg:hover .acts,.msg:focus-within .acts{opacity:1}
.acts button{
  background:none;border:1px solid var(--line);border-radius:8px;cursor:pointer;color:var(--fg3);
  font-size:12px;padding:4px 9px;display:flex;align-items:center;gap:5px;transition:.15s;
}
.acts button:hover{color:var(--fg);border-color:var(--fg3)}
.acts .meta{font-size:11.5px;color:var(--fg3);margin-left:auto}
.acts .retry{color:var(--warn);border-color:color-mix(in srgb,var(--warn) 40%,transparent)}
.thinking{display:flex;gap:5px;padding:6px 0}
.thinking i{width:6px;height:6px;border-radius:50%;background:linear-gradient(var(--pri),var(--acc));animation:b 1.2s infinite}
.thinking i:nth-child(2){animation-delay:.2s}.thinking i:nth-child(3){animation-delay:.4s}
@keyframes b{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-4px)}}
.type-cursor{display:inline-block;width:2px;height:1em;background:var(--pri);margin-left:1px;vertical-align:-2px;animation:blink .8s step-end infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}

/* Markdown */
.md{font-size:14.6px;word-break:break-word}
.md>*:first-child{margin-top:0}.md>*:last-child{margin-bottom:0}
.md p{margin:0 0 11px}
.md h1,.md h2,.md h3,.md h4{margin:20px 0 10px;line-height:1.35;font-weight:650}
.md h1{font-size:20px}.md h2{font-size:17.5px}.md h3{font-size:16px}.md h4{font-size:15px}
.md ul,.md ol{margin:0 0 11px;padding-left:22px}
.md li{margin:4px 0}
.md a{color:var(--pri);text-underline-offset:3px}
.md hr{border:0;border-top:1px solid var(--line);margin:16px 0}
.md blockquote{margin:0 0 11px;padding:2px 0 2px 12px;border-left:3px solid var(--pri);color:var(--fg2)}
.md table{border-collapse:collapse;margin:0 0 12px;font-size:13.5px;display:block;overflow-x:auto}
.md th,.md td{border:1px solid var(--line);padding:6px 10px}
.md th{background:var(--bg3)}
.md code.inl{background:var(--bg3);border:1px solid var(--line2);border-radius:5px;padding:1.5px 5px;font:.88em var(--mono);color:var(--pri)}
.md pre{margin:0 0 12px}
.cb{margin:0 0 14px;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--code)}
.cb .hd{display:flex;align-items:center;gap:8px;padding:6px 8px 6px 12px;background:color-mix(in srgb,var(--fg) 6%,var(--code));border-bottom:1px solid rgba(255,255,255,.08);font:12px var(--mono);color:#8ea2c6}
.cb .hd .dot{width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,var(--pri),var(--acc));flex:0 0 8px}
.cb .hd .lg{flex:1;letter-spacing:.4px;text-transform:lowercase}
.cb .hd button{background:none;border:1px solid transparent;border-radius:7px;cursor:pointer;color:#8ea2c6;font-size:11.5px;padding:3px 8px;transition:.15s}
.cb .hd button:hover{background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)}
.cb pre{margin:0;padding:13px 14px;overflow-x:auto;font:13px/1.65 var(--mono);tab-size:2;color:#dbe4f5}
.cb code{font:inherit;white-space:pre}
.tok-k{color:#ff7b72}.tok-s{color:#a5d6ff}.tok-c{color:#8b949e;font-style:italic}
.tok-n{color:#79c0ff}.tok-t{color:#ffa657}.tok-f{color:#d2a8ff}

/* 输入区 */
#composer{
  border-top:1px solid var(--line);background:var(--panel);backdrop-filter:blur(24px) saturate(1.5);
  padding:10px 0 calc(12px + env(safe-area-inset-bottom));
}
#cw{max-width:840px;margin:0 auto;padding:0 18px}
#box{
  position:relative;border:1px solid var(--line);background:var(--card);border-radius:20px;
  padding:8px 8px 8px 14px;display:flex;align-items:flex-end;gap:8px;
  transition:border-color .25s,box-shadow .25s;box-shadow:var(--shadow);
}
#box:focus-within{border-color:var(--pri);box-shadow:0 0 0 3px color-mix(in srgb,var(--pri) 15%,transparent),var(--shadow)}
#ta{flex:1;background:none;border:0;outline:0;resize:none;max-height:190px;min-height:26px;line-height:1.6;padding:6px 0;font-size:14.6px}
#ta::placeholder{color:var(--fg3)}
#send{
  width:36px;height:36px;flex:0 0 36px;border:0;border-radius:12px;cursor:pointer;
  background:linear-gradient(135deg,var(--pri),var(--acc));color:#fff;display:grid;place-items:center;
  font-size:16px;transition:.2s cubic-bezier(.34,1.56,.64,1);
  box-shadow:0 8px 20px -8px color-mix(in srgb,var(--pri) 80%,transparent);
}
#send:hover{filter:brightness(1.08);transform:translateY(-1px)}
#send:active{transform:scale(.95)}
#send:disabled{opacity:.4;cursor:not-allowed}
#send.stop{background:var(--err)}
.voice-btn{
  background:none;border:1px solid var(--line);border-radius:12px;cursor:pointer;color:var(--fg2);
  width:36px;height:36px;display:grid;place-items:center;font-size:16px;transition:.2s;flex:0 0 36px;
}
.voice-btn:hover{border-color:var(--pri);color:var(--pri)}
.voice-btn.rec{background:var(--err);border-color:var(--err);color:#fff;animation:pulse 1s infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--err) 40%,transparent)}50%{box-shadow:0 0 0 8px transparent}}
.hint{font-size:11.5px;color:var(--fg3);text-align:center;margin-top:8px}
.to-bottom{
  position:absolute;right:18px;bottom:104px;width:40px;height:40px;border-radius:50%;
  border:1px solid var(--line);background:var(--card);color:var(--fg2);cursor:pointer;
  display:grid;place-items:center;font-size:16px;box-shadow:var(--shadow);
  opacity:0;transform:translateY(8px);pointer-events:none;transition:.2s;z-index:10;
}
.to-bottom.on{opacity:1;transform:none;pointer-events:auto}
.to-bottom:hover{color:var(--pri);border-color:var(--pri)}

/* 弹窗 */
.mask{
  position:fixed;inset:0;background:rgba(10,16,32,.5);backdrop-filter:blur(8px);z-index:100;
  display:none;align-items:center;justify-content:center;padding:16px;
}
html[data-theme="dark"] .mask{background:rgba(0,0,0,.6)}
.mask.on{display:flex;animation:maskIn .18s ease both}
@keyframes maskIn{from{opacity:0}to{opacity:1}}
.modal{
  position:relative;background:var(--bg2);border:1px solid var(--line);border-radius:22px;
  width:100%;max-width:520px;max-height:88dvh;overflow-y:auto;padding:24px;
  box-shadow:var(--shadow-lg);animation:modalIn .22s cubic-bezier(.22,1,.36,1) both;
}
@keyframes modalIn{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
.modal h3{margin:0 0 4px;font-size:17px}
.modal .sub{margin:0 0 18px;font-size:12.5px;color:var(--fg3);line-height:1.6}
.fld{margin-bottom:14px}
.fld label{display:block;font-size:12.5px;color:var(--fg2);margin-bottom:6px}
.fld input,.fld select,.fld textarea{
  width:100%;background:var(--bg);border:1px solid var(--line);border-radius:12px;
  padding:9px 11px;outline:0;font-size:14px;transition:border-color .18s,box-shadow .18s;
}
.fld textarea{resize:vertical;min-height:82px;line-height:1.5;font-size:13px}
.fld input:focus,.fld select:focus,.fld textarea:focus{border-color:var(--pri);box-shadow:0 0 0 3px color-mix(in srgb,var(--pri) 14%,transparent)}
.fld .row{display:flex;gap:8px}
.fld .tip{font-size:11.5px;color:var(--fg3);margin-top:6px;line-height:1.5}
.btns{display:flex;gap:9px;margin-top:20px}
.btn{
  flex:1;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--bg3);
  cursor:pointer;font-size:14px;transition:.2s;
}
.btn:hover{border-color:var(--fg3)}
.btn.pri{background:linear-gradient(135deg,var(--pri),var(--acc));border-color:transparent;color:#fff;font-weight:600}
.btn.pri:hover{filter:brightness(1.08)}
.btn.danger{color:var(--err);border-color:color-mix(in srgb,var(--err) 35%,transparent)}
#toast{
  position:fixed;left:50%;bottom:26px;transform:translate(-50%,20px);z-index:200;
  background:var(--fg);color:var(--bg);border-radius:12px;padding:10px 18px;font-size:13.5px;
  opacity:0;pointer-events:none;transition:.22s;box-shadow:var(--shadow-lg);
}
#toast.on{opacity:1;transform:translate(-50%,0)}
#maskSide{display:none}

/* ===== 密码锁 ===== */
.lock{
  position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;
  background:var(--bg);padding:16px;
}
.lock.on{display:flex}
.lock::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(42% 34% at 12% 0%,color-mix(in srgb,var(--pri) 14%,transparent),transparent 70%),
    radial-gradient(36% 30% at 92% 100%,color-mix(in srgb,var(--acc) 12%,transparent),transparent 70%);
}
.lock-card{
  position:relative;background:var(--card);border:1px solid var(--line);border-radius:22px;
  width:100%;max-width:380px;padding:34px 26px;text-align:center;box-shadow:var(--shadow-lg);
  animation:modalIn .25s cubic-bezier(.22,1,.36,1) both;
}
.lock-card .logo{margin:0 auto}
.lock-card h2{margin:16px 0 4px;font-size:19px}
.lock-card p{margin:0 0 18px;font-size:13px;color:var(--fg3)}
.lock-card input{
  width:100%;background:var(--bg);border:1px solid var(--line);border-radius:12px;
  padding:11px 13px;outline:0;font-size:15px;text-align:center;letter-spacing:2px;
  transition:border-color .18s,box-shadow .18s;
}
.lock-card input:focus{border-color:var(--pri);box-shadow:0 0 0 3px color-mix(in srgb,var(--pri) 14%,transparent)}
.lock-card button{
  width:100%;margin-top:12px;padding:11px;border:0;border-radius:12px;cursor:pointer;
  font-size:15px;font-weight:600;color:#fff;background:linear-gradient(135deg,var(--pri),var(--acc));
  box-shadow:0 10px 24px -10px color-mix(in srgb,var(--pri) 75%,transparent);transition:.2s;
}
.lock-card button:hover{filter:brightness(1.08)}
.lock-err{min-height:18px;margin-top:10px;font-size:12.5px;color:var(--err)}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}
}
@media(max-width:820px){
  #sidebar{position:fixed;inset:0 auto 0 0;transform:translateX(-100%);box-shadow:0 0 50px rgba(0,0,0,.4)}
  #sidebar.on{transform:none}
  #maskSide.on{display:block;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:55;backdrop-filter:blur(2px)}
  #empty h1{font-size:21px}
  .wrap{padding:0 12px}
  #cw{padding:0 12px}
  .msg{padding-right:8px}
  .bubble{max-width:92%}
  .to-bottom{right:12px;bottom:96px}
  #statusBar{padding:6px 10px;gap:6px}
}
</style>
</head>
<body>
<!-- 密码锁 -->
<div class="lock on" id="lock">
  <div class="lock-card">
    <div class="logo">AI</div>
    <h2>智能AI助手</h2>
    <p>私人助手 · 请输入密码进入</p>
    <input type="password" id="lockPwd" placeholder="访问密码" autocomplete="off">
    <button id="lockGo">进入</button>
    <div class="lock-err" id="lockErr"></div>
  </div>
</div>

<div id="app">
  <aside id="sidebar">
    <div class="brand">
      <div class="logo">AI</div>
      <div><b>智能AI助手</b><span>GLM-4.7-Flash · 免费模型</span></div>
    </div>
    <button class="newchat" id="btnNew"><span>＋</span> 新建对话</button>
    <div class="side-label">对话记录</div>
    <div id="sessions"></div>
    <div class="side-foot">
      <div class="user-card">
        <div class="avatar" id="userAvatar">客</div>
        <div class="uinfo"><b id="curUser">访客</b><span id="userStat">0 条对话</span></div>
        <button id="btnSwitch" title="切换 / 新建账号">⇄</button>
      </div>
      <button class="sf-btn" id="btnSet">⚙️ 设置</button>
      <button class="sf-btn" id="btnExport">📤 导出当前对话</button>
      <button class="sf-btn" id="btnClear">🗑️ 清空当前账号数据</button>
    </div>
  </aside>

  <main id="main">
    <header id="top">
      <button class="icon-btn" id="btnMenu" title="菜单">☰</button>
      <div class="tt" id="topTitle">新对话</div>
      <span class="pill" id="modePill">在线</span>
      <button class="icon-btn" id="btnTheme" title="切换深浅色">
        <span id="themeIcon">🌙</span>
      </button>
      <button class="icon-btn" id="btnSet2" title="设置">⚙️</button>
    </header>

    <div id="statusBar">
      <span>🪙 Tokens: <b id="statTokens">0</b></span>
      <span>💬 次数: <b id="statCalls">0</b></span>
      <span>💰 模型: <b id="statBalance" class="ok">免费</b></span>
      <button id="btnRefreshBal">刷新状态</button>
    </div>

    <div id="chat"></div>

    <div id="composer">
      <div id="cw">
        <div id="box">
          <button class="voice-btn" id="btnVoice" title="语音输入">🎤</button>
          <textarea id="ta" rows="1" placeholder="输入消息… (Enter 发送 / Shift+Enter 换行)"></textarea>
          <button id="send" title="发送">↑</button>
        </div>
        <div class="hint">内容由 AI 生成，仅供参考 · 对话仅保存在本地</div>
      </div>
    </div>
    <button class="to-bottom" id="btnBottom" title="回到底部">↓</button>
  </main>
</div>
<div id="maskSide"></div>

<!-- 设置弹窗 -->
<div class="mask" id="setMask">
  <div class="modal">
    <h3>设置</h3>
    <p class="sub">已内置智谱 GLM 免费接口，打开即用；也可换成任意 OpenAI 兼容接口。</p>
    <div class="fld">
      <label>服务商预设</label>
      <select id="preset">
        <option value="glm">智谱 GLM · 内置</option>
        <option value="deepseek">DeepSeek(深度求索)</option>
        <option value="moonshot">Moonshot Kimi(月之暗面)</option>
        <option value="qwen">通义千问(阿里云)</option>
        <option value="openai">OpenAI</option>
        <option value="custom">自定义 / 本地模型(Ollama、vLLM…)</option>
      </select>
    </div>
    <div class="fld">
      <label>API Base URL</label>
      <input id="baseUrl" placeholder="https://open.bigmodel.cn/api/paas/v4">
      <div class="tip">结尾不要带 <code>/chat/completions</code>，程序会自动拼接。</div>
    </div>
    <div class="fld">
      <label>API Key</label>
      <div class="row">
        <input id="apiKey" type="password" placeholder="留空使用内置 Key">
        <button class="btn" style="flex:0 0 62px" id="btnEye">显示</button>
      </div>
      <div class="tip" id="keyTip">留空则直接使用内置 Key；填写后使用你自己的 Key。</div>
    </div>
    <div class="fld">
      <label>模型名称</label>
      <input id="model" placeholder="glm-4.7-flash" list="mlist">
      <datalist id="mlist">
        <option>glm-4.7-flash</option><option>glm-4-flash</option><option>glm-4-plus</option>
        <option>deepseek-chat</option><option>moonshot-v1-8k</option><option>qwen-plus</option><option>gpt-4o-mini</option>
      </datalist>
    </div>
    <div class="fld">
      <label>创造力 temperature：<b id="tv">0.8</b></label>
      <input type="range" id="temp" min="0" max="1.2" step="0.1" value="0.8" style="padding:0">
    </div>
    <div class="fld">
      <label>系统提示词(人设，留空 = 默认助手风格)</label>
      <textarea id="sysPrompt" placeholder="可留空。想定制性格时在这里写，例如：你是一个耐心的编程老师，回答时多给例子…"></textarea>
      <button class="btn" style="margin-top:8px" id="btnResetSys">恢复默认(清空)</button>
    </div>
    <div class="btns">
      <button class="btn" id="btnCloseSet">取消</button>
      <button class="btn pri" id="btnSaveSet">保存</button>
    </div>
  </div>
</div>

<!-- 账号弹窗 -->
<div class="mask" id="userMask">
  <div class="modal" style="max-width:400px">
    <h3>本地账号</h3>
    <p class="sub">输入一个名字即可进入，已有同名账号会直接切换；数据全部保存在此浏览器，不上传服务器。</p>
    <div class="fld">
      <label>账号名</label>
      <input id="userName" placeholder="给自己起个名字">
    </div>
    <div style="min-height:18px;font-size:12.5px;color:var(--err);text-align:center" id="userErr"></div>
    <div class="btns">
      <button class="btn" id="userCancel">取消</button>
      <button class="btn pri" id="userOk">进入 / 新建</button>
    </div>
  </div>
</div>

<div id="toast"></div>
<script>
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var uid=function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)};

/* ====== 访问密码锁 ====== */
var PAGE_PWD='Xh20140525';
(function(){
  var lockEl=$('#lock'),pwd=$('#lockPwd'),err=$('#lockErr');
  function tryUnlock(){
    if(pwd.value===PAGE_PWD){
      try{sessionStorage.setItem('aihub.unlocked','1')}catch(e){}
      lockEl.classList.remove('on');
      err.textContent='';
      pwd.value='';
    }else{
      err.textContent='密码不对，再想想';
      pwd.value='';
      pwd.focus();
    }
  }
  $('#lockGo').onclick=tryUnlock;
  pwd.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();tryUnlock()}});
  var ok=false;
  try{ok=sessionStorage.getItem('aihub.unlocked')==='1'}catch(e){}
  if(ok) lockEl.classList.remove('on');
  else setTimeout(function(){pwd.focus()},100);
})();

/* ====== 内置接口：智谱 GLM ====== */
var BUILTIN_KEY='a728ad397c794f56a389126bb127eefb.VBMNmWNv74oZbnI3';
var BUILTIN_BASE='https://open.bigmodel.cn/api/paas/v4';
var BUILTIN_MODEL='glm-4.7-flash';

var K={
  users:'aihub.users',cur:'aihub.current',
  s:'aihub.sessions',a:'aihub.active',c:'aihub.cfg',u:'aihub.usage',theme:'aihub.theme'
};

var PERSONA_VER=1;
var DEF_SYS='';

var PRESETS={
  glm:{base:'https://open.bigmodel.cn/api/paas/v4',model:'glm-4.7-flash'},
  deepseek:{base:'https://api.deepseek.com/v1',model:'deepseek-chat'},
  moonshot:{base:'https://api.moonshot.cn/v1',model:'moonshot-v1-8k'},
  qwen:{base:'https://dashscope.aliyuncs.com/compatible-mode/v1',model:'qwen-plus'},
  openai:{base:'https://api.openai.com/v1',model:'gpt-4o-mini'},
  custom:{base:'',model:''}
};

function load(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ns(k){return k+'@'+(currentUser||'_guest')}

/* 主题 */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme',theme);
  save(K.theme,theme);
  var meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content=theme==='light'?'#f5f7fb':'#0b1020';
  var ic=$('#themeIcon');if(ic) ic.textContent=theme==='light'?'🌙':'☀️';
}
function initTheme(){
  var saved=load(K.theme,null);
  if(saved){applyTheme(saved);return}
  var prefersDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark?'dark':'light');
}
function toggleTheme(){
  var cur=document.documentElement.getAttribute('data-theme')||'light';
  applyTheme(cur==='dark'?'light':'dark');
}
initTheme();

var users=load(K.users,[]);
var currentUser=load(K.cur,null)||'访客';
var cfg,usage,sessions,activeId;

function findUser(name){for(var i=0;i<users.length;i++)if(users[i].name===name)return users[i];return null}
function persistUsers(){save(K.users,users)}

function loadAccountData(){
  cfg=load(ns(K.c),{});
  cfg.base=cfg.base||BUILTIN_BASE;
  cfg.key=cfg.key||'';
  cfg.model=cfg.model||BUILTIN_MODEL;
  cfg.temp=typeof cfg.temp==='number'?cfg.temp:0.8;
  if(cfg.sysVer!==PERSONA_VER){cfg.sys='';cfg.sysVer=PERSONA_VER;save(ns(K.c),cfg)}
  cfg.sys=typeof cfg.sys==='string'?cfg.sys:'';
  usage=load(ns(K.u),{tokens:0,calls:0});
  sessions=load(ns(K.s),[]);
  activeId=load(ns(K.a),null);
}
function persist(){save(ns(K.s),sessions);save(ns(K.a),activeId)}
function persistCfg(){save(ns(K.c),cfg)}
function persistUsage(){save(ns(K.u),usage)}

function getActive(){
  if(!activeId) return null;
  for(var i=0;i<sessions.length;i++) if(sessions[i].id===activeId) return sessions[i];
  return null;
}
function ensureActive(){
  var s=getActive();
  if(s) return s;
  if(!sessions.length){
    var n={id:uid(),title:'新对话',msgs:[],ts:Date.now()};
    sessions.unshift(n);activeId=n.id;
  }else{activeId=sessions[0].id}
  persist();return getActive();
}

function activeKey(){return (cfg&&cfg.key)?cfg.key:BUILTIN_KEY}

function safeUrl(u){return /^(https?:\/\/|\/|#|\.\/|\.\.\/)/i.test(u)?u:'#'}
function inline(s){
  s=esc(s);
  return s.replace(/`([^`\n]+)`/g,'<code class="inl">$1</code>')
          .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
          .replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<i>$2</i>')
          .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,function(m,txt,url){
            return '<a href="'+esc(safeUrl(url))+'" target="_blank" rel="noopener">'+txt+'</a>';
          });
}
function highlight(code,lang){
  if(code.length>8192) return esc(code);
  var l=String(lang||'').toLowerCase();
  var kw={js:'const let var function return if else for while class new this async await import export from try catch throw switch case break continue typeof instanceof true false null undefined',
          python:'def class return if elif else for while import from as try except finally raise with lambda yield pass assert async await in is not and or None True False self',
          sql:'SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE JOIN ON GROUP BY ORDER LIMIT AND OR NOT NULL'}[l]||'';
  var kwSet={};kw.split(' ').forEach(function(w){if(w)kwSet[w]=1});
  var out='',i=0,s=code;
  while(i<s.length){
    var c=s[i];
    if(c==='/'&&s[i+1]==='/'){var e=s.indexOf('\n',i);if(e<0)e=s.length;out+='<span class="tok-c">'+esc(s.slice(i,e))+'</span>';i=e;continue}
    if(c==='#'&&(l==='python'||l==='sh')){var e2=s.indexOf('\n',i);if(e2<0)e2=s.length;out+='<span class="tok-c">'+esc(s.slice(i,e2))+'</span>';i=e2;continue}
    if(c==='"'||c==="'"||c==='`'){var q=c,j=i+1;while(j<s.length&&s[j]!==q){if(s[j]==='\\')j++;j++}out+='<span class="tok-s">'+esc(s.slice(i,j+1))+'</span>';i=j+1;continue}
    if(/\d/.test(c)){var j2=i;while(j2<s.length&&/[\d.]/.test(s[j2]))j2++;out+='<span class="tok-n">'+esc(s.slice(i,j2))+'</span>';i=j2;continue}
    if(/[A-Za-z_$]/.test(c)){var j3=i;while(j3<s.length&&/[\w$]/.test(s[j3]))j3++;var w=s.slice(i,j3);
      out+=kwSet[w]?'<span class="tok-k">'+esc(w)+'</span>':esc(w);i=j3;continue}
    out+=esc(c);i++;
  }
  return out;
}
function mdToHtml(src,hl){
  var blocks=[];
  src=src.replace(/```(\w*)[ \t]*\r?\n?([\s\S]*?)```/g,function(m,lg,code){
    blocks.push({lg:lg||'txt',code:code.replace(/\n$/,'')});
    return '@@CB'+(blocks.length-1)+'@@';
  });
  src=esc(src);
  var lines=src.split('\n'),out=[],p=[],list=null,inTable=false;
  function flush(){if(p.length){out.push('<p>'+p.join(' ')+'</p>');p=[]}}
  function flushList(){if(list&&list.items.length)out.push('<'+list.tag+'><li>'+list.items.map(inline).join('</li><li>')+'</li></'+list.tag+'>');list=null}
  function closeTable(){if(inTable){out.push('</table>');inTable=false}}
  for(var i=0;i<lines.length;i++){
    var L=lines[i],bm=L.match(/^@@CB(\d+)@@$/);
    if(bm){flush();flushList();closeTable();
      var b=blocks[+bm[1]];
      out.push('<div class="cb"><div class="hd"><span class="dot"></span><span class="lg">'+esc(b.lg)+'</span>'
        +'<button data-act="copy" data-i="'+bm[1]+'">复制</button>'
        +'<button data-act="dl" data-i="'+bm[1]+'">下载</button></div>'
        +'<pre><code>'+(hl?highlight(b.code,b.lg):esc(b.code))+'</code></pre></div>');
      continue;}
    if(!L.trim()){flush();flushList();closeTable();continue}
    if(/^\|.*\|$/.test(L.trim())){
      var cells=L.trim().replace(/^\||\|$/g,'').split('|').map(function(c){return c.trim()});
      if(cells.every(function(c){return /^:?-+:?$/.test(c)})) continue;
      flush();flushList();
      if(!inTable){out.push('<table>');inTable=true}
      out.push('<tr>'+cells.map(function(c){return '<td>'+inline(c)+'</td>'}).join('')+'</tr>');
      continue;
    } else { closeTable(); }
    var h=L.match(/^(#{1,4})\s+(.*)$/);
    if(h){flush();flushList();out.push('<h'+h[1].length+'>'+inline(h[2])+'</h'+h[1].length+'>');continue}
    if(/^(-{3,}|\*{3,})$/.test(L.trim())){flush();flushList();out.push('<hr>');continue}
    var li=L.match(/^\s*(?:[-*+]|\d+[.)])\s+(.*)$/);
    if(li){flush();var tag=/^\s*\d/.test(L)?'ol':'ul';
      if(!list||list.tag!==tag){flushList();list={tag:tag,items:[]}}
      list.items.push(li[1]);continue}
    if(/^&gt;\s?/.test(L)){flush();flushList();out.push('<blockquote>'+inline(L.replace(/^&gt;\s?/,''))+'</blockquote>');continue}
    flush();p.push(inline(L));
  }
  flush();flushList();closeTable();
  return out.join('\n');
}
function extractBlocks(text){
  var r=[],re=/```(\w*)[ \t]*\r?\n?([\s\S]*?)```/g,m;
  while((m=re.exec(text))!==null)r.push({lg:m[1]||'txt',code:m[2].replace(/\n$/,'')});
  return r;
}
var EXT={js:'js',javascript:'js',ts:'ts',typescript:'ts',python:'py',py:'py',java:'java',c:'c',cpp:'cpp',html:'html',css:'css',json:'json',sql:'sql',sh:'sh',bash:'sh',yaml:'yml',go:'go',rust:'rs',php:'php',txt:'txt'};
function download(b){
  var ext=EXT[String(b.lg).toLowerCase()]||'txt';
  var name='code-'+(b.lg||'txt')+'.'+ext;
  var blob=new Blob([b.code],{type:'text/plain;charset=utf-8'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},1500);
  toast('已下载 '+name);
}
function cp(text){
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).catch(function(){fb(text)})}
  else fb(text);
  function fb(t){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;
    document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
}
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},1900)}

var chatEl=$('#chat');

function renderEmpty(){
  chatEl.innerHTML='<div id="empty">'
   +'<div class="logo">AI</div>'
   +'<h1>你好，有什么可以帮你？</h1>'
   +'<p>由 GLM-4.7-Flash 驱动 · 免费畅聊</p>'
   +'<div class="chips">'
   +'<button class="chip" data-q="用 Python 写一个读取 CSV 的脚本">💻 写代码</button>'
   +'<button class="chip" data-q="帮我解释一下什么是黑洞">🌀 解释概念</button>'
   +'<button class="chip" data-q="帮我写一封请假邮件">✉️ 写邮件</button>'
   +'<button class="chip" data-q="把「今天天气不错」翻译成英文">🌍 翻译</button>'
   +'<button class="chip" data-q="帮我策划一个周末上海一日游">🗺️ 出主意</button>'
   +'<button class="chip" data-q="给我讲一个程序员笑话">😄 讲个笑话</button>'
   +'</div></div>';
  $$('#empty .chip').forEach(function(b){b.onclick=function(){$('#ta').value=b.dataset.q;autoSize();send()}});
}
function renderSessions(){
  var box=$('#sessions');box.innerHTML='';
  sessions.forEach(function(s){
    var d=document.createElement('div');
    d.className='sess'+(s.id===activeId?' on':'');
    d.innerHTML='<span>💬</span><span class="t">'+esc(s.title)+'</span>';
    var x=document.createElement('button');x.className='x';x.textContent='✕';x.title='删除';
    x.onclick=function(e){e.stopPropagation();
      sessions=sessions.filter(function(v){return v.id!==s.id});
      if(activeId===s.id)activeId=null;
      persist();renderAll();};
    d.appendChild(x);
    d.onclick=function(){activeId=s.id;persist();renderAll();closeSide()};
    box.appendChild(d);
  });
  var stat=$('#userStat');
  if(stat) stat.textContent=sessions.length+' 条对话';
}
function renderMsg(m,idx){
  var d=document.createElement('div');
  d.className='msg '+(m.role==='user'?'user':'ai');
  var me=m.role==='user';
  var body=me?'<div class="bubble"><p>'+esc(m.content)+'</p></div>'
              :'<div class="md">'+mdToHtml(m.content,true)+'</div>';
  var retry=(!me&&m.error)?'<button data-a="retry" class="retry">↻ 重试</button>':'';
  d.innerHTML='<div class="av">'+(me?'你':'AI')+'</div><div class="body">'
    +'<div class="who">'+(me?'你':'AI')+(me?'':' · '+esc(m.model||''))+'</div>'+body
    +'<div class="acts">'
    +'<button data-a="copy">⧉ 复制</button>'
    +(me?'<button data-a="edit">✎ 改写重发</button>':'<button data-a="regen">↻ 重新生成</button>')
    +retry
    +'<button data-a="del">🗑 删除</button>'
    +'<span class="meta">'+new Date(m.ts).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})+'</span>'
    +'</div></div>';
  d.querySelectorAll('.acts button').forEach(function(b){
    b.onclick=function(){
      var a=b.dataset.a,s=getActive();
      if(a==='copy'){cp(m.content);toast('已复制')}
      else if(a==='del'){s.msgs.splice(idx,1);persist();renderMsgs()}
      else if(a==='edit'){$('#ta').value=m.content;autoSize();saveDraft();s.msgs.splice(idx,1);persist();renderMsgs();$('#ta').focus()}
      else if(a==='regen'||a==='retry'){regen(idx)}
    };
  });
  d.querySelectorAll('.cb .hd button').forEach(function(b){
    b.onclick=function(){
      var blocks=extractBlocks(m.content),i=+b.dataset.i;
      if(!blocks[i])return;
      if(b.dataset.act==='copy'){cp(blocks[i].code);toast('代码已复制')}
      else download(blocks[i]);
    };
  });
  return d;
}
function renderMsgs(){
  var s=getActive();
  if(!s) s=ensureActive();
  $('#topTitle').textContent=s.title;
  var pill=$('#modePill');
  pill.textContent='在线 · '+cfg.model;
  if(!s.msgs.length){renderEmpty();updateBottomBtn();return}
  chatEl.innerHTML='';
  var frag=document.createDocumentFragment();
  s.msgs.forEach(function(m,idx){frag.appendChild(renderMsg(m,idx))});
  chatEl.appendChild(frag);
  scrollBottom();
}
function renderAll(){
  renderSessions();renderMsgs();
  $('#curUser').textContent=currentUser||'访客';
  $('#userAvatar').textContent=(currentUser||'客').slice(0,1);
}
function scrollBottom(){chatEl.scrollTop=chatEl.scrollHeight;updateBottomBtn()}
function updateBottomBtn(){
  var away=chatEl.scrollHeight-chatEl.scrollTop-chatEl.clientHeight>160;
  $('#btnBottom').classList.toggle('on',away);
}
function autoSize(){var t=$('#ta');t.style.height='auto';t.style.height=Math.min(t.scrollHeight,190)+'px'}
function draftKey(){return ns('aihub.draft')}
function saveDraft(){save(draftKey(),$('#ta').value)}
function restoreDraft(){
  var v=load(draftKey(),'');
  $('#ta').value=typeof v==='string'?v:'';
  autoSize();updateBottomBtn();
}
chatEl.addEventListener('scroll',updateBottomBtn);
$('#btnBottom').onclick=function(){scrollBottom();$('#ta').focus()};

var ctrl=null,streaming=false;
function setBusy(b){
  streaming=b;var btn=$('#send');
  btn.classList.toggle('stop',b);btn.textContent=b?'■':'↑';btn.disabled=false;
}

function buildHistory(s){
  var history=[];
  if(cfg.sys) history.push({role:'system',content:cfg.sys});
  var msgs=s.msgs.slice(0,-1).filter(function(m){return m.content}).map(function(m){return{role:m.role,content:m.content}});
  return history.concat(msgs);
}

function streamAssistant(s){
  var ai={role:'assistant',content:'',ts:Date.now(),model:cfg.model};
  s.msgs.push(ai);persist();renderMsgs();

  var d=document.createElement('div');d.className='msg ai';
  d.innerHTML='<div class="av">AI</div><div class="body"><div class="who">AI · '+esc(cfg.model)+'</div>'
    +'<div class="md"><div class="thinking"><i></i><i></i><i></i></div></div></div>';
  chatEl.appendChild(d);scrollBottom();
  var mdEl=d.querySelector('.md');

  var key=activeKey();
  var history=buildHistory(s);

  setBusy(true);
  ctrl=new AbortController();
  var timeout=setTimeout(function(){ctrl&&ctrl.abort('timeout')},60000);
  var done=false;
  var fullText='';
  var typedText='';
  var typeTarget='';
  var typeActive=false;

  function finalize(err){
    if(done)return;done=true;clearTimeout(timeout);
    var final=fullText||ai.content;
    ai.content=final;
    if(err) ai.error=true; else delete ai.error;
    persist();setBusy(false);ctrl=null;
    renderMsgs();
  }

  function startTypewriter(){
    if(typeActive) return;
    typeActive=true;
    var timer=null;
    function tick(){
      if(done) return;
      if(typedText.length>=typeTarget.length){
        timer=setTimeout(tick,30);
        return;
      }
      var remain=typeTarget.length-typedText.length;
      var n=remain>300?3:remain>80?2:1;
      typedText=typeTarget.slice(0,typedText.length+n);
      mdEl.innerHTML=mdToHtml(typedText,true);
      var cur=document.createElement('span');cur.className='type-cursor';mdEl.appendChild(cur);
      scrollBottom();
      timer=setTimeout(tick,18);
    }
    tick();
  }

  var payload={model:cfg.model,messages:history,temperature:cfg.temp,stream:true};

  fetch(cfg.base.replace(/\/+$/,'')+'/chat/completions',{
    method:'POST',
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
    body:JSON.stringify(payload),
    signal:ctrl.signal
  }).then(function(res){
    if(!res.ok){
      return res.text().then(function(t){throw new Error('HTTP '+res.status+' '+t.slice(0,240))});
    }
    var reader=res.body.getReader(),dec=new TextDecoder(),buf='';
    function pump(){
      return reader.read().then(function(r){
        if(r.done){
          if(typeTarget.length===0){ fullText=''; finalize(false); }
          return;
        }
        buf+=dec.decode(r.value,{stream:true});
        var lines=buf.split('\n');buf=lines.pop();
        for(var i=0;i<lines.length;i++){
          var L=lines[i].trim();
          if(L.indexOf('data:')!==0)continue;
          var data=L.slice(5).trim();
          if(data==='[DONE]'){ continue; }
          try{
            var j=JSON.parse(data);
            var delta=(j.choices&&j.choices[0]&&j.choices[0].delta&&j.choices[0].delta.content)||'';
            if(delta){
              fullText+=delta;
              typeTarget=fullText;
              ai.content=fullText;
              if(!typeActive){ startTypewriter(); }
            }
            if(j.usage){
              usage.tokens+=(j.usage.total_tokens||0);
              usage.calls++;
              persistUsage();updateUsageUI();
            }
          }catch(e){}
        }
        return pump();
      });
    }
    return pump();
  }).then(function(){
    if(!typeActive && fullText){ startTypewriter(); }
    var wait=setInterval(function(){
      if(done){clearInterval(wait);return}
      if(typedText.length>=fullText.length){
        clearInterval(wait);
        finalize(false);
      }
    },60);
    setTimeout(function(){ if(!done){clearInterval(wait); typedText=fullText; finalize(false);} },3000);
  }).catch(function(err){
    clearTimeout(timeout);
    if(err.name==='AbortError'){
      if(String(err.message)==='timeout'){toast('生成超时(60s)，已中断')}
      else{toast('已停止生成')}
      if(typeActive){ fullText=typedText; }
      finalize(true);
      return;
    }
    var note='> ⚠️ **接口调用失败**\n>\n> 详情：`'+String(err.message||err)+'`\n>\n> 常见原因：Key 失效 / 余额不足 / 网络不通 / 浏览器拦截跨域请求。\n';
    mdEl.innerHTML=mdToHtml(note,true);
    fullText='';
    finalize(true);
  });
}
function run(userText){
  var s=ensureActive();
  if(!s.msgs.length) s.title=userText.slice(0,26)||'新对话';
  s.msgs.push({role:'user',content:userText,ts:Date.now()});
  persist();renderMsgs();
  streamAssistant(s);
}
function regen(idx){
  var s=getActive(),m=s&&s.msgs[idx];
  if(!m||m.role!=='assistant')return;
  s.msgs.splice(idx);persist();renderMsgs();
  streamAssistant(s);
}
function send(){
  var t=$('#ta').value.trim();
  if(!t||streaming)return;
  $('#ta').value='';autoSize();saveDraft();
  run(t);
}

function openSet(){
  $('#baseUrl').value=cfg.base;
  $('#apiKey').value=cfg.key;
  $('#model').value=cfg.model;
  $('#temp').value=cfg.temp;
  $('#tv').textContent=cfg.temp;
  $('#sysPrompt').value=cfg.sys;
  $('#setMask').classList.add('on');
}
function closeSet(){$('#setMask').classList.remove('on')}

function openUser(){
  $('#userName').value=currentUser==='访客'?'':currentUser;
  $('#userErr').textContent='';
  $('#userMask').classList.add('on');
  setTimeout(function(){$('#userName').focus()},50);
}
function closeUser(){$('#userMask').classList.remove('on')}
function tryUser(){
  var name=$('#userName').value.trim();
  var err=$('#userErr');
  err.textContent='';
  if(!name){err.textContent='请填写账号名';return}
  var u=findUser(name);
  if(!u){
    users.push({name:name,createdAt:Date.now()});
    persistUsers();
    toast('已创建账号 '+name);
  }
  currentUser=name;save(K.cur,currentUser);
  loadAccountData();ensureActive();
  closeUser();renderAll();updateUsageUI();restoreDraft();
  toast('已切换到 '+name);
}
$('#userOk').onclick=tryUser;
$('#userCancel').onclick=closeUser;
$('#userName').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();tryUser()}});
$('#btnSwitch').onclick=openUser;

$('#ta').addEventListener('input',function(){autoSize();saveDraft()});
$('#ta').addEventListener('keydown',function(e){
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}
});
$('#send').onclick=function(){
  if(streaming){if(ctrl)ctrl.abort();return}
  send();
};
$('#btnNew').onclick=function(){
  var s={id:uid(),title:'新对话',msgs:[],ts:Date.now()};
  sessions.unshift(s);activeId=s.id;persist();renderAll();closeSide();
};
$('#btnMenu').onclick=function(){$('#sidebar').classList.add('on');$('#maskSide').classList.add('on')};
function closeSide(){$('#sidebar').classList.remove('on');$('#maskSide').classList.remove('on')}
$('#maskSide').onclick=closeSide;
$('#btnTheme').onclick=toggleTheme;

$('#btnExport').onclick=function(){
  var s=getActive();if(!s)return;
  var md='# '+s.title+'\n\n'+s.msgs.map(function(m){
    return '### '+(m.role==='user'?'你':'AI')+'\n\n'+m.content;
  }).join('\n\n---\n\n');
  var a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));
  a.download=(s.title||'对话').replace(/[\\/:*?"<>|]/g,'_')+'.md';
  document.body.appendChild(a);a.click();a.remove();toast('已导出 Markdown');closeSide();
};
$('#btnClear').onclick=function(){
  var v=prompt('危险操作：将删除当前账号「'+currentUser+'」的全部对话与设置。\n请输入 DELETE 确认：');
  if(v!=='DELETE'){toast('已取消');return}
  localStorage.removeItem(ns(K.s));localStorage.removeItem(ns(K.a));
  localStorage.removeItem(ns(K.c));localStorage.removeItem(ns(K.u));
  loadAccountData();ensureActive();renderAll();updateUsageUI();
  toast('已清空当前账号数据');closeSide();
};

$('#btnSet').onclick=function(){openSet();closeSide()};
$('#btnSet2').onclick=openSet;
$('#btnCloseSet').onclick=closeSet;
$('#setMask').onclick=function(e){if(e.target===$('#setMask'))closeSet()};
$('#btnEye').onclick=function(){var i=$('#apiKey');i.type=i.type==='password'?'text':'password';this.textContent=i.type==='password'?'显示':'隐藏'};
$('#temp').oninput=function(){$('#tv').textContent=this.value};
$('#preset').onchange=function(){
  var p=PRESETS[this.value];if(!p)return;
  if(p.base){$('#baseUrl').value=p.base;$('#model').value=p.model}
};
$('#btnResetSys').onclick=function(){$('#sysPrompt').value='';toast('已清空提示词')};
$('#btnSaveSet').onclick=function(){
  cfg.base=$('#baseUrl').value.trim()||BUILTIN_BASE;
  cfg.key=$('#apiKey').value.trim();
  cfg.model=$('#model').value.trim()||BUILTIN_MODEL;
  cfg.temp=parseFloat($('#temp').value);
  cfg.sys=$('#sysPrompt').value;
  persistCfg();
  closeSet();renderAll();
  toast(cfg.key?'已保存(使用自己的 Key)':'已保存(内置 Key)');
};
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){closeSet();closeSide();closeUser()}
});

/* 语音输入 */
var recog=null,recActive=false;
function initVoice(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){$('#btnVoice').style.display='none';return}
  recog=new SR();recog.lang='zh-CN';recog.continuous=false;recog.interimResults=false;
  recog.onresult=function(e){$('#ta').value=e.results[0][0].transcript;autoSize();$('#ta').focus()};
  recog.onerror=function(e){recActive=false;$('#btnVoice').classList.remove('rec');toast('语音识别出错：'+e.error)};
  recog.onend=function(){recActive=false;$('#btnVoice').classList.remove('rec')};
}
$('#btnVoice').onclick=function(){
  if(!recog){toast('当前浏览器不支持语音识别，请用 Chrome/Edge');return}
  if(recActive){recog.stop();return}
  try{recog.start();recActive=true;this.classList.add('rec');toast('在听，请讲…')}
  catch(e){toast('启动失败：'+e.message)}
};
initVoice();

function updateUsageUI(){
  $('#statTokens').textContent=usage.tokens>=1000?(usage.tokens/1000).toFixed(1)+'k':usage.tokens;
  $('#statCalls').textContent=usage.calls;
}

loadAccountData();
ensureActive();
updateUsageUI();
renderAll();
restoreDraft();
})();
</script>
</body>
</html>
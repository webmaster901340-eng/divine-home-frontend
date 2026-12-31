// New Year 2027 opening (home page, every visit) and light site-wide effect.
// Loaded by index.html only until 7 Jan 2027 (IST). To remove: delete this file and the "New Year 2027" block in index.html.
(function(){
var CSS=`#amb{position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none}

/* ---------- New Year opening ---------- */
#ny{position:fixed;inset:0;z-index:9999;overflow:hidden;color:#fff6e2;perspective:1800px;font-family:"Instrument Sans",sans-serif;touch-action:manipulation;cursor:pointer;user-select:none;-webkit-user-select:none}
#ny[hidden]{display:none}
#ny .door{position:absolute;top:0;width:50.1%;height:100%;overflow:hidden;background:linear-gradient(180deg,#12091a 0%,#240c20 45%,#1a0b1f 100%);transition:transform 1.3s cubic-bezier(.65,0,.2,1),filter 1.3s}
#ny .l{left:0;transform-origin:0 50%}
#ny .r{right:0;transform-origin:100% 50%}
#ny .door img{position:absolute;bottom:0;width:100vw;max-width:none;height:62%;object-fit:cover;object-position:50% 58%;-webkit-mask:linear-gradient(transparent 6%,#0003 30%,#000 56%);mask:linear-gradient(transparent 6%,#0003 30%,#000 56%);filter:brightness(.1) saturate(.6);transition:filter 1.6s ease-out}
#ny .l img{left:0}#ny .r img{right:0}
#ny.lit .door img{filter:brightness(.92) saturate(1.08)}
#ny .beam{position:absolute;left:50%;bottom:0;width:150vmax;height:120vh;transform:translateX(-50%);opacity:0;pointer-events:none;background:conic-gradient(from -42deg at 50% 74%,transparent 0,#ffd98a55 14deg,transparent 22deg,#ffe9b866 34deg,transparent 43deg,#ffd98a66 54deg,transparent 64deg,#ffe9b84d 74deg,transparent 84deg)}
#ny.lit .beam{animation:nyBeam 2.6s ease-out both}
@keyframes nyBeam{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
#ny .flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 66%,#fffbe9,#ffd98a 35%,transparent 75%);opacity:0;pointer-events:none}
#ny.lit .flash{animation:nyFlash .9s ease-out both}
@keyframes nyFlash{0%{opacity:.95}100%{opacity:0}}

#ny .dish{position:absolute;left:50%;top:66%;width:min(500px,92vw);aspect-ratio:600/420;transform:translate(-50%,-62%);transition:opacity .9s .25s,transform 1.1s .1s;pointer-events:none}
#ny.lit .dish{opacity:0;transform:translate(-50%,-30%)}
#ny .dish svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#ny .rim{opacity:.55;animation:nyRim 1.5s ease-in-out infinite alternate}
@keyframes nyRim{to{opacity:1}}
#ny .sheen{animation:nySheen 3.4s ease-in-out .5s infinite}
@keyframes nySheen{0%{transform:translateX(0)}55%,100%{transform:translateX(760px)}}
#ny .tw{transform-box:fill-box;transform-origin:50% 50%;animation:nyTw 2s ease-in-out infinite}
@keyframes nyTw{0%,100%{transform:scale(0)}50%{transform:scale(1)}}
#ny .lid{transform-origin:52% 50%}
#ny.shake .lid{animation:nyShake .13s linear infinite}
@keyframes nyShake{0%,100%{transform:translate(-3px,-2px) rotate(-1.4deg)}50%{transform:translate(3px,-9px) rotate(1.6deg)}}
#ny.lit .lid{animation:nyLid 1s cubic-bezier(.2,.7,.4,1) both}
@keyframes nyLid{to{transform:translate(38vw,-130vh) rotate(300deg)}}

#ny canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#ny .say{position:absolute;left:0;right:0;text-align:center;padding:0 24px;transition:opacity .5s,transform .9s cubic-bezier(.2,.8,.2,1)}
#ny .before{bottom:max(9%,60px);font-size:16px;color:#ffe3a3}
#ny.shake .before,#ny.lit .before{opacity:0}
#ny .after{top:calc(var(--ny) + var(--fs)*.46);opacity:0;transform:translateY(18px);pointer-events:none}
#ny h2{font:400 clamp(30px,5.4vw,60px)/1.1 "Libre Caslon Text",serif;margin:0;text-wrap:balance;text-shadow:0 2px 24px #12091a}
#ny p{font-size:clamp(15px,1.5vw,18px);line-height:1.5;max-width:34em;text-wrap:balance;margin:10px auto 0;color:#fbeccb;text-shadow:0 1px 14px #12091a,0 0 4px #12091a}
#ny .acts{position:absolute;left:0;right:0;bottom:calc(26px + env(safe-area-inset-bottom));display:flex;gap:12px;justify-content:center;flex-wrap:wrap;padding:0 20px;opacity:0;visibility:hidden;transition:opacity .7s}
#ny.done .after{opacity:1;transform:none}
#ny.done .acts{opacity:1;visibility:visible;transition-delay:.5s}
#ny .btn{position:relative;overflow:hidden;min-height:50px;padding:0 26px;display:inline-flex;align-items:center;justify-content:center;font:600 16px "Instrument Sans",sans-serif;border-radius:4px;cursor:pointer;text-decoration:none;border:1px solid #ffe3a3}
#ny .go{background:#ffe3a3;color:#211c17}
#ny .go i{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#e41e25;transform:scaleX(0);transform-origin:0 50%}
#ny.done:not(.hold) .go i{animation:nyBar 12s linear forwards}
@keyframes nyBar{to{transform:scaleX(1)}}
#ny .wa{background:#12091ad9;color:#fff6e2}
#ny .seal{position:absolute;left:14px;top:calc(12px + env(safe-area-inset-top));width:clamp(58px,7vw,92px);aspect-ratio:1;border-radius:50%;background:#fffdf7;display:grid;place-items:center;box-shadow:0 0 0 2px #e8b04b}
#ny .seal img{width:76%;height:auto}
#ny{outline:0}
#ny .skip{position:absolute;right:14px;top:calc(12px + env(safe-area-inset-top));min-height:44px;padding:0 14px;background:#12091a99;border:0;border-radius:4px;color:#fff6e2;font:500 15px "Instrument Sans",sans-serif;cursor:pointer}
#ny :focus-visible{outline:3px solid #fff;outline-offset:3px}
#ny.open .door{filter:brightness(1.3)}
#ny.open .l{transform:rotateY(-100deg)}
#ny.open .r{transform:rotateY(100deg)}
#ny.open>:not(.door){opacity:0!important;transition:opacity .35s}
@media(max-width:560px){#ny .acts{flex-direction:column;align-items:stretch}#ny .door img{height:66%;bottom:0;object-position:50% 100%;-webkit-mask:linear-gradient(transparent 4%,#0003 26%,#000 48%,#000 74%,#0000 97%);mask:linear-gradient(transparent 4%,#0003 26%,#000 48%,#000 74%,#0000 97%)}}
@media(max-height:520px){#ny p{display:none}}
@media(prefers-reduced-motion:reduce){#ny *,#ny .door{animation:none!important;transition:none!important}#ny .lid{display:none}}
`;
var HTML=`<div id="ny" role="dialog" aria-modal="true" tabindex="-1" aria-label="Happy New Year 2027 from Divine Home India">
  <div class="door l"><img alt="" src="/images/site/w/gate-bg-1600.webp" srcset="/images/site/w/gate-bg-960.webp 960w, /images/site/w/gate-bg-1600.webp 1600w" sizes="(max-width:700px) 200vw, 100vw"></div>
  <div class="door r"><img alt="" src="/images/site/w/gate-bg-1600.webp" srcset="/images/site/w/gate-bg-960.webp 960w, /images/site/w/gate-bg-1600.webp 1600w" sizes="(max-width:700px) 200vw, 100vw"></div>
  <div class="beam"></div>
  <div class="dish" aria-hidden="true">
    <svg viewBox="0 0 600 420">
      <defs><linearGradient id="nyI1" x1="0" y1="0" x2="1" y2="0.35"><stop offset="0" stop-color="#e6d3b4"/><stop offset="0.35" stop-color="#fff9ec"/><stop offset="0.75" stop-color="#f8ead0"/><stop offset="1" stop-color="#e9d5b2"/></linearGradient><linearGradient id="nyI2" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="#cfb58c"/><stop offset="0.5" stop-color="#b89a6e"/><stop offset="1" stop-color="#8f7148"/></linearGradient><linearGradient id="nyI3" x1="0" y1="0" x2="1" y2="0.8"><stop offset="0" stop-color="#fffdf6"/><stop offset="0.55" stop-color="#fbf0db"/><stop offset="1" stop-color="#ead6b3"/></linearGradient><linearGradient id="nyAu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c6317"/><stop offset="0.2" stop-color="#f3cf7a"/><stop offset="0.38" stop-color="#fff6d2"/><stop offset="0.55" stop-color="#d9a13c"/><stop offset="0.8" stop-color="#f6d88b"/><stop offset="1" stop-color="#a36a1c"/></linearGradient><linearGradient id="nyW1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d0714"/><stop offset="0.22" stop-color="#a3142a"/><stop offset="0.42" stop-color="#d8344a"/><stop offset="0.55" stop-color="#b11a30"/><stop offset="1" stop-color="#5a0612"/></linearGradient><linearGradient id="nyW2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a0410"/><stop offset="0.45" stop-color="#8f1125"/><stop offset="1" stop-color="#36020a"/></linearGradient><linearGradient id="nyW3" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#e0475a"/><stop offset="0.3" stop-color="#b0182e"/><stop offset="0.62" stop-color="#74091a"/><stop offset="1" stop-color="#a8152b"/></linearGradient><linearGradient id="nyW4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c030c"/><stop offset="1" stop-color="#7a0a1c"/></linearGradient><radialGradient id="nyGl"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffc95e" stop-opacity=".8"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient><radialGradient id="nySh"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="nySn"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><pattern id="nyF1" width="58" height="56" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .16 0 1 0 0)"><g opacity="0.75"><g fill="#c08a35"><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(0 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(45 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(90 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(135 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(180 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(225 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(270 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(315 16 16)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(0 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(60 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(120 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(180 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(240 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(300 44 42)"/></g><g fill="none" stroke="#c08a35" stroke-width="1.2" stroke-linecap="round"><path d="M26 23C34 26 38 31 40 36M4 40C10 36 16 37 20 42M20 42C17 46 11 46 4 40"/><path d="M40 8C46 5 51 7 54 12M54 12C49 15 43 14 40 8"/></g><circle cx="16" cy="16" r="2.4" fill="#b5313c"/><circle cx="44" cy="42" r="1.7" fill="#b5313c"/></g></pattern><pattern id="nyF2" width="58" height="56" patternUnits="userSpaceOnUse" patternTransform="matrix(.8 -.22 0 1 0 0)"><g opacity="0.4"><g fill="#f3d38b"><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(0 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(45 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(90 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(135 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(180 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(225 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(270 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(315 16 16)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(0 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(60 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(120 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(180 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(240 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(300 44 42)"/></g><g fill="none" stroke="#f3d38b" stroke-width="1.2" stroke-linecap="round"><path d="M26 23C34 26 38 31 40 36M4 40C10 36 16 37 20 42M20 42C17 46 11 46 4 40"/><path d="M40 8C46 5 51 7 54 12M54 12C49 15 43 14 40 8"/></g><circle cx="16" cy="16" r="2.4" fill="#f3d38b"/><circle cx="44" cy="42" r="1.7" fill="#f3d38b"/></g></pattern><pattern id="nyF3" width="58" height="56" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .17 -.95 .3 0 0)"><g opacity="0.6"><g fill="#c08a35"><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(0 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(45 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(90 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(135 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(180 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(225 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(270 16 16)"/><ellipse cx="16" cy="9" rx="2.5" ry="4.3" transform="rotate(315 16 16)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(0 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(60 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(120 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(180 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(240 44 42)"/><ellipse cx="44" cy="37.4" rx="1.7" ry="2.9" transform="rotate(300 44 42)"/></g><g fill="none" stroke="#c08a35" stroke-width="1.2" stroke-linecap="round"><path d="M26 23C34 26 38 31 40 36M4 40C10 36 16 37 20 42M20 42C17 46 11 46 4 40"/><path d="M40 8C46 5 51 7 54 12M54 12C49 15 43 14 40 8"/></g><circle cx="16" cy="16" r="2.4" fill="#b5313c"/><circle cx="44" cy="42" r="1.7" fill="#b5313c"/></g></pattern><clipPath id="nyC1"><path d="M122 214 330 246 480 208 466 360 330 410 136 368Z"/></clipPath><clipPath id="nyC2"><path d="M104 178 270 146 498 170 495 213 330 256 107 222Z"/></clipPath></defs>
      <ellipse cx="312" cy="386" rx="225" ry="34" fill="url(#nySh)"/>
      <path d="M122 214 275 188 480 208 330 246Z" fill="#ffe9a8"/>
      <path d="M122 214 330 246V410L136 368Z" fill="url(#nyI1)"/><path d="M122 214 330 246V410L136 368Z" fill="url(#nyF1)"/>
      <path d="M330 246 480 208 466 360 330 410Z" fill="url(#nyI2)"/><path d="M330 246 480 208 466 360 330 410Z" fill="url(#nyF2)"/>
      <path d="M200 226 254 234 257 394 210 384Z" fill="url(#nyW1)"/><path d="M203 226 213 385M251 234 254 393" stroke="url(#nyAu)" stroke-width="3" fill="none"/><path d="M203 226h.1L213 385M251 234h.1L254 393" stroke="#e9bd62" stroke-width="2.6" fill="none"/>
      <path d="M386 232 426 222 419 377 383 390Z" fill="url(#nyW2)"/><path d="M389 231 386 389M423 223 416 378" stroke="#c18a35" stroke-width="2.4" fill="none"/>
      <path d="M122 214 330 246 480 208 478 232 330 276 124 240Z" fill="#2a0a05" opacity=".3"/>
      <path d="M136 368 330 410 466 360" fill="none" stroke="#e9bd62" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M330 250V408" stroke="#fffaf0" stroke-opacity=".85" stroke-width="2.4"/>
      <g transform="matrix(1 .17 0 1 230 316)"><circle r="42" cy="3" fill="#2a0a05" opacity=".35"/><circle r="41" fill="url(#nyAu)"/><circle r="36" fill="#fffdf7"/><circle r="32.5" fill="none" stroke="#d9a13c" stroke-width="1"/><image href="/logo-mark.webp" x="-27" y="-16" width="54" height="30"/></g>
      <g clip-path="url(#nyC1)"><path class="sheen" d="M-60 180H10L-50 430H-120Z" fill="url(#nySn)"/></g>
      <ellipse class="rim" cx="303" cy="224" rx="214" ry="40" fill="url(#nyGl)"/>
    </svg>
    <svg class="lid" viewBox="0 0 600 420">
      <path d="M104 178 270 146 498 170 330 208Z" fill="url(#nyI3)"/><path d="M104 178 270 146 498 170 330 208Z" fill="url(#nyF3)"/>
      <path d="M104 178 330 208V256L107 222Z" fill="url(#nyI1)"/><path d="M330 208 498 170 495 213 330 256Z" fill="url(#nyI2)"/>
      <path d="M190 189 246 197 408 159 358 155Z" fill="url(#nyW1)"/><path d="M390 195 432 185 212 157 168 166Z" fill="url(#nyW1)"/>
      <path d="M190 189 246 197V243L191 235Z" fill="url(#nyW1)"/><path d="M193 190V235M243 197V243" stroke="#e9bd62" stroke-width="2.6"/>
      <path d="M390 195 432 185 430 230 389 241Z" fill="url(#nyW2)"/><path d="M392 195V240M429 186 427 231" stroke="#c18a35" stroke-width="2.2"/>
      <path d="M104 178 330 208 498 170" fill="none" stroke="#fff6d2" stroke-width="2.6"/><path d="M104 178 270 146 498 170" fill="none" stroke="#e9bd62" stroke-width="1.6"/>
      <path d="M107 220 330 254 495 211" fill="none" stroke="#e9bd62" stroke-width="4.5" stroke-linejoin="round"/>
      <g clip-path="url(#nyC2)"><path class="sheen" d="M-60 130H10L-50 380H-120Z" fill="url(#nySn)"/></g>
      <ellipse cx="301" cy="180" rx="150" ry="26" fill="url(#nySh)" opacity=".6"/>
      <g><path d="M296 166C262 176 226 196 196 238L224 233 238 256C258 220 282 194 308 178Z" fill="url(#nyW3)" stroke="url(#nyAu)" stroke-width="2.4"/>
        <path d="M288 172C262 188 240 208 222 236" fill="none" stroke="#ff9aa6" stroke-opacity=".45" stroke-width="3"/>
        <path d="M300 160C292 96 244 40 214 54 190 68 232 132 298 166Z" fill="url(#nyW3)" stroke="url(#nyAu)" stroke-width="2.4"/>
        <path d="M296 154C284 108 250 70 230 74 216 82 246 128 296 158Z" fill="url(#nyW4)"/>
        <path d="M300 166C262 84 166 60 146 104 134 144 218 180 300 172Z" fill="url(#nyW3)" stroke="url(#nyAu)" stroke-width="2.6"/>
        <path d="M288 160C254 112 192 94 178 114 172 138 236 160 288 162Z" fill="url(#nyW4)"/>
        <path d="M292 168C246 172 184 160 160 128" fill="none" stroke="#ffb3bc" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>
        <path d="M284 157C250 122 206 96 174 98" fill="none" stroke="#ff8d9b" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
        <path d="M290 170C256 168 222 160 200 148M288 153C278 122 258 96 242 86" fill="none" stroke="#3c030c" stroke-opacity=".5" stroke-width="2"/></g>
      <g transform="matrix(-1 0 0 1 602 0)"><path d="M296 166C262 176 226 196 196 238L224 233 238 256C258 220 282 194 308 178Z" fill="url(#nyW3)" stroke="url(#nyAu)" stroke-width="2.4"/>
        <path d="M288 172C262 188 240 208 222 236" fill="none" stroke="#ff9aa6" stroke-opacity=".45" stroke-width="3"/>
        <path d="M300 160C292 96 244 40 214 54 190 68 232 132 298 166Z" fill="url(#nyW3)" stroke="url(#nyAu)" stroke-width="2.4"/>
        <path d="M296 154C284 108 250 70 230 74 216 82 246 128 296 158Z" fill="url(#nyW4)"/>
        <path d="M300 166C262 84 166 60 146 104 134 144 218 180 300 172Z" fill="url(#nyW3)" stroke="url(#nyAu)" stroke-width="2.6"/>
        <path d="M288 160C254 112 192 94 178 114 172 138 236 160 288 162Z" fill="url(#nyW4)"/>
        <path d="M292 168C246 172 184 160 160 128" fill="none" stroke="#ffb3bc" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>
        <path d="M284 157C250 122 206 96 174 98" fill="none" stroke="#ff8d9b" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
        <path d="M290 170C256 168 222 160 200 148M288 153C278 122 258 96 242 86" fill="none" stroke="#3c030c" stroke-opacity=".5" stroke-width="2"/></g>
      <path d="M279 146C292 138 311 138 323 146 329 158 329 174 322 186 310 192 292 192 280 186 273 174 273 158 279 146Z" fill="url(#nyW1)" stroke="url(#nyAu)" stroke-width="2.4"/>
      <path d="M288 146C284 158 284 172 288 186M313 146C317 158 317 172 313 186" fill="none" stroke="#3c030c" stroke-opacity=".45" stroke-width="2"/>
      <path class="tw" style="animation-delay:0s" d="M150 77Q150 92 165 92Q150 92 150 107Q150 92 135 92Q150 92 150 77Z" fill="#fffbe6"/><path class="tw" style="animation-delay:0.7s" d="M398 49Q398 60 409 60Q398 60 398 71Q398 60 387 60Q398 60 398 49Z" fill="#fffbe6"/><path class="tw" style="animation-delay:1.2s" d="M490 155Q490 168 503 168Q490 168 490 181Q490 168 477 168Q490 168 490 155Z" fill="#fffbe6"/><path class="tw" style="animation-delay:1.7s" d="M110 203Q110 212 119 212Q110 212 110 221Q110 212 101 212Q110 212 110 203Z" fill="#fffbe6"/>
    </svg>
  </div>
  <div class="flash"></div>
  <canvas></canvas>
  <div class="say before">Tap to unwrap 2027</div>
  <div class="say after">
    <h2>Happy New Year</h2>
    <p>May 2027 fill your home with guests, laughter and good food. With love from all of us at Divine Home India.</p>
  </div>
  <div class="acts">
    <button class="btn go">Enter the store<i></i></button>
    <button class="btn wa" type="button">Wish us on WhatsApp</button>
  </div>
  <div class="seal"><img alt="Divine Home India" src="/logo-mark.webp"></div>
  <button class="skip">Skip</button>
</div>`;
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
// Light effect on the whole site after the opening: a few drifting gold flecks, a small soft firework now and then
var nyAmbient=(function(){
  var cv=document.createElement('canvas');cv.id='amb';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var c=cv.getContext('2d'),W,H,D,fl=[],sp=[],raf=0,last=0,next=0,side=0;
  var GOLD=['#c98a1e','#e0a93a','#b9742a'],COL=['#e41e25','#d99a26','#0e7c7b','#2b3a8c','#b0157a'];
  function size(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,1.75);cv.width=W*D;cv.height=H*D;}
  function fleck(top){return{x:Math.random()*W,y:top?-12:Math.random()*H-H,s:2+Math.random()*2.6,v:.35+Math.random()*.45,a:Math.random()*6.3,w:.012+Math.random()*.02,c:GOLD[Math.random()*3|0]};}
  function pop(){
    side=1-side;var m=W<700,x=W*(side?.86+Math.random()*.08:.06+Math.random()*.08),y=H*(.18+Math.random()*.3),n=m?22:32,v=m?1.5:2.2,k=Math.random()*5|0;
    for(var i=0;i<n;i++){var a=i/n*6.283,q=i%2?1:.55;sp.push({x:x,y:y,vx:Math.cos(a)*v*q,vy:Math.sin(a)*v*q,l:1,c:COL[(k+i%2)%5]});}
  }
  function frame(now){
    raf=requestAnimationFrame(frame);var dt=Math.min((now-last)/16.7,2.4)||1,i,p;last=now;
    c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
    if(location.pathname.indexOf('/admin')===0)return; // staff panel stays clean
    for(i=0;i<fl.length;i++){
      p=fl[i];p.a+=p.w*dt;p.y+=p.v*dt;p.x+=Math.sin(p.a)*.3*dt;if(p.y>H+12)p=fl[i]=fleck(1);
      c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,.35+.65*Math.abs(Math.cos(p.a*1.7)));
      c.globalAlpha=.6;c.fillStyle=p.c;c.fillRect(-p.s,-p.s,p.s*2,p.s*2);c.restore();
    }
    if(now>next){pop();next=now+7000+Math.random()*4000;}
    c.lineCap='round';c.lineWidth=2;
    for(i=sp.length;i--;){
      p=sp[i];var f=Math.pow(.97,dt);p.vx*=f;p.vy=p.vy*f+.012*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=.011*dt;
      if(p.l<=0){sp.splice(i,1);continue;}
      c.globalAlpha=p.l*.65;c.strokeStyle=p.c;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*4,p.y-p.vy*4);c.stroke();
    }
    c.globalAlpha=1;
  }
  function start(){
    if(raf||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    size();fl=[];sp=[];for(var i=0,n=W<700?9:18;i<n;i++)fl.push(fleck(0));
    last=performance.now();next=last+2200;raf=requestAnimationFrame(frame);
  }
  addEventListener('resize',function(){if(raf)size();});
  return{start:start};
})();

function opening(){
  document.body.insertAdjacentHTML('beforeend',HTML);
  var root=document.getElementById('root'),html=document.documentElement;
  root.inert=true;html.style.overflow='hidden';
  var cover=document.getElementById('ny-cover');if(cover)cover.remove();
  var ny=document.getElementById('ny'),cv=ny.querySelector('canvas'),c=cv.getContext('2d');
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var COL=['#ff4a4f','#ffc857','#25c9c4','#6d83ff','#ff4fc0','#fff1c9'];
  var W,H,D,FS,NY,parts=[],rockets=[],sparks=[],phase='idle',t0=0,timers=[],raf=0,last=0,nextRocket=0,solid=0,ptr={x:-999,y:-999};

  function later(f,ms){timers.push(setTimeout(f,ms));}
  function size(){
    W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,1.75);
    cv.width=W*D;cv.height=H*D;
    FS=Math.min(W*.42,H*.37,360);NY=Math.max(FS*.5+(W<700?48:34),H*.215);
    ny.style.setProperty('--fs',FS+'px');ny.style.setProperty('--ny',NY+'px');
  }
  function font(k){return FS*k+'px "DM Serif Display",Georgia,serif';}
  function points(txt,n){
    var o=document.createElement('canvas');o.width=Math.ceil(W);o.height=Math.ceil(FS*1.3);
    var x=o.getContext('2d',{willReadFrequently:true});
    x.font=font(1);x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,o.height/2);
    var d=x.getImageData(0,0,o.width,o.height).data,p=[];
    for(var j=0;j<o.height;j+=2)for(var i=0;i<o.width;i+=2)if(d[(j*o.width+i)*4+3]>128)p.push([i,j-o.height/2+NY]);
    var out=[];for(var k=0;k<n;k++)out.push(p.length?p[Math.random()*p.length|0]:[W/2,NY]);
    return out;
  }
  function aim(txt){points(txt,parts.length).forEach(function(q,i){parts[i].tx=q[0];parts[i].ty=q[1];});}
  function make(){
    var n=W<700?1500:3000;parts=[];
    for(var i=0;i<n;i++)parts.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,tx:0,ty:0,s:.7+Math.random()*1.5,p:Math.random()*6.3,k:.6+Math.random()*.8,c:Math.random()<.82?(Math.random()<.5?'#ffd479':'#fff0c4'):COL[Math.random()*5|0]});
  }
  // Bursts come out in the shapes of the trays: round, square, oval, and a plain peony
  function burst(x,y,big){
    var col=COL[Math.random()*COL.length|0],col2=COL[Math.random()*COL.length|0],kind=Math.random()*4|0,n=(W<700?54:84)*(big?1.5:1),v=(W<700?4.2:6)*(big?1.35:1);
    for(var i=0;i<n;i++){
      var a=i/n*6.283,r=1,ux=Math.cos(a),uy=Math.sin(a);
      if(kind===0)r=i%3?1:.55;
      if(kind===1){r=.8/Math.pow(Math.pow(Math.abs(ux),6)+Math.pow(Math.abs(uy),6),1/6);if(i%3===0)r*=.6;}
      if(kind===2){uy*=.55;r=i%3?1.2:.7;}
      if(kind===3)r=.25+Math.random();
      sparks.push({x:x,y:y,vx:ux*r*v,vy:uy*r*v,l:1,d:.010+Math.random()*.007,c:i%3?col:col2});
    }
    if(sparks.length>1400)sparks.splice(0,sparks.length-1400);
  }
  function rocket(x,y){rockets.push({x:x+(Math.random()-.5)*90,y:H+10,tx:x,ty:y,n:0});}

  function frame(now){
    raf=requestAnimationFrame(frame);
    var dt=Math.min((now-last)/16.7,2.4)||1;last=now;
    c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
    var i,p;
    if(phase==='show'){
      solid=Math.min(1,solid+.012*dt);
      if(now>nextRocket){rocket(W*(.08+Math.random()*.84),H*(.08+Math.random()*.36));nextRocket=now+260+Math.random()*480;}
    }
    c.globalCompositeOperation='lighter';c.lineCap='round';
    for(i=rockets.length;i--;){
      p=rockets[i];var ox=p.x,oy=p.y;p.n+=.026*dt;
      p.x+=(p.tx-p.x)*.07*dt;p.y+=(p.ty-p.y)*.07*dt;
      c.strokeStyle='#ffe3a3';c.lineWidth=2.2;c.globalAlpha=.9;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(ox-(p.x-ox)*2,oy-(p.y-oy)*2);c.stroke();
      if(p.n>=1||Math.abs(p.y-p.ty)<14){burst(p.x,p.y);rockets.splice(i,1);}
    }
    c.lineWidth=W<700?2.2:3;
    for(i=sparks.length;i--;){
      p=sparks[i];var f=Math.pow(.966,dt);p.vx*=f;p.vy=p.vy*f+.045*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=p.d*dt;
      if(p.l<=0){sparks.splice(i,1);continue;}
      c.globalAlpha=p.l<.35&&Math.random()<.4?.15:Math.min(1,p.l*1.3);
      c.strokeStyle=p.c;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*3.2,p.y-p.vy*3.2-.1);c.stroke();
    }
    // solid gold numerals fade in under the glitter so 2027 stays easy to read
    if(solid>0){
      c.globalCompositeOperation='source-over';c.globalAlpha=solid;
      var g=c.createLinearGradient(0,NY-FS*.4,0,NY+FS*.4),s=(now/2600)%1;
      g.addColorStop(0,'#fff3cf');g.addColorStop(.45,'#f0b84f');g.addColorStop(.55,'#b9742a');g.addColorStop(1,'#ffdf97');
      c.font=font(1);c.textAlign='center';c.textBaseline='middle';
      c.shadowColor='#ffb02e';c.shadowBlur=26*D;c.fillStyle=g;c.fillText('2027',W/2,NY);c.shadowBlur=0;
      var sx=W*(-.3+s*1.6),h=c.createLinearGradient(sx-90,0,sx+90,40);
      h.addColorStop(0,'rgba(255,255,255,0)');h.addColorStop(.5,'rgba(255,255,255,.85)');h.addColorStop(1,'rgba(255,255,255,0)');
      c.fillStyle=h;c.fillText('2027',W/2,NY);
      c.globalCompositeOperation='lighter';
    }
    var k=phase==='suck'?.016:phase==='show'?.012:.02,dmp=Math.pow(phase==='suck'?.9:.88,dt);
    for(i=0;i<parts.length;i++){
      p=parts[i];
      p.vx+=(p.tx-p.x)*k*p.k*dt;p.vy+=(p.ty-p.y)*k*p.k*dt;
      if(phase==='suck'){p.vx+=(p.ty-p.y)*.012*dt;}
      else{var dx=p.x-ptr.x,dy=p.y-ptr.y,q=dx*dx+dy*dy;if(q<8100){q=Math.sqrt(q)||1;p.vx+=dx/q*(90-q)*.05*dt;p.vy+=dy/q*(90-q)*.05*dt;}}
      p.vx*=dmp;p.vy*=dmp;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(phase==='suck'&&p.y>H*.5)continue;
      c.globalAlpha=.55+.45*Math.sin(now/260+p.p);c.fillStyle=p.c;
      var z=p.s*(phase==='wait'?1.05:1);c.fillRect(p.x-z,p.y-z,z*2,z*2);
    }
    c.globalAlpha=1;
  }

  function lift(){
    if(phase!=='wait')return;
    phase='suck';ny.classList.add('shake');
    parts.forEach(function(p){p.tx=W/2+(Math.random()-.5)*W*.1;p.ty=H*.64;});
    later(function(){
      phase='show';ny.classList.remove('shake');ny.classList.add('lit');aim('2027');
      parts.forEach(function(p){var a=-1.57+(Math.random()-.5)*1.9,v=14+Math.random()*34;p.x=W/2;p.y=H*.64;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v;});
      burst(W*.5,H*.3,1);later(function(){burst(W*.2,H*.24,1);burst(W*.8,H*.24,1);},260);
      nextRocket=performance.now()+700;
    },1150);
    later(function(){ny.classList.add('done');ny.focus({preventScroll:true});auto();},2700);
  }
  var autoT;function auto(){clearTimeout(autoT);autoT=setTimeout(enter,12000);}
  function enter(){
    if(phase==='idle')return;phase='idle';clearTimeout(autoT);timers.forEach(clearTimeout);timers=[];
    root.inert=false;html.style.overflow='';
    ny.classList.add('open');nyAmbient.start();
    setTimeout(function(){ny.remove();cancelAnimationFrame(raf);},calm?0:1350);
  }
  function start(){
    cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];clearTimeout(autoT);
    ny.className='';rockets=[];sparks=[];solid=0;size();
    if(calm){phase='show';parts=[];solid=1;ny.classList.add('lit','done');
      c.setTransform(D,0,0,D,0,0);c.font=font(1);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f0b84f';c.fillText('2027',W/2,NY);return;}
    make();aim('2026');phase='wait';last=performance.now();raf=requestAnimationFrame(frame);
    later(lift,4200);
  }

  ny.addEventListener('pointermove',function(e){ptr.x=e.clientX;ptr.y=e.clientY;});
  ny.addEventListener('pointerleave',function(){ptr.x=ptr.y=-999;});
  ny.addEventListener('pointerdown',function(e){
    if(e.target.closest('button,a'))return;
    if(phase==='wait')lift();
    else if(phase==='show'&&!calm){burst(e.clientX,e.clientY,1);if(ny.classList.contains('done')){ny.classList.add('hold');clearTimeout(autoT);}}
  });
  ny.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')ptr.x=ptr.y=-999;});
  ny.querySelector('.go').onclick=enter;ny.querySelector('.skip').onclick=enter;
  ny.querySelector('.wa').onclick=function(){ny.classList.add('hold');clearTimeout(autoT);
    // a button, not a link: analytics.js counts wa.me links as Meta Contact leads and a greeting is not a lead
    window.open('https://wa.me/918459495594?text='+encodeURIComponent('Happy New Year 2027, Divine Home India!'),'_blank','noopener');};
  addEventListener('keydown',function(e){if(e.key==='Escape'&&ny.isConnected)enter();});
  addEventListener('resize',function(){if(!ny.isConnected)return;size();if(!calm)aim(phase==='show'?'2027':'2026');});

  var go=false;function boot(){if(!go){go=true;start();}}
  document.fonts.load('80px "DM Serif Display"','2067').then(boot,boot);setTimeout(boot,1500);
}

if(window.__dhiNY){
  var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=DM+Serif+Display&text=0267&display=swap';
  f.onload=f.onerror=function(){
    if(opening.done)return;
    if(!document.getElementById('root')){setTimeout(f.onload,50);return;}
    opening.done=1;opening();
  };
  setTimeout(f.onload,1200);document.head.appendChild(f);
}else setTimeout(nyAmbient.start,location.pathname==='/'?4000:1200);
})();

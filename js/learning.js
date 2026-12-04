@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@400;500;600;700;800&family=Noto+Serif+Tamil:wght@400;500;600;700&display=swap');

:root{
 --bg:#101311;--bg2:#151a17;--panel:#1a211d;--panel2:#202923;
 --gold:#b49a68;--gold2:#d7c39b;--text:#e9e9df;--muted:#a0aaa0;
 --line:rgba(215,195,155,.17);--green:#8eaa91;--red:#bc7770;
 --sans:'DM Sans','Noto Sans Tamil',sans-serif;
 --tamil:'Noto Sans Tamil',sans-serif;
 --serif:'Noto Serif Tamil',serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{margin:0;background:var(--bg);color:var(--text);font-family:var(--tamil);line-height:1.9}
button,input,select,textarea{font:inherit}
button{cursor:pointer}
a{color:inherit}
header{position:sticky;top:0;z-index:50;background:rgba(16,19,17,.96);border-bottom:1px solid var(--line);padding:13px 4%;backdrop-filter:blur(18px)}
.header-inner{display:flex;align-items:center;justify-content:space-between;gap:15px}
.brand{color:var(--gold2);font-family:var(--sans);font-size:20px;font-weight:800;letter-spacing:3px}
.brand small{display:block;font:11px var(--tamil);letter-spacing:.5px;color:var(--muted)}
.header-progress{font-size:11px;color:var(--gold2)}
.header-actions{display:flex;align-items:center;gap:10px}
.header-exam{padding:8px 13px;border:1px solid var(--line);background:transparent;color:var(--gold2);font-size:11px}
.mobile-menu{display:none;background:transparent;border:1px solid var(--line);color:var(--gold2);padding:7px 12px}
.layout{display:grid;grid-template-columns:290px minmax(0,1fr);min-height:calc(100vh - 70px)}
aside{background:#151a17;border-right:1px solid var(--line);padding:23px 16px;position:sticky;top:68px;height:calc(100vh - 68px);overflow:auto}
.sidebar-title{color:var(--gold2);font:700 10px var(--sans);letter-spacing:2px;margin:0 0 15px}
.unit-button{width:100%;text-align:left;background:transparent;color:var(--text);border:1px solid transparent;padding:12px;border-radius:3px;margin-bottom:6px;transition:.2s;font-size:12px}
.unit-button:hover,.unit-button.active{background:var(--panel2);border-color:var(--line)}
.unit-button.active{color:var(--gold2)}
.unit-button small{display:block;color:var(--muted);font:9px var(--sans);letter-spacing:1px}
.unit-button .check{float:right;color:var(--green)}
.sidebar-divider{height:1px;background:var(--line);margin:18px 0}
.sidebar-action{width:100%;padding:11px 12px;text-align:left;background:#1a211d;border:1px solid var(--line);color:var(--gold2);font-size:12px;margin:5px 0}
main{padding:36px clamp(18px,4vw,58px);max-width:1350px;width:100%;margin:auto}
.hero{padding:35px;border:1px solid var(--line);border-radius:2px;background:linear-gradient(115deg,#202923,#151a17 75%);margin-bottom:30px;position:relative;overflow:hidden}
.hero:after{content:"தமிழ்";position:absolute;right:25px;bottom:-48px;font:700 130px var(--serif);color:rgba(215,195,155,.045);pointer-events:none}
.eyebrow,.unit-label{color:var(--gold);font:700 10px var(--sans);letter-spacing:2.2px;text-transform:uppercase}
h1{font-size:clamp(27px,4vw,43px);line-height:1.55;color:var(--gold2);margin:10px 0;font-weight:600}
.hero p{color:var(--muted);max-width:760px;font-size:13px}
.stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
.stat{background:rgba(0,0,0,.22);padding:10px 16px;border:1px solid var(--line);font-size:11px}
.stat strong{color:var(--gold2);font:600 20px var(--sans);display:block}
.section-heading{font-size:21px;color:var(--gold2);margin:27px 0 13px;font-weight:600}
.card{background:var(--panel);border:1px solid var(--line);padding:23px;border-radius:2px;margin-bottom:17px}
.unit-label{font-size:10px}
h2{color:var(--gold2);font-size:clamp(21px,3vw,29px);line-height:1.7;margin:8px 0;font-weight:600}
h3{color:var(--gold2);font-size:17px;margin:25px 0 9px;font-weight:600}
p{font-size:13px;line-height:2.05}
.muted{color:var(--muted)}
.lesson-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.lesson-card{background:var(--panel);border:1px solid var(--line);border-radius:2px;padding:18px;cursor:pointer;transition:.22s}
.lesson-card:hover{transform:translateY(-3px);border-color:var(--gold)}
.lesson-card strong{display:block;color:var(--gold2);font-size:13px;margin:6px 0}
.lesson-card small{color:var(--muted);font-size:10px}
.lesson-content{display:none}.lesson-content.active{display:block;animation:appear .3s}
@keyframes appear{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.lesson-body{font-size:13px;line-height:2.15;color:#d8ded5}
.lesson-body ul{padding-left:23px}.lesson-body li{margin-bottom:8px}
.info{padding:17px 20px;border-left:2px solid var(--gold);background:#202923;margin:22px 0}
.info strong{color:var(--gold2)}
table{width:100%;border-collapse:collapse;font-size:12px;margin:20px 0}
td,th{border:1px solid var(--line);padding:11px;text-align:left}
th{background:#202923;color:var(--gold2)}
.action{background:var(--gold2);color:#151a16;border:1px solid var(--gold2);border-radius:2px;padding:11px 19px;font-weight:700;font-size:12px;margin:8px 5px 8px 0}
.action:hover{background:#d5e5d3}
.action.secondary{background:transparent;color:var(--gold2);border:1px solid var(--line-strong,var(--line))}
.action:disabled{opacity:.4;cursor:not-allowed}
.quiz-question{padding:17px;background:#151a17;border:1px solid var(--line);border-radius:2px;margin:15px 0}
.option{display:block;width:100%;text-align:left;margin:9px 0;padding:11px;border:1px solid var(--line);background:var(--panel2);color:var(--text);border-radius:2px;font-size:12px}
.option.selected{border-color:var(--gold);background:#26352b}
.option.correct{border-color:var(--green)}.option.wrong{border-color:var(--red)}
.result{padding:17px;background:#202923;border:1px solid var(--line);margin:15px 0}
.progress-bar{height:6px;background:#303a32;overflow:hidden}
.progress-fill{height:100%;background:var(--gold);width:0;transition:.4s}
.footer{text-align:center;padding:30px;color:var(--muted);font-size:11px;border-top:1px solid var(--line);margin-top:45px}
.search{width:100%;padding:11px;background:#1a211d;border:1px solid var(--line);color:white;border-radius:2px;margin:12px 0;font-size:12px}
.back{color:var(--gold2);background:none;border:0;padding:10px 0;font-size:12px}
.mobile-menu{display:none}
.exam-tabs{display:flex;flex-wrap:wrap;gap:9px;margin:20px 0}
.exam-tab{padding:10px 16px;border:1px solid var(--line);background:var(--panel);color:var(--muted);font-size:12px}
.exam-tab.active{background:#26352b;border-color:var(--gold);color:var(--gold2)}
.exam-controls{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0}
.exam-controls label{display:block;color:var(--muted);font-size:11px}
.exam-controls select{display:block;width:100%;margin-top:7px;padding:11px;background:#151a17;border:1px solid var(--line);color:var(--text);font-size:12px}
.exam-question{padding:19px;background:#171e19;border:1px solid var(--line);margin:12px 0}
.exam-question h4{color:var(--gold2);font-size:14px;margin:0 0 10px}
.model-answer{display:none;margin-top:13px;padding:15px;background:#202923;border-left:2px solid var(--gold);color:#d9dfd5;font-size:12px;line-height:2.1}
.model-answer.show{display:block}
.exam-meta{color:var(--gold);font:10px var(--sans);letter-spacing:1.5px}
.answer-space{width:100%;min-height:100px;background:#101311;color:var(--text);border:1px solid var(--line);padding:12px;resize:vertical;margin-top:10px}
.long-answer{padding:23px;background:#171e19;border:1px solid var(--line);margin:16px 0}
.long-answer h4{color:var(--gold2);font-size:16px;margin:10px 0}
.long-answer p{color:#d4dbd2}
.exam-status{padding:12px 15px;background:#202923;border:1px solid var(--line);color:var(--muted);font-size:11px;margin:15px 0}
@media(max-width:900px){.layout{grid-template-columns:1fr}aside{position:fixed;left:-310px;top:66px;width:290px;height:calc(100vh - 66px);z-index:40;transition:.3s}aside.open{left:0}.mobile-menu{display:block}.lesson-list{grid-template-columns:1fr}main{padding:23px 17px}}
@media(max-width:560px){header{padding:11px 4%}.brand{font-size:16px}.header-progress{font-size:9px}.header-exam{font-size:10px;padding:7px}.hero{padding:22px}.stats{gap:7px}.stat{padding:9px 11px}.exam-controls{grid-template-columns:1fr}.card{padding:17px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}}



/* =========================================================
   GURUKULAM — ANCIENT TAMIL ROYAL HERITAGE THEME
   Unified visual language shared with the homepage
   ========================================================= */
:root{
 --bg:#101311;--bg2:#151a17;--panel:#1a211d;--panel2:#202923;
 --gold:#b49a68;--gold2:#d7c39b;--gold-dark:#8eaa91;
 --copper:#8eaa91;--copper-light:#b49a68;
 --text:#e9e9df;--muted:#a0aaa0;--stone:#778178;
 --line:rgba(215,195,155,.17);--line-strong:rgba(180,154,104,.48);
 --green:#8eaa91;--red:#bc7770;
 --sans:'DM Sans','Noto Sans Tamil',sans-serif;
 --tamil:'Noto Serif Tamil','Noto Sans Tamil',serif;
 --serif:'Noto Serif Tamil',serif;
 --shadow:0 24px 70px rgba(0,0,0,.38);
}
html{scroll-padding-top:100px;background:var(--bg)}
body{background:radial-gradient(ellipse at 78% 4%,rgba(113,141,117,.12),transparent 32%),radial-gradient(ellipse at 4% 42%,rgba(215,195,155,.055),transparent 28%),var(--bg);color:var(--text);font-family:var(--tamil);line-height:2}
body:before{content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:.13;background-image:linear-gradient(rgba(196,221,197,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(196,221,197,.025) 1px,transparent 1px);background-size:42px 42px}
header{background:rgba(16,19,17,.96);border-bottom:1px solid var(--line);box-shadow:0 8px 35px rgba(0,0,0,.22)}
.brand{color:var(--gold2);letter-spacing:4px;text-shadow:0 0 24px rgba(215,195,155,.16)}
.brand small{color:var(--muted);font-family:var(--tamil)}
.header-progress{color:var(--gold2)}
.header-exam,.mobile-menu{border:1px solid var(--line-strong);color:var(--gold2);background:rgba(215,195,155,.055);transition:.25s}
.header-exam:hover,.mobile-menu:hover{background:rgba(215,195,155,.15);border-color:var(--gold2)}
.layout{grid-template-columns:292px minmax(0,1fr)}
aside{background:linear-gradient(180deg,#171e19,#101311);border-right:1px solid var(--line);box-shadow:12px 0 35px rgba(0,0,0,.12)}
.sidebar-title,.unit-label,.eyebrow{color:var(--gold);letter-spacing:2.2px}
.unit-button{border-radius:3px;border-color:transparent;line-height:1.8}
.unit-button:hover,.unit-button.active{background:linear-gradient(100deg,rgba(215,195,155,.13),rgba(113,141,117,.07));border-color:var(--line-strong);color:var(--gold2)}
.unit-button small{color:var(--copper-light)}
.sidebar-action{background:linear-gradient(100deg,#202923,#151a17);border-color:var(--line);color:var(--gold2);border-radius:2px}
.sidebar-action:hover{border-color:var(--gold);background:#26352b}
main{max-width:1450px}
.hero{border:1px solid var(--line-strong);border-radius:3px;background:radial-gradient(circle at 88% 16%,rgba(215,195,155,.13),transparent 26%),linear-gradient(120deg,#202923,#151a17 66%,#202923);box-shadow:var(--shadow);padding:clamp(25px,4vw,48px)}
.hero:after{content:"தமிழ்";font-family:var(--serif);font-size:clamp(110px,17vw,220px);right:2%;bottom:-.55em;color:rgba(196,221,197,.055);text-shadow:0 0 50px rgba(215,195,155,.08)}
.hero:before{content:"✧  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  ✧";display:block;color:rgba(215,195,155,.45);font:11px var(--sans);letter-spacing:3px;margin-bottom:16px}
h1,h2,h3,h4{font-family:var(--serif);color:var(--gold2);font-weight:600}
h1{line-height:1.55;text-shadow:0 5px 25px rgba(0,0,0,.25)}
.section-heading{border-bottom:1px solid var(--line);padding-bottom:12px}
.card,.lesson-card,.exam-question,.long-answer{background:linear-gradient(145deg,rgba(44,28,17,.96),rgba(29,18,11,.98));border:1px solid var(--line);border-radius:3px;box-shadow:0 12px 32px rgba(0,0,0,.14)}
.card{padding:clamp(18px,2.5vw,30px)}
.lesson-card{position:relative;overflow:hidden;min-height:125px}
.lesson-card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(var(--gold2),var(--copper));opacity:.7}
.lesson-card:hover{transform:translateY(-4px);border-color:var(--gold-dark);box-shadow:0 16px 35px rgba(0,0,0,.25)}
.lesson-card strong{font-family:var(--serif);font-size:15px;line-height:1.9}
.lesson-card small{letter-spacing:.7px}
.stat{background:rgba(0,0,0,.22);border:1px solid var(--line);border-radius:2px}
.stat strong{color:var(--gold2)}
.progress-bar{height:7px;background:#202923;border:1px solid rgba(215,195,155,.12);border-radius:10px}
.progress-fill{background:linear-gradient(90deg,var(--copper),var(--gold),var(--gold2));box-shadow:0 0 14px rgba(215,195,155,.28);border-radius:10px}
.action{background:linear-gradient(135deg,var(--gold2),var(--gold));border:1px solid var(--gold2);color:#101311;border-radius:2px;box-shadow:0 5px 18px rgba(215,195,155,.12)}
.action:hover{filter:brightness(1.08);transform:translateY(-1px)}
.action.secondary{background:transparent;color:var(--gold2);border-color:var(--line-strong);box-shadow:none}
.search,.exam-controls select,.answer-space{background:#151a17;border:1px solid var(--line);color:var(--text);border-radius:2px}
.search:focus,.exam-controls select:focus,.answer-space:focus{outline:1px solid var(--gold);border-color:var(--gold)}
.info{background:linear-gradient(100deg,rgba(215,195,155,.10),rgba(113,141,117,.06));border-left:3px solid var(--gold);border-top:1px solid rgba(215,195,155,.12);border-bottom:1px solid rgba(215,195,155,.12);padding:19px 22px}
.info strong{color:var(--gold2);font-family:var(--serif)}
.lesson-body{font-size:14px;line-height:2.25;color:#e9e9df}
.lesson-body p{font-size:14px;line-height:2.25;color:#e9e9df;margin:10px 0 17px}
.lesson-body h3{font-size:19px;margin:34px 0 12px;padding-bottom:9px;border-bottom:1px solid var(--line);position:relative}
.lesson-body h3:before{content:"◆";font:10px var(--sans);color:var(--copper-light);margin-right:11px;vertical-align:middle}
.lesson-body ul{padding-left:25px}.lesson-body li{padding-left:5px;margin:9px 0;color:#e9e9df}
.lesson-body li::marker{color:var(--gold)}
.lesson-section{position:relative;margin:20px 0 24px;padding:22px 24px 20px;border:1px solid rgba(215,195,155,.17);border-radius:3px;background:linear-gradient(135deg,rgba(37,23,14,.8),rgba(24,15,9,.72));}
.lesson-section:after{content:"";position:absolute;right:13px;top:13px;width:25px;height:25px;border-top:1px solid rgba(215,195,155,.3);border-right:1px solid rgba(215,195,155,.3);pointer-events:none}
.lesson-section h4{margin:0 0 12px;color:var(--gold2);font-size:17px;line-height:1.8}
.lesson-section p{margin:0;color:#e9e9df}
.lesson-kicker{display:block;color:var(--copper-light);font:700 9px var(--sans);letter-spacing:2px;margin-bottom:8px}
.lesson-banner{position:relative;overflow:hidden;margin:18px 0 24px;padding:25px 28px;border:1px solid var(--line-strong);background:radial-gradient(circle at 92% 20%,rgba(215,195,155,.13),transparent 26%),linear-gradient(115deg,#1a211d,#151a17);box-shadow:var(--shadow)}
.lesson-banner:after{content:"ௐ";position:absolute;right:24px;bottom:-32px;font:110px var(--serif);color:rgba(196,221,197,.06)}
.lesson-banner h2{position:relative;z-index:1;margin:8px 0;font-size:clamp(23px,3vw,35px)}
.lesson-banner p{position:relative;z-index:1;color:var(--muted);max-width:800px}
.lesson-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:15px}
.lesson-meta span{padding:6px 10px;border:1px solid var(--line);color:var(--gold2);font:10px var(--sans);letter-spacing:.7px;background:rgba(0,0,0,.16)}
.lesson-outline{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px;margin:17px 0 25px}
.lesson-outline a{display:block;padding:10px 12px;border:1px solid var(--line);background:rgba(215,195,155,.045);color:var(--muted);font-size:11px;line-height:1.7;text-decoration:none}
.lesson-outline a:hover{color:var(--gold2);border-color:var(--gold-dark)}
.deep-study{margin:26px 0;padding:22px;border:1px solid var(--line);background:linear-gradient(145deg,rgba(113,141,117,.09),rgba(215,195,155,.045));}
.deep-study h4{font-size:16px;margin:0 0 10px}
.deep-study p{font-size:13px;color:#d7c39b}
.fact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:15px 0}
.fact-tile{padding:14px 16px;background:#171e19;border:1px solid var(--line);border-left:2px solid var(--copper-light);font-size:12px;color:#e9e9df;line-height:1.9}
.study-method{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:17px 0}
.study-method div{padding:15px;border:1px solid var(--line);background:rgba(0,0,0,.14)}
.study-method strong{display:block;color:var(--gold2);font-size:12px;margin-bottom:6px}
.study-method span{display:block;color:var(--muted);font-size:11px;line-height:1.8}
.quiz-question,.exam-question{background:#151a17;border:1px solid var(--line);padding:19px}
.option{background:#202923;border:1px solid var(--line);color:var(--text)}
.option:hover,.option.selected{border-color:var(--gold);background:#26352b}
.option.correct{border-color:var(--green)}.option.wrong{border-color:var(--red)}
.result{background:#202923;border:1px solid var(--line-strong)}
.exam-tab{background:#1a211d;border-color:var(--line);color:var(--muted)}
.exam-tab.active{background:#26352b;border-color:var(--gold);color:var(--gold2)}
.model-answer{background:#26352b;border-left-color:var(--gold);color:#e9e9df}
.exam-status{background:#1a211d;border-color:var(--line)}
.footer{border-top:1px solid var(--line);color:var(--muted)}
.footer:before{content:"✧  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  ✧";display:block;color:rgba(215,195,155,.4);font:10px var(--sans);letter-spacing:3px;margin-bottom:15px}
.back{color:var(--gold2)}
@media(max-width:900px){.layout{grid-template-columns:1fr}aside{background:#170f09}.study-method{grid-template-columns:1fr}}
@media(max-width:560px){.lesson-section{padding:17px}.lesson-banner{padding:20px}.lesson-outline{grid-template-columns:1fr}.hero:before{letter-spacing:1px;font-size:8px}}
@media(prefers-reduced-motion:reduce){.lesson-card:hover,.action:hover{transform:none}}


/* FINAL IDENTITY PASS — IMPERIAL FOREST / EMERALD & ANTIQUE GOLD */
.header-home{display:inline-flex;align-items:center;justify-content:center;padding:7px 12px;border:1px solid var(--line-strong);color:var(--gold2);text-decoration:none;font:600 10px var(--sans);letter-spacing:1px;background:rgba(180,154,104,.06);transition:.2s}
.header-home:hover{background:rgba(180,154,104,.14);border-color:var(--gold2)}
.hero{background:radial-gradient(circle at 88% 16%,rgba(180,154,104,.13),transparent 26%),linear-gradient(120deg,#202923 0%,#151a17 66%,#1a211d 100%)}
.card,.lesson-card,.exam-question,.long-answer{background:linear-gradient(145deg,#1a211d,#151a17);border-color:var(--line)}
.lesson-section{background:linear-gradient(135deg,rgba(32,41,35,.82),rgba(21,26,23,.76));border-color:var(--line)}
.lesson-banner{background:radial-gradient(circle at 92% 20%,rgba(180,154,104,.13),transparent 26%),linear-gradient(115deg,#202923,#151a17)}
.progress-bar{background:#202923;border-color:rgba(180,154,104,.16)}
.progress-fill{background:linear-gradient(90deg,#8eaa91,#b49a68,#d7c39b);box-shadow:0 0 14px rgba(180,154,104,.2)}
.action{background:linear-gradient(135deg,#d7c39b,#b49a68);border-color:#d7c39b;color:#101311;box-shadow:0 5px 18px rgba(180,154,104,.12)}
.action.secondary{background:transparent;color:var(--gold2);border-color:var(--line-strong)}
.info{background:linear-gradient(100deg,rgba(215,195,155,.10),rgba(180,154,104,.06));border-left-color:var(--gold)}
.fact-tile{background:#151a17;border-color:var(--line);border-left-color:var(--copper)}
.option{background:#202923;border-color:var(--line)}
.option:hover,.option.selected{border-color:var(--gold);background:#26352b}
.exam-tab.active{background:#26352b;border-color:var(--gold);color:var(--gold2)}
.model-answer{background:#202923;border-left-color:var(--gold);color:var(--text)}
.search,.exam-controls select,.answer-space{background:#151a17;border-color:var(--line);color:var(--text)}
@media(max-width:560px){.header-actions{gap:6px}.header-home{padding:6px 8px;font-size:9px}.header-progress{font-size:9px}.header-exam{padding:7px 8px;font-size:9px}}

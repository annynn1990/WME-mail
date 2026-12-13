export const PAGE = String.raw\`<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#1b211d">
<title>黃名帝國郵政總局・十二郵筒</title>
<style>
:root{color-scheme:dark;--ink:#e9dfc5;--muted:#a99d80;--gold:#d2ae63;--gold-hi:#f4df9c;--gold-deep:#79521c;--wood:#281c13;--paper:#eee4cc;--paper-ink:#403421;--line:rgba(213,180,111,.35)}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:#171c18;color:var(--ink);font-family:Georgia,"Noto Serif TC","PMingLiU",serif}
body{padding:28px 20px 40px;position:relative;isolation:isolate}
body:before{content:"";position:fixed;inset:0;z-index:-2;background:radial-gradient(ellipse at 50% 5%,#47503b 0,#222a22 35%,#121713 78%);pointer-events:none}
body:after{content:"";position:fixed;inset:0;z-index:-1;opacity:.16;pointer-events:none;background-image:repeating-linear-gradient(0deg,transparent 0 3px,#d8c18b 4px,transparent 5px),repeating-linear-gradient(90deg,transparent 0 5px,#000 6px,transparent 7px);mix-blend-mode:soft-light}
button,input,textarea,select{font:inherit}
button{color:inherit}
.shell{width:min(1240px,100%);margin:0 auto}
.masthead{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:2px 4px 23px;border-bottom:1px solid rgba(211,176,103,.25)}
.brand{display:flex;align-items:center;gap:13px}
.brand-mark{width:42px;height:42px;border:1px solid #bd9850;border-radius:50%;display:grid;place-items:center;color:#e8cb84;font-size:22px;background:radial-gradient(circle at 35% 30%,#66502a,#211c13 72%);box-shadow:0 0 0 3px #171b16,0 0 0 4px #92713a,inset 0 1px 5px #fff3}
.brand-name{font-size:12px;letter-spacing:.24em;color:#d9bf83}
.brand-en{font:9px/1.6 Arial,sans-serif;letter-spacing:.2em;color:#8d927c}
.masthead-right{display:flex;align-items:center;gap:18px;color:#9e9a83;font:10px Arial,sans-serif;letter-spacing:.16em}
.live-dot{display:inline-block;width:6px;height:6px;margin-right:7px;border-radius:50%;background:#9ab17c;box-shadow:0 0 8px #b3d18c}
.hero{display:flex;justify-content:space-between;align-items:end;gap:24px;padding:34px 4px 24px}
.kicker{font:10px Arial,sans-serif;letter-spacing:.28em;color:#bd9b59;margin-bottom:10px}
.hero h1{margin:0;font-size:clamp(27px,4vw,42px);font-weight:400;letter-spacing:.13em;color:#f1e4c5;text-shadow:0 2px 15px #0008}
.hero p{margin:9px 0 0;color:#aaa58d;font-size:13px;letter-spacing:.07em}
.hero-seal{flex:0 0 auto;min-width:130px;text-align:center;padding:12px 16px;border:1px solid rgba(210,174,99,.45);color:#d7ba78;background:linear-gradient(135deg,#25271d,#151b17);box-shadow:inset 0 0 0 3px #171c18, inset 0 0 0 4px rgba(210,174,99,.18)}
.hero-seal strong{display:block;font-size:20px;font-weight:400;letter-spacing:.12em}
.hero-seal span{display:block;margin-top:3px;font:8px Arial,sans-serif;letter-spacing:.2em;color:#9e8b60}
.cabinet{position:relative;padding:25px 26px 23px;border:2px solid #8d672a;border-radius:8px;background:linear-gradient(135deg,#291b10 0%,#5b3919 7%,#211910 14%,#402819 50%,#1b1711 90%,#67451f 100%);box-shadow:0 26px 65px #0009,0 4px 8px #000b,inset 0 1px 2px #f3db9a,inset 0 0 0 5px #17140f,inset 0 0 0 7px #9a7338,inset 0 0 30px #000}
.cabinet:before,.cabinet:after{content:"";position:absolute;top:10px;bottom:10px;width:8px;border-radius:3px;background:linear-gradient(90deg,#493016,#c79c4e 35%,#6d491e 66%,#21190f);box-shadow:0 0 5px #000}
.cabinet:before{left:8px}.cabinet:after{right:8px}
.cabinet-inner{position:relative;padding:20px 19px 17px;border:1px solid #6d532b;background:radial-gradient(ellipse at 50% 0%,#33372a 0,#1c211b 55%,#111610 100%);box-shadow:inset 0 3px 15px #000b,inset 0 0 0 3px #171b15}
.cabinet-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 3px 17px;margin-bottom:17px;border-bottom:1px solid rgba(209,174,99,.26)}
.cabinet-heading h2{margin:0;color:#e6d2a3;font-size:14px;font-weight:400;letter-spacing:.2em}
.cabinet-heading small{font:9px Arial,sans-serif;letter-spacing:.15em;color:#8e8d77}
.box-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}
.box{min-width:0;position:relative;padding:0;border:1px solid #927039;border-radius:4px;background:linear-gradient(135deg,#b99045,#583b17 8%,#d7b568 14%,#7d571f 60%,#3d2b13 100%);box-shadow:0 5px 9px #0009,inset 0 1px 2px #fff8;cursor:pointer;transition:transform .2s,filter .2s,box-shadow .2s;text-align:left}
.box:hover{transform:translateY(-3px);filter:brightness(1.13);box-shadow:0 10px 17px #000b,inset 0 1px 2px #fff9}
.box:focus-visible{outline:2px solid #f2d58e;outline-offset:4px}
.box-inner{position:relative;min-height:198px;margin:5px;padding:12px 11px 11px;border:1px solid #4f3a19;background:linear-gradient(145deg,#c59a48 0%,#926b2c 22%,#b98c3d 45%,#78531d 100%);box-shadow:inset 0 1px 4px #fff9,inset 0 -8px 14px #3d270d99,0 1px 1px #fff5;color:#34240e;overflow:hidden}
.box-inner:before{content:"";position:absolute;inset:4px;border:1px solid #fff4;pointer-events:none}
.box-inner:after{content:"";position:absolute;left:0;right:0;top:0;height:38%;background:linear-gradient(165deg,#fff4,transparent 65%);pointer-events:none}
.box-topline{position:relative;z-index:1;display:flex;justify-content:space-between;gap:4px;font:8px Arial,sans-serif;letter-spacing:.11em;color:#473518}
.box-door{position:relative;height:95px;margin:12px 3px 9px;border:1px solid #654615;background:linear-gradient(120deg,#9b7029,#d3ad5e 18%,#8a5f1f 48%,#d2aa57 80%,#77501b);box-shadow:inset 0 1px 5px #fff6,inset 0 -8px 12px #3c270d88,0 3px 5px #3b260d99;transform-origin:left center;transition:transform .85s cubic-bezier(.2,.72,.25,1),filter .7s}
.box-door:before{content:"";position:absolute;left:9px;top:10px;bottom:10px;width:4px;background:linear-gradient(90deg,#503813,#e5c77c,#76501c);box-shadow:0 0 2px #3b270d}
.box-door:after{content:"";position:absolute;inset:5px 7px 5px 17px;border:1px solid #f5df9c55;box-shadow:inset 0 0 12px #41290955}
.mail-slot{position:absolute;left:50%;top:28px;transform:translateX(-50%);width:65%;height:9px;border:1px solid #745018;border-radius:2px;background:linear-gradient(#090b08,#3c3321 45%,#080a07);box-shadow:inset 0 2px 3px #000,0 1px 1px #fff6}
.slot-lip{position:absolute;left:50%;top:25px;transform:translateX(-50%);width:69%;height:2px;background:#f2d58e88}
.keyhole{position:absolute;right:17px;bottom:17px;width:14px;height:14px;border-radius:50%;border:2px solid #604515;background:radial-gradient(circle at 35% 28%,#ebd08a,#80591c 72%);box-shadow:0 1px 3px #392307}
.keyhole:after{content:"";position:absolute;left:4px;top:5px;width:3px;height:7px;border-radius:2px;background:#211809}
.hinge{position:absolute;right:3px;top:14px;width:4px;height:16px;background:linear-gradient(90deg,#5b3c14,#f0d17d,#654718);box-shadow:0 37px 0 #966b26}
.nameplate{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;gap:8px;min-height:25px;padding:4px 8px;border:1px solid #75521b;background:linear-gradient(#f2d992,#b58b3d 55%,#e8c676);box-shadow:inset 0 1px #fff9,0 1px 2px #3d270d;font-size:13px;letter-spacing:.13em;color:#39280f}
.nameplate b{font-size:15px;font-weight:500}
.box-foot{display:flex;align-items:center;justify-content:space-between;margin-top:9px;padding-top:7px;border-top:1px solid #5a401d80;font:8px Arial,sans-serif;letter-spacing:.1em;color:#4b3517}
.status-mark{display:inline-flex;align-items:center;gap:5px}
.status-mark i{width:5px;height:5px;border-radius:50%;background:#6c4c1b;box-shadow:0 0 2px #fff6}
.box.is-open .box-door{transform:perspective(360px) rotateY(-72deg);filter:brightness(.72)}
.box.is-open .status-mark i{background:#5f7e42;box-shadow:0 0 7px #a1c87c}
.cabinet-bottom{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:17px 2px 0;margin-top:18px;border-top:1px solid rgba(218,186,117,.3)}
.bottom-note{font:9px/1.7 Arial,sans-serif;letter-spacing:.15em;color:#c5b37e}
.deposit-btn{display:inline-flex;align-items:center;gap:10px;padding:11px 18px;border:1px solid #c7a15b;background:linear-gradient(135deg,#e3c986,#95703b);box-shadow:inset 0 1px 1px #fff9,0 3px 8px #0007;color:#2a2113;font-size:13px;letter-spacing:.12em;cursor:pointer;transition:filter .2s,transform .2s}
.deposit-btn:hover{filter:brightness(1.13);transform:translateY(-1px)}
.deposit-icon{font-size:18px}
.footer{display:flex;justify-content:space-between;gap:14px;padding:19px 4px;color:#777e6b;font:9px Arial,sans-serif;letter-spacing:.14em}
.footer span:last-child{text-align:right}
.overlay{display:none;position:fixed;inset:0;z-index:20;align-items:center;justify-content:center;padding:20px;background:rgba(5,8,6,.83);backdrop-filter:blur(8px);overflow:auto}
.overlay.show{display:flex;animation:veil-in .22s ease}
@keyframes veil-in{from{opacity:0}to{opacity:1}}
.dialog{width:min(720px,100%);max-height:min(90vh,900px);overflow:auto;position:relative;padding:29px;background:linear-gradient(135deg,#f4ecd9,#e5d7b9 56%,#efe4cd);border:1px solid #c2a978;box-shadow:0 28px 90px #000b,inset 0 0 0 5px #f8f1df,inset 0 0 0 6px #b49a6c;color:var(--paper-ink)}
.dialog:before{content:"";position:absolute;inset:13px;border:1px solid #b7a27d;pointer-events:none}
.dialog-content{position:relative;z-index:1}
.dialog-top{display:flex;align-items:start;justify-content:space-between;gap:15px;padding-bottom:14px;border-bottom:1px solid #c9b995}
.dialog-kicker{font:9px Arial,sans-serif;letter-spacing:.23em;color:#96784a}
.dialog h2{margin:7px 0 0;font-size:25px;font-weight:400;letter-spacing:.11em;color:#43331e}
.close{width:34px;height:34px;border:1px solid #bba77f;background:#f6efdf;color:#735c39;font-size:23px;line-height:1;cursor:pointer}
.close:hover{background:#e5d5b4}
.dialog-sub{margin:14px 0 18px;color:#807254;font-size:12px;line-height:1.8}
.field{margin:13px 0}
.field label{display:block;margin-bottom:6px;color:#796645;font-size:11px;letter-spacing:.08em}
.field input,.field textarea,.field select{width:100%;padding:12px 13px;border:1px solid #c6b58f;border-radius:0;background:#fffdf6;color:#3d3020;outline:none;font-size:14px;box-shadow:inset 0 1px 3px #68552a12}
.field input:focus,.field textarea:focus,.field select:focus{border-color:#9b7739;box-shadow:0 0 0 2px #c4a66a44}
.field textarea{min-height:150px;resize:vertical;line-height:1.8}
.field-row{display:grid;grid-template-columns:1fr 1fr;gap:13px}
.action{display:inline-flex;justify-content:center;align-items:center;gap:9px;min-height:43px;padding:11px 19px;border:1px solid #614522;background:linear-gradient(#9a7543,#5f4528);color:#fbefd0;letter-spacing:.1em;font-size:13px;cursor:pointer;box-shadow:inset 0 1px #fff5,0 2px 4px #66502d55}
.action:hover{filter:brightness(1.1)}.action:disabled{opacity:.55;cursor:wait}
.action.secondary{background:linear-gradient(#f8f1df,#d9c69e);color:#59452a;border-color:#a38b5f}
.actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}
.message{min-height:20px;margin-top:10px;color:#857654;font-size:12px;line-height:1.6}
.message.error{color:#9a3d32}.message.success{color:#426a42}
.key-stage{height:132px;margin:22px 0 9px;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1px solid #c3ae83;background:linear-gradient(115deg,#e4d9bf,#cbbb98 48%,#e8ddc4);box-shadow:inset 0 3px 12px #76603a2c}
.key-stage:before{content:"";position:absolute;inset:8px;border:1px solid #fff7}
.lock-face{position:absolute;left:calc(50% + 28px);width:57px;height:57px;border:5px solid #8b682c;border-radius:50%;background:radial-gradient(circle at 33% 27%,#f7e7b0 0,#b28a3e 47%,#62471d 76%);box-shadow:inset 0 3px 7px #644716,0 2px 4px #fff9,0 0 0 3px #d3bd91}
.lock-face:after{content:"";position:absolute;left:22px;top:13px;width:7px;height:26px;border-radius:5px;background:linear-gradient(90deg,#30210d,#090906,#5c441b)}
.key{position:absolute;left:calc(50% - 151px);top:53px;width:148px;height:29px;z-index:2;transform:translateX(var(--insert,0px)) rotate(var(--turn,0deg));transform-origin:100% 50%;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;filter:drop-shadow(0 3px 2px #61420f66)}
.key:active{cursor:grabbing}
.key-ring{position:absolute;left:0;top:0;width:29px;height:29px;border:6px solid #a77824;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 2px #f3d57f,0 1px 2px #63420e}
.key-shaft{position:absolute;left:26px;top:11px;width:119px;height:8px;border:1px solid #8b6017;background:linear-gradient(#f9e7a3,#b17c20 48%,#e8c45e);box-shadow:0 1px 2px #5c3c0d}
.key-shaft:after{content:"";position:absolute;right:13px;top:6px;width:8px;height:10px;background:#b48225;border-right:1px solid #754e13;border-bottom:1px solid #754e13}
.key.auto-turn{transition:transform .72s cubic-bezier(.18,.72,.24,1),filter .25s}
.key-stage.turning .lock-face{filter:brightness(1.15)}
.key-stage.unlocked .lock-face{box-shadow:inset 0 2px 5px #49340e,0 0 0 4px #d3ad52,0 0 16px #d2a743}
.key-help{text-align:center;color:#816e4d;font-size:11px;line-height:1.8}
.envelope-list{display:grid;gap:12px;margin-top:17px}
.envelope-card{display:grid;grid-template-columns:94px minmax(0,1fr) 62px;align-items:center;gap:16px;width:100%;padding:13px;border:1px solid #c9b893;background:linear-gradient(120deg,#fbf6e9,#e9ddc4);box-shadow:0 4px 10px #735a3020;text-align:left;color:#453720;cursor:pointer;transition:transform .18s,box-shadow .18s}
.envelope-card:hover{transform:translateY(-2px);box-shadow:0 8px 15px #735a3033}
.envelope-art{height:63px;position:relative;overflow:hidden;border:1px solid #c7b58e;background:linear-gradient(140deg,#fffdf5,#e7d8b7);box-shadow:inset 0 1px 3px #fff}
.envelope-art:before,.envelope-art:after{content:"";position:absolute;bottom:-22px;width:78px;height:78px;border:1px solid #c5b28b;transform:rotate(45deg)}
.envelope-art:before{left:-31px}.envelope-art:after{right:-31px}
.envelope-seal{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);width:23px;height:23px;border-radius:50%;border:2px solid #8a2722;background:radial-gradient(circle at 30% 25%,#bf6250,#79241f 70%);box-shadow:0 1px 3px #42201a;color:#f0c99a;font-size:10px;display:grid;place-items:center}
.envelope-info{min-width:0}.envelope-subject{font-size:16px;color:#3e301d;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.envelope-meta{font-size:11px;color:#857453;line-height:1.7;overflow-wrap:anywhere}
.envelope-date{font:9px/1.6 Arial,sans-serif;color:#8c7a58;text-align:right}
.empty-state{padding:34px 20px;text-align:center;border:1px dashed #bead8b;background:#f6efdf;color:#776747}
.empty-seal{width:48px;height:48px;margin:0 auto 12px;border:1px solid #b69c69;border-radius:50%;display:grid;place-items:center;color:#9c7c41;font-size:22px}
.empty-state strong{display:block;font-size:16px;font-weight:400;letter-spacing:.08em}
.empty-state p{margin:8px 0 0;font-size:12px;color:#8a795b}
.letter-sheet{position:relative;margin:20px auto 0;padding:31px 34px;max-width:620px;min-height:380px;background:linear-gradient(145deg,#fffdf5,#f0e6cf);border:1px solid #cbb994;box-shadow:0 8px 20px #69512b25;color:#433521}
.letter-sheet:before{content:"";position:absolute;inset:10px;border:1px solid #d8c9a8;pointer-events:none}
.letter-watermark{position:absolute;right:35px;top:25px;width:64px;height:64px;border:2px solid #a78c59;border-radius:50%;opacity:.15;display:grid;place-items:center;font-size:33px}
.letter-head{position:relative;border-bottom:1px solid #c9b892;padding-bottom:15px;margin-bottom:20px}
.letter-head small{font:9px Arial,sans-serif;letter-spacing:.18em;color:#9a8257}
.letter-head h3{margin:7px 0 0;font-size:18px;font-weight:400;letter-spacing:.13em}
.letter-fields{display:grid;grid-template-columns:1fr 1fr;gap:5px 16px;margin-bottom:18px;font-size:11px;color:#806d4b}
.letter-fields b{font-weight:400;color:#4d3c25}
.letter-subject{padding:10px 0;border-top:1px solid #e0d4bb;border-bottom:1px solid #e0d4bb;font-size:15px;color:#44351f}
.letter-body{position:relative;min-height:145px;padding-top:18px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:2;font-size:14px;color:#4e402b}
.letter-footer{display:flex;justify-content:space-between;align-items:end;gap:10px;margin-top:20px;padding-top:15px;border-top:1px solid #e1d5bd;color:#8b7855;font-size:10px}
.letter-stamp{width:45px;height:52px;border:1px dashed #9a7850;display:grid;place-items:center;color:#a07b43;font-size:22px;transform:rotate(3deg)}
.compose-preview{position:relative;margin:16px 0 21px;padding:15px;border:1px solid #c8b48b;background:linear-gradient(135deg,#dfd0ad,#f5ecd8);box-shadow:inset 0 1px 5px #fff9}
.compose-envelope{height:105px;position:relative;overflow:hidden;border:1px solid #c1ad83;background:linear-gradient(145deg,#fffef6,#e6d8ba);box-shadow:0 3px 9px #624c2822}
.compose-envelope:before,.compose-envelope:after{content:"";position:absolute;bottom:-62px;width:180px;height:180px;border:1px solid #c9b58d;transform:rotate(45deg)}
.compose-envelope:before{left:-77px}.compose-envelope:after{right:-77px}
.compose-flap{position:absolute;top:-54px;left:50%;width:150px;height:150px;border:1px solid #c6b38b;transform:translateX(-50%) rotate(45deg);background:linear-gradient(135deg,#f7f0df,#e5d5b5)}
.compose-wax{position:absolute;z-index:2;left:50%;top:48px;transform:translateX(-50%);width:29px;height:29px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 30% 25%,#c46e58,#812923 75%);border:2px solid #9b4436;color:#f0d1a0;font-size:12px}
.compose-caption{margin-top:8px;text-align:center;color:#8b7651;font:8px Arial,sans-serif;letter-spacing:.2em}
.hp{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;overflow:hidden!important}
.fly-envelope{position:fixed;z-index:80;width:104px;height:66px;border:1px solid #c7b48e;background:linear-gradient(135deg,#fffef5,#e5d6b6);box-shadow:0 8px 18px #0007;pointer-events:none;transition:transform .9s cubic-bezier(.18,.72,.22,1),opacity .9s}
.fly-envelope:before,.fly-envelope:after{content:"";position:absolute;bottom:-30px;width:75px;height:75px;border:1px solid #bba983;transform:rotate(45deg)}
.fly-envelope:before{left:-28px}.fly-envelope:after{right:-28px}
.fly-envelope i{position:absolute;z-index:2;left:50%;top:50%;width:19px;height:19px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 30% 25%,#c46e58,#812923 75%);border:1px solid #9b4436}
.toast{position:fixed;z-index:100;left:50%;bottom:25px;transform:translate(-50%,20px);opacity:0;pointer-events:none;padding:12px 20px;border:1px solid #c6a45f;background:linear-gradient(#433821,#211d14);color:#efdbab;box-shadow:0 8px 25px #0009;font-size:12px;letter-spacing:.08em;transition:opacity .25s,transform .25s;max-width:calc(100% - 30px);text-align:center}
.toast.show{opacity:1;transform:translate(-50%,0)}
@media(max-width:850px){.box-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.box-inner{min-height:180px}.box-door{height:83px}}
@media(max-width:620px){body{padding:13px 9px 27px}.masthead{padding-bottom:15px}.masthead-right{font-size:8px;letter-spacing:.08em}.hero{padding:25px 3px 17px}.hero-seal{min-width:96px;padding:9px}.hero-seal strong{font-size:16px}.hero-seal span{font-size:7px}.cabinet{padding:14px 11px;border-radius:5px}.cabinet-inner{padding:13px 9px 11px}.cabinet-heading{align-items:start;flex-direction:column;gap:6px;padding-bottom:12px}.box-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.box-inner{min-height:160px;margin:4px;padding:9px 7px 8px}.box-door{height:72px;margin:9px 2px 7px}.nameplate{font-size:11px}.box-foot{font-size:7px}.cabinet-bottom{align-items:stretch;flex-direction:column}.deposit-btn{justify-content:center}.bottom-note{font-size:8px}.footer{font-size:8px}.overlay{padding:8px}.dialog{padding:22px 17px;max-height:94vh}.dialog:before{inset:8px}.dialog h2{font-size:21px}.field-row{grid-template-columns:1fr;gap:0}.envelope-card{grid-template-columns:68px minmax(0,1fr);gap:11px;padding:9px}.envelope-art{height:57px}.envelope-date{grid-column:2;text-align:left}.letter-sheet{padding:24px 19px;min-height:320px}.letter-watermark{right:22px;top:21px;width:48px;height:48px}.letter-fields{grid-template-columns:1fr}.key-stage{height:115px}.key{left:calc(50% - 142px);width:140px}.lock-face{left:calc(50% + 22px)}}
@media(max-width:380px){.brand-name{font-size:10px}.brand-mark{width:35px;height:35px}.masthead-right{display:none}.box-inner{min-height:149px}.box-door{height:64px}.box-topline{font-size:7px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
</style>
</head>
<body>
<main class="shell">
<header class="masthead">
<div class="brand"><div class="brand-mark">郵</div><div><div class="brand-name">黃名帝國郵政</div><div class="brand-en">WONGMING EMPIRE POSTAL SERVICE</div></div></div>
<div class="masthead-right"><span><i class="live-dot"></i>PRIVATE POST OFFICE</span><span>EST. 1995</span></div>
</header>
<section class="hero">
<div><div class="kicker">THE IMPERIAL PRIVATE LETTER BOXES</div><h1>十二郵筒</h1><p>每一封信，都有自己的去處。</p></div>
<div class="hero-seal"><strong>黃名</strong><span>POSTAL AUTHORITY</span></div>
</section>
<section class="cabinet" aria-label="十二個私人郵筒">
<div class="cabinet-inner">
<div class="cabinet-heading"><h2>私人郵筒・PRIVATE LETTER BOXES</h2><small>請選擇郵筒，使用專屬鑰匙開啟</small></div>
<div class="box-grid" id="boxes"></div>
<div class="cabinet-bottom">
<div class="bottom-note">TWELVE PRIVATE LETTER BOXES<br>SECURE DELIVERY · PERSONAL CORRESPONDENCE</div>
<button class="deposit-btn" id="writeTrigger" type="button"><span class="deposit-icon">✉</span> 投遞一封信 <span>↗</span></button>
<div class="bottom-note">WONGMING<br>EMPIRE · 1995</div>
</div>
</div>
</section>
<footer class="footer"><span>WONGMING EMPIRE POSTAL SERVICE</span><span>PRIVATE CORRESPONDENCE · EST. 1995</span></footer>
</main>
<div class="overlay" id="overlay" aria-modal="true" role="dialog"><section class="dialog"><div class="dialog-content" id="dialogContent"></div></section></div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
(function(){
"use strict";
var grid=document.getElementById("boxes"),select,overlay=document.getElementById("overlay"),content=document.getElementById("dialogContent"),toastNode=document.getElementById("toast"),active=0,toastTimer=null;
function api(path,options){return fetch(path,Object.assign({headers:{"Content-Type":"application/json"},credentials:"same-origin"},options||{})).then(async function(r){var d={};try{d=await r.json()}catch(e){}if(!r.ok)throw Error(d.error||"郵局暫時無法處理");return d})}
function showToast(text){toastNode.textContent=text;toastNode.classList.add("show");if(toastTimer)clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastNode.classList.remove("show")},3100)}
function escapeHtml(value){return String(value==null?"":value).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmtDate(value){var d=new Date(value);return isNaN(d.getTime())?String(value||""):d.toLocaleString("zh-TW",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}
function showDialog(html){content.innerHTML=html;overlay.classList.add("show");document.body.style.overflow="hidden"}
function closeDialog(){overlay.classList.remove("show");document.body.style.overflow="";active=0}
overlay.addEventListener("click",function(e){if(e.target===overlay)closeDialog()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&overlay.classList.contains("show"))closeDialog()});
function closeButton(){return '<button class="close" id="dialogClose" type="button" aria-label="關閉">×</button>'}
function bindClose(){var b=document.getElementById("dialogClose");if(b)b.onclick=closeDialog}
for(var i=1;i<=12;i++){
 var b=document.createElement("button");b.type="button";b.className="box";b.dataset.box=String(i);b.setAttribute("aria-label","開啟第 "+i+" 號私人郵筒");
 b.innerHTML='<div class="box-inner"><div class="box-topline"><span>WME / PRIVATE BOX</span><span>NO. '+String(i).padStart(2,"0")+'</span></div><div class="box-door"><div class="mail-slot"></div><div class="slot-lip"></div><div class="keyhole"></div><div class="hinge"></div></div><div class="nameplate"><span>第</span><b>'+i+'</b><span>號郵筒</span></div><div class="box-foot"><span>PERSONAL MAIL</span><span class="status-mark"><i></i> LOCKED</span></div></div>';
 b.addEventListener("click",(function(n){return function(){openBox(n)}})(i));grid.appendChild(b);
}
function setBoxOpen(id,value){var el=document.querySelector('.box[data-box="'+id+'"]');if(el)el.classList.toggle("is-open",!!value)}
function openBox(id){
 active=id;setBoxOpen(id,false);
 showDialog('<div class="dialog-top"><div><div class="dialog-kicker">PRIVATE MAILBOX · '+String(id).padStart(2,"0")+'</div><h2>第 '+id+' 號郵筒</h2></div>'+closeButton()+'</div><p class="dialog-sub">請輸入這只郵筒的專屬密碼，再將黃銅鑰匙推入鎖孔。鑰匙轉動後，郵筒便會開啟。</p><form id="loginForm"><div class="field"><label for="mailboxPassword">郵筒鑰匙密碼</label><input id="mailboxPassword" name="password" type="password" maxlength="128" autocomplete="current-password" required autofocus placeholder="輸入郵筒密碼"></div><div class="key-stage" id="keyStage"><div class="lock-face"></div><div class="key" id="physicalKey" role="button" tabindex="0" aria-label="將黃銅鑰匙推入鎖孔"><div class="key-ring"></div><div class="key-shaft"></div></div></div><p class="key-help" id="keyHelp">按住黃銅鑰匙向右推到底；插入後，鑰匙會自動旋轉。</p><button class="hp" type="submit" tabindex="-1">開啟郵筒</button><div class="message" id="authMsg" aria-live="polite"></div></form>');
 bindClose();
 var key=document.getElementById("physicalKey"),stage=document.getElementById("keyStage"),form=document.getElementById("loginForm"),input=document.getElementById("mailboxPassword"),help=document.getElementById("keyHelp");
 var inserted=false,pointerId=null,startX=0,busy=false,insertDistance=80,autoTimer=null,authTimer=null;
 function say(text,type){var el=document.getElementById("authMsg");if(el){el.textContent=text;el.className="message "+(type||"")}}
 function clearTimers(){if(autoTimer)clearTimeout(autoTimer);if(authTimer)clearTimeout(authTimer);autoTimer=null;authTimer=null}
 function resetKey(){clearTimers();inserted=false;key.classList.remove("auto-turn");stage.classList.remove("inserted","turning","unlocked");key.style.setProperty("--insert","0px");key.style.setProperty("--turn","0deg");help.textContent="按住黃銅鑰匙向右推到底；插入後，鑰匙會自動旋轉。"}
 async function authenticate(){
  if(busy)return;
  if(!input.value){resetKey();say("請先輸入這個郵筒的鑰匙密碼。","error");input.focus();return}
  busy=true;key.style.pointerEvents="none";say("鑰匙已轉動，正在確認郵筒密碼……");
  try{var d=await api("/api/login",{method:"POST",body:JSON.stringify({mailboxId:id,password:input.value})});stage.classList.add("unlocked");setBoxOpen(id,true);help.textContent="鎖芯已轉開，郵筒門正在開啟……";setTimeout(function(){if(d.mustChange)changePassword();else inbox()},520)}
  catch(err){resetKey();say(err.message,"error")}
  finally{busy=false;key.style.pointerEvents="auto"}
 }
 function insertComplete(){if(inserted||busy)return;inserted=true;key.style.setProperty("--insert",insertDistance+"px");stage.classList.add("inserted","turning");key.classList.add("auto-turn");help.textContent="鑰匙已插到底，鎖芯正在旋轉……";say("黃銅鑰匙已插入，正在開鎖。");autoTimer=setTimeout(function(){key.style.setProperty("--turn","84deg");authTimer=setTimeout(authenticate,760)},100)}
 key.addEventListener("pointerdown",function(e){if(busy||inserted)return;e.preventDefault();pointerId=e.pointerId;key.setPointerCapture(pointerId);startX=e.clientX;say("將鑰匙向右推入鎖孔。")});
 key.addEventListener("pointermove",function(e){if(pointerId!==e.pointerId||busy||inserted)return;var dx=Math.max(0,Math.min(insertDistance,e.clientX-startX));key.style.setProperty("--insert",dx+"px");if(dx>=insertDistance-2)insertComplete()});
 function endPointer(e){if(pointerId!==e.pointerId)return;pointerId=null;if(!inserted){resetKey();say("鑰匙尚未插到底，請再向右推到底。","error")}}
 key.addEventListener("pointerup",endPointer);key.addEventListener("pointercancel",endPointer);
 key.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();if(!busy&&!inserted)insertComplete()}});
 form.onsubmit=function(e){e.preventDefault();if(!inserted){say("請先將鑰匙推入鎖孔。","error");return}authenticate()};
 setTimeout(function(){input.focus()},40);
}
function changePassword(){
 showDialog('<div class="dialog-top"><div><div class="dialog-kicker">NEW KEY REQUIRED</div><h2>更換郵筒鑰匙</h2></div>'+closeButton()+'</div><p class="dialog-sub">首次開啟郵筒，請設定新的專屬鑰匙密碼。新密碼至少 10 個字元，完成後即可進入收件匣。</p><form id="changeForm"><div class="field"><label>新密碼</label><input name="p" type="password" minlength="10" maxlength="128" autocomplete="new-password" required></div><div class="field"><label>再次輸入新密碼</label><input name="q" type="password" minlength="10" maxlength="128" autocomplete="new-password" required></div><div class="actions"><button class="action" type="submit">設定新鑰匙　↗</button></div><div class="message" id="changeMsg"></div></form>');
 bindClose();
 document.getElementById("changeForm").onsubmit=async function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.currentTarget));var msg=document.getElementById("changeMsg");if(d.p!==d.q){msg.textContent="兩次輸入的密碼不一致。";msg.className="message error";return}try{await api("/api/password",{method:"POST",body:JSON.stringify({newPassword:d.p})});showToast("新鑰匙已設定，郵筒已開啟。");inbox()}catch(err){msg.textContent=err.message;msg.className="message error"}};
}
async function inbox(){
 try{
  var d=await api("/api/messages");
  var html='<div class="dialog-top"><div><div class="dialog-kicker">UNLOCKED · PRIVATE POST</div><h2>第 '+active+' 號郵筒・收件匣</h2></div>'+closeButton()+'</div><p class="dialog-sub">鑰匙已轉開。這裡收藏著寄給這個郵筒的私人信件。</p>';
  if(!d.messages||!d.messages.length)html+='<div class="empty-state"><div class="empty-seal">郵</div><strong>郵筒目前空空的</strong><p>尚未收到信件。期待下一封信的到來。</p></div>';
  else{
   html+='<div class="envelope-list" id="envelopeList"></div>';
  }
  html+='<div class="actions"><button class="action secondary" id="logout" type="button">鎖上郵筒・安全登出</button></div>';
  showDialog(html);bindClose();
  if(d.messages&&d.messages.length){
   var list=document.getElementById("envelopeList");
   d.messages.forEach(function(m){
    var card=document.createElement("button");card.type="button";card.className="envelope-card";
    var art=document.createElement("div");art.className="envelope-art";var seal=document.createElement("div");seal.className="envelope-seal";seal.textContent="郵";art.appendChild(seal);
    var info=document.createElement("div");info.className="envelope-info";
    var subject=document.createElement("div");subject.className="envelope-subject";subject.textContent=m.subject||"（無主旨）";
    var meta=document.createElement("div");meta.className="envelope-meta";meta.textContent="寄件人："+(m.sender_name||"未署名")+(m.sender_email?" · "+m.sender_email:"");
    info.append(subject,meta);
    var date=document.createElement("div");date.className="envelope-date";date.textContent=fmtDate(m.created_at);
    card.append(art,info,date);card.addEventListener("click",function(){readLetter(m)});list.appendChild(card);
   });
  }
  document.getElementById("logout").onclick=async function(){try{await api("/api/logout",{method:"POST",body:"{}"})}catch(e){}setBoxOpen(active,false);openBox(active)};
 }catch(err){showDialog('<div class="dialog-top"><div><div class="dialog-kicker">POST OFFICE NOTICE</div><h2>郵筒暫時無法開啟</h2></div>'+closeButton()+'</div><p class="message error">'+escapeHtml(err.message)+'</p>');bindClose()}
}
function readLetter(m){
 showDialog('<div class="dialog-top"><div><div class="dialog-kicker">PRIVATE CORRESPONDENCE · SEALED LETTER</div><h2>信件閱覽</h2></div>'+closeButton()+'</div><article class="letter-sheet"><div class="letter-watermark">郵</div><header class="letter-head"><small>WONGMING EMPIRE · POSTAL SERVICE</small><h3>黃名帝國郵政總局</h3></header><div class="letter-fields"><div>寄件人：<b>'+escapeHtml(m.sender_name||"未署名")+'</b></div><div>收件人：<b>第 '+active+' 號郵筒</b></div><div>寄件地址：<b>'+escapeHtml(m.sender_email||"未提供")+'</b></div><div>收信日期：<b>'+escapeHtml(fmtDate(m.created_at))+'</b></div></div><div class="letter-subject">主旨：'+escapeHtml(m.subject||"（無主旨）")+'</div><div class="letter-body">'+escapeHtml(m.body||"")+'</div><footer class="letter-footer"><span>此信由黃名帝國郵政私人郵筒送達</span><span class="letter-stamp">郵</span></footer></article><div class="actions"><button class="action secondary" id="backInbox" type="button">← 返回收件匣</button></div>');
 bindClose();document.getElementById("backInbox").onclick=inbox;
}
function openCompose(){
 var options='<option value="">選擇收件郵筒</option>';
 for(var i=1;i<=12;i++)options+='<option value="'+i+'">第 '+i+' 號郵筒</option>';
 showDialog('<div class="dialog-top"><div><div class="dialog-kicker">IMPERIAL POST · LETTER DEPOSIT</div><h2>寫一封信</h2></div>'+closeButton()+'</div><p class="dialog-sub">寫下想傳達的話，將信封封好，再投入收件人的私人郵筒。</p><div class="compose-preview" id="composePreview"><div class="compose-envelope"><div class="compose-flap"></div><div class="compose-wax">郵</div></div><div class="compose-caption">SEALED WITH CARE · WONGMING EMPIRE POST</div></div><form id="drop"><div class="field"><label>收件郵筒</label><select name="mailboxId" required>'+options+'</select></div><div class="field-row"><div class="field"><label>寄件人</label><input name="senderName" maxlength="60" placeholder="你的稱呼" required></div><div class="field"><label>電子郵件（選填）</label><input name="senderEmail" type="email" maxlength="160" placeholder="name@example.com"></div></div><div class="field"><label>信件主旨</label><input name="subject" maxlength="100" placeholder="這封信想說什麼？" required></div><div class="field"><label>信件內容</label><textarea name="body" maxlength="5000" placeholder="親愛的收件人……" required></textarea></div><input class="hp" name="website" tabindex="-1" autocomplete="off"><div class="actions"><button class="action" id="send" type="submit">封好信件・投入郵筒　✉</button><button class="action secondary" id="cancelCompose" type="button">取消</button></div><div class="message" id="dropMsg"></div></form>');
 bindClose();document.getElementById("cancelCompose").onclick=closeDialog;
 document.getElementById("drop").onsubmit=async function(e){
  e.preventDefault();var f=e.currentTarget,btn=document.getElementById("send"),msg=document.getElementById("dropMsg"),data=Object.fromEntries(new FormData(f)),targetId=Number(data.mailboxId);
  btn.disabled=true;msg.textContent="正在封裝信件，郵差準備投遞……";
  try{
   await api("/api/mail",{method:"POST",body:JSON.stringify(data)});
   var from=document.getElementById("composePreview"),rect=from.getBoundingClientRect();closeDialog();flyEnvelope(rect,targetId);showToast("信件已投入第 "+targetId+" 號郵筒。");
   f.reset();
  }catch(err){msg.textContent=err.message;msg.className="message error"}
  finally{btn.disabled=false}
 };
}
function flyEnvelope(fromRect,id){
 var target=document.querySelector('.box[data-box="'+id+'"] .mail-slot');if(!target)return;
 var to=target.getBoundingClientRect(),fly=document.createElement("div");fly.className="fly-envelope";fly.innerHTML="<i></i>";
 var startX=fromRect.left+fromRect.width/2-52,startY=fromRect.top+fromRect.height/2-33;
 fly.style.left=startX+"px";fly.style.top=startY+"px";document.body.appendChild(fly);
 var dx=to.left+to.width/2-(startX+52),dy=to.top+to.height/2-(startY+33);
 requestAnimationFrame(function(){requestAnimationFrame(function(){fly.style.transform="translate("+dx+"px,"+dy+"px) rotate(9deg) scale(.24)";fly.style.opacity=".15"})});
 setTimeout(function(){fly.remove();var box=document.querySelector('.box[data-box="'+id+'"]');if(box){box.classList.add("is-open");setTimeout(function(){box.classList.remove("is-open")},1200)}},950);
}
document.getElementById("writeTrigger").addEventListener("click",openCompose);
})();
</script>
</body>
</html>\`;

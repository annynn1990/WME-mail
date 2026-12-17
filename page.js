export const PAGE = String.raw`<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#008080">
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

/* Four-stage physical post experience */
.process-rail{position:relative;margin:0 4px 22px;padding:14px 17px 16px;border:1px solid rgba(204,169,99,.3);background:linear-gradient(115deg,rgba(34,38,29,.94),rgba(18,23,18,.9));box-shadow:0 10px 25px #0004,inset 0 1px #fff1}
.process-rail:before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,#d7b66d88,transparent)}
.process-head{display:flex;justify-content:space-between;gap:12px;margin-bottom:12px;color:#b89b62;font:8px Arial,sans-serif;letter-spacing:.2em}
.process-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.process-step{display:flex;align-items:center;gap:10px;min-width:0;padding:10px 9px;border:1px solid rgba(196,164,101,.2);background:linear-gradient(135deg,#2c3025,#1a211a 72%);box-shadow:inset 0 1px #fff1}
.process-step i{flex:0 0 28px;width:28px;height:28px;display:grid;place-items:center;border:1px solid #9a7940;border-radius:50%;background:radial-gradient(circle at 30% 25%,#65502c,#211c13 72%);color:#e5ca8a;font:10px Georgia,serif;font-style:normal;box-shadow:0 0 0 3px #171c18,0 0 0 4px #806132}
.process-step b{display:block;overflow:hidden;color:#e4d2a8;font-size:11px;font-weight:400;letter-spacing:.08em;white-space:nowrap;text-overflow:ellipsis}
.process-step small{display:block;margin-top:4px;overflow:hidden;color:#888b77;font:8px Arial,sans-serif;letter-spacing:.06em;white-space:nowrap;text-overflow:ellipsis}
.box-inner{border-radius:2px}
.box-door{overflow:hidden;border-radius:2px}
.box-door .door-rivet{position:absolute;z-index:2;width:5px;height:5px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#fff0b5,#9b702c 55%,#503613);box-shadow:0 1px 2px #352208}
.box-door .door-rivet.r1{left:5px;top:5px}.box-door .door-rivet.r2{right:5px;top:5px}.box-door .door-rivet.r3{left:5px;bottom:5px}.box-door .door-rivet.r4{right:5px;bottom:5px}
.box-door .door-engraving{position:absolute;left:50%;bottom:13px;transform:translateX(-50%);width:48px;height:17px;border:1px solid #f0d58b55;background:linear-gradient(90deg,#64451b66,#dfbd6a44,#64451b66);box-shadow:inset 0 1px 3px #4b310b77}
.box-door .door-engraving:after{content:"WME";position:absolute;inset:0;display:grid;place-items:center;color:#f6dda0aa;font:7px Arial,sans-serif;letter-spacing:.22em}
.box-door .door-handle{position:absolute;right:9px;top:48px;width:5px;height:21px;border:1px solid #684715;border-radius:3px;background:linear-gradient(90deg,#674516,#f1d58a 42%,#8a6325 75%,#4c330f);box-shadow:1px 2px 3px #352208}
.box-door .mail-slot{z-index:3}
.box-door .mail-slot:after{content:"";position:absolute;left:2px;right:2px;top:1px;height:1px;background:#f5df9b88}
.box.is-open .box-door{box-shadow:inset 0 1px 5px #fff6,inset 0 -8px 12px #3c270d88,0 5px 12px #0009}
.box.deposit-flash .mail-slot{box-shadow:inset 0 2px 3px #000,0 0 0 2px #f1cf78,0 0 15px #e9c46d;animation:slot-arrival .6s ease 2}
@keyframes slot-arrival{50%{filter:brightness(1.7)}}
.box.deposit-flash .status-mark i{background:#a5c77c;box-shadow:0 0 9px #b9e38c}
.key-stage{background:radial-gradient(ellipse at 50% 45%,#f2e9d5 0,#d7c7a5 56%,#bda981 100%)}
.key-stage:after{content:"";position:absolute;left:16px;right:16px;bottom:13px;height:1px;background:linear-gradient(90deg,transparent,#a58b5d77,transparent)}
.key-ring{box-shadow:inset 0 0 0 2px #f3d57f,0 1px 2px #63420e,0 0 0 2px #d0ad61}
.key-shaft{box-shadow:inset 0 1px #fff9,0 1px 2px #5c3c0d}
.key-help{letter-spacing:.05em}
.envelope-card{position:relative;overflow:hidden;border-left:3px solid #aa8244}
.envelope-card:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,#fff4,transparent 38%,#7c5c2810 100%)}
.envelope-art{background:linear-gradient(145deg,#fffef8,#e6d8b9);box-shadow:inset 0 1px 4px #fff,0 2px 3px #69532b22}
.envelope-flap{position:absolute;z-index:1;left:50%;top:-31px;width:52px;height:52px;transform:translateX(-50%) rotate(45deg);border:1px solid #c8b58e;background:linear-gradient(135deg,#f8f1e2,#e7d9ba);box-shadow:1px 1px 2px #8f775033}
.envelope-postmark{position:absolute;right:5px;top:5px;z-index:2;padding:3px 4px;border:1px solid #927d59;color:#9c8357;background:#f8f0dcaa;font:6px/1.2 Arial,sans-serif;letter-spacing:.08em;text-align:center;transform:rotate(7deg)}
.envelope-card:hover .envelope-seal{transform:translate(-50%,-50%) rotate(-9deg) scale(1.08)}
.envelope-seal{transition:transform .25s}
.envelope-subject{font-family:Georgia,"Noto Serif TC","PMingLiU",serif}
.letter-sheet{overflow:hidden;animation:letter-unfold .48s cubic-bezier(.18,.72,.25,1) both;transform-origin:top center}
.letter-sheet:after{content:"";position:absolute;left:0;right:0;top:0;height:9px;background:linear-gradient(#fff9,transparent);pointer-events:none}
@keyframes letter-unfold{from{opacity:0;transform:perspective(900px) rotateX(-8deg) translateY(12px);filter:blur(2px)}to{opacity:1;transform:perspective(900px) rotateX(0) translateY(0);filter:blur(0)}}
.letter-postmark{position:absolute;right:34px;top:108px;width:65px;height:65px;border:2px solid #9b7750;border-radius:50%;display:grid;place-items:center;color:#a07a4d;opacity:.72;transform:rotate(12deg);font:8px/1.4 Arial,sans-serif;letter-spacing:.12em;text-align:center}
.letter-postmark:before{content:"";position:absolute;left:-12px;right:-12px;top:50%;border-top:1px dashed #a07a4d88}
.letter-subject{font-weight:500}
.letter-body{background:repeating-linear-gradient(to bottom,transparent 0 31px,#a88f6420 32px);background-position:0 16px}
.letter-stamp{position:relative;background:linear-gradient(145deg,#f8efda,#e2d1ad);box-shadow:inset 0 0 0 3px #f8f1e0,inset 0 0 0 4px #a68a5c}
.compose-preview{background:linear-gradient(135deg,#d3c19b,#f3ead7 52%,#d8c8a7)}
.compose-envelope{box-shadow:0 7px 15px #624c2833,inset 0 1px 3px #fff}
.compose-caption{font-size:8px}
@media(max-width:700px){.process-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.process-step{padding:9px 7px}.process-head{font-size:7px}}
@media(max-width:420px){.process-rail{margin:0 1px 15px;padding:11px 9px}.process-step i{flex-basis:24px;width:24px;height:24px}.process-step b{font-size:10px}.process-step small{font-size:7px}}


/* 3D brass mailbox showcase */
.model-stage{position:relative;height:clamp(260px,38vw,440px);margin:0 0 22px;border:1px solid rgba(210,174,99,.55);background:radial-gradient(ellipse at 50% 38%,#596047 0,#242c23 52%,#111712 100%);box-shadow:0 20px 48px #0008,inset 0 0 35px #0009;overflow:hidden}
.model-stage canvas{display:block;width:100%;height:100%;touch-action:pan-y}
.model-caption{position:absolute;left:18px;bottom:14px;color:#d5bf8b;font:9px Arial,sans-serif;letter-spacing:.2em;text-shadow:0 2px 5px #000}
.model-hint{position:absolute;right:18px;bottom:14px;color:#a7a083;font:9px Arial,sans-serif;letter-spacing:.12em}
.model-loading{position:absolute;inset:0;display:grid;place-items:center;color:#d6bd7e;font:11px Arial,sans-serif;letter-spacing:.2em;pointer-events:none}
@media(max-width:620px){.model-stage{height:270px}.model-hint{display:none}}

/* Windows 95 / pixel-retro desktop theme */
:root{color-scheme:light;--ink:#111;--muted:#555;--gold:#000080;--gold-hi:#fff;--gold-deep:#404040;--wood:#c0c0c0;--paper:#fff;--paper-ink:#111;--line:#808080}
html,body{background:#008080;color:#111;font-family:Tahoma,"Microsoft JhengHei",Arial,sans-serif;font-size:13px}
body{padding:26px 18px 42px;isolation:isolate}
body:before{background:#008080}
body:after{opacity:.13;background-image:linear-gradient(90deg,transparent 0 15px,#004f4f 15px 16px),linear-gradient(0deg,transparent 0 15px,#004f4f 15px 16px);background-size:16px 16px;mix-blend-mode:normal}
.shell{width:min(1160px,100%);padding:0 16px 12px;background:#c0c0c0;color:#111;border:2px solid;border-color:#fff #404040 #404040 #fff;box-shadow:3px 3px 0 #000}
.masthead{margin:0 -16px;padding:7px 9px;background:#000080;border:0;border-bottom:2px solid #00005d;color:#fff;min-height:43px}
.brand{gap:9px}
.brand-mark{width:27px;height:27px;border:1px solid #fff;border-radius:0;background:#c0c0c0;color:#000080;box-shadow:inset 1px 1px #fff,inset -1px -1px #404040;font:700 17px/1 Tahoma,sans-serif}
.brand-name{font:700 13px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:.04em;color:#fff}
.brand-en{font:9px Tahoma,Arial,sans-serif;letter-spacing:.08em;color:#d8d8ff}
.masthead-right{gap:13px;color:#fff;font:10px Tahoma,Arial,sans-serif;letter-spacing:.06em}
.masthead-right:after{content:"_  □  ×";margin-left:5px;padding:2px 5px;border:1px solid #fff;background:#c0c0c0;color:#111;font:700 13px/1 Tahoma,sans-serif;letter-spacing:2px;white-space:nowrap}
.live-dot{width:7px;height:7px;border-radius:0;background:#00ff00;box-shadow:none}
.hero{padding:22px 4px 17px;align-items:center}
.kicker{font:10px Tahoma,Arial,sans-serif;letter-spacing:.12em;color:#404040;margin-bottom:6px}
.hero h1{font:700 clamp(25px,4vw,34px) Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:.06em;color:#000080;text-shadow:none}
.hero p{margin:7px 0 0;color:#333;font-size:13px;letter-spacing:0}
.hero-seal{min-width:124px;padding:9px 13px;border:2px solid;border-color:#fff #404040 #404040 #fff;background:#c0c0c0;color:#000080;box-shadow:inset 1px 1px #dfdfdf}
.hero-seal strong{font:bold 18px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:.08em}
.hero-seal span{font:8px Tahoma,Arial,sans-serif;letter-spacing:.08em;color:#333}
.process-rail{margin:0 2px 17px;padding:11px 12px 12px;border:2px solid;border-color:#808080 #fff #fff #808080;background:#c0c0c0;box-shadow:none}
.process-rail:before{display:none}
.process-head{margin-bottom:9px;color:#000080;font:700 8px Tahoma,Arial,sans-serif;letter-spacing:.09em}
.process-grid{gap:7px}
.process-step{padding:8px;border:2px solid;border-color:#fff #808080 #808080 #fff;background:#c0c0c0;box-shadow:1px 1px 0 #dfdfdf}
.process-step i{flex-basis:25px;width:25px;height:25px;border:1px solid #404040;border-radius:0;background:#000080;color:#fff;font:bold 10px Tahoma,Arial,sans-serif;box-shadow:none}
.process-step b{color:#111;font-size:11px;font-weight:700;letter-spacing:0}
.process-step small{color:#444;font:9px Tahoma,Arial,sans-serif;letter-spacing:0}
.model-stage{height:clamp(250px,34vw,390px);margin:0 0 17px;border:2px solid;border-color:#404040 #fff #fff #404040;background:#102c35;box-shadow:inset 1px 1px 0 #000}
.model-stage canvas{image-rendering:pixelated}
.model-caption,.model-hint{padding:4px 6px;background:#c0c0c0;color:#111;text-shadow:none;font:9px Tahoma,Arial,sans-serif;letter-spacing:.04em}
.model-caption{left:8px;bottom:8px}
.model-hint{right:8px;bottom:8px}
.model-loading{color:#fff;font:11px Tahoma,Arial,sans-serif;letter-spacing:.06em}
.cabinet{padding:13px 13px 12px;border:2px solid;border-color:#fff #404040 #404040 #fff;border-radius:0;background:#c0c0c0;box-shadow:none}
.cabinet:before,.cabinet:after{display:none}
.cabinet-inner{padding:12px 11px 10px;border:2px solid;border-color:#808080 #fff #fff #808080;background:#c0c0c0;box-shadow:none}
.cabinet-heading{padding:0 1px 10px;margin-bottom:11px;border-bottom:1px solid #808080}
.cabinet-heading h2{color:#000080;font:700 13px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:.04em}
.cabinet-heading small{color:#444;font:9px Tahoma,Arial,sans-serif;letter-spacing:0}
.box-grid{gap:10px}
.box{border:2px solid;border-color:#fff #404040 #404040 #fff;border-radius:0;background:#c0c0c0;box-shadow:1px 1px 0 #808080;transition:none}
.box:hover{transform:none;filter:none;background:#d4d0c8;box-shadow:1px 1px 0 #808080}
.box:active{border-color:#404040 #fff #fff #404040}
.box:focus-visible{outline:2px dotted #000080;outline-offset:2px}
.box-inner{min-height:185px;margin:3px;padding:9px 8px 8px;border:1px solid #808080;border-radius:0;background:#d4d0c8;box-shadow:inset 1px 1px #fff;color:#111}
.box-inner:before{inset:3px;border:1px dotted #888}
.box-inner:after{display:none}
.box-topline{color:#333;font:8px Tahoma,Arial,sans-serif;letter-spacing:.04em}
.box-door{height:88px;margin:10px 3px 8px;border:2px solid;border-color:#404040 #fff #fff #404040;border-radius:0;background:#808080;box-shadow:inset 1px 1px #555,1px 1px #fff;transition:transform .7s steps(5,end),filter .3s}
.box-door:before{background:#c0c0c0;box-shadow:none}
.box-door:after{inset:5px;border:1px solid #bdbdbd;box-shadow:none}
.mail-slot{top:28px;height:9px;border:2px solid;border-color:#404040 #fff #fff #404040;border-radius:0;background:#111;box-shadow:none}
.slot-lip{display:none}
.keyhole{width:12px;height:12px;border:2px solid #303030;border-radius:0;background:#222;box-shadow:none}
.keyhole:after{left:3px;top:4px;width:2px;height:5px;border-radius:0;background:#c0c0c0}
.hinge{width:4px;height:15px;background:#c0c0c0;box-shadow:0 35px 0 #c0c0c0}
.nameplate{min-height:24px;padding:4px 6px;border:2px solid;border-color:#fff #808080 #808080 #fff;background:#c0c0c0;box-shadow:none;font:bold 12px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:0;color:#000080}
.nameplate b{font-size:14px;font-weight:700}
.box-foot{margin-top:7px;padding-top:6px;border-top:1px solid #999;color:#333;font:8px Tahoma,Arial,sans-serif;letter-spacing:.03em}
.status-mark{gap:4px}
.status-mark i{width:7px;height:7px;border-radius:0;background:#808080;box-shadow:1px 1px 0 #fff}
.box.is-open .status-mark i{background:#00a000;box-shadow:1px 1px 0 #fff}
.box.is-open .box-door{filter:none;box-shadow:inset 1px 1px #555,1px 1px #fff}
.box.deposit-flash .mail-slot{box-shadow:0 0 0 2px #ffff00;animation:slot-arrival .25s steps(2,end) 4}
@keyframes slot-arrival{50%{background:#ffff00}}
.box.deposit-flash .status-mark i{background:#00a000;box-shadow:1px 1px 0 #fff}
.box-door .door-rivet{width:5px;height:5px;border-radius:0;background:#c0c0c0;box-shadow:1px 1px #404040}
.box-door .door-engraving{border:1px solid #444;background:#707070;box-shadow:none}
.box-door .door-engraving:after{color:#fff;font:bold 7px Tahoma,Arial,sans-serif}
.box-door .door-handle{border:1px solid #404040;border-radius:0;background:#c0c0c0;box-shadow:1px 1px #fff}
.box-door .mail-slot:after{display:none}
.cabinet-bottom{padding:11px 1px 0;margin-top:12px;border-top:1px solid #808080}
.bottom-note{color:#333;font:9px/1.6 Tahoma,Arial,sans-serif;letter-spacing:.04em}
.deposit-btn{padding:9px 14px;border:2px solid;border-color:#fff #404040 #404040 #fff;background:#c0c0c0;box-shadow:1px 1px 0 #808080;color:#111;font:bold 12px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:0}
.deposit-btn:hover{filter:none;transform:none;background:#d4d0c8}
.deposit-btn:active{border-color:#404040 #fff #fff #404040;box-shadow:none}
.deposit-icon{font-size:16px}
.footer{padding:13px 4px;color:#333;font:9px Tahoma,Arial,sans-serif;letter-spacing:.06em}
.overlay{background:rgba(0,0,0,.52);backdrop-filter:none}
.overlay.show{animation:none}
.dialog{width:min(720px,100%);padding:10px;background:#c0c0c0;border:2px solid;border-color:#fff #404040 #404040 #fff;box-shadow:3px 3px 0 #000;color:#111}
.dialog:before{inset:3px;border:1px solid #808080}
.dialog-top{align-items:center;margin:0 0 12px;padding:6px 7px;background:#000080;border:0;color:#fff}
.dialog-kicker{color:#d8d8ff;font:9px Tahoma,Arial,sans-serif;letter-spacing:.06em}
.dialog h2{margin:3px 0 0;color:#fff;font:bold 17px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:0}
.close{flex:0 0 26px;width:26px;height:24px;border:2px solid;border-color:#fff #404040 #404040 #fff;background:#c0c0c0;color:#111;font:bold 17px/1 Tahoma,sans-serif}
.close:hover{background:#d4d0c8}
.dialog-sub{margin:9px 2px 14px;color:#222;font-size:12px;line-height:1.7}
.field{margin:11px 0}
.field label{color:#222;font-size:11px;font-weight:700;letter-spacing:0}
.field input,.field textarea,.field select{padding:9px 10px;border:2px solid;border-color:#404040 #fff #fff #404040;border-radius:0;background:#fff;color:#111;box-shadow:none;font:13px Tahoma,"Microsoft JhengHei",sans-serif}
.field input:focus,.field textarea:focus,.field select:focus{border-color:#000080;box-shadow:0 0 0 1px #000080}
.field textarea{line-height:1.7}
.action{min-height:36px;padding:8px 13px;border:2px solid;border-color:#fff #404040 #404040 #fff;border-radius:0;background:#c0c0c0;color:#111;box-shadow:1px 1px 0 #808080;font:bold 12px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:0}
.action:hover{filter:none;background:#d4d0c8}
.action:active{border-color:#404040 #fff #fff #404040;box-shadow:none}
.action:disabled{opacity:.6;cursor:wait}
.action.secondary{background:#c0c0c0;color:#111;border-color:#fff #404040 #404040 #fff}
.message{color:#333;font-size:12px}
.message.error{color:#b00000}.message.success{color:#006000}
.key-stage{height:124px;margin:17px 0 8px;border:2px solid;border-color:#404040 #fff #fff #404040;background:#808080;box-shadow:none}
.key-stage:before{inset:6px;border:1px dotted #ddd}
.key-stage:after{display:none}
.lock-face{width:52px;height:52px;border:4px solid #404040;border-radius:0;background:#c0c0c0;box-shadow:inset 1px 1px #fff,1px 1px #222}
.lock-face:after{left:20px;top:12px;width:6px;height:24px;border-radius:0;background:#222}
.key{filter:none}
.key-ring{border-radius:0;border-color:#e8cf62;box-shadow:inset 0 0 0 2px #9c7d28,1px 1px 0 #404040}
.key-shaft{border:1px solid #7d641e;background:#e8cf62;box-shadow:inset 1px 1px #fff}
.key-shaft:after{background:#c0a13a;border-color:#7d641e}
.key-help{color:#222;font-size:11px;letter-spacing:0}
.envelope-list{gap:9px;margin-top:13px}
.envelope-card{grid-template-columns:88px minmax(0,1fr) 62px;gap:12px;padding:9px;border:2px solid;border-color:#fff #808080 #808080 #fff;border-left:2px solid #808080;border-radius:0;background:#c0c0c0;box-shadow:1px 1px 0 #fff;color:#111;transition:none}
.envelope-card:hover{transform:none;box-shadow:1px 1px 0 #fff;background:#d4d0c8}
.envelope-card:active{border-color:#404040 #fff #fff #404040}
.envelope-card:after{display:none}
.envelope-art{height:59px;border:2px solid;border-color:#808080 #fff #fff #808080;background:#fff;box-shadow:none}
.envelope-art:before,.envelope-art:after{border-color:#aaa}
.envelope-seal{width:22px;height:22px;border:1px solid #800000;border-radius:0;background:#800000;box-shadow:none;color:#fff}
.envelope-seal{transition:none}
.envelope-card:hover .envelope-seal{transform:translate(-50%,-50%)}
.envelope-flap{border:1px solid #aaa;background:#eee;box-shadow:none}
.envelope-postmark{border:1px solid #666;color:#444;background:#fff;font:6px Tahoma,Arial,sans-serif}
.envelope-subject{color:#000080;font:bold 13px Tahoma,"Microsoft JhengHei",sans-serif}
.envelope-meta{color:#333;font:10px/1.6 Tahoma,"Microsoft JhengHei",sans-serif}
.envelope-date{color:#333;font:9px Tahoma,Arial,sans-serif}
.empty-state{padding:28px 18px;border:2px dashed #808080;background:#d4d0c8;color:#222}
.empty-seal{width:42px;height:42px;border:2px solid #808080;border-radius:0;color:#000080;font:bold 19px Tahoma,sans-serif}
.empty-state strong{font:bold 14px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:0}
.empty-state p{color:#444}
.letter-sheet{padding:27px 30px;min-height:350px;border:1px solid #808080;background:#fff;box-shadow:2px 2px 0 #808080;color:#111}
.letter-sheet:before{inset:8px;border:1px dotted #aaa}
.letter-sheet:after{display:none}
.letter-watermark{border:2px solid #000080;border-radius:0;color:#000080}
.letter-head{border-bottom:1px solid #808080}
.letter-head small{color:#555;font:9px Tahoma,Arial,sans-serif;letter-spacing:.08em}
.letter-head h3{color:#000080;font:bold 16px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:0}
.letter-fields{color:#444;font:10px Tahoma,"Microsoft JhengHei",sans-serif}
.letter-fields b{color:#111}
.letter-postmark{border:2px solid #800000;border-radius:0;color:#800000;font:8px/1.4 Tahoma,Arial,sans-serif}
.letter-postmark:before{border-color:#800000}
.letter-subject{border-color:#aaa;color:#000080;font-weight:700}
.letter-body{color:#222;line-height:2;background:repeating-linear-gradient(to bottom,transparent 0 29px,#b8c9e0 30px)}
.letter-footer{border-color:#aaa;color:#444}
.letter-stamp{border:1px dashed #800000;background:#fff;color:#800000;box-shadow:none}
.compose-preview{padding:12px;border:2px solid;border-color:#808080 #fff #fff #808080;background:#d4d0c8;box-shadow:none}
.compose-envelope{border:2px solid;border-color:#808080 #fff #fff #808080;background:#fff;box-shadow:none}
.compose-envelope:before,.compose-envelope:after{border-color:#aaa}
.compose-flap{border-color:#aaa;background:#eee}
.compose-wax{border:2px solid #800000;border-radius:0;background:#800000;color:#fff}
.compose-caption{color:#333;font:8px Tahoma,Arial,sans-serif;letter-spacing:.08em}
.fly-envelope{border:2px solid #808080;border-radius:0;background:#fff;box-shadow:2px 2px 0 #000;transition:transform .9s steps(8,end),opacity .9s}
.fly-envelope:before,.fly-envelope:after{border-color:#aaa}
.fly-envelope i{border:1px solid #800000;border-radius:0;background:#800000}
.toast{bottom:20px;padding:10px 15px;border:2px solid;border-color:#fff #404040 #404040 #fff;border-radius:0;background:#c0c0c0;color:#111;box-shadow:2px 2px 0 #000;font:bold 12px Tahoma,"Microsoft JhengHei",sans-serif;letter-spacing:0;transition:opacity .12s,transform .12s}
.toast.show{transform:translate(-50%,0)}
@media(max-width:850px){.box-inner{min-height:170px}.box-door{height:80px}}
@media(max-width:620px){body{padding:10px 7px 24px}.shell{padding:0 9px 9px}.masthead{margin:0 -9px;padding:7px}.masthead-right{gap:7px;font-size:8px}.masthead-right:after{font-size:11px;padding:2px}.hero{padding:17px 2px 13px}.hero-seal{min-width:92px;padding:7px}.cabinet{padding:8px}.cabinet-inner{padding:9px 7px}.box-grid{gap:7px}.box-inner{min-height:150px;margin:2px;padding:7px 6px}.box-door{height:68px;margin:8px 2px 7px}.nameplate{font-size:10px}.box-foot{font-size:7px}.cabinet-bottom{align-items:stretch;flex-direction:column}.deposit-btn{justify-content:center}.bottom-note{font-size:8px}.footer{font-size:7px}.dialog{padding:8px}.dialog-top{margin-bottom:10px}.dialog h2{font-size:16px}.envelope-card{grid-template-columns:62px minmax(0,1fr);gap:8px}.envelope-art{height:54px}.envelope-date{grid-column:2;text-align:left}.letter-sheet{padding:22px 16px;min-height:300px}.letter-watermark{right:20px;top:19px;width:44px;height:44px}.letter-fields{grid-template-columns:1fr}.key-stage{height:108px}}
@media(max-width:380px){.brand-name{font-size:11px}.brand-mark{width:25px;height:25px}.masthead-right{display:none}.box-inner{min-height:142px}.box-door{height:61px}.box-topline{font-size:7px}}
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
<section class="process-rail" aria-label="郵政四階段">
<div class="process-head"><span>THE FOUR STAGES OF IMPERIAL POST</span><span>FROM DELIVERY TO CORRESPONDENCE</span></div>
<div class="process-grid">
<div class="process-step"><i>01</i><div><b>黃銅郵筒</b><small>十二格獨立金屬櫃體</small></div></div>
<div class="process-step"><i>02</i><div><b>封裝信件</b><small>紙張、封蠟與郵戳</small></div></div>
<div class="process-step"><i>03</i><div><b>鑰匙開鎖</b><small>插入鎖孔、轉動鎖芯</small></div></div>
<div class="process-step"><i>04</i><div><b>拆閱信箋</b><small>正式信頭與私人內容</small></div></div>
</div>
</section>
<section class="model-stage" id="modelStage" aria-label="黃銅郵筒三維模型"><div class="model-loading" id="modelLoading">正在載入黃銅郵筒模型……</div><div class="model-caption">WONGMING IMPERIAL MAILBOX · 3D MODEL</div><div class="model-hint">拖曳旋轉　·　滾輪縮放</div></section>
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
 b.innerHTML='<div class="box-inner"><div class="box-topline"><span>WME / PRIVATE BOX</span><span>NO. '+String(i).padStart(2,"0")+'</span></div><div class="box-door"><div class="door-rivet r1"></div><div class="door-rivet r2"></div><div class="door-rivet r3"></div><div class="door-rivet r4"></div><div class="mail-slot"></div><div class="slot-lip"></div><div class="door-handle"></div><div class="door-engraving"></div><div class="keyhole"></div><div class="hinge"></div></div><div class="nameplate"><span>第</span><b>'+i+'</b><span>號郵筒</span></div><div class="box-foot"><span>PERSONAL MAIL</span><span class="status-mark"><i></i> LOCKED</span></div></div>';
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
    var art=document.createElement("div");art.className="envelope-art";var flap=document.createElement("i");flap.className="envelope-flap";var seal=document.createElement("div");seal.className="envelope-seal";seal.textContent="郵";var postmark=document.createElement("span");postmark.className="envelope-postmark";postmark.textContent="WME · POST";art.append(flap,seal,postmark);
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
 showDialog('<div class="dialog-top"><div><div class="dialog-kicker">PRIVATE CORRESPONDENCE · SEALED LETTER</div><h2>信件閱覽</h2></div>'+closeButton()+'</div><article class="letter-sheet"><div class="letter-watermark">郵</div><div class="letter-postmark">WONGMING<br>POST<br>1995</div><header class="letter-head"><small>WONGMING EMPIRE · POSTAL SERVICE</small><h3>黃名帝國郵政總局</h3></header><div class="letter-fields"><div>寄件人：<b>'+escapeHtml(m.sender_name||"未署名")+'</b></div><div>收件人：<b>第 '+active+' 號郵筒</b></div><div>寄件地址：<b>'+escapeHtml(m.sender_email||"未提供")+'</b></div><div>收信日期：<b>'+escapeHtml(fmtDate(m.created_at))+'</b></div></div><div class="letter-subject">主旨：'+escapeHtml(m.subject||"（無主旨）")+'</div><div class="letter-body">'+escapeHtml(m.body||"")+'</div><footer class="letter-footer"><span>此信由黃名帝國郵政私人郵筒送達</span><span class="letter-stamp">郵</span></footer></article><div class="actions"><button class="action secondary" id="backInbox" type="button">← 返回收件匣</button></div>');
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
 setTimeout(function(){fly.remove();var box=document.querySelector('.box[data-box="'+id+'"]');if(box){box.classList.add("deposit-flash","is-open");setTimeout(function(){box.classList.remove("is-open");box.classList.remove("deposit-flash")},1400)}},950);
}
document.getElementById("writeTrigger").addEventListener("click",openCompose);
})();
</script>

<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"}}</script>
<script type="module">
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js";
const host=document.getElementById("modelStage"),loading=document.getElementById("modelLoading");
if(host){
 const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(34,1,.01,1000);camera.position.set(5,3.5,7);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;host.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xffe8bd,0x303b2d,2.1));
 const key=new THREE.DirectionalLight(0xffd88a,3.2);key.position.set(5,8,6);scene.add(key);
 const fill=new THREE.DirectionalLight(0xc4d6ff,1.4);fill.position.set(-6,3,-4);scene.add(fill);
 let model,drag=false,px=0,py=0,rx=0,ry=0,zoom=1;
 new GLTFLoader().load("https://raw.githubusercontent.com/annynn1990/WME-mail/main/mailbox.glb.glb",g=>{
  model=g.scene;scene.add(model);const box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
  model.position.sub(center);const max=Math.max(size.x,size.y,size.z);model.scale.setScalar(4.1/max);camera.position.set(5,3.5,7);camera.lookAt(0,0,0);loading.remove();
 },e=>{if(e.total)loading.textContent="載入模型 "+Math.round(e.loaded/e.total*100)+"%"},e=>{loading.textContent="模型載入失敗，請確認網絡連線";console.error(e)});
 function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(host);resize();
 renderer.domElement.addEventListener("pointerdown",e=>{drag=true;px=e.clientX;py=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});
 renderer.domElement.addEventListener("pointermove",e=>{if(!drag)return;ry+=(e.clientX-px)*.009;rx+=(e.clientY-py)*.006;rx=Math.max(-.7,Math.min(.7,rx));px=e.clientX;py=e.clientY});
 renderer.domElement.addEventListener("pointerup",()=>drag=false);renderer.domElement.addEventListener("pointercancel",()=>drag=false);
 renderer.domElement.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(.65,Math.min(1.7,zoom+e.deltaY*.001));},{passive:false});
 function frame(){requestAnimationFrame(frame);if(model){if(!drag)ry+=.0022;model.rotation.set(rx,ry,0);camera.position.set(5/zoom,3.5/zoom,7/zoom);camera.lookAt(0,0,0)}renderer.render(scene,camera)}frame();
}
</script>
</body>
</html>`;

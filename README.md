<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>TronDashBoard 0.009 — LiveChain ATM — Wallet DApp</title>
<style>
:root{
  --bg:#05090b;
  --panel:#0d1418e8;
  --panel2:#10191ee8;
  --red:#e50914;
  --gold:#d8ad45;
  --gold2:#ffe39a;
  --cyan:#00c7d4;
  --cyan2:#48f3ff;
  --green:#36e28b;
  --text:#edf2f5;
  --muted:#8d9aa3;
  --line:#243139;
  --grid:#0b262b;
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);font-family:Inter,Segoe UI,Arial,sans-serif}
body{
  overflow-x:hidden;
  background:
    radial-gradient(circle at 50% -10%,#0e58631f,transparent 34%),
    linear-gradient(90deg,transparent 49.8%,#00c7d408 50%,transparent 50.2%),
    var(--bg);
}
body:after{
  content:"";position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:
    linear-gradient(var(--grid) 1px,transparent 1px),
    linear-gradient(90deg,var(--grid) 1px,transparent 1px);
  background-size:52px 52px;
  opacity:.55;
}
button,input,textarea,select{font:inherit}
button{cursor:pointer}
.hidden{display:none!important}
.portal{min-height:100vh;display:grid;place-items:center;padding:24px;position:relative;z-index:1}
.vault{
  width:min(720px,100%);position:relative;padding:42px;
  border:1px solid #4a2a1c;border-radius:24px;
  background:linear-gradient(145deg,#151515ed,#050708ed);
  box-shadow:0 30px 90px #000,0 0 50px #e5091410,inset 0 1px #fff2;
  backdrop-filter:blur(18px)
}
.vault:before{
  content:"";position:absolute;inset:12px;border:1px solid #d8ad4528;
  border-radius:17px;pointer-events:none
}
.portalMark{text-align:center;letter-spacing:5px;color:var(--gold2);font-size:12px;font-weight:800}
.portalTitle{text-align:center;font:500 clamp(34px,6vw,62px) Georgia,serif;margin:12px 0 5px}
.portalSub{text-align:center;color:#999;margin-bottom:35px}
.door{position:absolute;inset:0;border-radius:24px;border:1px solid transparent;pointer-events:none;transition:.5s}
.door.live{border-color:#36e28b88;box-shadow:0 0 0 1px #36e28b22,0 0 30px #36e28b22,inset 0 0 30px #36e28b0c}
.door.live:after{content:"";position:absolute;inset:0;border-radius:24px;box-shadow:0 0 20px #36e28b44;animation:pulse 1.8s ease-in-out infinite}
@keyframes pulse{50%{opacity:.35}}
.field label{display:block;color:#aaa;font-size:11px;letter-spacing:1.5px;margin-bottom:8px}
.addressInput,.input,.textarea,.select{
  width:100%;padding:14px 16px;background:#070b0d;color:#fff;
  border:1px solid #254049;border-radius:10px;outline:none
}
.addressInput{font:14px ui-monospace,monospace}
.addressInput:focus,.input:focus,.textarea:focus,.select:focus{
  border-color:var(--cyan);box-shadow:0 0 20px #00c7d418
}
.enter{
  width:100%;margin-top:15px;padding:15px;border-radius:10px;
  border:1px solid #e8c55d;background:linear-gradient(#e7c05b,#956b15);
  color:#080604;font-weight:900;letter-spacing:2px
}
.enter:disabled{opacity:.45;cursor:not-allowed}
.verify{display:flex;align-items:center;justify-content:center;gap:9px;margin-top:17px;min-height:20px;font:11px ui-monospace,monospace;color:#777}
.led,.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#555}
.led.live,.dot.live{background:var(--green);box-shadow:0 0 8px var(--green),0 0 20px #36e28b88}
.led.bad,.dot.bad{background:var(--red);box-shadow:0 0 8px var(--red)}
.portalNote{text-align:center;color:#666;font-size:11px;line-height:1.5;margin-top:22px}
.scanLine{height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:.35;margin:25px 0}

.app{
  position:relative;z-index:1;display:grid;grid-template-columns:245px 1fr;min-height:100vh
}
.sidebar{
  background:#05090bea;border-right:1px solid #15343a;padding:17px;
  position:sticky;top:0;height:100vh;overflow:auto;backdrop-filter:blur(16px)
}
.brand{display:flex;align-items:center;gap:10px;margin-bottom:23px}
.brandMark{font-size:27px;color:var(--cyan2);text-shadow:0 0 12px #00c7d488}
.brand b{letter-spacing:2px}
.brand small{display:block;color:var(--red);font-size:9px;letter-spacing:1px}
.nav button{
  width:100%;background:transparent;border:1px solid transparent;color:#9ba8af;
  text-align:left;padding:10px 11px;border-radius:8px;margin:2px 0
}
.nav button:hover,.nav button.active{
  color:#fff;background:linear-gradient(90deg,#062f34,#100e0e);
  border-color:#12616a;box-shadow:0 0 16px #00c7d414
}
.connection{
  margin-top:18px;padding:12px;border:1px solid #173d43;border-radius:11px;
  background:#071013;font-size:11px
}
.vaultGlow{
  border-color:#36e28b66!important;
  box-shadow:0 0 0 1px #36e28b12,0 0 28px #36e28b18,inset 0 0 25px #36e28b08!important
}
main{min-width:0}
.top{
  height:67px;border-bottom:1px solid #183036;background:#05090be8;
  backdrop-filter:blur(12px);display:flex;align-items:center;gap:10px;
  padding:10px 19px;position:sticky;top:0;z-index:10
}
.search{
  flex:1;max-width:600px;background:#0b1114;border:1px solid #20353b;
  color:#fff;border-radius:20px;padding:10px 15px
}
.liveBadge{
  display:flex;align-items:center;gap:7px;padding:8px 11px;border:1px solid #19454b;
  border-radius:20px;font-size:10px;font-weight:800
}
.liveBadge.live{border-color:#36e28b66;box-shadow:0 0 17px #36e28b18}
.btn{
  padding:10px 13px;border-radius:8px;border:1px solid #294049;background:#0c1518;color:#fff
}
.goldBtn{background:linear-gradient(#e7c05b,#946b16);border-color:#f3d77a;color:#080604;font-weight:800}
.redBtn{background:linear-gradient(#e51a24,#860008);border-color:#ff555c}
.cyanBtn{background:linear-gradient(#00cbd7,#00757d);border-color:#37eff8;color:#031012;font-weight:800}
.page{display:none}
.page.active{display:block}
.hero{position:relative;padding:27px;min-height:310px}
.heroGrid{display:grid;grid-template-columns:1fr .85fr;gap:15px;position:relative;z-index:2}
.glass{
  background:linear-gradient(145deg,#121b1fdc,#080e10e8);
  border:1px solid #21343b;border-radius:15px;padding:18px;
  box-shadow:0 16px 45px #0008,inset 0 1px #fff0b;backdrop-filter:blur(16px)
}
.walletFrame{max-width:560px}
.eyebrow{font-size:10px;letter-spacing:2px;color:#8da0a8;font-weight:800}
.address{font:12px ui-monospace,monospace;color:#a5b1b7;word-break:break-all;margin-top:7px}
.balance{font-size:41px;font-weight:850;margin:18px 0 3px;letter-spacing:-1px}
.balanceUSD{font-size:48px}
.green{color:var(--green)}
.cyan{color:var(--cyan)}
.gold{color:var(--gold2)}
.red{color:#ff5960}
.muted{color:var(--muted)}
.buttons{display:flex;gap:8px;flex-wrap:wrap;margin-top:15px}
.section{padding:8px 27px 23px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.wide{grid-column:span 2}
.row{display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid #1b2a2f}
.row:last-child{border:0}
.table{width:100%;border-collapse:collapse}
.table th,.table td{padding:10px 6px;border-bottom:1px solid #1b2a2f;text-align:left}
.table th{font-size:10px;color:#77858c}
.textarea{min-height:110px;resize:vertical}
.field{margin:12px 0}
.log{height:170px;overflow:auto;background:#040708;border:1px solid #1b2a2f;border-radius:9px;padding:11px;font:11px ui-monospace,monospace}
.status{font:11px ui-monospace,monospace;margin-top:9px;min-height:17px}
.cardVisual{
  height:180px;border-radius:14px;padding:17px;
  background:radial-gradient(circle at 78% 25%,#a80000,#160000 45%,#050505 82%);
  border:1px solid #d52a2a;box-shadow:inset 0 0 30px #ff001122
}
.assetGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.assetCard{
  display:grid;grid-template-columns:68px 1fr auto;gap:14px;align-items:center;
  padding:16px;border-radius:16px;background:#10181c;
  border:1px solid #24353b;box-shadow:inset 0 1px #fff1;
  transition:.2s
}
.assetCard:hover{border-color:#00aab6;box-shadow:0 12px 30px #0008,0 0 20px #00c7d40a}
.assetIcon{
  width:56px;height:56px;border-radius:50%;display:grid;place-items:center;
  background:#07363b;color:var(--cyan);font-size:25px;border:1px solid #0a6d75
}
.assetName{font-weight:800;font-size:18px}
.badge{
  display:inline-block;padding:5px 9px;border-radius:14px;background:#20282d;
  color:#d5dde1;font-size:10px;margin-left:6px
}
.assetSub{color:#87959c;margin-top:8px;font-size:13px}
.assetRight{text-align:right}
.assetUSD{font-size:22px;font-weight:850}
.assetPrice{font:12px ui-monospace,monospace;color:#87959c;margin-top:6px}
.statGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.stat{
  padding:17px;border:1px solid #23343a;border-radius:14px;background:#0d1519
}
.stat b{display:block;font-size:27px;margin-top:7px}
.txCard{
  padding:18px;border:1px solid #24343a;border-radius:16px;background:#10181c;margin-bottom:12px
}
.txHead{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}
.txTitle{font-size:18px;font-weight:800}
.successBadge{
  color:#45e994;border:1px solid #1a754b;background:#08261a;
  border-radius:15px;padding:5px 9px;font-size:11px
}
.filterRow{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
.filter{border:1px solid #263940;background:#0c1518;color:#9caab1;border-radius:18px;padding:9px 15px}
.filter.active{border-color:#00aab6;color:#00e7ef;background:#082b2f}
.contractEmpty{
  min-height:400px;border:1px dashed #263940;border-radius:20px;display:grid;
  place-items:center;text-align:center;padding:30px;background:#09101388
}
.functionChip{
  display:inline-block;margin:4px;padding:7px 10px;border:1px solid #254049;
  border-radius:18px;color:#9cecf2;background:#081619;font:11px ui-monospace,monospace
}
.footer{padding:20px 27px;color:#56656c;border-top:1px solid #183036;font-size:10px}
@media(max-width:1000px){
  .app{grid-template-columns:70px 1fr}
  .sidebar{padding:9px}
  .brand b,.brand small,.nav span,.connection{display:none}
  .nav button{text-align:center}
  .heroGrid,.grid{grid-template-columns:1fr}
  .wide{grid-column:auto}
  .assetGrid{grid-template-columns:1fr}
}
@media(max-width:650px){
  .top{padding:9px}
  .liveBadge{display:none}
  .hero{padding:14px}
  .section{padding:8px 14px 16px}
  .vault{padding:28px 20px}
  .statGrid{grid-template-columns:repeat(2,1fr)}
  .assetCard{grid-template-columns:52px 1fr}
  .assetRight{grid-column:2;text-align:left}
}

/* ============================================================
   TRONDASHBOARD — WALLET PRESENTATION / FIT LAYER
   Built on the supplied 0.009 LiveChainATM source.
   ============================================================ */

:root{
  --wallet-radius:18px;
  --wallet-gap:14px;
  --wallet-card:#0b1519;
  --wallet-card-hi:#122126;
}

.walletActionBar{
  display:grid;
  grid-template-columns:repeat(5,minmax(0,1fr));
  gap:10px;
  margin-top:18px;
}

.walletAction{
  min-width:0;
  min-height:70px;
  border:1px solid #263d44;
  border-radius:14px;
  background:linear-gradient(145deg,#101b1f,#071013);
  color:#fff;
  padding:12px 8px;
  font-weight:850;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:5px;
  transition:.2s ease;
}

.walletAction:hover{
  transform:translateY(-1px);
  border-color:var(--cyan);
  box-shadow:0 0 20px #00c7d412;
}
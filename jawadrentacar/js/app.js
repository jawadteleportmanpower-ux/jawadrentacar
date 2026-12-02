@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

:root {
  --brand: #ff7a00;
  --brand-hover: #e56d00;
  --brand-soft: rgba(255, 122, 0, 0.14);
  --bg: #0b0d11;
  --surface: #13171f;
  --surface-2: #1a202c;
  --text: #f3f5f8;
  --muted: #9aa3b2;
  --border: rgba(255, 255, 255, 0.09);
  --radius: 14px;
  --shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  color-scheme: dark;
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 84px; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font: 15px/1.65 'Inter', system-ui, sans-serif;
  overflow-x: hidden;
}

h1, h2, h3, h4, .logo {
  font-family: 'Plus Jakarta Sans', sans-serif;
  margin: 0;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

a { color: inherit; text-decoration: none; transition: 0.2s ease; }
img { max-width: 100%; display: block; }
.w { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
section { padding: 68px 0; }
.alt { background: var(--surface); border-block: 1px solid var(--border); }

/* Buttons */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 12px 24px; border-radius: 10px;
  font: 600 14px 'Plus Jakarta Sans', sans-serif;
  border: 1.5px solid var(--brand); background: var(--brand); color: #fff;
  cursor: pointer; min-height: 46px; transition: 0.2s ease;
}
.btn:hover { background: var(--brand-hover); border-color: var(--brand-hover); transform: translateY(-1px); }
.btn.out { background: transparent; color: var(--brand); }
.btn.out:hover { background: var(--brand); color: #fff; }

/* Sticky Glass Header */
header {
  position: sticky; top: 0; z-index: 50;
  background: rgba(11, 13, 17, 0.88);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
}
header .w { display: flex; align-items: center; justify-content: space-between; height: 72px; gap: 16px; }
.logo { font-size: 20px; font-weight: 800; color: #fff; display: flex; align-items: center; gap: 8px; }
.logo span { color: var(--brand); }
.logo img { height: 40px; width: auto; }

nav { display: flex; gap: 24px; font-weight: 500; font-size: 14px; }
nav a { padding: 24px 0; border-bottom: 2px solid transparent; color: #cbd5e1; }
nav a:hover, nav a.on { color: var(--brand); border-color: var(--brand); }

.nav-r { display: flex; align-items: center; gap: 12px; }
.ph-n { font-weight: 600; font-size: 13.5px; color: var(--muted); display: none; }
.ph-n:hover { color: #fff; }
.mb { display: none; background: none; border: 0; color: #fff; padding: 8px; cursor: pointer; }

@media (min-width: 1060px) { .ph-n { display: inline-block; } }
@media (max-width: 900px) {
  nav { display: none; }
  .mb { display: block; }
  header.open nav {
    display: flex; flex-direction: column; position: absolute;
    top: 72px; left: 0; right: 0; background: var(--surface);
    padding: 8px 20px 18px; border-bottom: 1px solid var(--border); gap: 0;
  }
  header.open nav a { padding: 14px 0; border-bottom: 1px solid var(--border); }
}

/* Home Hero */
.hero {
  position: relative; min-height: 530px; display: grid; align-items: center;
  background: radial-gradient(circle at 80% 25%, rgba(255, 122, 0, 0.16), transparent 55%), #090b0f;
  border-bottom: 1px solid var(--border); overflow: hidden;
}
.hero-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.25; }
.hero::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(95deg, rgba(11, 13, 17, 0.96) 35%, rgba(11, 13, 17, 0.55) 100%);
}
.hi { position: relative; z-index: 2; padding: 60px 0; max-width: 650px; }
.badge {
  display: inline-block; background: var(--brand-soft); color: var(--brand);
  border: 1px solid rgba(255, 122, 0, 0.35);
  font-weight: 700; font-size: 12.5px; padding: 6px 14px; border-radius: 99px; margin-bottom: 16px;
}
.hero h1 { font-size: clamp(32px, 5vw, 50px); font-weight: 800; color: #fff; }
.hero h1 em, .ph2 h1 em { font-style: normal; color: var(--brand); }
.hero p { color: #cbd5e1; margin: 16px 0 28px; font-size: 16px; max-width: 560px; }
.h-acts { display: flex; flex-wrap: wrap; gap: 12px; }

/* Inner Page Hero & Breadcrumb */
.crumb { font-size: 13px; color: var(--muted); padding: 16px 0; }
.crumb a:hover { color: var(--brand); }
.ph2 {
  background: radial-gradient(circle at 80% 20%, rgba(255, 122, 0, 0.14), transparent 55%), var(--surface);
  border-bottom: 1px solid var(--border); padding: 48px 0;
}
.hg { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 36px; align-items: center; }
.ph2 h1 { font-size: clamp(28px, 4.2vw, 44px); font-weight: 800; }
.ph2 p { color: var(--muted); max-width: 540px; margin: 14px 0 24px; font-size: 15.5px; }
.ph2 img {
  width: 100%; border-radius: 18px; background: var(--surface-2);
  border: 1px solid var(--border); padding: 12px; object-fit: contain;
}

/* Section Titles */
.ttl {
  text-align: center; margin-bottom: 10px; font-size: clamp(24px, 3.4vw, 34px);
  display: flex; align-items: center; justify-content: center; gap: 14px;
}
.ttl::before, .ttl::after { content: ""; width: 42px; height: 2px; background: var(--brand); }
.sub { text-align: center; color: var(--muted); margin: 0 auto 34px; max-width: 600px; }

/* Fleet Cards */
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(285px, 1fr)); gap: 22px; }
.card {
  background: var(--bg); border: 1px solid var(--border); border-radius: 16px;
  overflow: hidden; display: flex; flex-direction: column;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
.card:hover { transform: translateY(-4px); border-color: rgba(255, 122, 0, 0.45); box-shadow: var(--shadow); }
.pic { aspect-ratio: 16/10; background: var(--surface-2); display: grid; place-items: center; padding: 14px; }
.pic img { width: 100%; height: 100%; object-fit: contain; }
.cb { padding: 18px; display: flex; flex-direction: column; gap: 6px; flex: 1; text-align: center; }
.cb h3 { font-size: 18px; }
.cb .t { font-size: 13px; color: var(--muted); }
.cb .p { font-size: 14px; font-weight: 700; color: var(--brand); margin: 4px 0 12px; }
.acts2 { display: flex; gap: 8px; margin-top: auto; justify-content: center; }
.acts2 .btn { flex: 1; padding: 9px 12px; min-height: 40px; font-size: 13px; }

/* Facts, Pricing & Tables */
.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 14px; }
.facts div { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px 18px; }
.facts span { font-size: 12px; color: var(--muted); display: block; margin-bottom: 2px; }
.facts b { font-size: 15px; font-weight: 700; }

.pgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; margin-bottom: 24px; }
.pc { background: var(--surface); border: 1px solid var(--border); border-top: 3px solid var(--brand); border-radius: 16px; padding: 24px; }
.pc span { font-size: 13px; font-weight: 600; color: var(--muted); }
.pc b { display: block; font-size: 28px; font-weight: 800; margin: 6px 0; }
.pc b small { font-size: 14px; color: var(--muted); font-weight: 500; }
.pc p { margin: 0; font-size: 13.5px; color: var(--muted); }

.tw { overflow-x: auto; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
.tb { width: 100%; border-collapse: collapse; font-size: 14.5px; }
.tb th, .tb td { text-align: left; padding: 14px 18px; border-bottom: 1px solid var(--border); }
.tb tr:last-child th, .tb tr:last-child td { border-bottom: 0; }
.tb th { width: 38%; font-weight: 600; }
.tb td { color: var(--muted); }
.tb .q { color: var(--brand); font-weight: 700; }

/* Calculator & Forms */
.calc { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 24px; align-items: start; }
.fm { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.fm .full { grid-column: 1 / -1; }
label { display: block; font-size: 12.5px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
input, select, textarea {
  width: 100%; min-height: 46px; padding: 10px 14px;
  border: 1px solid var(--border); border-radius: 10px;
  background: var(--bg); color: var(--text); font: 500 14.5px 'Inter', sans-serif;
}
input:focus, select:focus { outline: 2px solid var(--brand); border-color: transparent; }

.res { background: var(--bg); border: 1px solid var(--border); border-radius: 16px; padding: 24px; position: sticky; top: 90px; }
.res h3 { margin-bottom: 14px; font-size: 18px; }
.res .ln { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 14px; }
.res .tot { font-size: 21px; font-weight: 800; color: var(--brand); border: 0; padding-top: 14px; }
.res p { font-size: 12px; color: var(--muted); margin: 10px 0 16px; }

/* Grids (Services, Steps, Boxes) */
.sgrid, .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(245px, 1fr)); gap: 18px; }
.sc, .st, .box { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 24px; }
.alt .sc, .alt .st, .alt .box { background: var(--bg); }
.sc h3, .box h3 { font-size: 18px; color: var(--brand); margin-bottom: 8px; }
.sc p, .st p, .box ul { margin: 0; font-size: 14px; color: var(--muted); }
.box ul { padding-left: 18px; }
.box li { margin-bottom: 6px; }
.st b {
  display: inline-grid; place-items: center; width: 34px; height: 34px; border-radius: 10px;
  background: var(--brand-soft); color: var(--brand); font-size: 15px; margin-bottom: 12px;
  border: 1px solid rgba(255, 122, 0, 0.35);
}
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

/* FAQs */
details { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; margin-bottom: 10px; }
summary { cursor: pointer; font-weight: 600; font-size: 15px; }
details p { margin: 10px 0 0; color: var(--muted); font-size: 14px; }

/* Modal & Floating Actions */
.pop {
  position: fixed; inset: 0; z-index: 100; background: rgba(0, 0, 0, 0.76);
  backdrop-filter: blur(6px); display: grid; place-items: center; padding: 16px;
}
.pop[hidden] { display: none; }
.pbx { background: var(--surface); border: 1px solid var(--border); border-radius: 18px; max-width: 520px; width: 100%; padding: 28px; position: relative; box-shadow: var(--shadow); }
.px { position: absolute; right: 14px; top: 10px; border: 0; background: none; color: var(--muted); font-size: 28px; cursor: pointer; }
.pg2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.pg2 .full { grid-column: 1 / -1; }
.seg { display: flex; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
.seg input { display: none; }
.seg label { flex: 1; margin: 0; text-align: center; padding: 11px; cursor: pointer; font-size: 13px; }
.seg input:checked + label { background: var(--brand); color: #fff; }

.wa { position: fixed; right: 18px; bottom: 18px; z-index: 40; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45); }
.mbar { display: none; }

/* Footer */
footer { background: #07090c; color: var(--muted); font-size: 14px; padding: 48px 0 28px; border-top: 1px solid var(--border); }
footer .w { display: flex; flex-wrap: wrap; gap: 32px; justify-content: space-between; }
footer h4 { color: #fff; margin-bottom: 10px; font-size: 14.5px; }
footer a { display: block; padding: 3px 0; }
footer a:hover { color: var(--brand); }
.fine { width: 100%; border-top: 1px solid var(--border); padding-top: 18px; font-size: 12.5px; }

@media (max-width: 820px) {
  .hg, .calc, .two { grid-template-columns: 1fr; }
  .res { position: static; }
}
@media (max-width: 700px) {
  .pg2 { grid-template-columns: 1fr; }
  .mbar { display: flex; position: fixed; left: 0; right: 0; bottom: 0; z-index: 50; background: var(--surface); border-top: 1px solid var(--border); padding: 10px 14px; gap: 10px; }
  .mbar .btn { flex: 1; min-height: 44px; }
  .wa { display: none; }
  body { padding-bottom: 70px; }
}

/* OUR WEDDING 방문자 수 — 브라우저마다 무작위 번호 하나로 "오늘 왔음"을 하루 한 번만 남긴다.
 * 이름·이메일·IP는 보내지 않음. 운영자 화면(admin.html)의 「방문자」 탭에서 숫자로 봄.
 * 가계부(app.html)를 열면 app, 가계부에 적힌 게 있으면 wrote 도 같이 남김.
 * 운영자가 admin.html 에 로그인한 브라우저는 ow-nocount 가 붙어 세지 않음.
 */
(function () {
  let done; window.OWCOUNT = new Promise(r => (done = r)); setTimeout(() => done(), 4000);   // 기록 끝(또는 4초) 뒤 첫 화면 숫자 불러오기
  try {
    if (!/ourwedding\.kr$/.test(location.hostname) || navigator.webdriver || localStorage.getItem("ow-nocount")) return done();   // 진짜 사이트에서만
    const URL = "https://bgcvkriygfeclidzvlfc.supabase.co", KEY = "sb_publishable_oqAUnDiXPGAafHvB19scWA_6NCFm1pH";
    let id = localStorage.getItem("ow-client");
    if (!id) { id = crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)); localStorage.setItem("ow-client", id); }
    const day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);   // 한국 날짜
    const app = /app\.html$/.test(location.pathname);
    let wrote = false;
    if (app) { try { const d = JSON.parse(localStorage.getItem("ourwedding-ledger-v1") || "null"); wrote = !!(d && !(d.profile && d.profile.demo) && ((d.exp && d.exp.length) || (d.guests && d.guests.length) || (d.budget && Object.keys(d.budget).length) || (d.done && d.done.length))); } catch (e) {} }
    const was = (localStorage.getItem("ow-ping") || "").split("|");
    if (was[0] === day && (!app || was[1] === "1") && (!wrote || was[2] === "1")) return done();   // 오늘 이미 남김
    const send = () => fetch(URL + "/rest/v1/rpc/ping", {
      method: "POST", keepalive: true,
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_client: id, p_app: app || was[0] === day && was[1] === "1", p_wrote: wrote || was[0] === day && was[2] === "1" })
    }).then(r => { if (r.ok) localStorage.setItem("ow-ping", day + "|" + (app || (was[0] === day && was[1] === "1") ? 1 : 0) + "|" + (wrote || (was[0] === day && was[2] === "1") ? 1 : 0)); }).catch(() => {}).then(() => done());
    setTimeout(send, 600);   // 화면 먼저 뜨고 나서
  } catch (e) { done(); }
})();

/* DRAFT tracker.js (tracking/SEO rollout, 30 Dec 2026). Not installed anywhere.
   For a public page that has no tracker yet. It speaks the message format of the existing collector (/api/t).
   Load: <script src="/tracker.js" defer></script>   Sections: elements with data-sec or section[id].
   Buttons and choices: data-t="name" or data-step="setup_start|step_complete|back_click|next_click|checkout_start|pdf_download|data_delete_confirm|referral_share".
   Radio, checkbox, dropdown: data-choice="field" records field and option key only. Nothing a person types is ever read.
   data-need-consent on the script tag: no id is made or stored until localStorage "visit-consent" is "yes". */
(function () {
  try {
    var n = navigator, d = document, w = window, me = d.currentScript;
    var quiet = n.globalPrivacyControl === true || n.doNotTrack === "1" || w.doNotTrack === "1";
    if (me && me.hasAttribute("data-need-consent")) { var ok = ""; try { ok = localStorage.getItem("visit-consent"); } catch (e) {} if (ok !== "yes") quiet = true; }
    function hex(len) { var a = crypto.getRandomValues(new Uint8Array(len)), s = "", i; for (i = 0; i < len; i++) s += (a[i] + 256).toString(16).slice(1); return s; }
    var vid = "", sid = hex(12), first = true;
    if (!quiet) try {
      vid = localStorage.getItem("v_id") || ""; var born = +localStorage.getItem("v_at") || 0;
      if (!/^[a-f0-9]{32}$/.test(vid) || Date.now() - born > 31536e6) { vid = hex(16); localStorage.setItem("v_id", vid); localStorage.setItem("v_at", Date.now()); }
      var last = +sessionStorage.getItem("v_t") || 0, old = sessionStorage.getItem("v_s");
      if (old && Date.now() - last < 18e5) { sid = old; first = false; } else sessionStorage.setItem("v_s", sid);
      sessionStorage.setItem("v_t", Date.now());
    } catch (e) {}
    var path = location.pathname, q = [], open = {}, top = 0, shownAt = Date.now(), shown = 0, cur = "";
    function add(e) { e.p = path; q.push(e); if (q.length >= 20) send(); }
    function send() {
      while (q.length) {
        var b = { s: sid, g: quiet ? 1 : 0, dv: innerWidth < 700 ? "mobile" : innerWidth < 1100 ? "tablet" : "desktop", l: (n.language || "").slice(0, 12), e: q.splice(0, 20) };
        if (vid) b.d = vid;
        if (first) { first = false; b.lp = path; var p = new URLSearchParams(location.search); b.u = { s: p.get("utm_source"), m: p.get("utm_medium"), c: p.get("utm_campaign") }; try { b.r = new URL(d.referrer).hostname; } catch (e) {} }
        var t = JSON.stringify(b);
        try { if (!(n.sendBeacon && n.sendBeacon("/api/t", t))) fetch("/api/t", { method: "POST", body: t, keepalive: true }).catch(function () {}); } catch (e) {}
      }
    }
    function dwell(name) { if (open[name]) { add({ k: "sec", n: name, m: Date.now() - open[name] }); delete open[name]; } }
    function leave() {
      if (shownAt) { shown += Date.now() - shownAt; shownAt = 0; }
      Object.keys(open).forEach(dwell);
      add({ k: "exit", n: cur, m: shown, x: top }); send();
    }
    add({ k: "pv" });
    var io = w.IntersectionObserver && new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        var k = (x.target.getAttribute("data-sec") || x.target.id || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 24);
        if (!k) return; if (x.isIntersecting) { cur = k; open[k] = open[k] || Date.now(); } else dwell(k);
      });
    }, { threshold: 0.35 });
    function watch() { if (io) [].forEach.call(d.querySelectorAll("[data-sec],section[id]"), function (el) { io.observe(el); }); }
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", watch); else watch();
    addEventListener("scroll", function () {
      var pct = Math.min(100, Math.round((scrollY + innerHeight) / d.documentElement.scrollHeight * 100));
      [25, 50, 75, 100].forEach(function (m) { if (pct >= m && top < m) { top = m; add({ k: "act", n: "scroll_" + m }); } });
    }, { passive: true });
    d.addEventListener("click", function (ev) {
      var el = ev.target.closest && ev.target.closest("[data-step],[data-t]");
      if (el) { add({ k: "act", n: el.getAttribute("data-step") || el.getAttribute("data-t") }); send(); }
    }, true);
    d.addEventListener("change", function (ev) {
      var el = ev.target, f = el.closest && el.closest("[data-choice]");
      if (f && /^(radio|checkbox|select-one)$/.test(el.type)) add({ k: "act", n: "choice:" + f.getAttribute("data-choice"), v: String(el.value).slice(0, 40) });
    }, true);
    d.addEventListener("visibilitychange", function () { if (d.visibilityState === "hidden") leave(); else shownAt = Date.now(); });
    addEventListener("pagehide", function () { if (shownAt) leave(); });
  } catch (e) { /* measurement must never break a page */ }
})();

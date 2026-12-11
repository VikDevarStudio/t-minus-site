/* t-minus site: small progressive enhancements. Everything works without this file. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Copy buttons */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "sr";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function setState(btn, label, state) {
    btn.textContent = label;
    btn.setAttribute("data-state", state);
    window.setTimeout(function () {
      btn.textContent = "Copy";
      btn.removeAttribute("data-state");
    }, 2200);
  }
  Array.prototype.forEach.call(document.querySelectorAll("button.copy"), function (btn) {
    btn.hidden = false;
    var target = btn.getAttribute("data-copy-target");
    btn.setAttribute("aria-label", btn.getAttribute("aria-label") || "Copy command");
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (target) {
        var el = document.getElementById(target);
        if (el) text = el.textContent;
      }
      if (!text) return;
      var done = function () { setState(btn, "Copied", "done"); announce("Copied to the clipboard"); };
      var fail = function () {
        if (fallbackCopy(text)) { done(); }
        else {
          var pre = btn.parentNode && btn.parentNode.querySelector("pre");
          if (pre && window.getSelection) {
            var range = document.createRange();
            range.selectNodeContents(pre);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
            setState(btn, "Selected", "fail");
            announce("Copy isn't allowed here. The command is selected, so press Ctrl+C, or Cmd+C on a Mac.");
          } else {
            setState(btn, "Select it", "fail");
            announce("Copy isn't allowed here. Select the text and copy it yourself.");
          }
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        fail();
      }
    });
  });

  /* One polite live region for status messages */
  var live = document.createElement("p");
  live.className = "sr";
  live.setAttribute("role", "status");
  live.setAttribute("aria-live", "polite");
  document.body.appendChild(live);
  function announce(msg) {
    live.textContent = "";
    window.setTimeout(function () { live.textContent = msg; }, 50);
  }

  /* Mode picker */
  var picker = document.getElementById("picker");
  if (picker) {
    var out = document.getElementById("pick-out");
    var notes = {
      full: "Run the whole countdown, ending in a Go or No-Go verdict.",
      quick: "Blockers only, in about 10 to 15 minutes.",
      review: "The full audit, read-only. Nothing in your project changes.",
      diff: "Only what changed since the last audit, then fixes.",
      live: "Outside checks of a site you run. It looks and never attacks.",
      store: "App Store and Google Play rules, and real-phone behavior.",
      redteam: "A fresh attacker against your local app. Read-only.",
      verify: "Re-tests every fix from the last report.",
      promises: "Tests what your privacy policy, pricing and marketing pages promise, on a local copy.",
      timetravel: "Moves a local copy's clock forward to day 7, 30 and 365 and replays users."
    };
    picker.addEventListener("submit", function (e) { e.preventDefault(); });
    picker.addEventListener("change", function (e) {
      var mode = e.target && e.target.value;
      if (!mode || !notes[mode]) return;
      Array.prototype.forEach.call(document.querySelectorAll("tr[data-mode]"), function (tr) {
        tr.classList.toggle("hit", tr.getAttribute("data-mode") === mode);
      });
      out.textContent = "";
      var strong = document.createElement("code");
      strong.textContent = "/t-minus:" + mode;
      out.appendChild(document.createTextNode("Run "));
      out.appendChild(strong);
      out.appendChild(document.createTextNode(". " + notes[mode]));
    });
  }

  /* Replay the poll on the status board (only when motion is allowed) */
  var board = document.getElementById("board");
  var note = board && board.querySelector(".board-note");
  if (board && note && !reduceMotion) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "replay-btn";
    b.textContent = "Replay the poll";
    b.addEventListener("click", function () {
      board.classList.add("replay");
      void board.offsetWidth; /* restart the CSS animations */
      board.classList.remove("replay");
    });
    note.appendChild(b);
  }

  /* Field guide: mark the lesson in view in the contents */
  var toc = document.querySelector(".toc nav");
  if (toc && "IntersectionObserver" in window) {
    var links = {};
    Array.prototype.forEach.call(toc.querySelectorAll("a[href^='#']"), function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });
    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].removeAttribute("aria-current"); });
        var a = links[en.target.id];
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".lesson[id]"), function (s) { tocObserver.observe(s); });
  }

  /* Phone menu: a disclosure button. Without this script the full navigation stays visible. */
  var menuBtn = document.querySelector(".menu-btn");
  var menuNav = document.getElementById("site-nav");
  if (menuBtn && menuNav) {
    menuBtn.hidden = false;
    var setMenu = function (open, focusBtn) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuNav.classList.toggle("open", open);
      if (!open && focusBtn) menuBtn.focus();
    };
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true", false);
    });
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });
    document.addEventListener("click", function (e) {
      if (menuBtn.getAttribute("aria-expanded") !== "true") return;
      if (menuNav.contains(e.target) && e.target.closest("a")) { setMenu(false, false); return; }
      if (!menuNav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false, false);
    });
    if (window.matchMedia) {
      var wide = window.matchMedia("(min-width: 900px)");
      var onWide = function () { if (wide.matches) setMenu(false, false); };
      if (wide.addEventListener) wide.addEventListener("change", onWide);
      else if (wide.addListener) wide.addListener(onWide);
    }
  }
})();

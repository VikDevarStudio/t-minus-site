/* t-minus site: small progressive enhancements. Everything works without this file. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  /* Words the script writes, in the page's language */
  var ID = (doc.getAttribute("lang") || "").toLowerCase().indexOf("id") === 0;
  var T = ID ? {
    copy: "Salin", copied: "Tersalin", selected: "Terpilih", selectIt: "Pilih teksnya", copyLabel: "Salin perintah",
    copiedMsg: "Sudah disalin ke clipboard",
    selectedMsg: "Menyalin tidak diizinkan di sini. Perintahnya sudah dipilih, jadi tekan Ctrl+C, atau Cmd+C di Mac.",
    selectMsg: "Menyalin tidak diizinkan di sini. Pilih teksnya lalu salin sendiri.",
    replay: "Putar ulang poll"
  } : {
    copy: "Copy", copied: "Copied", selected: "Selected", selectIt: "Select it", copyLabel: "Copy command",
    copiedMsg: "Copied to the clipboard",
    selectedMsg: "Copy isn't allowed here. The command is selected, so press Ctrl+C, or Cmd+C on a Mac.",
    selectMsg: "Copy isn't allowed here. Select the text and copy it yourself.",
    replay: "Replay the poll"
  };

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
      btn.textContent = T.copy;
      btn.removeAttribute("data-state");
    }, 2200);
  }
  Array.prototype.forEach.call(document.querySelectorAll("button.copy"), function (btn) {
    btn.hidden = false;
    var target = btn.getAttribute("data-copy-target");
    btn.setAttribute("aria-label", btn.getAttribute("aria-label") || T.copyLabel);
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (target) {
        var el = document.getElementById(target);
        if (el) text = el.textContent;
      }
      if (!text) return;
      var done = function () { setState(btn, T.copied, "done"); announce(T.copiedMsg); };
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
            setState(btn, T.selected, "fail");
            announce(T.selectedMsg);
          } else {
            setState(btn, T.selectIt, "fail");
            announce(T.selectMsg);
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

  /* Replay the poll on the status board (only when motion is allowed) */
  var board = document.getElementById("board");
  var note = board && board.querySelector(".board-note");
  if (board && note && !reduceMotion) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "replay-btn";
    b.textContent = T.replay;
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

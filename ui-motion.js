"use strict";
(() => {
  // Only react to real visibility changes. Never animate initial render,
  // question/answer redraws, filtering, or restored scroll position.
  if (!Element.prototype.animate || !document.body || !window.matchMedia) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const sections = [
    "#practiceView", "#theoryView", "#homeworkView", "#challengeView", "#examView",
    "#mistakesView", "#cloudView", "#progressView", "#teacherView", "#favoritesView",
    "#theorySheetsView", "#theoryTrainerView", "#theoryFlashcardsView",
    "#practiceTopicScreen", "#workspace", 'section[id^="fipi"][id$="Workspace"]',
    "#hwWork", "#hwList", ".hd-pane", ".td-pane"
  ].join(",");
  const panels = [
    "#practicalPrototypeBank", "#partOne", "#partTwo",
    ".theory-topic-panel", ".mistake-group-body", ".mistake-preview"
  ].join(",");
  const running = new Map();
  const restoring = () => window.OGEPageRestorePending || window.OGEPageRestoring ||
    document.documentElement.hasAttribute("data-oge-restoring");
  function stop(el) {
    const old = running.get(el);
    if (old) { running.delete(el); old.cancel(); }
  }
  function cancelAll() {
    for (const el of [...running.keys()]) stop(el);
  }
  reduced.addEventListener?.("change", () => { if (reduced.matches) cancelAll(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) cancelAll(); });
  function visible(el) {
    return el.isConnected && !el.closest("[hidden]") && el.getClientRects().length > 0;
  }
  function animate(el, kind) {
    stop(el);
    // Opacity only: transforms on large sections interfere with fixed/sticky
    // elements, and height animations fight scroll restoration.
    const frames = [{ opacity: kind === "panel" ? 0.68 : 0.78 }, { opacity: 1 }];
    const animation = el.animate(frames, {
      duration: kind === "dialog" ? 160 : kind === "panel" ? 130 : 150,
      easing: "cubic-bezier(.2,.65,.3,1)",
      fill: "none"
    });
    running.set(el, animation);
    const clear = () => { if (running.get(el) === animation) running.delete(el); };
    animation.onfinish = clear;
    animation.oncancel = clear;
  }
  const hasClass = (value, name) => (value || "").split(/\s+/).includes(name);
  const observer = new MutationObserver(records => {
    if (reduced.matches || document.hidden || restoring()) { cancelAll(); return; }
    const entering = new Map();
    for (const {target: el, attributeName: attr, oldValue} of records) {
      if (!(el instanceof HTMLElement)) continue;
      if (attr.startsWith("data-fold-") && el.id === "practiceView") {
        const id = {"data-fold-practical":"practicalPrototypeBank","data-fold-first":"partOne","data-fold-second":"partTwo"}[attr];
        const panel = document.getElementById(id);
        if (!panel) continue;
        if (el.getAttribute(attr) === "closed") stop(panel);
        else if (oldValue === "closed") entering.set(panel, "panel");
      } else if (attr === "hidden" && el.matches(sections + "," + panels)) {
        if (el.hidden) { stop(el); continue; }
        if (oldValue !== null) entering.set(el, el.matches(sections) ? "section" : "panel");
      } else if (attr === "open" && el.matches("dialog,details")) {
        if (!el.open) {
          stop(el);
          for (const child of el.children) stop(child);
          continue;
        }
        if (oldValue !== null) continue;
        if (el.matches("dialog")) entering.set(el, "dialog");
        else if (el.closest("#theoryView,#practiceView,#examView,#cloudView") &&
                 !el.matches(".hd-menu")) {
          // Keep the summary stationary; reveal just the expanded content.
          for (const child of el.children) {
            if (!child.matches("summary")) entering.set(child, "panel");
          }
        }
      } else if (attr === "class" && el.matches(".hw-plan-row,.hw-custom-card")) {
        const expanded = el.classList.contains("is-expanded");
        if (expanded && !hasClass(oldValue, "is-expanded")) {
          for (const child of el.children)
            if (!child.matches(".hw-compact-row,.hw-custom-head,button"))
              entering.set(child, "panel");
        } else if (!expanded) {
          for (const child of el.children) stop(child);
        }
      }
    }
    for (const [el, kind] of entering) {
      if (!visible(el)) continue;
      // If opening a whole section, do not compound its opacity with child
      // animations. A subsequent genuine interaction may start a new one.
      let nested = false;
      for (let p = el.parentElement; p; p = p.parentElement)
        if (entering.has(p) && visible(p)) { nested = true; break; }
      if (!nested) animate(el, kind);
    }
    for (const el of running.keys())
      if (!visible(el)) stop(el);
  });
  observer.observe(document.body, {
    subtree: true, attributes: true, attributeOldValue: true,
    attributeFilter: ["hidden", "open", "class", "data-fold-practical", "data-fold-first", "data-fold-second"]
  });
})();

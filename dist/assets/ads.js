/* Fixed in-content AdSense slots (Dec 2026).
   Two placements, both between sections so they never cover content:
   1. List pages (Heroes, Spirit Beasts, Arcane Gems): one full-width ad after the first rows of cards.
   2. Detail pages (hero, beast, gem): one ad in the middle of the page (on hero pages, just above
      "Build & recommended equipment").
   Auto ads (vignette, side rails, phone anchor, Multiplex) are configured in AdSense, not here. */
(function(){
  if (navigator.webdriver) return;            // the prerender build must not bake ads into the HTML
  var CLIENT = "ca-pub-4771928066316852", SLOT = "8858028482", MAX = 3, pushed = 0;

  function slot(kind){
    var w = document.createElement("div");
    w.className = "adslot adslot-" + kind;
    w.setAttribute("aria-label", "Advertisement");
    var lab = document.createElement("div"); lab.className = "adlab"; lab.textContent = "Advertisement";
    var ins = document.createElement("ins");
    ins.className = "adsbygoogle"; ins.style.display = "block";
    ins.setAttribute("data-ad-client", CLIENT); ins.setAttribute("data-ad-slot", SLOT);
    ins.setAttribute("data-ad-format", "auto"); ins.setAttribute("data-full-width-responsive", "true");
    w.appendChild(lab); w.appendChild(ins);
    return w;
  }
  function fill(w){
    if (pushed >= MAX) { w.remove(); return; }
    pushed++;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }
  function visible(el){ return el && !el.hidden && el.offsetParent !== null; }

  /* list pages: after the 12th card of whichever list is showing */
  function list(){
    ["grid", "pgrid", "ggrid"].forEach(function(id){
      var g = document.getElementById(id);
      if (!visible(g) || g.querySelector(".adslot") || g.dataset.adDone) return;  // one per page load
      var cols = (getComputedStyle(g).gridTemplateColumns || "").split(" ").filter(Boolean).length || 1;
      var at = cols * Math.ceil(12 / cols);         // end of the row holding card 12, so no half-empty row
      if (g.children.length <= at) return;
      g.dataset.adDone = "1";
      var w = slot("list"); g.insertBefore(w, g.children[at]); fill(w);
    });
  }
  /* detail pages: above Build & recommended equipment (heroes), otherwise before the 2nd section */
  function detail(){
    ["detail", "pdetail", "gdetail"].forEach(function(id){
      var d = document.getElementById(id);
      if (!visible(d) || d.querySelector(".adslot") || d.dataset.adDone) return;
      var secs = d.querySelectorAll(":scope > .sec, :scope .sec");
      if (secs.length < 2) return;
      var target = null;
      if (id === "detail") target = d.querySelector(".eqsec");
      if (!target) target = secs[Math.min(2, secs.length - 1)];
      d.dataset.adDone = "1";
      var w = slot("detail"); target.parentNode.insertBefore(w, target); fill(w);
    });
  }
  function run(){ list(); detail(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(run, 300); });
  else setTimeout(run, 300);
  window.addEventListener("load", function(){ setTimeout(run, 500); });
})();

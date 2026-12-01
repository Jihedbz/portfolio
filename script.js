(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---- Scroll reveal: one quiet fade per block ---- */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---- Platform diagram readout ---- */
  var svg = document.getElementById("platform-svg");
  var title = document.getElementById("readout-title");
  var text = document.getElementById("readout-text");

  if (svg && title && text) {
    var nodes = svg.querySelectorAll(".node");

    function select(node) {
      nodes.forEach(function (n) { n.classList.remove("active"); });
      node.classList.add("active");
      title.textContent = node.getAttribute("data-title");
      text.textContent = node.getAttribute("data-text");
    }

    nodes.forEach(function (node) {
      node.setAttribute("aria-label", node.getAttribute("data-title") + ": " + node.getAttribute("data-text"));
      node.addEventListener("mouseenter", function () { select(node); });
      node.addEventListener("focus", function () { select(node); });
      node.addEventListener("click", function () { select(node); });
      node.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(node); }
      });
    });

    if (reduce) {
      svg.querySelectorAll(".packets").forEach(function (g) { g.remove(); });
    }
  }

  /* ---- Typing line ---- */
  var el = document.getElementById("typed");
  if (!el || reduce) return;

  var words = ["OpenShift", "Kubernetes", "Quarkus", "Apache Kafka", "Keycloak", "Argo CD and Tekton", "OpenTelemetry"];
  var w = 0, c = 0, deleting = false;

  function tick() {
    var word = words[w];
    el.textContent = word.slice(0, c);
    var delay = deleting ? 40 : 90;

    if (!deleting && c === word.length) {
      delay = 1500;
      deleting = true;
    } else if (deleting && c === 0) {
      deleting = false;
      w = (w + 1) % words.length;
      delay = 350;
    } else {
      c += deleting ? -1 : 1;
    }
    setTimeout(tick, delay);
  }

  el.textContent = "";
  setTimeout(tick, 600);
})();

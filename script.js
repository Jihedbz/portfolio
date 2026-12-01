(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Scroll reveal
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
    }, { threshold: 0.12 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 60 + "ms";
      io.observe(el);
    });
  }

  // Typing effect
  var el = document.getElementById("typed");
  if (!el || reduce) return;

  var words = ["OpenShift", "Kubernetes", "Quarkus", "Apache Kafka", "Keycloak", "Argo CD & Tekton", "OpenTelemetry"];
  var w = 0, c = 0, deleting = false;

  function tick() {
    var word = words[w];
    el.textContent = word.slice(0, c);
    var delay = deleting ? 45 : 95;

    if (!deleting && c === word.length) {
      delay = 1400;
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
  tick();
})();

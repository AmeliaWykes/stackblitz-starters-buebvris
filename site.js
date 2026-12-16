// House of the Empress: small shared script for every page.

(function () {
  // App preview: any button with data-preview opens a phone-sized slideshow.
  var screens = [
    ["Home", "home"],
    ["Medication", "medication"],
    ["Appointments", "appointments"],
    ["Calendar", "calendar"],
    ["Together", "partner"],
    ["Community", "community"],
    ["Forum", "forum"],
    ["Recipes", "recipes"],
    ["Calm corner", "calm"]
  ];
  var dialog = null;
  var index = 0;

  function show(i) {
    index = (i + screens.length) % screens.length;
    var s = screens[index];
    var img = dialog.querySelector("img");
    img.src = "/public/hb-preview-" + s[1] + ".jpg";
    img.alt = "Hatch & Bloom " + s[0] + " screen";
    dialog.querySelector(".app-preview-label").textContent =
      s[0] + " · " + (index + 1) + " of " + screens.length;
  }

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "app-preview-dialog";
    dialog.setAttribute("aria-label", "Hatch & Bloom app preview");
    dialog.innerHTML =
      '<div class="app-preview-inner">' +
      '<button class="app-preview-close" type="button" aria-label="Close preview">×</button>' +
      '<div class="app-preview-stage">' +
      '<button class="app-preview-arrow" type="button" data-step="-1" aria-label="Previous screen">‹</button>' +
      '<div class="phone"><img alt=""></div>' +
      '<button class="app-preview-arrow" type="button" data-step="1" aria-label="Next screen">›</button>' +
      "</div>" +
      '<p class="app-preview-label" aria-live="polite"></p>' +
      "</div>";
    document.body.appendChild(dialog);
    dialog.querySelector(".app-preview-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.querySelectorAll("[data-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        show(index + Number(b.getAttribute("data-step")));
      });
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") show(index + 1);
      if (e.key === "ArrowLeft") show(index - 1);
    });
  }

  document.querySelectorAll("[data-preview]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      if (!dialog) build();
      show(0);
      if (dialog.showModal) dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  });

  // Gentle fade-in as sections scroll into view.
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();

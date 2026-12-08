(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var form = document.querySelector("#demo-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var company = String(data.get("company") || "").trim();
    var systems = String(data.get("systems") || "").trim();
    var interest = String(data.get("interest") || "").trim();
    var note = String(data.get("note") || "").trim();
    var subject = interest === "health-check"
      ? "30-minute sync health check"
      : "Book a Novaridge Connect demo";
    var body = [
      "Name: " + name,
      "Company: " + company,
      "Systems: " + systems,
      "Interest: " + interest,
      "",
      note
    ].join("\n");
    window.location.href = "mailto:novaridgeventures@gmail.com?subject="
      + encodeURIComponent(subject)
      + "&body="
      + encodeURIComponent(body);
  });
})();

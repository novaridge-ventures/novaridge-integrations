(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Buy buttons: while the checkout link is not set (href="#"), show a short note.
  document.addEventListener("click", function (event) {
    var button = event.target.closest("a[data-pending]");
    if (!button) return;
    var href = button.getAttribute("href");
    if (href && href !== "#") return; // real checkout link: follow it
    event.preventDefault();
    var note = button.parentNode.querySelector(".checkout-note");
    if (!note) {
      note = document.createElement("p");
      note.className = "checkout-note";
      note.setAttribute("role", "status");
      button.insertAdjacentElement("afterend", note);
    }
    note.textContent = "Checkout opening soon";
  });
})();

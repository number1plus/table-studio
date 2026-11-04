(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = form.querySelector(".form-status");
  var button = form.querySelector(".form-submit");

  function setStatus(text, state) {
    status.textContent = text;
    status.dataset.state = state || "";
  }

  // Fallback after a plain (non-JS) submit redirects back here.
  if (/[?&]sent=1\b/.test(window.location.search)) {
    setStatus("Thank you – your message has been sent. We'll get back to you soon.", "ok");
  }

  form.addEventListener("submit", function (e) {
    if (!window.fetch || !window.FormData) return; // let the browser submit normally
    e.preventDefault();

    var data = new FormData(form);
    data.delete("redirect"); // only used for the non-JS fallback

    button.disabled = true;
    setStatus("Sending …", "busy");

    fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (json) {
          if (!res.ok || json.success === false) throw new Error(json.message || "Error");
        });
      })
      .then(function () {
        form.reset();
        setStatus("Thank you – your message has been sent. We'll get back to you soon.", "ok");
      })
      .catch(function () {
        setStatus("Sorry, something went wrong. Please try again or email contact@table-studio.com.", "error");
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();

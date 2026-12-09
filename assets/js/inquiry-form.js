// Join Us inquiry form: checks the file size before sending and puts the
// student's name and interest in the email subject, for example
// "MAC Lab inquiry (research assistantship) from Jane Doe".
(function () {
  var form = document.querySelector(".inquiry-form");
  if (!form) return;

  var maxMegabytes = 5;
  var fileInput = form.querySelector('input[type="file"]');
  var button = form.querySelector('button[type="submit"]');
  var buttonText = button.textContent;

  fileInput.addEventListener("change", function () {
    var file = fileInput.files[0];
    if (file && file.size > maxMegabytes * 1024 * 1024) {
      fileInput.setCustomValidity("Please choose a file smaller than " + maxMegabytes + " MB.");
      fileInput.reportValidity();
    } else {
      fileInput.setCustomValidity("");
    }
  });

  form.addEventListener("submit", function () {
    var name = form.elements["Name"].value.trim();
    var interest = form.querySelector('input[name="Interested in"]:checked');
    var subject = "MAC Lab inquiry";
    if (interest) subject += " (" + interest.value.toLowerCase() + ")";
    if (name) subject += " from " + name;
    form.elements["_subject"].value = subject;
    button.disabled = true;
    button.textContent = "Sending...";
  });

  // If the student comes back to this page with the browser's Back button,
  // make the button usable again.
  window.addEventListener("pageshow", function () {
    button.disabled = false;
    button.textContent = buttonText;
  });
})();

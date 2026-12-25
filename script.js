document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Status feedback helper
  function attachStatusFeedback(linkId, statusId, message) {
    const link = document.getElementById(linkId);
    const status = document.getElementById(statusId);
    if (!link || !status) return;

    let timerId = null;
    link.addEventListener("click", function () {
      status.textContent = message;
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(function () {
        status.textContent = "";
      }, 4000);
    });
  }

  attachStatusFeedback(
    "downloadResumeLink",
    "downloadStatus",
    "Downloading Premkumar_Patil_Resume.pdf..."
  );
  attachStatusFeedback(
    "downloadQrLink",
    "qrStatus",
    "Downloading Premkumar_Patil_Portfolio_QR.png..."
  );
});

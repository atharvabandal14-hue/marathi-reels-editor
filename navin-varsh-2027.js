"use strict";

document.addEventListener("DOMContentLoaded", function () {

  const pageUrl = window.location.href;
  const pageTitle = document.title;

  const shareText =
    "नवीन वर्ष 2027 च्या हार्दिक शुभेच्छा! 🙏 " +
    "श्री स्वामी समर्थांच्या कृपेने तुमचे वर्ष सुख, " +
    "शांती आणि समाधानाने भरलेले असो. ॥ श्री स्वामी समर्थ ॥";

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const shareBtn = document.getElementById("shareBtn");
  const whatsappBtn = document.getElementById("whatsappBtn");
  const copyLinkBtn = document.getElementById("copyLinkBtn");
  const shareMessage = document.getElementById("shareMessage");

  // Mobile navigation
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Show message
  function showMessage(message) {
    if (!shareMessage) return;

    shareMessage.textContent = message;
  }

  // Copy text
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }

      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.select();

      const success = document.execCommand("copy");
      textarea.remove();

      return success;

    } catch (error) {
      console.error("Copy failed:", error);
      return false;
    }
  }

  // Copy individual wishes
  document.querySelectorAll("[data-copy]").forEach(function (button) {

    button.addEventListener("click", async function () {

      const text = button.getAttribute("data-copy");
      const success = await copyText(text);

      if (success) {
        const originalText = button.textContent;

        button.textContent = "✓ कॉपी झाले!";

        setTimeout(function () {
          button.textContent = originalText;
        }, 1800);

      } else {
        showMessage("कॉपी करता आले नाही. कृपया संदेश निवडून कॉपी करा.");
      }
    });

  });

  // Native share
  if (shareBtn) {
    shareBtn.addEventListener("click", async function () {

      if (navigator.share) {
        try {
          await navigator.share({
            title: pageTitle,
            text: shareText,
            url: pageUrl
          });
        } catch (error) {
          if (error.name !== "AbortError") {
            showMessage("शेअर करताना अडचण आली.");
          }
        }

      } else {
        const success = await copyText(pageUrl);

        showMessage(
          success
            ? "पेजची लिंक कॉपी झाली. आता शेअर करा!"
            : "लिंक कॉपी करता आली नाही."
        );
      }

    });
  }

  // WhatsApp share
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", function () {

      const message =
        shareText + "\n\n" +
        "येथे संपूर्ण शुभेच्छा वाचा:\n" +
        pageUrl;

      const whatsappUrl =
        "https://api.whatsapp.com/send?text=" +
        encodeURIComponent(message);

      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );

    });
  }

  // Copy page link
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async function () {

      const success = await copyText(pageUrl);

      showMessage(
        success
          ? "✓ पेजची लिंक यशस्वीपणे कॉपी झाली!"
          : "लिंक कॉपी करता आली नाही."
      );

    });
  }

});

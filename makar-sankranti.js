"use strict";

/* =====================================
   MAKAR SANKRANTI 2027
   Independent Page JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const backToTop = document.getElementById("backToTop");
  const currentYear = document.getElementById("currentYear");

  // CURRENT YEAR
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // MOBILE MENU
  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "मेन्यू बंद करा" : "मेन्यू उघडा"
      );

    });

    // CLOSE MENU AFTER CLICKING LINK
    mainNav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "मेन्यू उघडा");

      });

    });

    // CLOSE MENU WITH ESCAPE
    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

      }

    });

  }

  // TOAST MESSAGE
  const toast = document.createElement("div");

  toast.className = "copy-toast";

  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  document.body.appendChild(toast);

  let toastTimer;

  function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

      toast.classList.remove("show");

    }, 2200);

  }

  // COPY FUNCTION
  async function copyText(text) {

    try {

      if (navigator.clipboard && window.isSecureContext) {

        await navigator.clipboard.writeText(text);

      } else {

        const textarea = document.createElement("textarea");

        textarea.value = text;

        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.left = "-9999px";

        document.body.appendChild(textarea);

        textarea.select();

        const successful = document.execCommand("copy");

        textarea.remove();

        if (!successful) {
          throw new Error("Copy failed");
        }

      }

      showToast("✓ मजकूर यशस्वीरित्या कॉपी झाला!");

      return true;

    } catch (error) {

      showToast("कॉपी करता आली नाही. पुन्हा प्रयत्न करा.");

      return false;

    }

  }

  // ALL MESSAGE COPY BUTTONS
  document.querySelectorAll("[data-copy]").forEach(button => {

    button.addEventListener("click", () => {

      const text = button.getAttribute("data-copy");

      if (text) {
        copyText(text);
      }

    });

  });

  // INSTAGRAM CAPTION COPY
  const copyCaption = document.getElementById("copyCaption");

  const instagramCaption = document.getElementById("instagramCaption");

  if (copyCaption && instagramCaption) {

    copyCaption.addEventListener("click", () => {

      copyText(instagramCaption.innerText.trim());

    });

  }

  // SHARE PAGE
  async function sharePage() {

    const shareData = {
      title: "मकर संक्रांत 2027 मराठी शुभेच्छा",
      text: "तिळगुळ घ्या, गोड गोड बोला! मकर संक्रांतीच्या सुंदर मराठी शुभेच्छा वाचा.",
      url: window.location.href
    };

    if (navigator.share) {

      try {

        await navigator.share(shareData);

      } catch (error) {

        if (error.name !== "AbortError") {
          showToast("शेअर करता आले नाही.");
        }

      }

    } else {

      const whatsappURL =
        "https://api.whatsapp.com/send?text=" +
        encodeURIComponent(
          shareData.text + " " + shareData.url
        );

      window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

    }

  }

  // HERO SHARE BUTTON
  const heroShare = document.getElementById("heroShare");

  if (heroShare) {

    heroShare.addEventListener("click", sharePage);

  }

  // BACK TO TOP
  if (backToTop) {

    window.addEventListener("scroll", () => {

      if (window.scrollY > 450) {

        backToTop.classList.add("visible");

      } else {

        backToTop.classList.remove("visible");

      }

    }, { passive: true });

    backToTop.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }

});


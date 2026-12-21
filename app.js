
const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");

let installPrompt = null;

function showScreen(screenName) {
  const target = document.getElementById(screenName);

  if (!target) return;

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  target.classList.add("active");

  navItems.forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.screen === screenName
    );
  });

  history.replaceState(null, "", "#" + screenName);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Navigation
document.querySelectorAll("[data-screen]").forEach(item => {
  item.addEventListener("click", event => {
    event.preventDefault();
    showScreen(item.dataset.screen);
  });
});

// Open correct screen
const requestedScreen = location.hash.slice(1);

showScreen(
  document.getElementById(requestedScreen)
    ? requestedScreen
    : "home"
);

// PWA installation
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
});

async function installApp() {
  if (installPrompt) {
    installPrompt.prompt();

    await installPrompt.userChoice;

    installPrompt = null;
  } else {
    alert(
      "Chrome मेनू उघडा आणि Add to Home screen किंवा Install app निवडा."
    );
  }
}

document.getElementById("installBtn")
  .addEventListener("click", installApp);

document.getElementById("installMenu")
  .addEventListener("click", installApp);

// Share app
async function shareApp() {
  const data = {
    title: "Marathi Reels Editor",
    text: "मराठी भक्तीमय Reels आणि Status पाहण्यासाठी App उघडा.",
    url: location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  } else {
    try {
      await navigator.clipboard.writeText(location.href);
      alert("App link copied!");
    } catch {
      alert("App link: " + location.href);
    }
  }
}

document.getElementById("shareApp")
  .addEventListener("click", shareApp);

// Share quote
document.getElementById("shareQuote")
  .addEventListener("click", async () => {

    const quote =
      "भिऊ नकोस, मी तुझ्या पाठीशी आहे. ॥ श्री स्वामी समर्थ ॥";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "आजचा सुविचार",
          text: quote
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(quote);
        alert("सुविचार कॉपी झाला!");
      } catch {
        alert(quote);
      }
    }
  });

// Offline support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./app-sw.js", {
      scope: "./"
    }).catch(error => {
      console.error("Offline support error:", error);
    });
  });
}

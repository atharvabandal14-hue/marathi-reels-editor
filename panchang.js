const API_URL = "https://kaalsetu.com/api/public/panchang";

let selectedDate = new Date();

const fields = {
  tithi: "tithi",
  paksha: "paksha",
  nakshatra: "nakshatra",
  yoga: "yoga",
  karana: "karana",
  sunrise: "sunrise",
  sunset: "sunset",
  rahukaal: "rahu-kaal"
};

function getElement(id) {
  return document.getElementById(id);
}

function setText(id, value) {
  const element = getElement(id);
  if (element) element.textContent = value || "--";
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatTime(value) {
  if (!value) return "--";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(date);
}

function displayWindow(windowData) {
  if (!windowData) return "--";
  if (typeof windowData === "string") return windowData;

  if (windowData.start && windowData.end) {
    return `${formatTime(windowData.start)} – ${formatTime(windowData.end)}`;
  }

  return "--";
}

async function loadPanchang() {
  const dateString = formatDate(selectedDate);

  setText("tithi", "लोड होत आहे...");
  setText("paksha", "लोड होत आहे...");
  setText("nakshatra", "लोड होत आहे...");
  setText("yoga", "लोड होत आहे...");
  setText("karana", "लोड होत आहे...");

  try {
    const url = `${API_URL}?city=pune&date=${dateString}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Panchang data मिळाला नाही.");
    }

    const result = await response.json();

    if (result.error) {
      throw new Error(result.error);
    }

    const data = result.panchang || result;

    setText("tithi", data.tithi?.full || data.tithi?.name);
    setText("paksha", data.tithi?.paksha);
    setText("nakshatra", data.nakshatra?.name);
    setText("yoga", data.yoga?.name);
    setText("karana", data.karana?.name);

    setText("sunrise", formatTime(data.sunrise));
    setText("sunset", formatTime(data.sunset));

    setText("rahukaal", displayWindow(data.rahu_kaal));
    setText("yamaganda", displayWindow(data.yamaganda));
    setText("gulika", displayWindow(data.gulika));

    setText("moonrise", formatTime(data.moonrise));
    setText("moonset", formatTime(data.moonset));

    setText("specialDay", "--");

    const dateLabel = selectedDate.toLocaleDateString("mr-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    setText("currentDate", dateLabel);

    setText(
      "currentDay",
      selectedDate.toLocaleDateString("mr-IN", {
        weekday: "long"
      })
    );

  } catch (error) {
    console.error(error);

    Object.values(fields).forEach(id => setText(id, "--"));

    setText("yamaganda", "--");
    setText("gulika", "--");
    setText("moonrise", "--");
    setText("moonset", "--");
    setText("specialDay", "माहिती सध्या उपलब्ध नाही.");
  }
}

getElement("previousDay")?.addEventListener("click", () => {
  selectedDate.setDate(selectedDate.getDate() - 1);
  loadPanchang();
});

getElement("nextDay")?.addEventListener("click", () => {
  selectedDate.setDate(selectedDate.getDate() + 1);
  loadPanchang();
});

getElement("todayButton")?.addEventListener("click", () => {
  selectedDate = new Date();
  loadPanchang();
});

loadPanchang();


"use strict";

/* =========================================
   KALSETU CALENDAR 2027
   Marathi + English
   Default location: Pune, Maharashtra
========================================= */

const YEAR = 2027;

const months = [
  { en: "January", mr: "जानेवारी" },
  { en: "February", mr: "फेब्रुवारी" },
  { en: "March", mr: "मार्च" },
  { en: "April", mr: "एप्रिल" },
  { en: "May", mr: "मे" },
  { en: "June", mr: "जून" },
  { en: "July", mr: "जुलै" },
  { en: "August", mr: "ऑगस्ट" },
  { en: "September", mr: "सप्टेंबर" },
  { en: "October", mr: "ऑक्टोबर" },
  { en: "November", mr: "नोव्हेंबर" },
  { en: "December", mr: "डिसेंबर" }
];

const weekdays = [
  "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
];

const weekdaysMarathi = [
  "रवि", "सोम", "मंगळ", "बुध",
  "गुरु", "शुक्र", "शनि"
];

const marathiDigits = [
  "०", "१", "२", "३", "४",
  "५", "६", "७", "८", "९"
];

function toMarathiNumber(number) {
  return String(number).replace(/[0-9]/g, digit =>
    marathiDigits[Number(digit)]
  );
}

function dateKey(month, day) {
  return `${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata"
  }).format(date);
}

/* =========================================
   EVENTS DATABASE
   Categories:
   holiday, national, festival,
   jayanti, international
========================================= */

const events = [

  // JANUARY

  {
    date: "01-01",
    en: "New Year's Day",
    mr: "नववर्ष दिन",
    category: "international"
  },
  {
    date: "01-12",
    en: "National Youth Day",
    mr: "राष्ट्रीय युवा दिन",
    category: "national"
  },
  {
    date: "01-15",
    en: "Indian Army Day",
    mr: "भारतीय सैन्य दिन",
    category: "national"
  },
  {
    date: "01-23",
    en: "Netaji Subhas Chandra Bose Jayanti",
    mr: "नेताजी सुभाषचंद्र बोस जयंती",
    category: "jayanti"
  },
  {
    date: "01-24",
    en: "National Girl Child Day",
    mr: "राष्ट्रीय बालिका दिन",
    category: "national"
  },
  {
    date: "01-25",
    en: "National Voters' Day",
    mr: "राष्ट्रीय मतदार दिन",
    category: "national"
  },
  {
    date: "01-26",
    en: "Republic Day",
    mr: "प्रजासत्ताक दिन",
    category: "holiday"
  },
  {
    date: "01-30",
    en: "Martyrs' Day",
    mr: "हुतात्मा दिन",
    category: "national"
  },

  // FEBRUARY

  {
    date: "02-04",
    en: "World Cancer Day",
    mr: "जागतिक कर्करोग दिन",
    category: "international"
  },
  {
    date: "02-19",
    en: "Chhatrapati Shivaji Maharaj Jayanti",
    mr: "छत्रपती शिवाजी महाराज जयंती",
    category: "holiday"
  },
  {
    date: "02-21",
    en: "International Mother Language Day",
    mr: "आंतरराष्ट्रीय मातृभाषा दिन",
    category: "international"
  },
  {
    date: "02-28",
    en: "National Science Day",
    mr: "राष्ट्रीय विज्ञान दिन",
    category: "national"
  },

  // MARCH

  {
    date: "03-06",
    en: "Maha Shivratri",
    mr: "महाशिवरात्री",
    category: "holiday"
  },
  {
    date: "03-08",
    en: "International Women's Day",
    mr: "जागतिक महिला दिन",
    category: "international"
  },
  {
    date: "03-10",
    en: "Ramzan Id",
    mr: "रमजान ईद",
    category: "holiday"
  },
  {
    date: "03-22",
    en: "Holi - Second Day / Dhulivandan",
    mr: "धुळवड",
    category: "holiday"
  },
  {
    date: "03-26",
    en: "Good Friday",
    mr: "गुड फ्रायडे",
    category: "holiday"
  },

  // APRIL

  {
    date: "04-07",
    en: "Gudi Padwa",
    mr: "गुढीपाडवा",
    category: "holiday"
  },
  {
    date: "04-07",
    en: "World Health Day",
    mr: "जागतिक आरोग्य दिन",
    category: "international"
  },
  {
    date: "04-11",
    en: "Mahatma Jyotiba Phule Jayanti",
    mr: "महात्मा ज्योतिबा फुले जयंती",
    category: "jayanti"
  },
  {
    date: "04-14",
    en: "Dr. Babasaheb Ambedkar Jayanti",
    mr: "डॉ. बाबासाहेब आंबेडकर जयंती",
    category: "holiday"
  },
  {
    date: "04-15",
    en: "Ram Navami",
    mr: "रामनवमी",
    category: "holiday"
  },
  {
    date: "04-19",
    en: "Mahavir Janma Kalyanak",
    mr: "महावीर जयंती",
    category: "holiday"
  },
  {
    date: "04-22",
    en: "Earth Day",
    mr: "जागतिक वसुंधरा दिन",
    category: "international"
  },

  // MAY

  {
    date: "05-01",
    en: "Maharashtra Day",
    mr: "महाराष्ट्र दिन",
    category: "holiday"
  },
  {
    date: "05-01",
    en: "International Workers' Day",
    mr: "आंतरराष्ट्रीय कामगार दिन",
    category: "international"
  },
  {
    date: "05-11",
    en: "National Technology Day",
    mr: "राष्ट्रीय तंत्रज्ञान दिन",
    category: "national"
  },
  {
    date: "05-17",
    en: "Bakri Id",
    mr: "बकरी ईद",
    category: "holiday"
  },
  {
    date: "05-20",
    en: "Buddha Purnima",
    mr: "बुद्ध पौर्णिमा",
    category: "holiday"
  },
  {
    date: "05-31",
    en: "World No Tobacco Day",
    mr: "जागतिक तंबाखू विरोधी दिन",
    category: "international"
  },

  // JUNE

  {
    date: "06-05",
    en: "World Environment Day",
    mr: "जागतिक पर्यावरण दिन",
    category: "international"
  },
  {
    date: "06-16",
    en: "Muharram",
    mr: "मोहरम",
    category: "holiday"
  },
  {
    date: "06-21",
    en: "International Yoga Day",
    mr: "आंतरराष्ट्रीय योग दिन",
    category: "international"
  },

  // JULY

  {
    date: "07-01",
    en: "National Doctors' Day",
    mr: "राष्ट्रीय डॉक्टर दिन",
    category: "national"
  },
  {
    date: "07-26",
    en: "Kargil Vijay Diwas",
    mr: "कारगिल विजय दिवस",
    category: "national"
  },

  // AUGUST

  {
    date: "08-09",
    en: "Quit India Movement Day",
    mr: "ऑगस्ट क्रांती दिन",
    category: "national"
  },
  {
    date: "08-15",
    en: "Independence Day",
    mr: "स्वातंत्र्य दिन",
    category: "holiday"
  },
  {
    date: "08-15",
    en: "Parsi New Year",
    mr: "पारशी नववर्ष",
    category: "holiday"
  },
  {
    date: "08-15",
    en: "Id-e-Milad",
    mr: "ईद-ए-मिलाद",
    category: "holiday"
  },
  {
    date: "08-29",
    en: "National Sports Day",
    mr: "राष्ट्रीय क्रीडा दिन",
    category: "national"
  },

  // SEPTEMBER

  {
    date: "09-04",
    en: "Ganesh Chaturthi",
    mr: "श्री गणेश चतुर्थी",
    category: "holiday"
  },
  {
    date: "09-05",
    en: "Teachers' Day",
    mr: "शिक्षक दिन",
    category: "national"
  },
  {
    date: "09-14",
    en: "Hindi Diwas",
    mr: "हिंदी दिवस",
    category: "national"
  },

  // OCTOBER

  {
    date: "10-02",
    en: "Mahatma Gandhi Jayanti",
    mr: "महात्मा गांधी जयंती",
    category: "holiday"
  },
  {
    date: "10-02",
    en: "International Day of Non-Violence",
    mr: "आंतरराष्ट्रीय अहिंसा दिन",
    category: "international"
  },
  {
    date: "10-09",
    en: "Dussehra / Vijayadashami",
    mr: "विजयादशमी / दसरा",
    category: "holiday"
  },
  {
    date: "10-29",
    en: "Diwali Amavasya / Lakshmi Pujan",
    mr: "लक्ष्मीपूजन",
    category: "holiday"
  },
  {
    date: "10-30",
    en: "Diwali / Balipratipada",
    mr: "दिवाळी पाडवा",
    category: "holiday"
  },
  {
    date: "10-31",
    en: "Bhaubeej",
    mr: "भाऊबीज",
    category: "holiday"
  },

  // NOVEMBER

  {
    date: "11-14",
    en: "Children's Day",
    mr: "बालदिन",
    category: "national"
  },
  {
    date: "11-14",
    en: "Guru Nanak Jayanti",
    mr: "गुरुनानक जयंती",
    category: "holiday"
  },
  {
    date: "11-26",
    en: "Constitution Day",
    mr: "संविधान दिन",
    category: "national"
  },

  // DECEMBER

  {
    date: "12-04",
    en: "Indian Navy Day",
    mr: "भारतीय नौदल दिन",
    category: "national"
  },
  {
    date: "12-10",
    en: "Human Rights Day",
    mr: "मानवाधिकार दिन",
    category: "international"
  },
  {
    date: "12-16",
    en: "Vijay Diwas",
    mr: "विजय दिवस",
    category: "national"
  },
  {
    date: "12-25",
    en: "Christmas",
    mr: "नाताळ",
    category: "holiday"
  }

];

/* =========================================
   CALENDAR STATE
========================================= */

let currentMonth = 0;

const calendarGrid =
  document.getElementById("calendarGrid");

const monthTitle =
  document.getElementById("monthTitle");

const monthMarathi =
  document.getElementById("monthMarathi");

const dayDetails =
  document.getElementById("dayDetails");

/* =========================================
   FIND EVENTS
========================================= */

function getEvents(month, day) {
  const key = dateKey(month, day);

  return events.filter(event => event.date === key);
}

/* =========================================
   RENDER CALENDAR
========================================= */

function renderCalendar(month) {

  currentMonth = month;

  calendarGrid.innerHTML = "";

  monthTitle.textContent = months[month].en;
  monthMarathi.textContent = months[month].mr + " २०२७";

  // Weekday headings

  weekdays.forEach((day, index) => {

    const heading = document.createElement("div");

    heading.className = "weekday";
    heading.innerHTML =
      `${day}<br><small>${weekdaysMarathi[index]}</small>`;

    calendarGrid.appendChild(heading);
  });

  const firstDay = new Date(YEAR, month, 1).getDay();

  const totalDays = new Date(YEAR, month + 1, 0).getDate();

  // Empty cells before first day

  for (let i = 0; i < firstDay; i++) {

    const empty = document.createElement("div");

    calendarGrid.appendChild(empty);
  }

  // Calendar days

  for (let day = 1; day <= totalDays; day++) {

    const cell = document.createElement("button");

    cell.type = "button";
    cell.className = "calendar-day";

    const today = new Date();

    const isToday =
      today.getFullYear() === YEAR &&
      today.getMonth() === month &&
      today.getDate() === day;

    const dayEvents = getEvents(month, day);

    const hasHoliday = dayEvents.some(
      event => event.category === "holiday"
    );

    if (isToday) {
      cell.classList.add("today");
    }

    if (hasHoliday) {
      cell.classList.add("holiday");
    } else if (dayEvents.length > 0) {
      cell.classList.add("event");
    }

    const number = document.createElement("span");
    number.className = "day-en";
    number.textContent = day;

    const marathiNumber = document.createElement("span");
    marathiNumber.className = "day-mr";
    marathiNumber.textContent = toMarathiNumber(day);

    cell.append(number, marathiNumber);

    if (dayEvents.length > 0) {

      const marker = document.createElement("span");

      marker.className = "day-marker";

      marker.textContent =
        dayEvents.length > 1
          ? `${dayEvents.length} कार्यक्रम`
          : "● विशेष";

      cell.appendChild(marker);
    }

    cell.setAttribute(
      "aria-label",
      `${day} ${months[month].en} 2027`
    );

    cell.addEventListener("click", () => {
      showDayDetails(month, day);
    });

    calendarGrid.appendChild(cell);
  }

}

/* =========================================
   DAY DETAILS
========================================= */

function showDayDetails(month, day) {

  const date = new Date(YEAR, month, day);

  const dayName = weekdays[date.getDay()];
  const dayNameMr = weekdaysMarathi[date.getDay()];

  const dayEvents = getEvents(month, day);

  dayDetails.innerHTML = "";

  const heading = document.createElement("h3");

  heading.textContent =
    `${day} ${months[month].en} 2027`;

  const subheading = document.createElement("p");

  subheading.textContent =
    `${toMarathiNumber(day)} ${months[month].mr} २०२७ | ${dayName} (${dayNameMr})`;

  dayDetails.append(heading, subheading);

  if (dayEvents.length === 0) {

    const noEvent = document.createElement("p");

    noEvent.textContent =
      "या दिवशी नोंदवलेला विशेष कार्यक्रम उपलब्ध नाही.";

    dayDetails.appendChild(noEvent);

  } else {

    dayEvents.forEach(event => {

      const item = document.createElement("p");

      item.style.marginTop = "10px";

      const title = document.createElement("strong");
      title.textContent = `${event.mr} | ${event.en}`;

      const type = document.createElement("span");
      type.className = "event-type";
      type.textContent = getCategoryName(event.category);

      item.append(title, document.createTextNode(" "), type);

      dayDetails.appendChild(item);

    });

  }

}

/* =========================================
   CATEGORY NAMES
========================================= */

function getCategoryName(category) {

  const labels = {
    holiday: "सार्वजनिक सुट्टी",
    national: "राष्ट्रीय दिवस",
    festival: "सण आणि उत्सव",
    jayanti: "जयंती / स्मृतिदिन",
    international: "आंतरराष्ट्रीय दिवस"
  };

  return labels[category] || "विशेष दिवस";
}

/* =========================================
   MONTH NAVIGATION
========================================= */

document.getElementById("prevMonth")
  .addEventListener("click", () => {

    if (currentMonth > 0) {
      renderCalendar(currentMonth - 1);
    }

  });

document.getElementById("nextMonth")
  .addEventListener("click", () => {

    if (currentMonth < 11) {
      renderCalendar(currentMonth + 1);
    }

  });

/* =========================================
   TODAY'S DATE
========================================= */

function updateToday() {

  const now = new Date();

  const englishDate = new Intl.DateTimeFormat(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata"
    }
  ).format(now);

  const marathiDate = new Intl.DateTimeFormat(
    "mr-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata"
    }
  ).format(now);

  document.getElementById("todayDate").textContent =
    englishDate;

  document.getElementById("todayMarathi").textContent =
    marathiDate;
}

document.getElementById("todayBtn")
  .addEventListener("click", () => {

    const now = new Date();

    if (now.getFullYear() === YEAR) {

      renderCalendar(now.getMonth());

      showDayDetails(now.getMonth(), now.getDate());

      document.getElementById("calendar")
        .scrollIntoView({ behavior: "smooth" });

    } else {

      alert("2027 चे Calendar पाहण्यासाठी महिना निवडा.");

      document.getElementById("calendar")
        .scrollIntoView({ behavior: "smooth" });

    }

  });

/* =========================================
   EVENTS LIST
========================================= */

const eventList =
  document.getElementById("eventList");

const eventSearch =
  document.getElementById("eventSearch");

const eventFilter =
  document.getElementById("eventFilter");

function renderEvents() {

  eventList.innerHTML = "";

  const query = eventSearch.value
    .trim()
    .toLowerCase();

  const category = eventFilter.value;

  const filtered = events.filter(event => {

    const matchesSearch =
      event.en.toLowerCase().includes(query) ||
      event.mr.toLowerCase().includes(query);

    const matchesCategory =
      category === "all" ||
      event.category === category;

    return matchesSearch && matchesCategory;

  });

  if (filtered.length === 0) {

    const message = document.createElement("p");

    message.className = "no-results";
    message.textContent = "माहिती सापडली नाही.";

    eventList.appendChild(message);
    return;
  }

  filtered.forEach(event => {

    const [month, day] = event.date.split("-").map(Number);

    const card = document.createElement("article");
    card.className = "event-card";

    const dateBox = document.createElement("div");
    dateBox.className = "event-date";

    const dateNumber = document.createElement("strong");
    dateNumber.textContent = day;

    const monthName = document.createElement("span");
    monthName.textContent = months[month - 1].en.slice(0, 3);

    dateBox.append(dateNumber, monthName);

    const info = document.createElement("div");
    info.className = "event-info";

    const title = document.createElement("h3");
    title.textContent = event.mr;

    const english = document.createElement("p");
    english.textContent = event.en;

    const type = document.createElement("span");
    type.className = "event-type";
    type.textContent = getCategoryName(event.category);

    info.append(title, english, type);

    card.append(dateBox, info);

    eventList.appendChild(card);

  });

}

eventSearch.addEventListener("input", renderEvents);
eventFilter.addEventListener("change", renderEvents);

/* =========================================
   IMPORTANT DAYS
========================================= */

function renderImportantDays() {

  const importantList =
    document.getElementById("importantList");

  importantList.innerHTML = "";

  const importantEvents = events.filter(event =>
    event.category === "national" ||
    event.category === "international" ||
    event.category === "jayanti"
  );

  importantEvents.forEach(event => {

    const [month, day] = event.date.split("-").map(Number);

    const card = document.createElement("article");
    card.className = "event-card";

    const dateBox = document.createElement("div");
    dateBox.className = "event-date";

    const number = document.createElement("strong");
    number.textContent = day;

    const monthName = document.createElement("span");
    monthName.textContent = months[month - 1].en.slice(0, 3);

    dateBox.append(number, monthName);

    const info = document.createElement("div");
    info.className = "event-info";

    const title = document.createElement("h3");
    title.textContent = event.en;

    const subtitle = document.createElement("p");
    subtitle.textContent = event.mr;

    info.append(title, subtitle);

    card.append(dateBox, info);

    importantList.appendChild(card);

  });

}

/* =========================================
   WHATSAPP SHARE
========================================= */

document.getElementById("shareBtn")
  .addEventListener("click", async () => {

    const shareText =
      "कालसेतू Calendar 2027 - मराठी आणि English दिनदर्शिका पाहा!\n" +
      window.location.href;

    if (navigator.share) {

      try {

        await navigator.share({
          title: "कालसेतू Calendar 2027",
          text: "मराठी आणि English Calendar 2027",
          url: window.location.href
        });

      } catch (error) {

        if (error.name !== "AbortError") {
          console.error("Share failed:", error);
        }

      }

    } else {

      const whatsappURL =
        "https://wa.me/?text=" +
        encodeURIComponent(shareText);

      window.open(whatsappURL, "_blank", "noopener");

    }

  });

/* =========================================
   BACK TO TOP
========================================= */

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

  backTop.classList.toggle(
    "show",
    window.scrollY > 400
  );

});

backTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

/* =========================================
   INITIALIZE
========================================= */

renderCalendar(0);
updateToday();
renderEvents();
renderImportantDays();


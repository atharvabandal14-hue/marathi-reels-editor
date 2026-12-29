
"use strict";

/* =========================================
   KALSETU - DRik PANCHANG ENGINE
   Astronomy Engine 2.1.19
   Default: Pune, India
   Time zone: Asia/Kolkata
   Sidereal reference: Lahiri approximation
========================================= */

const TIME_ZONE = "Asia/Kolkata";
const IST_OFFSET = 330;
const DEG = Math.PI / 180;
const MINUTE = 60000;
const DAY = 86400000;

/* CITY DATABASE */

const cities = {
    pune: { name: "पुणे", lat: 18.5204, lon: 73.8567 },
    mumbai: { name: "मुंबई", lat: 19.0760, lon: 72.8777 },
    nashik: { name: "नाशिक", lat: 19.9975, lon: 73.7898 },
    nagpur: { name: "नागपूर", lat: 21.1458, lon: 79.0882 },
    kolhapur: { name: "कोल्हापूर", lat: 16.7050, lon: 74.2433 },
    sambhajinagar: { name: "छत्रपती संभाजीनगर", lat: 19.8762, lon: 75.3433 },
    delhi: { name: "दिल्ली", lat: 28.6139, lon: 77.2090 },
    varanasi: { name: "वाराणसी", lat: 25.3176, lon: 82.9739 },
    ayodhya: { name: "अयोध्या", lat: 26.7922, lon: 82.1998 },
    bengaluru: { name: "बेंगळुरू", lat: 12.9716, lon: 77.5946 }
};

const weekdays = [
    "रविवार", "सोमवार", "मंगळवार",
    "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"
];

const tithiNames = [
    "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी",
    "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी",
    "नवमी", "दशमी", "एकादशी", "द्वादशी",
    "त्रयोदशी", "चतुर्दशी", "पौर्णिमा"
];

const nakshatras = [
    "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी",
    "मृगशीर्ष", "आर्द्रा", "पुनर्वसू", "पुष्य",
    "आश्लेषा", "मघा", "पूर्वाफाल्गुनी", "उत्तराफाल्गुनी",
    "हस्त", "चित्रा", "स्वाती", "विशाखा",
    "अनुराधा", "ज्येष्ठा", "मूळ", "पूर्वाषाढा",
    "उत्तराषाढा", "श्रवण", "धनिष्ठा", "शततारका",
    "पूर्वाभाद्रपदा", "उत्तराभाद्रपदा", "रेवती"
];

const yogas = [
    "विष्कंभ", "प्रीती", "आयुष्मान", "सौभाग्य",
    "शोभन", "अतिगंड", "सुकर्मा", "धृती",
    "शूल", "गंड", "वृद्धी", "ध्रुव",
    "व्याघात", "हर्षण", "वज्र", "सिद्धी",
    "व्यतीपात", "वरीयान", "परिघ", "शिव",
    "सिद्ध", "साध्य", "शुभ", "शुक्ल",
    "ब्रह्म", "इंद्र", "वैधृती"
];

const karanaNames = [
    "बव", "बालव", "कौलव", "तैतिल",
    "गर", "वणिज", "विष्टि"
];

const lunarMonths = [
    "चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ",
    "श्रावण", "भाद्रपद", "आश्विन", "कार्तिक",
    "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन"
];

const zodiacNames = [
    "मेष", "वृषभ", "मिथुन", "कर्क",
    "सिंह", "कन्या", "तूळ", "वृश्चिक",
    "धनु", "मकर", "कुंभ", "मीन"
];

const seasons = [
    "वसंत ऋतू", "वसंत ऋतू",
    "ग्रीष्म ऋतू", "ग्रीष्म ऋतू",
    "वर्षा ऋतू", "वर्षा ऋतू",
    "शरद ऋतू", "शरद ऋतू",
    "हेमंत ऋतू", "हेमंत ऋतू",
    "शिशिर ऋतू", "शिशिर ऋतू"
];

const samvatsaras = [
    "प्रभव", "विभव", "शुक्ल", "प्रमोदूत",
    "प्रजापती", "अंगिरस", "श्रीमुख", "भाव",
    "युव", "धाता", "ईश्वर", "बहुधान्य",
    "प्रमाथी", "विक्रम", "वृष", "चित्रभानू",
    "स्वभानू", "तारण", "पार्थिव", "व्यय",
    "सर्वजित", "सर्वधारी", "विरोधी", "विकृती",
    "खर", "नंदन", "विजय", "जय",
    "मन्मथ", "दुर्मुख", "हेमलंबी", "विलंबी",
    "विकारी", "शार्वरी", "प्लव", "शुभकृत",
    "शोभकृत", "क्रोधी", "विश्वावसु", "पराभव",
    "प्लवंग", "कीलक", "सौम्य", "साधारण",
    "विरोधकृत", "परिधावी", "प्रमादी", "आनंद",
    "राक्षस", "अनल", "पिंगल", "कालयुक्त",
    "सिद्धार्थी", "रौद्र", "दुर्मती", "दुंदुभी",
    "रुधिरोद्गारी", "रक्ताक्ष", "क्रोधन", "क्षय"
];

/* BASIC HELPERS */

const $ = id => document.getElementById(id);

function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
}

function radians(value) {
    return value * DEG;
}

function degrees(value) {
    return value / DEG;
}

function normalize(value) {
    return mod(value, 360);
}

function getISTParts(date) {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(date);

    const get = type =>
        Number(parts.find(p => p.type === type).value);

    return {
        year: get("year"),
        month: get("month"),
        day: get("day")
    };
}

function localDateToUTC(year, month, day, hour = 0) {
    return new Date(
        Date.UTC(year, month - 1, day, hour) -
        IST_OFFSET * MINUTE
    );
}

function dateInputValue(date = new Date()) {
    const p = getISTParts(date);

    return [
        p.year,
        String(p.month).padStart(2, "0"),
        String(p.day).padStart(2, "0")
    ].join("-");
}

function formatDate(date) {
    return new Intl.DateTimeFormat("mr-IN", {
        timeZone: TIME_ZONE,
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}

function formatTime(date) {
    if (!date || !Number.isFinite(date.getTime())) {
        return "उपलब्ध नाही";
    }

    return new Intl.DateTimeFormat("en-IN", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).format(date);
}

function formatRange(start, end) {
    if (!start || !end) return "उपलब्ध नाही";
    return formatTime(start) + " ते " + formatTime(end);
}

function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value ?? "उपलब्ध नाही";
}

/* ASTRONOMY ENGINE CHECK */

function checkAstronomy() {
    if (
        typeof Astronomy === "undefined" ||
        typeof Astronomy.EclipticGeoMoon !== "function"
    ) {
        throw new Error(
            "Astronomy Engine लोड झालेले नाही. HTML मधील library script तपासा."
        );
    }
}

/* LAHIRI AYANAMSA APPROXIMATION */

function getAyanamsa(date) {
    const jd =
        date.getTime() / DAY + 2440587.5;

    const years = (jd - 2451545.0) / 365.2422;

    return 23.85675 + years * (50.290966 / 3600);
}

/* TROPICAL ECLIPTIC LONGITUDES */

function getSolarLongitude(date) {
    const vector = Astronomy.GeoVector(
        Astronomy.Body.Sun,
        date,
        true
    );

    return normalize(
        Astronomy.Ecliptic(vector).elon
    );
}

function getLunarLongitude(date) {
    return normalize(
        Astronomy.EclipticGeoMoon(date).elon
    );
}

/* SIDEREAL POSITIONS */

function getPositions(date) {
    const ayan = getAyanamsa(date);

    const sunTropical = getSolarLongitude(date);
    const moonTropical = getLunarLongitude(date);

    const sun = normalize(sunTropical - ayan);
    const moon = normalize(moonTropical - ayan);

    return {
        sun,
        moon,
        ayan,
        elongation: normalize(moon - sun),
        yogaAngle: normalize(sun + moon)
    };
}

/* PANCHANG INDEXES */

function getIndexes(date) {
    const p = getPositions(date);

    return {
        tithi: Math.floor(p.elongation / 12),
        nakshatra: Math.floor(p.moon / (360 / 27)),
        yoga: Math.floor(p.yogaAngle / (360 / 27)),
        karana: Math.floor(p.elongation / 6)
    };
}

function getTithiName(index) {
    if (index === 14) return "पौर्णिमा";
    if (index === 29) return "अमावस्या";

    return tithiNames[index % 15];
}

function getKaranaName(index) {
    if (index === 0) return "किंस्तुघ्न";

    if (index >= 57) {
        return ["शकुनि", "चतुष्पाद", "नाग"][index - 57];
    }

    return karanaNames[(index - 1) % 7];
}

/* FIND NEXT PANCHANG CHANGE */

function findNextChange(startDate, type, maxHours = 48) {
    const current = getIndexes(startDate)[type];

    let previousTime = startDate.getTime();
    let foundTime = null;

    const step = 10 * MINUTE;
    const limit = previousTime + maxHours * 3600000;

    for (
        let time = previousTime + step;
        time <= limit;
        time += step
    ) {
        const index = getIndexes(new Date(time))[type];

        if (index !== current) {
            foundTime = time;
            break;
        }
    }

    if (!foundTime) return null;

    let low = previousTime;
    let high = foundTime;

    while (high - low > 1000) {
        const middle = Math.floor((low + high) / 2);

        const index = getIndexes(new Date(middle))[type];

        if (index === current) {
            low = middle;
        } else {
            high = middle;
        }
    }

    return new Date(high);
}

/* SUNRISE AND SUNSET */

function getRiseSet(date, city, body, direction) {
    try {
        const observer = new Astronomy.Observer(
            city.lat,
            city.lon,
            0
        );

        const p = getISTParts(date);

        const start = localDateToUTC(
            p.year,
            p.month,
            p.day
        );

        const result = Astronomy.SearchRiseSet(
            body,
            observer,
            direction,
            start,
            1,
            0
        );

        return result ? result.ToDate() : null;
    } catch (error) {
        console.warn("Rise/set calculation:", error);
        return null;
    }
}

/* DAY TIME SEGMENTS */

const rahuSegments = [8, 2, 7, 5, 6, 4, 3];
const yamaSegments = [5, 4, 3, 2, 1, 7, 6];
const gulikaSegments = [7, 6, 5, 4, 3, 2, 1];

function getSegment(sunrise, sunset, weekday, table) {
    if (!sunrise || !sunset) return null;

    const duration =
        (sunset.getTime() - sunrise.getTime()) / 8;

    const start =
        sunrise.getTime() + (table[weekday] - 1) * duration;

    const end = start + duration;

    return [new Date(start), new Date(end)];
}

/* ABHIJIT MUHURTA */

function getAbhijit(sunrise, sunset) {
    if (!sunrise || !sunset) return null;

    const duration =
        (sunset.getTime() - sunrise.getTime()) / 15;

    return [
        new Date(sunrise.getTime() + duration * 7),
        new Date(sunrise.getTime() + duration * 8)
    ];
}

/* AYANA AND RITU */

function getAyana(siderealSun) {
    return siderealSun >= 270 || siderealSun < 90
        ? "उत्तरायण"
        : "दक्षिणायन";
}

function getRitu(siderealSun) {
    return seasons[Math.floor(siderealSun / 30)];
}

/* SAMVATSARA - APPROXIMATE YEAR CYCLE */

function getSamvatsara(date) {
    const p = getISTParts(date);

    // Traditional new year generally falls around March/April.
    const cycleYear = p.month < 4
        ? p.year - 1
        : p.year;

    const index = mod(cycleYear - 1987, 60);

    return samvatsaras[index];
}

/* LUNAR MONTH */

function findFullMoon(date) {
    const start = date.getTime();
    const phase = getPositions(date).elongation;

    // Search in the direction of the nearest relevant full moon.
    const direction = phase < 180 ? 1 : -1;

    let previous = start;
    let found = null;

    for (
        let t = start + direction * 6 * 3600000;
        Math.abs(t - start) <= 18 * DAY;
        t += direction * 6 * 3600000
    ) {
        const angle = getPositions(new Date(t)).elongation;

        if (
            (direction === 1 && angle >= 180 && angle < 192) ||
            (direction === -1 && angle < 180)
        ) {
            found = t;
            break;
        }

        previous = t;
    }

    if (!found) return null;

    let low = Math.min(previous, found);
    let high = Math.max(previous, found);

    // Find the 180-degree full-moon boundary.
    for (let i = 0; i < 35; i++) {
        const mid = (low + high) / 2;
        const angle = getPositions(new Date(mid)).elongation;

        if (direction === 1) {
            if (angle < 180) low = mid;
            else high = mid;
        } else {
            if (angle >= 180) low = mid;
            else high = mid;
        }
    }

    return new Date((low + high) / 2);
}

function getLunarMonths(date) {
    const fullMoon = findFullMoon(date);

    if (!fullMoon) {
        return {
            amanta: "गणना उपलब्ध नाही",
            purnimanta: "गणना उपलब्ध नाही"
        };
    }

    const sun = getPositions(fullMoon).sun;
    const signIndex = Math.floor(sun / 30);

    const amanta = lunarMonths[signIndex];

    const current = getIndexes(date).tithi;
    const purnimantaIndex = current >= 15
        ? (signIndex + 1) % 12
        : signIndex;

    return {
        amanta,
        purnimanta: lunarMonths[purnimantaIndex]
    };
}

/* MAIN PANCHANG CALCULATION */

function calculatePanchang(date, city) {
    checkAstronomy();

    const sunrise = getRiseSet(
        date, city, Astronomy.Body.Sun, +1
    );

    const sunset = getRiseSet(
        date, city, Astronomy.Body.Sun, -1
    );

    // Traditional daily Panchang is evaluated at local sunrise.
    // If sunrise is unavailable, use 12:00 IST.
    const referenceTime = sunrise || localDateToUTC(
        ...Object.values(getISTParts(date)),
        12
    );

    const positions = getPositions(referenceTime);
    const indexes = getIndexes(referenceTime);

    const weekday = date.getUTCDay() === 0
        ? 0
        : getISTParts(date).day === null
            ? date.getDay()
            : new Date(
                Date.UTC(
                    ...Object.values(getISTParts(date))
                )
            ).getUTCDay();

    const moonrise = getRiseSet(
        date, city, Astronomy.Body.Moon, +1
    );

    const moonset = getRiseSet(
        date, city, Astronomy.Body.Moon, -1
    );

    const tithiEnd = findNextChange(
        referenceTime, "tithi", 36
    );

    const nakshatraEnd = findNextChange(
        referenceTime, "nakshatra", 40
    );

    const yogaEnd = findNextChange(
        referenceTime, "yoga", 40
    );

    const karanaEnd = findNextChange(
        referenceTime, "karana", 24
    );

    const rahu = getSegment(
        sunrise, sunset, weekday, rahuSegments
    );

    const yama = getSegment(
        sunrise, sunset, weekday, yamaSegments
    );

    const gulika = getSegment(
        sunrise, sunset, weekday, gulikaSegments
    );

    const abhijit = getAbhijit(sunrise, sunset);

    const months = getLunarMonths(referenceTime);

    return {
        weekday,
        sunrise,
        sunset,
        moonrise,
        moonset,

        tithi: getTithiName(indexes.tithi),
        tithiEnd,
        paksha: indexes.tithi < 15
            ? "शुक्ल पक्ष"
            : "कृष्ण पक्ष",

        nakshatra: nakshatras[indexes.nakshatra],
        nakshatraEnd,

        yoga: yogas[indexes.yoga],
        yogaEnd,

        karana: getKaranaName(indexes.karana),
        karanaEnd,

        ayana: getAyana(positions.sun),
        ritu: getRitu(positions.sun),

        samvatsara: getSamvatsara(date),

        amanta: months.amanta,
        purnimanta: months.purnimanta,

        rahu,
        yama,
        gulika,
        abhijit,

        ayanamsa: positions.ayan
    };
}

/* RENDER PANCHANG */

function displayPanchang() {
    try {
        checkAstronomy();

        const dateValue = $("dateInput").value;
        const cityKey = $("citySelect").value;

        if (!dateValue || !cities[cityKey]) return;

        const [year, month, day] = dateValue.split("-").map(Number);

        const date = localDateToUTC(year, month, day, 12);
        const city = cities[cityKey];

        const data = calculatePanchang(date, city);

        setText("todayDate", formatDate(date));
        setText("selectedDate", city.name + " येथील पंचांग");

        setText("weekday", weekdays[data.weekday]);

        setText("tithi", data.tithi + " · समाप्ती: " + formatTime(data.tithiEnd));
        setText("todayTithi", data.tithi);
        setText("todayPaksha", data.paksha);

        setText("nakshatra", data.nakshatra + " · समाप्ती: " + formatTime(data.nakshatraEnd));
        setText("yoga", data.yoga + " · समाप्ती: " + formatTime(data.yogaEnd));
        setText("karana", data.karana + " · समाप्ती: " + formatTime(data.karanaEnd));

        setText("paksha", data.paksha);
        setText("ayana", data.ayana);
        setText("ritu", data.ritu);
        setText("samvatsara", data.samvatsara);

        setText(
            "month",
            "अमांत: " + data.amanta +
            " · पौर्णिमांत: " + data.purnimanta
        );

        setText("sunrise", formatTime(data.sunrise));
        setText("sunset", formatTime(data.sunset));
        setText("moonrise", formatTime(data.moonrise));
        setText("moonset", formatTime(data.moonset));

        setText("rahukaal", data.rahu ? formatRange(...data.rahu) : "उपलब्ध नाही");
        setText("yamaganda", data.yama ? formatRange(...data.yama) : "उपलब्ध नाही");
        setText("gulika", data.gulika ? formatRange(...data.gulika) : "उपलब्ध नाही");
        setText("abhijit", data.abhijit ? formatRange(...data.abhijit) : "उपलब्ध नाही");

        console.info("KalSetu Panchang:", {
            date: dateValue,
            city: city.name,
            data
        });

    } catch (error) {
        console.error("KalSetu error:", error);

        setText(
            "todayTithi",
            "पंचांग गणनेत त्रुटी आली."
        );

        setText(
            "todayPaksha",
            "कृपया इंटरनेट आणि Astronomy Engine तपासा."
        );
    }
}

/* INITIALIZATION */

function initialize() {
    const dateInput = $("dateInput");
    const citySelect = $("citySelect");

    if (!dateInput || !citySelect) {
        console.error("कालसेतू HTML मधील आवश्यक IDs सापडले नाहीत.");
        return;
    }

    dateInput.value = dateInputValue();

    $("showPanchang").addEventListener(
        "click",
        displayPanchang
    );

    dateInput.addEventListener(
        "change",
        displayPanchang
    );

    citySelect.addEventListener(
        "change",
        displayPanchang
    );

    displayPanchang();
}

/* MOBILE MENU */

if ($("menuBtn")) {
    $("menuBtn").addEventListener("click", () => {
        $("navigation").classList.toggle("active");
    });
}

document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        $("navigation").classList.remove("active");
    });
});

/* BACK TO TOP */

if ($("topBtn")) {
    window.addEventListener("scroll", () => {
        $("topBtn").style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    $("topBtn").addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* START */

initialize();
const currentURL = window.location.href;
const pageTitle = document.title;

// WhatsApp Share
const whatsappBtn = document.getElementById("whatsappShare");

if (whatsappBtn) {
  const message = encodeURIComponent(
    pageTitle + "\n\nहे पेज नक्की पहा:\n" + currentURL
  );

  whatsappBtn.href = "https://wa.me/?text=" + message;
}

// Share Link
const shareBtn = document.getElementById("shareLink");

if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: pageTitle,
          url: currentURL
        });
      } else {
        await navigator.clipboard.writeText(currentURL);
        alert("Page link copied successfully!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share link. Please try again.");
      }
    }
  });
}

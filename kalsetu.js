
"use strict";

/* =========================================
   KALSETU - BHARATIYA KALGANANA
   Initial astronomical calculation engine
   Time zone: IST
   ========================================= */

const IST = 330;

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

const tithis = [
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

const karanas = [
    "बव", "बालव", "कौलव", "तैतिल",
    "गर", "वणिज", "विष्टि"
];

const weekdays = [
    "रविवार", "सोमवार", "मंगळवार",
    "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"
];

const pakshas = ["शुक्ल पक्ष", "कृष्ण पक्ष"];

const rahuSegments = [8, 2, 7, 5, 6, 4, 3];
const yamaSegments = [5, 4, 3, 2, 1, 7, 6];
const gulikaSegments = [7, 6, 5, 4, 3, 2, 1];

const $ = id => document.getElementById(id);

function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
}

function radians(degrees) {
    return degrees * Math.PI / 180;
}

function degrees(radiansValue) {
    return radiansValue * 180 / Math.PI;
}

function normalizeAngle(value) {
    return mod(value, 360);
}

/* Julian Day */

function julianDay(date) {
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();

    let y = year;
    let m = month;

    if (m <= 2) {
        y--;
        m += 12;
    }

    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);

    return Math.floor(365.25 * (y + 4716)) +
        Math.floor(30.6001 * (m + 1)) +
        day + B - 1524.5;
}

/* Approximate tropical solar longitude */

function solarLongitude(jd) {
    const T = (jd - 2451545) / 36525;

    const L0 = normalizeAngle(
        280.46646 +
        36000.76983 * T +
        0.0003032 * T * T
    );

    const M = radians(normalizeAngle(
        357.52911 +
        35999.05029 * T -
        0.0001537 * T * T
    ));

    const C =
        (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
        (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
        0.000289 * Math.sin(3 * M);

    return normalizeAngle(L0 + C);
}

/* Simplified lunar longitude model */

function moonLongitude(jd) {
    const T = (jd - 2451545) / 36525;

    const L = normalizeAngle(
        218.3164477 +
        481267.88123421 * T
    );

    const D = radians(normalizeAngle(
        297.8501921 +
        445267.1114034 * T
    ));

    const M = radians(normalizeAngle(
        357.5291092 +
        35999.0502909 * T
    ));

    const Mp = radians(normalizeAngle(
        134.9633964 +
        477198.8675055 * T
    ));

    const F = radians(normalizeAngle(
        93.2720950 +
        483202.0175233 * T
    ));

    const correction =
        6.289 * Math.sin(Mp) +
        1.274 * Math.sin(2 * D - Mp) +
        0.658 * Math.sin(2 * D) +
        0.214 * Math.sin(2 * Mp) -
        0.186 * Math.sin(M) -
        0.114 * Math.sin(2 * F);

    return normalizeAngle(L + correction);
}

/* Approximate Lahiri ayanamsa */

function ayanamsa(jd) {
    const years = (jd - 2451545) / 365.25;
    return 23.85675 + years * 0.013968;
}

/* Convert local date to JD at a selected IST hour */

function jdAtIST(date, hour = 12) {
    const utc = Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        hour
    );

    return utc / 86400000 + 2440587.5 - IST / 1440;
}

/* Sunrise and sunset approximation: NOAA */

function solarEvent(date, latitude, longitude, isSunrise) {
    const dayNumber = Math.floor(
        (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) -
        Date.UTC(date.getFullYear(), 0, 0)) / 86400000
    );

    const longitudeHour = longitude / 15;
    const approximate = dayNumber +
        ((isSunrise ? 6 : 18) - longitudeHour) / 24;

    const meanAnomaly = 0.9856 * approximate - 3.289;

    let trueLongitude = meanAnomaly +
        1.916 * Math.sin(radians(meanAnomaly)) +
        0.020 * Math.sin(2 * radians(meanAnomaly)) +
        282.634;

    trueLongitude = normalizeAngle(trueLongitude);

    let rightAscension = degrees(Math.atan(
        0.91764 * Math.tan(radians(trueLongitude))
    ));

    rightAscension = normalizeAngle(rightAscension);

    rightAscension +=
        Math.floor(trueLongitude / 90) * 90 -
        Math.floor(rightAscension / 90) * 90;

    rightAscension /= 15;

    const sinDeclination =
        0.39782 * Math.sin(radians(trueLongitude));

    const cosDeclination = Math.cos(
        Math.asin(sinDeclination)
    );

    const cosHourAngle = (
        Math.cos(radians(90.833)) -
        sinDeclination * Math.sin(radians(latitude))
    ) / (
        cosDeclination * Math.cos(radians(latitude))
    );

    if (cosHourAngle > 1 || cosHourAngle < -1) {
        return null;
    }

    const hourAngle = isSunrise
        ? 360 - degrees(Math.acos(cosHourAngle))
        : degrees(Math.acos(cosHourAngle));

    const localMeanTime =
        hourAngle / 15 + rightAscension - 0.06571 * approximate - 6.622;

    let utcHour = localMeanTime - longitudeHour;

    utcHour = mod(utcHour, 24);

    return utcHour * 60 + IST;
}

/* Format minutes as IST clock time */

function formatTime(minutes) {
    if (minutes === null || !Number.isFinite(minutes)) {
        return "उपलब्ध नाही";
    }

    const total = mod(Math.round(minutes), 1440);
    const hour = Math.floor(total / 60);
    const minute = total % 60;

    return String(hour).padStart(2, "0") +
        ":" + String(minute).padStart(2, "0");
}

function formatRange(start, end) {
    if (start === null || end === null) return "उपलब्ध नाही";
    return formatTime(start) + " ते " + formatTime(end);
}

/* Daily time segments */

function getSegment(sunrise, sunset, weekday, segment) {
    if (sunrise === null || sunset === null) return null;

    const duration = (sunset - sunrise) / 8;
    return [
        sunrise + (segment[weekday] - 1) * duration,
        sunrise + segment[weekday] * duration
    ];
}

/* Tithi, Nakshatra, Yoga and Karana */

function calculatePanchang(date) {
    const jd = jdAtIST(date, 12);
    const ayan = ayanamsa(jd);

    const sun = normalizeAngle(solarLongitude(jd) - ayan);
    const moon = normalizeAngle(moonLongitude(jd) - ayan);

    const elongation = normalizeAngle(moon - sun);

    const tithiNumber = Math.floor(elongation / 12);
    const pakshaIndex = tithiNumber < 15 ? 0 : 1;
    const paksha = pakshas[pakshaIndex];

    let tithiName;

    if (tithiNumber === 14) {
        tithiName = "पौर्णिमा";
    } else if (tithiNumber === 29) {
        tithiName = "अमावस्या";
    } else {
        tithiName = tithis[tithiNumber % 15];
    }

    const nakshatraIndex = Math.floor(moon / (360 / 27));
    const yogaIndex = Math.floor(
        normalizeAngle(sun + moon) / (360 / 27)
    );

    const karanaNumber = Math.floor(elongation / 6);
    let karanaName;

    if (karanaNumber === 0) {
        karanaName = "किंस्तुघ्न";
    } else if (karanaNumber >= 57) {
        karanaName = ["शकुनि", "चतुष्पाद", "नाग"][karanaNumber - 57];
    } else {
        karanaName = karanas[(karanaNumber - 1) % 7];
    }

    const weekday = date.getDay();

    return {
        sun,
        moon,
        ayan,
        paksha,
        tithiName,
        tithiNumber,
        nakshatra: nakshatras[nakshatraIndex],
        yoga: yogas[yogaIndex],
        karana: karanaName,
        weekday
    };
}

/* Approximate seasonal information */

function getSeason(month) {
    const seasons = [
        "शिशिर ऋतू", "शिशिर ऋतू",
        "वसंत ऋतू", "वसंत ऋतू",
        "ग्रीष्म ऋतू", "ग्रीष्म ऋतू",
        "वर्षा ऋतू", "वर्षा ऋतू",
        "शरद ऋतू", "शरद ऋतू",
        "हेमंत ऋतू", "हेमंत ऋतू"
    ];

    return seasons[month];
}

/* Render */

function displayPanchang() {
    const dateValue = $("dateInput").value;
    const cityKey = $("citySelect").value;

    if (!dateValue || !cities[cityKey]) return;

    const parts = dateValue.split("-").map(Number);

    const date = new Date(
        parts[0],
        parts[1] - 1,
        parts[2],
        12
    );

    const city = cities[cityKey];
    const data = calculatePanchang(date);

    const sunrise = solarEvent(date, city.lat, city.lon, true);
    const sunset = solarEvent(date, city.lat, city.lon, false);

    const formattedDate = date.toLocaleDateString("mr-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    $("todayDate").textContent = formattedDate;
    $("selectedDate").textContent =
        city.name + " येथील पंचांग";

    $("weekday").textContent = weekdays[data.weekday];
    $("tithi").textContent = data.tithiName;
    $("todayTithi").textContent = data.tithiName;
    $("todayPaksha").textContent = data.paksha;

    $("nakshatra").textContent = data.nakshatra;
    $("yoga").textContent = data.yoga;
    $("karana").textContent = data.karana;
    $("paksha").textContent = data.paksha;

    $("ayana").textContent =
        data.sun >= 270 || data.sun < 90
            ? "उत्तरायण (अंदाजे)"
            : "दक्षिणायन (अंदाजे)";

    $("ritu").textContent = getSeason(date.getMonth());

    $("samvatsara").textContent =
        "प्रमाणित संवत्सर गणना आवश्यक";

    $("month").textContent =
        "अमांत / पौर्णिमांत मास गणना जोडणे आवश्यक";

    $("sunrise").textContent = formatTime(sunrise);
    $("sunset").textContent = formatTime(sunset);

    $("moonrise").textContent =
        "चंद्रस्थितीवर आधारित गणना जोडणे आवश्यक";

    $("moonset").textContent =
        "चंद्रस्थितीवर आधारित गणना जोडणे आवश्यक";

    const rahu = getSegment(
        sunrise, sunset, data.weekday, rahuSegments
    );

    const yama = getSegment(
        sunrise, sunset, data.weekday, yamaSegments
    );

    const gulika = getSegment(
        sunrise, sunset, data.weekday, gulikaSegments
    );

    $("rahukaal").textContent =
        rahu ? formatRange(...rahu) : "उपलब्ध नाही";

    $("yamaganda").textContent =
        yama ? formatRange(...yama) : "उपलब्ध नाही";

    $("gulika").textContent =
        gulika ? formatRange(...gulika) : "उपलब्ध नाही";

    if (sunrise !== null && sunset !== null) {
        const duration = sunset - sunrise;
        const start = sunrise + duration * 11 / 15;
        const end = start + duration / 15;

        $("abhijit").textContent =
            formatRange(start, end);
    } else {
        $("abhijit").textContent = "उपलब्ध नाही";
    }
}

/* Date setup */

function initialize() {
    const today = new Date();

    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    $("dateInput").value = localDate;

    $("showPanchang").addEventListener(
        "click", displayPanchang
    );

    $("dateInput").addEventListener(
        "change", displayPanchang
    );

    $("citySelect").addEventListener(
        "change", displayPanchang
    );

    displayPanchang();
}

/* Mobile menu */

$("menuBtn").addEventListener("click", () => {
    $("navigation").classList.toggle("active");
});

document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        $("navigation").classList.remove("active");
    });
});

/* Back to top */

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

initialize();

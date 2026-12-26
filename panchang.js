
"use strict";

/* =========================================
   MARATHI REELS EDITOR
   INDEPENDENT MARATHI PANCHANG
   Astronomy Engine + Lahiri approximation
   Default location: Pune, Maharashtra
   Calendar: Amanta
========================================= */

const TIME_ZONE = "Asia/Kolkata";
const IST_OFFSET = 330;

// Pune coordinates
const DEFAULT_CITY = {
    name: "पुणे",
    latitude: 18.5204,
    longitude: 73.8567,
    elevation: 560
};

let selectedDate = new Date();
let calculationToken = 0;

const WEEKDAYS = [
    "रविवार",
    "सोमवार",
    "मंगळवार",
    "बुधवार",
    "गुरुवार",
    "शुक्रवार",
    "शनिवार"
];

const TITHIS = [
    "प्रतिपदा",
    "द्वितीया",
    "तृतीया",
    "चतुर्थी",
    "पंचमी",
    "षष्ठी",
    "सप्तमी",
    "अष्टमी",
    "नवमी",
    "दशमी",
    "एकादशी",
    "द्वादशी",
    "त्रयोदशी",
    "चतुर्दशी",
    "पौर्णिमा",
    "प्रतिपदा",
    "द्वितीया",
    "तृतीया",
    "चतुर्थी",
    "पंचमी",
    "षष्ठी",
    "सप्तमी",
    "अष्टमी",
    "नवमी",
    "दशमी",
    "एकादशी",
    "द्वादशी",
    "त्रयोदशी",
    "चतुर्दशी",
    "अमावस्या"
];

const NAKSHATRAS = [
    "अश्विनी",
    "भरणी",
    "कृत्तिका",
    "रोहिणी",
    "मृगशीर्ष",
    "आर्द्रा",
    "पुनर्वसू",
    "पुष्य",
    "आश्लेषा",
    "मघा",
    "पूर्वा फाल्गुनी",
    "उत्तरा फाल्गुनी",
    "हस्त",
    "चित्रा",
    "स्वाती",
    "विशाखा",
    "अनुराधा",
    "ज्येष्ठा",
    "मूळ",
    "पूर्वाषाढा",
    "उत्तराषाढा",
    "श्रवण",
    "धनिष्ठा",
    "शततारका",
    "पूर्वाभाद्रपदा",
    "उत्तराभाद्रपदा",
    "रेवती"
];

const YOGAS = [
    "विष्कंभ",
    "प्रीती",
    "आयुष्मान",
    "सौभाग्य",
    "शोभन",
    "अतिगंड",
    "सुकर्मा",
    "धृती",
    "शूल",
    "गंड",
    "वृद्धी",
    "ध्रुव",
    "व्याघात",
    "हर्षण",
    "वज्र",
    "सिद्धी",
    "व्यतीपात",
    "वरीयान",
    "परिघ",
    "शिव",
    "सिद्ध",
    "साध्य",
    "शुभ",
    "शुक्ल",
    "ब्रह्म",
    "इंद्र",
    "वैधृती"
];

const KARANAS = [
    "किंस्तुघ्न",
    "बव",
    "बालव",
    "कौलव",
    "तैतिल",
    "गरज",
    "वणिज",
    "विष्टि"
];

// Rahukaal, Yamaganda and Gulika weekday slots.
// Sunday = 0, Monday = 1, etc.
const RAHU_SLOTS = [8, 2, 7, 5, 6, 4, 3];
const YAMA_SLOTS = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_SLOTS = [7, 6, 5, 4, 3, 2, 1];

const DEGREE = Math.PI / 180;
const NAKSHATRA_SIZE = 360 / 27;
const YOGA_SIZE = 360 / 27;

/* =========================================
   BASIC HELPERS
========================================= */

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = getElement(id);

    if (element) {
        element.textContent =
            value === null || value === undefined || value === ""
                ? "--"
                : String(value);
    }
}

function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
}

function getDateParts(date) {
    return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate()
    };
}

function formatDate(date) {
    const p = getDateParts(date);

    return [
        p.year,
        String(p.month).padStart(2, "0"),
        String(p.day).padStart(2, "0")
    ].join("-");
}

function formatMarathiDate(date) {
    return new Intl.DateTimeFormat("mr-IN", {
        timeZone: TIME_ZONE,
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}

function formatClock(date) {
    if (!date || !(date instanceof Date) ||
        Number.isNaN(date.getTime())) {
        return "उपलब्ध नाही";
    }

    return new Intl.DateTimeFormat("en-IN", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).format(date);
}

function localMidnight(date) {
    const p = getDateParts(date);

    // IST midnight converted to UTC.
    return new Date(
        Date.UTC(p.year, p.month - 1, p.day, 0, -IST_OFFSET)
    );
}

function sameLocalDate(a, b) {
    return formatDate(a) === formatDate(b);
}

function getSelectedCity() {
    const select = getElement("citySelect");

    if (select && select.value) {
        const values = select.value.split(",").map(Number);

        if (
            values.length >= 2 &&
            Number.isFinite(values[0]) &&
            Number.isFinite(values[1])
        ) {
            return {
                name: select.options[select.selectedIndex].text,
                latitude: values[0],
                longitude: values[1],
                elevation: 0
            };
        }
    }

    return DEFAULT_CITY;
}

/* =========================================
   LAHIRI AYANAMSHA APPROXIMATION
========================================= */

function getLahiriAyanamsha(date) {
    const year =
        date.getUTCFullYear() +
        date.getUTCMonth() / 12 +
        date.getUTCDate() / 365.2422;

    const years = year - 2000;

    // Approximate Chitrapaksha value at J2000
    // and its long-term precessional rate.
    const base = 23.857083;
    const annualRate = 50.290966 / 3600;

    return base + years * annualRate;
}

/* =========================================
   ASTRONOMICAL LONGITUDES
========================================= */

function getPlanetPositions(date) {
    if (typeof Astronomy === "undefined") {
        throw new Error(
            "Astronomy Engine load झालेले नाही."
        );
    }

    const sun = Astronomy.SunPosition(date);
    const moon = Astronomy.EclipticGeoMoon(date);

    const ayanamsha = getLahiriAyanamsha(date);

    const tropicalSun = sun.elon;
    const tropicalMoon = moon.lon;

    const siderealSun = mod(
        tropicalSun - ayanamsha,
        360
    );

    const siderealMoon = mod(
        tropicalMoon - ayanamsha,
        360
    );

    const tithiAngle = mod(
        siderealMoon - siderealSun,
        360
    );

    const yogaAngle = mod(
        siderealMoon + siderealSun,
        360
    );

    return {
        sun: siderealSun,
        moon: siderealMoon,
        tithiAngle,
        yogaAngle
    };
}

/* =========================================
   PANCHANG INDEX CALCULATIONS
========================================= */

function getTithiIndex(date) {
    return Math.floor(
        getPlanetPositions(date).tithiAngle / 12
    );
}

function getNakshatraIndex(date) {
    return Math.floor(
        getPlanetPositions(date).moon / NAKSHATRA_SIZE
    );
}

function getYogaIndex(date) {
    return Math.floor(
        getPlanetPositions(date).yogaAngle / YOGA_SIZE
    );
}

function getKaranaIndex(date) {
    return Math.floor(
        getPlanetPositions(date).tithiAngle / 6
    );
}

function getPaksha(index) {
    return index < 15 ? "शुक्ल पक्ष" : "कृष्ण पक्ष";
}

function getTithiName(index) {
    const paksha = getPaksha(index);
    return paksha + " " + TITHIS[index];
}

function getKaranaName(index) {
    if (index === 0) return "किंस्तुघ्न";
    if (index >= 57) {
        return ["शकुनी", "चतुष्पाद", "नाग"][index - 57];
    }

    return KARANAS[1 + ((index - 1) % 7)];
}

/* =========================================
   FIND NEXT PANCHANG TRANSITION
========================================= */

function findNextBoundary(start, indexFunction) {
    const initialIndex = indexFunction(start);

    let previous = new Date(start);
    let found = null;

    const step = 10 * 60 * 1000;
    const maximum = 48 * 60 * 60 * 1000;

    for (
        let elapsed = step;
        elapsed <= maximum;
        elapsed += step
    ) {
        const current = new Date(
            start.getTime() + elapsed
        );

        if (indexFunction(current) !== initialIndex) {
            found = {
                low: previous.getTime(),
                high: current.getTime()
            };
            break;
        }

        previous = current;
    }

    if (!found) return null;

    let low = found.low;
    let high = found.high;

    // Binary search for transition to within about 1 second.
    while (high - low > 1000) {
        const middle = Math.floor((low + high) / 2);
        const testDate = new Date(middle);

        if (indexFunction(testDate) === initialIndex) {
            low = middle;
        } else {
            high = middle;
        }
    }

    return new Date(high);
}

/* =========================================
   SUNRISE, SUNSET, MOONRISE, MOONSET
========================================= */

function findRiseSet(body, observer, date, direction) {
    const start = localMidnight(date);

    const event = Astronomy.SearchRiseSet(
        body,
        observer,
        direction,
        start,
        1.5,
        0
    );

    if (!event || !event.date) return null;

    const result = event.date;

    return sameLocalDate(result, date) ? result : null;
}

function getDailySolarEvents(date, city) {
    const observer = new Astronomy.Observer(
        city.latitude,
        city.longitude,
        city.elevation
    );

    return {
        sunrise: findRiseSet(
            Astronomy.Body.Sun,
            observer,
            date,
            1
        ),

        sunset: findRiseSet(
            Astronomy.Body.Sun,
            observer,
            date,
            -1
        ),

        moonrise: findRiseSet(
            Astronomy.Body.Moon,
            observer,
            date,
            1
        ),

        moonset: findRiseSet(
            Astronomy.Body.Moon,
            observer,
            date,
            -1
        )
    };
}

/* =========================================
   RAHUKAAL / YAMAGANDA / GULIKA
========================================= */

function calculatePeriod(sunrise, sunset, slot) {
    if (!sunrise || !sunset) return null;

    const start = sunrise.getTime();
    const end = sunset.getTime();

    if (end <= start) return null;

    const eighth = (end - start) / 8;

    const periodStart = new Date(
        start + eighth * (slot - 1)
    );

    const periodEnd = new Date(
        start + eighth * slot
    );

    return formatClock(periodStart) +
        " – " +
        formatClock(periodEnd);
}

function calculateDayPeriods(date, events) {
    const weekday = date.getDay();

    return {
        rahukaal: calculatePeriod(
            events.sunrise,
            events.sunset,
            RAHU_SLOTS[weekday]
        ),

        yamaganda: calculatePeriod(
            events.sunrise,
            events.sunset,
            YAMA_SLOTS[weekday]
        ),

        gulika: calculatePeriod(
            events.sunrise,
            events.sunset,
            GULIKA_SLOTS[weekday]
        )
    };
}

/* =========================================
   DISPLAY DATE AND LOCATION
========================================= */

function displayHeader(date, city) {
    setText("currentDate", formatMarathiDate(date));

    setText(
        "currentDay",
        new Intl.DateTimeFormat("mr-IN", {
            timeZone: TIME_ZONE,
            weekday: "long"
        }).format(date)
    );

    setText("locationText", city.name + ", महाराष्ट्र");
}

/* =========================================
   MAIN PANCHANG CALCULATION
========================================= */

async function loadPanchang() {
    const token = ++calculationToken;

    const city = getSelectedCity();

    const date = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
        12
    );

    const dateString = formatDate(date);

    [
        "tithi",
        "paksha",
        "nakshatra",
        "yoga",
        "karana",
        "sunrise",
        "sunset",
        "moonrise",
        "moonset",
        "rahukaal",
        "yamaganda",
        "gulika"
    ].forEach(id => setText(id, "गणना सुरू आहे..."));

    displayHeader(date, city);

    try {
        // Calculate sunrise and sunset.
        const events = getDailySolarEvents(date, city);

        if (token !== calculationToken) return;

        if (!events.sunrise || !events.sunset) {
            throw new Error(
                "सूर्योदय किंवा सूर्यास्त गणना उपलब्ध नाही."
            );
        }

        // Traditional daily Panchang is taken at sunrise.
        const sunrise = events.sunrise;

        const positions = getPlanetPositions(sunrise);

        const tithiIndex = Math.floor(
            positions.tithiAngle / 12
        );

        const nakshatraIndex = Math.floor(
            positions.moon / NAKSHATRA_SIZE
        );

        const yogaIndex = Math.floor(
            positions.yogaAngle / YOGA_SIZE
        );

        const karanaIndex = Math.floor(
            positions.tithiAngle / 6
        );

        // Panchang values
        setText("tithi", getTithiName(tithiIndex));
        setText("paksha", getPaksha(tithiIndex));

        setText(
            "nakshatra",
            NAKSHATRAS[nakshatraIndex]
        );

        setText("yoga", YOGAS[yogaIndex]);

        setText(
            "karana",
            getKaranaName(karanaIndex)
        );

        // Ending times
        const tithiEnd = findNextBoundary(
            sunrise,
            getTithiIndex
        );

        const nakshatraEnd = findNextBoundary(
            sunrise,
            getNakshatraIndex
        );

        const yogaEnd = findNextBoundary(
            sunrise,
            getYogaIndex
        );

        const karanaEnd = findNextBoundary(
            sunrise,
            getKaranaIndex
        );

        setText(
            "tithiEnd",
            tithiEnd ? formatClock(tithiEnd) : "--"
        );

        setText(
            "nakshatraEnd",
            nakshatraEnd ? formatClock(nakshatraEnd) : "--"
        );

        setText(
            "yogaEnd",
            yogaEnd ? formatClock(yogaEnd) : "--"
        );

        setText(
            "karanaEnd",
            karanaEnd ? formatClock(karanaEnd) : "--"
        );

        // Solar and lunar events
        setText("sunrise", formatClock(events.sunrise));
        setText("sunset", formatClock(events.sunset));

        setText(
            "moonrise",
            events.moonrise
                ? formatClock(events.moonrise)
                : "आज नाही / उपलब्ध नाही"
        );

        setText(
            "moonset",
            events.moonset
                ? formatClock(events.moonset)
                : "आज नाही / उपलब्ध नाही"
        );

        // Inauspicious periods
        const periods = calculateDayPeriods(date, events);

        setText("rahukaal", periods.rahukaal);
        setText("yamaganda", periods.yamaganda);
        setText("gulika", periods.gulika);

        // Month is deliberately not guessed.
        setText(
            "mas",
            "मास गणना पुढील टप्प्यात"
        );

        setText(
            "specialDay",
            "सणांची माहिती पुढील टप्प्यात"
        );

        setText(
            "ayanamsha",
            "लाहिरी (अंदाजे)"
        );

        setText(
            "panchangStatus",
            "खगोलीय गणना पूर्ण झाली."
        );

        console.log("Independent Panchang calculation", {
            date: dateString,
            city,
            sunrise,
            positions,
            tithiIndex,
            nakshatraIndex,
            yogaIndex,
            karanaIndex,
            tithiEnd,
            nakshatraEnd,
            yogaEnd,
            karanaEnd
        });

    } catch (error) {
        console.error("Panchang calculation error:", error);

        [
            "tithi",
            "paksha",
            "nakshatra",
            "yoga",
            "karana",
            "sunrise",
            "sunset",
            "moonrise",
            "moonset",
            "rahukaal",
            "yamaganda",
            "gulika",
            "tithiEnd",
            "nakshatraEnd",
            "yogaEnd",
            "karanaEnd"
        ].forEach(id => setText(id, "--"));

        setText(
            "specialDay",
            "गणना सध्या उपलब्ध नाही."
        );

        setText(
            "panchangStatus",
            "त्रुटी: " + error.message
        );
    }
}

/* =========================================
   DATE NAVIGATION
========================================= */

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

// Optional date picker
getElement("datePicker")?.addEventListener("change", event => {
    if (!event.target.value) return;

    const [year, month, day] = event.target.value
        .split("-")
        .map(Number);

    selectedDate = new Date(year, month - 1, day, 12);

    loadPanchang();
});

// Optional city selector
getElement("citySelect")?.addEventListener("change", () => {
    loadPanchang();
});

/* =========================================
   START
========================================= */

loadPanchang();
/* =========================================
   PANCHANG SHARE FUNCTIONALITY
========================================= */

const whatsappBtn = getElement("whatsappShare");
const shareBtn = getElement("shareButton");
const copyBtn = getElement("copyButton");

function getPanchangShareURL() {
    return window.location.href.split("#")[0];
}

function getPanchangShareText() {
    const date = getElement("currentDate")?.textContent || "";

    const tithi = getElement("tithi")?.textContent || "";
    const nakshatra = getElement("nakshatra")?.textContent || "";
    const rahukaal = getElement("rahukaal")?.textContent || "";

    return (
        "🙏 आजचे मराठी पंचांग 🙏\n\n" +
        "📅 दिनांक: " + date + "\n" +
        "🌙 तिथी: " + tithi + "\n" +
        "⭐ नक्षत्र: " + nakshatra + "\n" +
        "⏰ राहुकाळ: " + rahukaal + "\n\n" +
        "संपूर्ण पंचांग पाहण्यासाठी येथे भेट द्या:\n"
    );
}

// 1. WHATSAPP SHARE

whatsappBtn?.addEventListener("click", function () {

    const url = getPanchangShareURL();
    const message = getPanchangShareText() + url;

    const whatsappURL =
        "https://api.whatsapp.com/send?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});

// 2. NATIVE SHARE WEBSITE

shareBtn?.addEventListener("click", async function () {

    const url = getPanchangShareURL();

    const shareData = {
        title: "आजचे मराठी पंचांग",
        text: getPanchangShareText(),
        url: url
    };

    try {

        if (navigator.share) {

            await navigator.share(shareData);

        } else {

            await copyPanchangLink();

            alert("तुमच्या ब्राउझरमध्ये Share उपलब्ध नाही. लिंक Copy केली आहे.");

        }

    } catch (error) {

        if (error.name !== "AbortError") {
            console.error("Native Share Error:", error);
            alert("शेअर करता आले नाही. पुन्हा प्रयत्न करा.");
        }

    }

});

// 3. COPY LINK

async function copyPanchangLink() {

    const url = getPanchangShareURL();

    try {

        if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(url);

        } else {

            const textarea = document.createElement("textarea");

            textarea.value = url;
            textarea.style.position = "fixed";
            textarea.style.left = "-9999px";

            document.body.appendChild(textarea);

            textarea.focus();
            textarea.select();

            const success = document.execCommand("copy");

            textarea.remove();

            if (!success) {
                throw new Error("Copy failed");
            }

        }

        alert("🙏 पंचांगाची लिंक Copy झाली!");

    } catch (error) {

        console.error("Copy Error:", error);
        alert("लिंक Copy झाली नाही. कृपया पुन्हा प्रयत्न करा.");

    }

}

copyBtn?.addEventListener("click", copyPanchangLink);

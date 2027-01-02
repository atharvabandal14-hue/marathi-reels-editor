
"use strict";

/* =====================================================
   KALSETU PANCHANG ENGINE
   Version: 3.0
   Astronomy Engine: 2.1.19
   Default City: Pune
   Time Zone: Asia/Kolkata
===================================================== */

/* ================= CONFIGURATION ================= */

const TIME_ZONE = "Asia/Kolkata";
const DEG = Math.PI / 180;
const MINUTE = 60000;
const HOUR = 3600000;
const DAY = 86400000;

let kalSetuStarted = false;
let liveClockInterval = null;
let livePanchangInterval = null;
let calculationInProgress = false;

/* ================= CITY DATABASE ================= */

const cities = {
    pune: {
        name: "पुणे",
        lat: 18.5204,
        lon: 73.8567
    },

    mumbai: {
        name: "मुंबई",
        lat: 19.0760,
        lon: 72.8777
    },

    nashik: {
        name: "नाशिक",
        lat: 19.9975,
        lon: 73.7898
    },

    nagpur: {
        name: "नागपूर",
        lat: 21.1458,
        lon: 79.0882
    },

    kolhapur: {
        name: "कोल्हापूर",
        lat: 16.7050,
        lon: 74.2433
    },

    sambhajinagar: {
        name: "छत्रपती संभाजीनगर",
        lat: 19.8762,
        lon: 75.3433
    },

    delhi: {
        name: "दिल्ली",
        lat: 28.6139,
        lon: 77.2090
    },

    varanasi: {
        name: "वाराणसी",
        lat: 25.3176,
        lon: 82.9739
    },

    ayodhya: {
        name: "अयोध्या",
        lat: 26.7922,
        lon: 82.1998
    },

    bengaluru: {
        name: "बेंगळुरू",
        lat: 12.9716,
        lon: 77.5946
    }
};

/* ================= WEEKDAYS ================= */

const weekdays = [
    "रविवार",
    "सोमवार",
    "मंगळवार",
    "बुधवार",
    "गुरुवार",
    "शुक्रवार",
    "शनिवार"
];

/* ================= TITHI ================= */

const tithiNames = [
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
    "पौर्णिमा"
];

/* ================= NAKSHATRA ================= */

const nakshatras = [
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
    "पूर्वाफाल्गुनी",
    "उत्तराफाल्गुनी",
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

/* ================= YOGA ================= */

const yogas = [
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

/* ================= KARANA ================= */

const karanaNames = [
    "बव",
    "बालव",
    "कौलव",
    "तैतिल",
    "गर",
    "वणिज",
    "विष्टि"
];

/* ================= LUNAR MONTHS ================= */

const lunarMonths = [
    "चैत्र",
    "वैशाख",
    "ज्येष्ठ",
    "आषाढ",
    "श्रावण",
    "भाद्रपद",
    "आश्विन",
    "कार्तिक",
    "मार्गशीर्ष",
    "पौष",
    "माघ",
    "फाल्गुन"
];

/* ================= SEASONS ================= */

const seasons = [
    "वसंत ऋतू",
    "वसंत ऋतू",
    "ग्रीष्म ऋतू",
    "ग्रीष्म ऋतू",
    "वर्षा ऋतू",
    "वर्षा ऋतू",
    "शरद ऋतू",
    "शरद ऋतू",
    "हेमंत ऋतू",
    "हेमंत ऋतू",
    "शिशिर ऋतू",
    "शिशिर ऋतू"
];

/* ================= SAMVATSARA ================= */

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

/* ================= BASIC HELPERS ================= */

const $ = id => document.getElementById(id);

function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
}

function normalize(value) {
    return mod(value, 360);
}

function setText(id, value) {
    const element = $(id);

    if (element) {
        element.textContent =
            value === undefined || value === null
                ? "उपलब्ध नाही"
                : String(value);
    }
}

/* ================= IST DATE ================= */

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
        330 * MINUTE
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

function getWeekday(date) {
    const p = getISTParts(date);

    return new Date(
        Date.UTC(p.year, p.month - 1, p.day)
    ).getUTCDay();
}

/* ================= DATE FORMATTING ================= */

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
    if (
        !date ||
        !Number.isFinite(date.getTime())
    ) {
        return "उपलब्ध नाही";
    }

    return new Intl.DateTimeFormat("en-IN", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).format(date);
}

function formatRange(range) {
    if (!range || !range[0] || !range[1]) {
        return "उपलब्ध नाही";
    }

    return (
        formatTime(range[0]) +
        " ते " +
        formatTime(range[1])
    );
}

/* ================= ASTRONOMY ENGINE ================= */

function checkAstronomy() {
    if (
        typeof Astronomy === "undefined" ||
        typeof Astronomy.EclipticGeoMoon !== "function" ||
        typeof Astronomy.GeoVector !== "function" ||
        typeof Astronomy.SearchRiseSet !== "function"
    ) {
        throw new Error(
            "Astronomy Engine लोड झालेले नाही. CDN script तपासा."
        );
    }
}

/* ================= LAHIRI AYANAMSA ================= */

/*
   Approximate Lahiri model.
   Not a replacement for a verified ephemeris.
*/

function getAyanamsa(date) {
    const jd = date.getTime() / DAY + 2440587.5;

    const years = (jd - 2451545) / 365.2422;

    return (
        23.85675 +
        years * (50.290966 / 3600)
    );
}

/* ================= SUN LONGITUDE ================= */

function getSolarLongitude(date) {
    const vector = Astronomy.GeoVector(
        Astronomy.Body.Sun,
        date,
        true
    );

    const result = Astronomy.Ecliptic(vector);

    if (!Number.isFinite(result.elon)) {
        throw new Error("Sun longitude unavailable");
    }

    return normalize(result.elon);
}

/* ================= MOON LONGITUDE ================= */

function getLunarLongitude(date) {
    const result = Astronomy.EclipticGeoMoon(date);

    if (
        !result ||
        !Number.isFinite(result.lon)
    ) {
        throw new Error("Moon longitude unavailable");
    }

    return normalize(result.lon);
}

/* ================= SIDEREAL POSITIONS ================= */

function getPositions(date) {
    const ayan = getAyanamsa(date);

    const sun = normalize(
        getSolarLongitude(date) - ayan
    );

    const moon = normalize(
        getLunarLongitude(date) - ayan
    );

    return {
        sun,
        moon,
        ayan,
        elongation: normalize(moon - sun),
        yogaAngle: normalize(sun + moon)
    };
}

/* ================= PANCHANG INDEXES ================= */

function getIndexes(date) {
    const p = getPositions(date);

    return {
        tithi: Math.floor(p.elongation / 12),

        nakshatra: Math.floor(
            p.moon / (360 / 27)
        ),

        yoga: Math.floor(
            p.yogaAngle / (360 / 27)
        ),

        karana: Math.floor(
            p.elongation / 6
        )
    };
}

/* ================= TITHI NAME ================= */

function getTithiName(index) {
    if (index === 14) return "पौर्णिमा";

    if (index === 29) return "अमावस्या";

    return tithiNames[index % 15];
}

/* ================= KARANA NAME ================= */

function getKaranaName(index) {
    if (index === 0) {
        return "किंस्तुघ्न";
    }

    if (index >= 57) {
        return [
            "शकुनि",
            "चतुष्पाद",
            "नाग"
        ][index - 57];
    }

    return karanaNames[(index - 1) % 7];
}

/* ================= NEXT CHANGE TIME ================= */

function findNextChange(
    startDate,
    type,
    maxHours = 48
) {
    const current = getIndexes(startDate)[type];

    const step = 5 * MINUTE;

    let low = startDate.getTime();
    let high = null;

    const limit =
        low + maxHours * HOUR;

    for (
        let time = low + step;
        time <= limit;
        time += step
    ) {
        if (
            getIndexes(new Date(time))[type] !== current
        ) {
            high = time;
            break;
        }
    }

    if (high === null) {
        return null;
    }

    while (high - low > 1000) {
        const middle = Math.floor(
            (low + high) / 2
        );

        if (
            getIndexes(new Date(middle))[type] === current
        ) {
            low = middle;
        } else {
            high = middle;
        }
    }

    return new Date(high);
}

/* ================= SUNRISE / SUNSET ================= */

function getRiseSet(
    date,
    city,
    body,
    direction
) {
    try {
        const observer = new Astronomy.Observer(
            city.lat,
            city.lon,
            0
        );

        const p = getISTParts(date);

        const midnight = localDateToUTC(
            p.year,
            p.month,
            p.day
        );

        const result = Astronomy.SearchRiseSet(
            body,
            observer,
            direction,
            midnight,
            1,
            0
        );

        return (
            result &&
            result.date instanceof Date
        )
            ? result.date
            : null;

    } catch (error) {
        console.warn("Rise/set calculation:", error);
        return null;
    }
}

/* ================= RAHUKAAL ================= */

const rahuSegments = [
    8, 2, 7, 5, 6, 4, 3
];

const yamaSegments = [
    5, 4, 3, 2, 1, 7, 6
];

const gulikaSegments = [
    7, 6, 5, 4, 3, 2, 1
];

function getSegment(
    sunrise,
    sunset,
    weekday,
    table
) {
    if (!sunrise || !sunset) {
        return null;
    }

    const duration =
        (sunset.getTime() - sunrise.getTime()) / 8;

    const start =
        sunrise.getTime() +
        (table[weekday] - 1) * duration;

    return [
        new Date(start),
        new Date(start + duration)
    ];
}

/* ================= ABHIJIT MUHURTA ================= */

function getAbhijit(sunrise, sunset) {
    if (!sunrise || !sunset) {
        return null;
    }

    const duration =
        (sunset.getTime() - sunrise.getTime()) / 15;

    return [
        new Date(
            sunrise.getTime() + duration * 7
        ),

        new Date(
            sunrise.getTime() + duration * 8
        )
    ];
}

/* ================= AYANA ================= */

function getAyana(sun) {
    return sun >= 270 || sun < 90
        ? "उत्तरायण"
        : "दक्षिणायन";
}

/* ================= SEASON ================= */

function getRitu(sun) {
    return seasons[Math.floor(sun / 30)];
}

/* ================= SAMVATSARA ================= */

function getSamvatsara(date) {
    const p = getISTParts(date);

    const cycleYear =
        p.month < 4
            ? p.year - 1
            : p.year;

    return samvatsaras[
        mod(cycleYear - 1987, 60)
    ];
}

/* ================= LUNAR MONTH ================= */

/*
   This is a solar-sign estimate only.
   Exact Amanta/Purnimanta and Adhik Maas
   require new-moon and solar-ingress calculations.
*/

function getLunarMonths(date) {
    const p = getPositions(date);

    const sign = Math.floor(p.sun / 30);

    const monthIndex = mod(sign, 12);

    return {
        amanta: lunarMonths[monthIndex],
        purnimanta: lunarMonths[monthIndex]
    };
}

/* ================= COMPLETE PANCHANG ================= */

function calculatePanchang(date, city) {
    checkAstronomy();

    const sunrise = getRiseSet(
        date,
        city,
        Astronomy.Body.Sun,
        +1
    );

    const sunset = getRiseSet(
        date,
        city,
        Astronomy.Body.Sun,
        -1
    );

    const moonrise = getRiseSet(
        date,
        city,
        Astronomy.Body.Moon,
        +1
    );

    const moonset = getRiseSet(
        date,
        city,
        Astronomy.Body.Moon,
        -1
    );

    const parts = getISTParts(date);

    const referenceTime =
        sunrise ||
        localDateToUTC(
            parts.year,
            parts.month,
            parts.day,
            12
        );

    const positions = getPositions(referenceTime);

    const indexes = getIndexes(referenceTime);

    const weekday = getWeekday(date);

    const tithiEnd = findNextChange(
        referenceTime,
        "tithi",
        36
    );

    const nakshatraEnd = findNextChange(
        referenceTime,
        "nakshatra",
        40
    );

    const yogaEnd = findNextChange(
        referenceTime,
        "yoga",
        40
    );

    const karanaEnd = findNextChange(
        referenceTime,
        "karana",
        24
    );

    const months = getLunarMonths(referenceTime);

    return {
        weekday,

        sunrise,
        sunset,

        moonrise,
        moonset,

        tithi: getTithiName(indexes.tithi),
        tithiEnd,

        paksha:
            indexes.tithi < 15
                ? "शुक्ल पक्ष"
                : "कृष्ण पक्ष",

        nakshatra:
            nakshatras[indexes.nakshatra],

        nakshatraEnd,

        yoga:
            yogas[indexes.yoga],

        yogaEnd,

        karana:
            getKaranaName(indexes.karana),

        karanaEnd,

        ayana:
            getAyana(positions.sun),

        ritu:
            getRitu(positions.sun),

        samvatsara:
            getSamvatsara(date),

        amanta:
            months.amanta,

        purnimanta:
            months.purnimanta,

        rahu: getSegment(
            sunrise,
            sunset,
            weekday,
            rahuSegments
        ),

        yama: getSegment(
            sunrise,
            sunset,
            weekday,
            yamaSegments
        ),

        gulika: getSegment(
            sunrise,
            sunset,
            weekday,
            gulikaSegments
        ),

        abhijit:
            getAbhijit(sunrise, sunset),

        ayanamsa:
            positions.ayan
    };
}

/* ================= DATE VALIDATION ================= */

function getSelectedDate() {
    const input = $("dateInput");

    if (!input || !input.value) {
        throw new Error("कृपया तारीख निवडा.");
    }

    const match = input.value.match(
        /^(\d{4})-(\d{2})-(\d{2})$/
    );

    if (!match) {
        throw new Error("अवैध तारीख.");
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const date = localDateToUTC(
        year,
        month,
        day,
        12
    );

    const p = getISTParts(date);

    if (
        p.year !== year ||
        p.month !== month ||
        p.day !== day
    ) {
        throw new Error("अवैध तारीख निवडली आहे.");
    }

    return date;
}

/* ================= DISPLAY PANCHANG ================= */

function displayPanchang() {
    if (calculationInProgress) return null;

    const button = $("showPanchang");

    calculationInProgress = true;

    if (button) {
        button.disabled = true;
        button.textContent = "गणना सुरू आहे...";
    }

    try {
        checkAstronomy();

        const date = getSelectedDate();

        const citySelect = $("citySelect");

        if (!citySelect) {
            throw new Error("शहर निवडण्याचा पर्याय उपलब्ध नाही.");
        }

        const city = cities[citySelect.value];

        if (!city) {
            throw new Error("योग्य शहर निवडा.");
        }

        const data = calculatePanchang(
            date,
            city
        );

        /* DATE */

        setText("todayDate", formatDate(date));

        setText(
            "selectedDate",
            city.name + " येथील पंचांग"
        );

        setText(
            "weekday",
            weekdays[data.weekday]
        );

        /* TITHI */

        setText(
            "tithi",
            data.tithi +
            " · समाप्ती: " +
            formatTime(data.tithiEnd)
        );

        setText("todayTithi", data.tithi);
        setText("todayPaksha", data.paksha);
        setText("paksha", data.paksha);

        /* NAKSHATRA */

        setText(
            "nakshatra",
            data.nakshatra +
            " · समाप्ती: " +
            formatTime(data.nakshatraEnd)
        );

        /* YOGA */

        setText(
            "yoga",
            data.yoga +
            " · समाप्ती: " +
            formatTime(data.yogaEnd)
        );

        /* KARANA */

        setText(
            "karana",
            data.karana +
            " · समाप्ती: " +
            formatTime(data.karanaEnd)
        );

        /* HINDU CALENDAR */

        setText("ayana", data.ayana);
        setText("ritu", data.ritu);
        setText("samvatsara", data.samvatsara);

        setText(
            "month",
            "अमांत: " + data.amanta +
            " · पौर्णिमांत: " + data.purnimanta
        );

        /* SUN AND MOON */

        setText("sunrise", formatTime(data.sunrise));
        setText("sunset", formatTime(data.sunset));

        setText("moonrise", formatTime(data.moonrise));
        setText("moonset", formatTime(data.moonset));

        /* MUHURTA */

        setText("rahukaal", formatRange(data.rahu));
        setText("yamaganda", formatRange(data.yama));
        setText("gulika", formatRange(data.gulika));
        setText("abhijit", formatRange(data.abhijit));

        /* AYANAMSA */

        setText(
            "ayanamsa",
            data.ayanamsa.toFixed(4) + "°"
        );

        setText(
            "panchangStatus",
            "पंचांग यशस्वीरित्या अपडेट झाले."
        );

        console.info(
            "KalSetu Panchang:",
            data
        );

        return data;

    } catch (error) {
        console.error(
            "KalSetu calculation error:",
            error
        );

        setText(
            "panchangStatus",
            error.message
        );

        setText("tithi", "गणनेत त्रुटी");
        setText("nakshatra", "गणनेत त्रुटी");
        setText("yoga", "गणनेत त्रुटी");
        setText("karana", "गणनेत त्रुटी");

        setText(
            "todayTithi",
            "पंचांग उपलब्ध नाही"
        );

        setText(
            "todayPaksha",
            "गणना तपासा"
        );

        return null;

    } finally {
        calculationInProgress = false;

        if (button) {
            button.disabled = false;
            button.textContent = "पंचांग पहा";
        }
    }
}

/* ================= LIVE CLOCK ================= */

function updateLiveClock() {
    const now = new Date();

    const date = new Intl.DateTimeFormat(
        "mr-IN",
        {
            timeZone: TIME_ZONE,
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    ).format(now);

    const time = new Intl.DateTimeFormat(
        "en-IN",
        {
            timeZone: TIME_ZONE,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        }
    ).format(now);

    setText("liveDate", date);
    setText("liveTime", time);

    setText("currentDate", date);
    setText("currentTime", time);
}

/* ================= TODAY BUTTON ================= */

function initializeTodayButton() {
    const todayButton = $("todayButton");

    if (!todayButton) return;

    todayButton.addEventListener("click", function() {
        const dateInput = $("dateInput");

        if (!dateInput) return;

        dateInput.value = dateInputValue();

        displayPanchang();
    });
}

/* ================= AUTO LIVE PANCHANG ================= */

function refreshLivePanchang() {
    const dateInput = $("dateInput");

    if (!dateInput) return;

    if (dateInput.value === dateInputValue()) {
        displayPanchang();
    }
}

/* ================= INITIALIZE PANCHANG ================= */

function initialize() {
    const dateInput = $("dateInput");
    const citySelect = $("citySelect");
    const showButton = $("showPanchang");

    if (!dateInput || !citySelect) {
        console.error(
            "KalSetu: Required HTML IDs missing."
        );

        setText(
            "panchangStatus",
            "HTML मधील dateInput आणि citySelect तपासा."
        );

        return;
    }

    /* DEFAULT DATE */

    if (!dateInput.value) {
        dateInput.value = dateInputValue();
    }

    /* DEFAULT CITY */

    if (!cities[citySelect.value]) {
        citySelect.value = "pune";
    }

    /* FORM SUBMISSION */

    const form = showButton
        ? showButton.closest("form")
        : null;

    if (form) {
        form.addEventListener(
            "submit",
            function(event) {
                event.preventDefault();
                displayPanchang();
            }
        );
    }

    /* BUTTON CLICK */

    if (showButton) {
        showButton.addEventListener(
            "click",
            function(event) {
                event.preventDefault();
                displayPanchang();
            }
        );
    }

    /* DATE CHANGE */

    dateInput.addEventListener(
        "change",
        displayPanchang
    );

    /* CITY CHANGE */

    citySelect.addEventListener(
        "change",
        displayPanchang
    );

    initializeTodayButton();

    /* FIRST CALCULATION */

    displayPanchang();
}

/* ================= MOBILE MENU ================= */

function initializeMenu() {
    const menuBtn = $("menuBtn");
    const navigation = $("navigation");

    if (!menuBtn || !navigation) return;

    menuBtn.addEventListener("click", function() {
        const active =
            navigation.classList.toggle("active");

        menuBtn.setAttribute(
            "aria-expanded",
            String(active)
        );
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function() {
            navigation.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );
        });
    });
}

/* ================= BACK TO TOP ================= */

function initializeTopButton() {
    const topBtn = $("topBtn");

    if (!topBtn) return;

    topBtn.style.display = "none";

    window.addEventListener(
        "scroll",
        function() {
            topBtn.style.display =
                window.scrollY > 300
                    ? "block"
                    : "none";
        },
        { passive: true }
    );

    topBtn.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* ================= SHARE ================= */

function initializeShare() {
    const currentURL = window.location.href;
    const pageTitle = document.title;

    const whatsappBtn = $("whatsappShare");

    if (whatsappBtn) {
        whatsappBtn.href =
            "https://wa.me/?text=" +
            encodeURIComponent(
                pageTitle +
                "\n\nहे पंचांग नक्की पहा:\n" +
                currentURL
            );

        whatsappBtn.target = "_blank";

        whatsappBtn.rel =
            "noopener noreferrer";
    }

    const shareBtn = $("shareLink");

    if (shareBtn) {
        shareBtn.addEventListener(
            "click",
            async function() {
                try {
                    if (navigator.share) {
                        await navigator.share({
                            title: pageTitle,
                            url: currentURL
                        });

                    } else if (
                        navigator.clipboard?.writeText
                    ) {
                        await navigator.clipboard.writeText(
                            currentURL
                        );

                        alert("लिंक कॉपी झाली!");

                    } else {
                        throw new Error(
                            "Share unavailable"
                        );
                    }

                } catch (error) {
                    if (error.name !== "AbortError") {
                        alert(
                            "लिंक शेअर करता आली नाही."
                        );
                    }
                }
            }
        );
    }
}

/* ================= INITIALIZE APP ================= */

function startKalSetu() {
    if (kalSetuStarted) return;

    kalSetuStarted = true;

    initialize();

    initializeMenu();

    initializeTopButton();

    initializeShare();

    /* LIVE CLOCK */

    updateLiveClock();

    liveClockInterval = setInterval(
        updateLiveClock,
        1000
    );

    /* LIVE PANCHANG */

    livePanchangInterval = setInterval(
        refreshLivePanchang,
        60000
    );

    console.info(
        "KalSetu Panchang Engine Started Successfully."
    );
}

/* ================= PAGE LOAD ================= */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        startKalSetu,
        { once: true }
    );

} else {
    startKalSetu();
}

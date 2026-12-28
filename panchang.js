
"use strict";

/* =====================================================
   INDEPENDENT MARATHI PANCHANG
   Astronomy Engine + Approximate Lahiri Ayanamsha
   Default Location: Pune, Maharashtra
   Time Zone: Asia/Kolkata
   ===================================================== */

const TIME_ZONE = "Asia/Kolkata";
const IST_OFFSET_MINUTES = 330;

const DEFAULT_CITY = "pune";

const CITIES = {
    pune: {
        name: "पुणे",
        lat: 18.5204,
        lng: 73.8567,
        elevation: 560
    },
    mumbai: {
        name: "मुंबई",
        lat: 19.0760,
        lng: 72.8777,
        elevation: 14
    },
    nashik: {
        name: "नाशिक",
        lat: 19.9975,
        lng: 73.7898,
        elevation: 579
    },
    nagpur: {
        name: "नागपूर",
        lat: 21.1458,
        lng: 79.0882,
        elevation: 310
    },
    kolhapur: {
        name: "कोल्हापूर",
        lat: 16.7050,
        lng: 74.2433,
        elevation: 545
    },
    chhatrapati_sambhajinagar: {
        name: "छत्रपती संभाजीनगर",
        lat: 19.8762,
        lng: 75.3433,
        elevation: 568
    },
    solapur: {
        name: "सोलापूर",
        lat: 17.6599,
        lng: 75.9064,
        elevation: 458
    },
    satara: {
        name: "सातारा",
        lat: 17.6805,
        lng: 74.0183,
        elevation: 742
    }
};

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
    "अश्विनी", "भरणी", "कृत्तिका",
    "रोहिणी", "मृगशीर्ष", "आर्द्रा",
    "पुनर्वसू", "पुष्य", "आश्लेषा",
    "मघा", "पूर्वाफाल्गुनी", "उत्तराफाल्गुनी",
    "हस्त", "चित्रा", "स्वाती",
    "विशाखा", "अनुराधा", "ज्येष्ठा",
    "मूळ", "पूर्वाषाढा", "उत्तराषाढा",
    "श्रवण", "धनिष्ठा", "शततारका",
    "पूर्वाभाद्रपदा", "उत्तराभाद्रपदा", "रेवती"
];

const YOGAS = [
    "विष्कंभ", "प्रीती", "आयुष्मान",
    "सौभाग्य", "शोभन", "अतिगंड",
    "सुकर्मा", "धृति", "शूल",
    "गंड", "वृद्धि", "ध्रुव",
    "व्याघात", "हर्षण", "वज्र",
    "सिद्धि", "व्यतीपात", "वरीयान",
    "परिघ", "शिव", "सिद्ध",
    "साध्य", "शुभ", "शुक्ल",
    "ब्रह्म", "इंद्र", "वैधृति"
];

const MOVING_KARANAS = [
    "बव", "बालव", "कौलव", "तैतिल",
    "गर", "वणिज", "विष्टि"
];

const FIXED_KARANAS = [
    "किंस्तुघ्न",
    "शकुनी",
    "चतुष्पाद",
    "नाग"
];

// राहुकाळ, यमगंड आणि गुलिक यांचे वारानुसार क्रमांक.
const RAHU_SLOTS = [8, 2, 7, 5, 6, 4, 3];
const YAMA_SLOTS = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_SLOTS = [7, 6, 5, 4, 3, 2, 1];

let selectedDate = getTodayIST();
let selectedCity = DEFAULT_CITY;
let isLoading = false;


/* =====================================================
   BASIC HELPERS
   ===================================================== */

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = getElement(id);
    if (element) {
        element.textContent = value;
    }
}

function setFirst(ids, value) {
    for (const id of ids) {
        const element = getElement(id);
        if (element) {
            element.textContent = value;
            return;
        }
    }
}

function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
}

function normalizeAngle(angle) {
    return mod(angle, 360);
}

function getTodayIST() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const year = parts.find(p => p.type === "year").value;
    const month = parts.find(p => p.type === "month").value;
    const day = parts.find(p => p.type === "day").value;

    return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
    const parts = dateKey.split("-").map(Number);

    if (
        parts.length !== 3 ||
        !parts.every(Number.isFinite) ||
        parts[1] < 1 || parts[1] > 12 ||
        parts[2] < 1 || parts[2] > 31
    ) {
        throw new Error("अवैध तारीख.");
    }

    const date = new Date(Date.UTC(
        parts[0],
        parts[1] - 1,
        parts[2]
    ));

    if (
        date.getUTCFullYear() !== parts[0] ||
        date.getUTCMonth() !== parts[1] - 1 ||
        date.getUTCDate() !== parts[2]
    ) {
        throw new Error("अवैध तारीख.");
    }

    return {
        year: parts[0],
        month: parts[1],
        day: parts[2]
    };
}

function addDays(dateKey, amount) {
    const p = parseDateKey(dateKey);

    const date = new Date(Date.UTC(
        p.year,
        p.month - 1,
        p.day + amount
    ));

    return date.toISOString().slice(0, 10);
}

// IST मधील स्थानिक मध्यरात्र UTC मध्ये रूपांतरित.
function getISTMidnight(dateKey) {
    const p = parseDateKey(dateKey);

    return new Date(
        Date.UTC(p.year, p.month - 1, p.day) -
        IST_OFFSET_MINUTES * 60 * 1000
    );
}

function getISTWeekday(dateKey) {
    const p = parseDateKey(dateKey);

    return new Date(Date.UTC(
        p.year,
        p.month - 1,
        p.day
    )).getUTCDay();
}

function formatMarathiDate(dateKey) {
    const p = parseDateKey(dateKey);

    const date = new Date(Date.UTC(
        p.year,
        p.month - 1,
        p.day,
        6,
        30
    ));

    return new Intl.DateTimeFormat("mr-IN", {
        timeZone: TIME_ZONE,
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}

function formatClock(date) {
    if (!date || !(date instanceof Date) || isNaN(date)) {
        return "--";
    }

    return new Intl.DateTimeFormat("en-IN", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).format(date);
}

function formatTimeRange(start, end) {
    if (!start || !end) return "--";

    return `${formatClock(start)} ते ${formatClock(end)}`;
}

function getCity() {
    return CITIES[selectedCity] || CITIES[DEFAULT_CITY];
}

function isSameISTDate(date, dateKey) {
    if (!date) return false;

    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(date);

    const year = parts.find(p => p.type === "year").value;
    const month = parts.find(p => p.type === "month").value;
    const day = parts.find(p => p.type === "day").value;

    return `${year}-${month}-${day}` === dateKey;
}


/* =====================================================
   APPROXIMATE LAHIRI AYANAMSHA
   ===================================================== */

// ही साधी अंदाजाधारित गणना आहे.
// अधिकृत पंचांगातील अयनांशाशी फरक असू शकतो.

function getLahiriAyanamsha(date) {
    const J2000 = Date.UTC(2000, 0, 1, 12, 0, 0);
    const years = (date.getTime() - J2000) /
        (365.2425 * 24 * 60 * 60 * 1000);

    const baseAyanamsha = 23.857083;
    const annualMotion = 50.290966 / 3600;

    return baseAyanamsha + years * annualMotion;
}


/* =====================================================
   ASTRONOMY ENGINE CHECK
   ===================================================== */

function checkAstronomyEngine() {
    if (
        typeof Astronomy === "undefined" ||
        typeof Astronomy.SunPosition !== "function" ||
        typeof Astronomy.EclipticGeoMoon !== "function" ||
        typeof Astronomy.SearchRiseSet !== "function"
    ) {
        throw new Error(
            "Astronomy Engine लोड झालेले नाही. HTML मधील Astronomy Engine Script तपासा."
        );
    }
}


/* =====================================================
   SUN AND MOON LONGITUDES
   ===================================================== */

function getPlanetPositions(date) {
    checkAstronomyEngine();

    const sun = Astronomy.SunPosition(date);
    const moon = Astronomy.EclipticGeoMoon(date);

    const ayanamsha = getLahiriAyanamsha(date);

    // SunPosition मधील elon आणि Moon मधील lon
    // हे true ecliptic of date coordinates आहेत.

    const sunLongitude = normalizeAngle(
        sun.elon - ayanamsha
    );

    const moonLongitude = normalizeAngle(
        moon.lon - ayanamsha
    );

    const tithiAngle = normalizeAngle(
        moonLongitude - sunLongitude
    );

    const yogaAngle = normalizeAngle(
        moonLongitude + sunLongitude
    );

    return {
        sunLongitude,
        moonLongitude,
        tithiAngle,
        yogaAngle,
        ayanamsha
    };
}


/* =====================================================
   TITHI / NAKSHATRA / YOGA / KARANA
   ===================================================== */

function getTithiIndex(angle) {
    return Math.floor(normalizeAngle(angle) / 12);
}

function getNakshatraIndex(longitude) {
    return Math.floor(
        normalizeAngle(longitude) / (360 / 27)
    );
}

function getYogaIndex(angle) {
    return Math.floor(
        normalizeAngle(angle) / (360 / 27)
    );
}

function getKaranaIndex(angle) {
    return Math.floor(normalizeAngle(angle) / 6);
}

function getPaksha(tithiIndex) {
    return tithiIndex < 15 ? "शुक्ल पक्ष" : "कृष्ण पक्ष";
}

function getTithiName(index) {
    return TITHIS[mod(index, 30)] || "--";
}

function getNakshatraName(index) {
    return NAKSHATRAS[mod(index, 27)] || "--";
}

function getYogaName(index) {
    return YOGAS[mod(index, 27)] || "--";
}

function getKaranaName(index) {
    index = mod(index, 60);

    if (index === 0) {
        return FIXED_KARANAS[0];
    }

    if (index >= 57) {
        return FIXED_KARANAS[index - 56];
    }

    return MOVING_KARANAS[(index - 1) % 7];
}

function getNakshatraPada(longitude) {
    const part = 360 / 108;
    return Math.floor(normalizeAngle(longitude) / part) % 4 + 1;
}


/* =====================================================
   FIND NEXT TITHI / NAKSHATRA / YOGA / KARANA END
   ===================================================== */

function getAngleAt(date, type) {
    const p = getPlanetPositions(date);

    if (type === "tithi") return p.tithiAngle;
    if (type === "nakshatra") return p.moonLongitude;
    if (type === "yoga") return p.yogaAngle;
    if (type === "karana") return p.tithiAngle;

    return 0;
}

function getSegmentIndex(angle, segmentSize, count) {
    return Math.floor(
        normalizeAngle(angle) / segmentSize
    ) % count;
}

function findNextBoundary(startDate, type) {
    const segmentSize = type === "tithi" ? 12 :
        type === "nakshatra" ? 360 / 27 :
        type === "yoga" ? 360 / 27 : 6;

    const count = type === "karana" ? 60 : 30;

    const startAngle = getAngleAt(startDate, type);
    const startIndex = getSegmentIndex(
        startAngle,
        segmentSize,
        count
    );

    let previousTime = startDate;
    let foundTime = null;

    // दर 10 मिनिटांनी सीमा तपासणे.
    for (let minutes = 10; minutes <= 2880; minutes += 10) {
        const currentTime = new Date(
            startDate.getTime() + minutes * 60000
        );

        const currentAngle = getAngleAt(currentTime, type);
        const currentIndex = getSegmentIndex(
            currentAngle,
            segmentSize,
            count
        );

        if (currentIndex !== startIndex) {
            foundTime = currentTime;
            break;
        }

        previousTime = currentTime;
    }

    if (!foundTime) return null;

    // अचूक वेळेसाठी binary search.
    let low = previousTime.getTime();
    let high = foundTime.getTime();

    for (let i = 0; i < 30; i++) {
        const middle = Math.floor((low + high) / 2);
        const middleDate = new Date(middle);

        const middleAngle = getAngleAt(middleDate, type);
        const middleIndex = getSegmentIndex(
            middleAngle,
            segmentSize,
            count
        );

        if (middleIndex === startIndex) {
            low = middle;
        } else {
            high = middle;
        }
    }

    return new Date(high);
}


/* =====================================================
   SUNRISE / SUNSET / MOONRISE / MOONSET
   ===================================================== */

function findRiseSet(body, dateKey, direction) {
    checkAstronomyEngine();

    const city = getCity();
    const observer = new Astronomy.Observer(
        city.lat,
        city.lng,
        city.elevation
    );

    const start = getISTMidnight(dateKey);

    const event = Astronomy.SearchRiseSet(
        body,
        observer,
        direction,
        start,
        1,
        0
    );

    if (!event || !event.date) return null;

    const eventDate = event.date;

    if (!isSameISTDate(eventDate, dateKey)) {
        return null;
    }

    return eventDate;
}

function getDailySolarEvents(dateKey) {
    return {
        sunrise: findRiseSet(Astronomy.Body.Sun, dateKey, +1),
        sunset: findRiseSet(Astronomy.Body.Sun, dateKey, -1),
        moonrise: findRiseSet(Astronomy.Body.Moon, dateKey, +1),
        moonset: findRiseSet(Astronomy.Body.Moon, dateKey, -1)
    };
}


/* =====================================================
   RAHUKAAL / YAMAGANDA / GULIKA
   ===================================================== */

function calculatePeriod(sunrise, sunset, slot) {
    if (!sunrise || !sunset) return null;

    const daylight = sunset.getTime() - sunrise.getTime();

    if (daylight <= 0) return null;

    const onePart = daylight / 8;

    const start = new Date(
        sunrise.getTime() + (slot - 1) * onePart
    );

    const end = new Date(
        sunrise.getTime() + slot * onePart
    );

    return { start, end };
}

function calculateDayPeriods(dateKey, sunrise, sunset) {
    const weekday = getISTWeekday(dateKey);

    return {
        rahu: calculatePeriod(
            sunrise,
            sunset,
            RAHU_SLOTS[weekday]
        ),
        yama: calculatePeriod(
            sunrise,
            sunset,
            YAMA_SLOTS[weekday]
        ),
        gulika: calculatePeriod(
            sunrise,
            sunset,
            GULIKA_SLOTS[weekday]
        )
    };
}


/* =====================================================
   HEADER AND DATE DISPLAY
   ===================================================== */

function displayHeader(dateKey) {
    const weekday = getISTWeekday(dateKey);
    const dateText = formatMarathiDate(dateKey);

    setText("currentDate", dateText);
    setText("currentDay", WEEKDAYS[weekday]);
    setText("locationText", getCity().name);

    const picker = getElement("datePicker");

    if (picker) {
        picker.value = dateKey;
    }

    setText("year", parseDateKey(dateKey).year);
}


/* =====================================================
   MAIN PANCHANG DISPLAY
   ===================================================== */

function displayPanchang(dateKey, sunrise) {
    const referenceTime = sunrise || getISTMidnight(dateKey);

    const positions = getPlanetPositions(referenceTime);

    const tithiIndex = getTithiIndex(
        positions.tithiAngle
    );

    const nakshatraIndex = getNakshatraIndex(
        positions.moonLongitude
    );

    const yogaIndex = getYogaIndex(
        positions.yogaAngle
    );

    const karanaIndex = getKaranaIndex(
        positions.tithiAngle
    );

    setText("tithi", getTithiName(tithiIndex));
    setText("paksha", getPaksha(tithiIndex));
    setText("nakshatra", getNakshatraName(nakshatraIndex));
    setText("yoga", getYogaName(yogaIndex));
    setText("karana", getKaranaName(karanaIndex));

    // नक्षत्राचा चरण उपलब्ध असल्यास दाखवा.
    setFirst(
        ["nakshatraPada", "pada"],
        `चरण ${getNakshatraPada(positions.moonLongitude)}`
    );

    // पुढील तिथी / नक्षत्र / योग / करण समाप्ती.
    setFirst(
        ["tithiEnd"],
        formatClock(findNextBoundary(referenceTime, "tithi"))
    );

    setFirst(
        ["nakshatraEnd"],
        formatClock(findNextBoundary(referenceTime, "nakshatra"))
    );

    setFirst(
        ["yogaEnd"],
        formatClock(findNextBoundary(referenceTime, "yoga"))
    );

    setFirst(
        ["karanaEnd"],
        formatClock(findNextBoundary(referenceTime, "karana"))
    );

    // अयनांश माहिती.
    setFirst(
        ["ayanamsha", "ayanamsa"],
        `${positions.ayanamsha.toFixed(4)}° (अंदाजे)`
    );

    // चांद्र महिन्याची अचूक गणना या आवृत्तीत नाही.
    setText("month", "स्वतंत्र गणना उपलब्ध नाही");
}


/* =====================================================
   MAIN LOAD FUNCTION
   ===================================================== */

async function loadPanchang() {
    if (isLoading) return;

    isLoading = true;

    setText("panchangStatus", "पंचांगाची गणना सुरू आहे...");

    try {
        checkAstronomyEngine();

        displayHeader(selectedDate);

        const events = getDailySolarEvents(selectedDate);

        setText("sunrise", formatClock(events.sunrise));
        setText("sunset", formatClock(events.sunset));
        setText("moonrise", formatClock(events.moonrise));
        setText("moonset", formatClock(events.moonset));

        displayPanchang(selectedDate, events.sunrise);

        const periods = calculateDayPeriods(
            selectedDate,
            events.sunrise,
            events.sunset
        );

        setFirst(
            ["rahuKaal", "rahukaal", "rahu"],
            periods.rahu
                ? formatTimeRange(periods.rahu.start, periods.rahu.end)
                : "--"
        );

        setFirst(
            ["yamaganda", "yamaKaal", "yama"],
            periods.yama
                ? formatTimeRange(periods.yama.start, periods.yama.end)
                : "--"
        );

        setFirst(
            ["gulika", "gulikaKaal"],
            periods.gulika
                ? formatTimeRange(periods.gulika.start, periods.gulika.end)
                : "--"
        );

        setText(
            "specialDay",
            "सण व विशेष दिवसांची माहिती या आवृत्तीत उपलब्ध नाही."
        );

        setText(
            "mantra",
            "॥ श्री स्वामी समर्थ ॥"
        );

        setText(
            "panchangStatus",
            "खगोलीय गणनेवर आधारित अंदाजे पंचांग."
        );

    } catch (error) {
        console.error("Panchang Error:", error);

        setText(
            "panchangStatus",
            "पंचांग लोड करताना त्रुटी आली. कृपया Script आणि इंटरनेट कनेक्शन तपासा."
        );

    } finally {
        isLoading = false;
    }
}


/* =====================================================
   DATE NAVIGATION
   ===================================================== */

function goToPreviousDay() {
    selectedDate = addDays(selectedDate, -1);
    loadPanchang();
}

function goToNextDay() {
    selectedDate = addDays(selectedDate, 1);
    loadPanchang();
}

function goToToday() {
    selectedDate = getTodayIST();
    loadPanchang();
}


/* =====================================================
   CITY SELECTOR
   ===================================================== */

function handleCityChange(value) {
    if (!CITIES[value]) return;

    selectedCity = value;
    loadPanchang();
}


/* =====================================================
   SHARE AND COPY
   ===================================================== */

function getShareText() {
    return [
        "॥ श्री स्वामी समर्थ ॥",
        "आजचे मराठी पंचांग",
        formatMarathiDate(selectedDate),
        "तिथी: " + (getElement("tithi")?.textContent || "--"),
        "नक्षत्र: " + (getElement("nakshatra")?.textContent || "--"),
        "योग: " + (getElement("yoga")?.textContent || "--"),
        "पंचांग पाहण्यासाठी:",
        window.location.href
    ].join("\n");
}

async function sharePanchang() {
    const text = getShareText();

    if (navigator.share) {
        try {
            await navigator.share({
                title: "आजचे मराठी पंचांग",
                text
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Share Error:", error);
            }
        }
    } else {
        copyPanchang();
    }
}

async function copyPanchang() {
    const text = getShareText();

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            const textarea = document.createElement("textarea");

            textarea.value = text;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";

            document.body.appendChild(textarea);
            textarea.select();

            const copied = document.execCommand("copy");
            textarea.remove();

            if (!copied) {
                throw new Error("Copy failed");
            }
        }

        setText("copyStatus", "पंचांग कॉपी झाले!");

    } catch (error) {
        console.error("Copy Error:", error);
        setText("copyStatus", "कॉपी करता आले नाही.");
    }
}


/* =====================================================
   EVENT LISTENERS
   ===================================================== */

function bindClick(id, callback) {
    const element = getElement(id);

    if (element) {
        element.addEventListener("click", callback);
    }
}

function initializePanchang() {
    bindClick("previousDay", goToPreviousDay);
    bindClick("prevDay", goToPreviousDay);

    bindClick("nextDay", goToNextDay);

    bindClick("todayButton", goToToday);
    bindClick("todayBtn", goToToday);

    bindClick("shareButton", sharePanchang);
    bindClick("shareBtn", sharePanchang);

    bindClick("copyButton", copyPanchang);
    bindClick("copyBtn", copyPanchang);

    const datePicker = getElement("datePicker");

    if (datePicker) {
        datePicker.addEventListener("change", function () {
            if (!this.value) return;

            try {
                parseDateKey(this.value);
                selectedDate = this.value;
                loadPanchang();
            } catch (error) {
                console.error(error);
            }
        });
    }

    const citySelect = getElement("citySelect");

    if (citySelect) {
        citySelect.addEventListener("change", function () {
            handleCityChange(this.value);
        });
    }

    // Go to top.
    bindClick("goTop", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    setText("year", new Date().getFullYear());

    loadPanchang();
}


/* =====================================================
   START
   ===================================================== */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializePanchang
    );
} else {
    initializePanchang();
}
document.addEventListener("DOMContentLoaded", function () {

    const whatsappButton = document.getElementById("whatsappShare");

    if (!whatsappButton) {
        console.error("WhatsApp button not found!");
        return;
    }

    whatsappButton.addEventListener("click", function () {

        const message = getShareText();

        const whatsappURL =
            "https://wa.me/?text=" +
            encodeURIComponent(message);

        window.location.href = whatsappURL;

    });

});

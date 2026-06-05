// APEX GARAGE - CLIENT APPLICATION LOGIC

// 1. LOCALIZATION DICTIONARY
const TRANSLATIONS = {
  en: {
    "title": "Apex Garage | Premium Automotive Services & Tuning",
    "nav-services": "Services",
    "nav-tracker": "Track Vehicle",
    "nav-estimator": "Estimator",
    "nav-booking": "Book Service",
    "btn-book": "Book Now",
    "hero-badge": "✨ Advanced Auto Engineering",
    "hero-title": "Precision Automotive Care & Elite Performance",
    "hero-subtitle": "Experience state-of-the-art diagnostics, master servicing, and advanced detailing. Track your repair status live or book an appointment instantly.",
    "btn-book-service": "Schedule Appointment",
    "btn-track-service": "Track Your Vehicle",
    "track-title": "Live Service & Repair Status Tracker",
    "track-subtitle": "Enter your license plate or order ID to see the exact progress of your vehicle in our workshop.",
    "btn-track": "Find Vehicle",
    "btn-clear": "Clear",
    "demo-label": "Try testing:",
    "res-service": "Service:",
    "status-queued": "Queued",
    "status-diagnostic": "Diagnostics",
    "status-repair": "In Progress",
    "status-quality": "Detailing & QA",
    "status-ready": "Ready for Pickup",
    "tracker-status-lbl": "Current Status:",
    "err-vehicle-not-found": "Vehicle or Order ID not found. Try one of the test badges.",
    "services-title": "Specialist Automotive Services",
    "services-subtitle": "Engineered to give your vehicle maximum reliability, safety, and performance.",
    "tab-all": "All Services",
    "tab-maintenance": "Maintenance",
    "tab-repairs": "Repairs",
    "tab-tuning": "Tuning & Detail",
    "est-title": "Instant Repair Price Estimator",
    "est-subtitle": "Select your vehicle type and add services to compute a dynamic real-time quote.",
    "est-vehicle-size": "Vehicle Category",
    "opt-sedan": "Sedan / Coupe",
    "opt-suv": "SUV / Crossover (x1.2)",
    "opt-truck": "Pickup Truck / Van (x1.4)",
    "est-select-services": "Select Services Needed",
    "srv-oil-lbl": "Full Synthetic Oil & Filter Change",
    "srv-brakes-lbl": "Brake Pads & Rotor Replacement",
    "srv-diagnostic-lbl": "Comprehensive Computer Diagnostics",
    "srv-detailing-lbl": "Interior & Exterior Premium Detail",
    "srv-tuning-lbl": "ECU Performance Remap / Tuning",
    "est-express-lbl": "Express Service Priority Queue",
    "est-express-desc": "Guarantees same-day completion (+20% speed surcharge).",
    "est-total-lbl": "Estimated Total Cost",
    "est-disclaimer": "*This is a simulated estimate. Final quotes depend on exact parts and diagnostics.",
    "slider-title": "Premium Auto Detailing Results",
    "slider-subtitle": "Drag the center handle to compare a vehicle before detailing versus after our deep clean and polish.",
    "booking-title": "Book a Specialist Service",
    "booking-subtitle": "Schedule your workshop appointment online. We will contact you immediately to finalize details.",
    "lbl-fullname": "Full Name *",
    "lbl-phone": "Phone Number *",
    "lbl-email": "Email Address *",
    "lbl-vehicle": "Vehicle Make & Model *",
    "lbl-plate": "License Plate (Used for tracking) *",
    "lbl-service-type": "Service Required",
    "lbl-date": "Preferred Date *",
    "lbl-time": "Preferred Time Slot *",
    "srv-oil-opt": "Synthetic Oil Change ($80)",
    "srv-brakes-opt": "Brake Pads & Rotor Overhaul ($150)",
    "srv-tuning-opt": "Performance ECU Tuning ($350)",
    "srv-detailing-opt": "Full Premium Detailing ($120)",
    "srv-diag-opt": "Comprehensive Engine Diagnostic ($95)",
    "btn-submit-booking": "Request Booking Appointment",
    "modal-title": "Booking Requested Successfully!",
    "modal-text": "Your appointment has been logged. You can track this vehicle's workshop status immediately using the License Plate below.",
    "btn-close": "Awesome, Got It",
    "reviews-title": "Client Satisfaction Reviews",
    "reviews-subtitle": "What drivers say about our precision engineering and customer transparency.",
    "rev-text-1": "\"Apex Garage tuned my Audi R8 and the performance boost is insane. I tracked the stage updates in real time while working from my office. Incredible transparency!\"",
    "rev-text-2": "\"Excellent customer service. The booking was seamless, and the price estimator matched my final invoice down to the cent. Highly recommended!\"",
    "rev-text-3": "\"They performed standard maintenance and a full detail on my Ducati. The difference of before and after is spectacular. Will bring all my vehicles here.\"",
    "admin-title": "Workshop Control Center (Mechanic Simulator)",
    "admin-subtitle": "Simulate real-time garage updates! Select a vehicle currently in the shop, update its status, and watch the Live Status Tracker reflect the change instantly.",
    "admin-select-veh": "Select Shop Vehicle",
    "admin-select-stat": "Set Current Status",
    "opt-st-queued": "1. Queued",
    "opt-st-diag": "2. Diagnostics",
    "opt-st-rep": "3. In Repair",
    "opt-st-qa": "4. Detailing & QA",
    "opt-st-ready": "5. Ready for Pickup",
    "btn-update-status": "Update Status & Broadcast",
    "ai-title": "Apex AI Diagnostic Assistant",
    "ai-subtitle": "Not sure what's wrong with your vehicle? Chat with our virtual AI mechanic, describe the symptoms, or upload a photo for an instant diagnostic report and estimate.",
    "ai-bot-name": "Apex AI Mechanic",
    "ai-bot-status": "● Online",
    "ai-msg-welcome": "Welcome to Apex Garage! I am your AI diagnostic helper. To get started, please tell me: what kind of vehicle do you have (e.g. Sedan, SUV, Bike) and what symptoms or issues are you experiencing?",
    "ai-input-placeholder": "Type vehicle symptoms here...",
    "btn-send": "Send",
    "ai-rep-badge": "Diagnostic Report",
    "ai-rep-conf": "Confidence:",
    "ai-rep-est-fee": "Simulated Mechanic Booking Fee",
    "ai-rep-est-repair": "Estimated Repair Cost",
    "btn-hire-mech": "Hire Mechanic Dispatch ($45 Fee)",
    "btn-restart": "Diagnose Another Vehicle"
  },
  hi: {
    "title": "एपेक्स गैरेज | प्रीमियम ऑटोमोबाइल सेवाएँ & ट्यूनिंग",
    "nav-services": "सेवाएँ",
    "nav-tracker": "वाहन ट्रैक करें",
    "nav-estimator": "अनुमानक",
    "nav-booking": "सेवा बुक करें",
    "btn-book": "बुक अभी",
    "hero-badge": "✨ उन्नत ऑटो इंजीनियरिंग",
    "hero-title": "सटीक ऑटोमोटिव देखभाल & एलाइट प्रदर्शन",
    "hero-subtitle": "आधुनिक निदान, मास्टर सर्विसिंग, और उन्नत डिटेलिंग का अनुभव करें। अपने मरम्मत स्थिति को रियल‑टाइम में देखें या तुरंत अपॉइंटमेंट बुक करें।",
    "btn-book-service": "अपॉइंटमेंट शेड्यूल करें",
    "btn-track-service": "अपने वाहन को ट्रैक करें",
    "track-title": "लाइव सर्विस & मरम्मत स्थिति ट्रैकर",
    "track-subtitle": "अपने लाइसेंस प्लेट या ऑर्डर आईडी डालें ताकि आपके वाहन की प्रगति को वर्कशॉप में देख सकें।",
    "btn-track": "वाहन खोजें",
    "btn-clear": "साफ़ करें",
    "demo-label": "टेस्ट करें:",
    "res-service": "सेवा:",
    "status-queued": "क्यू में",
    "status-diagnostic": "निदान",
    "status-repair": "प्रगति में",
    "status-quality": "डिटेलिंग & QA",
    "status-ready": "पिक‑अप के लिए तैयार",
    "tracker-status-lbl": "वर्तमान स्थिति:",
    "err-vehicle-not-found": "वाहन या ऑर्डर आईडी नहीं मिला। परीक्षण बैज में से किसी एक को आज़माएं।",
    "services-title": "विशेषीकृत ऑटोमोबाइल सेवाएँ",
    "services-subtitle": "आपके वाहन को अधिकतम विश्वसनीयता, सुरक्षा और प्रदर्शन देने के लिए डिज़ाइन किया गया।",
    "tab-all": "सभी सेवाएँ",
    "tab-maintenance": "रखरखाव",
    "tab-repairs": "मरम्मत",
    "tab-tuning": "ट्यूनिंग & डिटेल",
    "est-title": "त्वरित मरम्मत मूल्य अनुमानक",
    "est-subtitle": "अपने वाहन प्रकार का चयन करें और सेवाएँ जोड़ें ताकि वास्तविक‑समय में कोट प्राप्त हो सके।",
    "est-vehicle-size": "वाहन श्रेणी",
    "opt-sedan": "सेडान / कूपे",
    "opt-suv": "एसयूवी / क्रॉसओवर (x1.2)",
    "opt-truck": "पिकअप ट्रक / वैन (x1.4)",
    "est-select-services": "आवश्यक सेवाएँ चुनें",
    "srv-oil-lbl": "पूर्ण सिंथेटिक तेल & फ़िल्टर बदलें",
    "srv-brakes-lbl": "ब्रेक पैड्स & रोटर बदलें",
    "srv-diagnostic-lbl": "विस्तृत कंप्यूटर निदान",
    "srv-detailing-lbl": "इंटीरियर & एक्सटीरियर प्रीमियम डिटेल",
    "srv-tuning-lbl": "ईसीयू प्रदर्शन रीमैप / ट्यूनिंग",
    "est-express-lbl": "एक्सप्रेस सर्विस प्राथमिकता कतार",
    "est-express-desc": "समान दिन में पूर्णता सुनिश्चित (+20% गति सरचार्ज)।",
    "est-total-lbl": "अनुमानित कुल लागत",
    "est-disclaimer": "*यह एक सिम्युलेटेड अनुमान है। अंतिम कोट वास्तविक पार्ट्स और निदान पर निर्भर करता है।",
    "slider-title": "प्रीमियम ऑटो डिटेलिंग परिणाम",
    "slider-subtitle": "केन्द्र हैंडल को खींचें ताकि डिटेलिंग से पहले और बाद की स्थिति की तुलना हो सके।",
    "booking-title": "एक विशेषज्ञ सेवा बुक करें",
    "booking-subtitle": "ऑनलाइन अपने वर्कशॉप अपॉइंटमेंट शेड्यूल करें। हम तुरंत आपसे संपर्क करेंगे ताकि विवरण अंतिम हो सके।",
    "lbl-fullname": "पूरा नाम *",
    "lbl-phone": "फ़ोन नंबर *",
    "lbl-email": "ईमेल पता *",
    "lbl-vehicle": "वाहन मेक & मॉडल *",
    "lbl-plate": "लाइसेंस प्लेट (ट्रैकिंग के लिए उपयोग) *",
    "lbl-service-type": "आवश्यक सेवा",
    "lbl-date": "पसंदीदा तिथि *",
    "lbl-time": "पसंदीदा समय स्लॉट *",
    "srv-oil-opt": "सिंथेटिक तेल बदलना ($80)",
    "srv-brakes-opt": "ब्रेक पैड्स & रोटर ओवरहॉल ($150)",
    "srv-tuning-opt": "परफॉर्मेंस ईसीयू ट्यूनिंग ($350)",
    "srv-detailing-opt": "पूर्ण प्रीमियम डिटेलिंग ($120)",
    "srv-diag-opt": "विस्तृत इंजन निदान ($95)",
    "btn-submit-booking": "बुकिंग अपॉइंटमेंट अनुरोध",
    "modal-title": "बुकिंग सफलतापूर्वक अनुरोधित!",
    "modal-text": "आपकी अपॉइंटमेंट दर्ज हो गई है। आप नीचे दी गई लाइसेंस प्लेट का उपयोग करके इस वाहन की वर्कशॉप स्थिति तुरंत ट्रैक कर सकते हैं।",
    "btn-close": "बहुत बढ़िया, समझ गया",
    "reviews-title": "ग्राहक संतुष्टि समीक्षाएँ",
    "reviews-subtitle": "हमारी सटीक इंजीनियरिंग और पारदर्शिता को लेकर ड्राइवर क्या कहते हैं।",
    "rev-text-1": "\"एपेक्स गैरेज ने मेरे ऑडी R8 को ट्यून किया और प्रदर्शन वृद्धि अविश्वसनीय है। मैंने ऑफिस से रियल‑टाइम में चरण अपडेट देखे। अद्भुत पारदर्शिता!\"",
    "rev-text-2": "\"उत्कृष्ट ग्राहक सेवा। बुकिंग सहज थी, और मूल्य अनुमान मेरे अंतिम बिल से मिलते-जुलते थे। अत्यधिक अनुशंसित!\"",
    "rev-text-3": "\"उन्होंने मेरे Ducati की मानक रखरखाव और पूर्ण डिटेलिंग की, पहले‑और‑बाद का अंतर शानदार है। मैं अपनी सभी वाहनों को यहाँ लाऊँगा।\"",
    "admin-title": "वर्कशॉप कंट्रोल सेंटर (मैकेनिक सिम्युलेटर)",
    "admin-subtitle": "रियल‑टाइम गैरेज अपडेट का सिमुलेशन! एक वाहन चुनें, उसकी स्थिति अपडेट करें, और लाइव ट्रैकर को तुरंत बदलते देखें।",
    "admin-select-veh": "वर्कशॉप वाहन चुनें",
    "admin-select-stat": "वर्तमान स्थिति सेट करें",
    "opt-st-queued": "1. क्यू में",
    "opt-st-diag": "2. निदान",
    "opt-st-rep": "3. मरम्मत में",
    "opt-st-qa": "4. डिटेलिंग & QA",
    "opt-st-ready": "5. पिक‑अप के लिए तैयार",
    "btn-update-status": "स्थिति अपडेट करें & प्रसारित करें",
    "ai-title": "एपेक्स AI निदान सहायक",
    "ai-subtitle": "आपके वाहन में क्या समस्या है? हमारे वर्चुअल AI मैकेनिक के साथ चैट करें, लक्षण बताएं, या फोटो अपलोड करें ताकि तत्काल रिपोर्ट और अनुमान मिल सके।",
    "ai-bot-name": "एपेक्स AI मैकेनिक",
    "ai-bot-status": "● ऑनलाइन",
    "ai-msg-welcome": "एपेक्स गैरेज में आपका स्वागत है! मैं आपका AI निदान सहायक हूँ। शुरू करने के लिए, कृपया बताएं: आपका वाहन किस प्रकार का है (जैसे सेडान, SUV, बाइक्स) और कौन‑से लक्षण या समस्याएँ हैं?",
    "ai-input-placeholder": "यहाँ वाहन लक्षण टाइप करें...",
    "btn-send": "भेजें",
    "ai-rep-badge": "निदान रिपोर्ट",
    "ai-rep-conf": "विश्वास:",
    "ai-rep-est-fee": "सिम्युलेटेड मैकेनिक बुकिंग शुल्क",
    "ai-rep-est-repair": "अनुमानित मरम्मत लागत",
    "btn-hire-mech": "मैकेनिक डिस्पैच किराए पर लें ($45 शुल्क)",
    "btn-restart": "दूसरा वाहन निदान करें"
  }
};

// 2. MOCK VEHICLES DATABASE (State)
const INITIAL_DATABASE = [
  {
    plate: "CAR-777",
    name: "Audi R8 V10 Plus",
    service: "Full Performance ECU Tuning",
    status: 2, // 2 = Diagnostics
    history: { 1: "08:15 AM", 2: "09:30 AM", 3: null, 4: null, 5: null }
  },
  {
    plate: "SUV-888",
    name: "Porsche Cayenne Turbo",
    service: "Brake Overhaul & Fluid Flush",
    status: 4, // 4 = Detailing & QA
    history: { 1: "07:30 AM", 2: "08:10 AM", 3: "09:00 AM", 4: "11:45 AM", 5: null }
  },
  {
    plate: "BIKE-99",
    name: "Ducati Panigale V4",
    service: "Synthetic Oil Change & Safety Check",
    status: 5, // 5 = Ready for Pickup
    history: { 1: "08:00 AM", 2: "08:20 AM", 3: "08:45 AM", 4: "09:20 AM", 5: "10:00 AM" }
  }
];

// Initialize Database from LocalStorage or Default
let db = JSON.parse(localStorage.getItem("apex_garage_db"));
if (!db || db.length === 0) {
  db = INITIAL_DATABASE;
  localStorage.setItem("apex_garage_db", JSON.stringify(db));
}

// Active UI Language state
let currentLanguage = "en";

// AI Chatbot state variables
let chatStep = 0;
let userSymptoms = "";
let userVehicleType = "";
let uploadedImgDataUrl = null;
let currentDiagnosis = null;

// 3. SERVICES CATALOG DATA
const SERVICES_CATALOG = [
  {
    id: "oil-change",
    category: "maintenance",
    icon: "🛢️",
    title_en: "Synthetic Oil & Filter Service",
    title_hi: "सिंथेटिक तेल और फ़िल्टर सर्विस",
    desc_en: "High-grade performance engine oil and filter replacement to keep engine friction low and clean.",
    desc_hi: "उच्च ग्रेड इंजन ऑयल और फ़िल्टर बदलाव — इंजन को स्वच्छ और कम घर्षण में रखने के लिए।",
    price: 80,
    duration_en: "45 mins",
    duration_hi: "45 मिनट"
  },
  {
    id: "brake-service",
    category: "repairs",
    icon: "🛑",
    title_en: "Ceramic Brake Pad Upgrade",
    title_hi: "सिरेमिक ब्रेक पैड अपग्रेड",
    desc_en: "Replacement of front or rear pads with high-performance ceramic pads and brake rotor resurfacing.",
    desc_hi: "उच्च प्रदर्शन सिरेमिक पैड के साथ अगले या पिछले पैड का बदलाव और ब्रेक रोटर री-सर्फेसिंग।",
    price: 150,
    duration_en: "1.5 hours",
    duration_hi: "1.5 घंटे"
  },
  {
    id: "ecu-tune",
    category: "tuning",
    icon: "💻",
    title_en: "Stage 1 ECU Performance Tune",
    title_hi: "स्टेज 1 ईसीयू परफॉर्मेंस ट्यून",
    desc_en: "Software calibration to unlock torque and horsepower safely, optimize throttle, and improve fuel efficiency.",
    desc_hi: "टॉर्क और हॉर्सपावर सुरक्षित रूप से बढ़ाने, थ्रॉटल ऑप्टिमाइज़ और ईंधन दक्षता सुधारने के लिए सॉफ्टवेयर कैलिब्रेशन।",
    price: 350,
    duration_en: "2-3 hours",
    duration_hi: "2-3 घंटे"
  },
  {
    id: "diagnostics",
    category: "maintenance",
    icon: "🔍",
    title_en: "Computer System Scan & Diag",
    title_hi: "कंप्यूटर सिस्टम स्कैन और निदान",
    desc_en: "Deep-level code scan of engine control modules, sensors, electronics, with digital report mapping.",
    desc_hi: "इंजन कंट्रोल मॉड्यूल, सेंसर, इलेक्ट्रॉनिक्स का गहरा कोड स्कैन, डिजिटल रिपोर्ट मैपिंग के साथ।",
    price: 95,
    duration_en: "1 hour",
    duration_hi: "1 घंटा"
  },
  {
    id: "detailing",
    category: "tuning",
    icon: "🧼",
    title_en: "Signature Ceramic Coating & Detail",
    title_hi: "सिग्नेचर सिरेमिक कोटिंग और डिटेल",
    desc_en: "Full clay bar treatment, dual-action machine polish, and protective paint-sealant ceramic coating.",
    desc_hi: "पूर्ण क्ले बार ट्रीटमेंट, डुअल-एक्शन मशीन पॉलिश और प्रोटेक्टिव पेंट-सीलेंट सिरेमिक कोटिंग।",
    price: 120,
    duration_en: "4 hours",
    duration_hi: "4 घंटे"
  },
  {
    id: "transmission",
    category: "repairs",
    icon: "⚙️",
    title_en: "Gearbox Flush & Diagnostic",
    title_hi: "गियरबॉक्स फ्लश और निदान",
    desc_en: "Transmission fluid flush, filter change, pressure check, and mechanical solenoid integrity test.",
    desc_hi: "ट्रांसमिशन फ्लूइड फ्लश, फ़िल्टर बदलाव, दबाव जांच और मैकेनिकल सोलेनॉइड इंटीग्रिटी टेस्ट।",
    price: 240,
    duration_en: "2 hours",
    duration_hi: "2 घंटे"
  }
];

// 4. DOM ELEMENTS
const DOM = {
  langBtn: document.getElementById("lang-btn"),
  
  // Tracker
  trackerInput: document.getElementById("tracker-input"),
  trackerBtn: document.getElementById("tracker-btn"),
  trackerReset: document.getElementById("tracker-reset"),
  trackerResult: document.getElementById("tracker-result"),
  trackerError: document.getElementById("tracker-error"),
  
  resVehicleName: document.getElementById("res-vehicle-name"),
  resLicensePlate: document.getElementById("res-license-plate"),
  resServiceType: document.getElementById("res-service-type"),
  resStatusText: document.getElementById("res-status-text"),
  resStatusDesc: document.getElementById("res-status-desc"),
  
  // Estimator
  estCarSize: document.getElementById("est-car-size"),
  srvOil: document.getElementById("srv-oil"),
  srvBrakes: document.getElementById("srv-brakes"),
  srvDiagnostic: document.getElementById("srv-diagnostic"),
  srvDetailing: document.getElementById("srv-detailing"),
  srvTuning: document.getElementById("srv-tuning"),
  estExpress: document.getElementById("est-express"),
  estTotalPrice: document.getElementById("est-total-price"),
  
  // Slider
  sliderContainer: document.getElementById("slider-container"),
  beforeImg: document.getElementById("before-img"),
  sliderHandle: document.getElementById("slider-handle"),
  
  // Booking
  bookingForm: document.getElementById("booking-form"),
  bookingModal: document.getElementById("booking-modal"),
  modalPlateCode: document.getElementById("modal-plate-code"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  
  // Services
  servicesGrid: document.getElementById("services-grid"),
  tabButtons: document.querySelectorAll(".tab-btn"),
  
  // Admin Panel
  adminHeaderToggle: document.getElementById("admin-header-toggle"),
  adminPanelContent: document.getElementById("admin-panel-content"),
  adminVehicleSelect: document.getElementById("admin-vehicle-select"),
  adminStatusSelect: document.getElementById("admin-status-select"),
  adminUpdateBtn: document.getElementById("admin-update-btn"),
  adminLog: document.getElementById("admin-log"),
  
  // Testimonials
  reviewsSlider: document.getElementById("reviews-slider"),
  carouselDots: document.querySelectorAll(".dot"),

  // AI Chatbot
  chatMessages: document.getElementById("chat-messages"),
  chatTextInput: document.getElementById("chat-text-input"),
  chatSendBtn: document.getElementById("chat-send-btn"),
  chatPhotoInput: document.getElementById("chat-photo-input"),
  typingIndicator: document.getElementById("typing-indicator"),
  aiReport: document.getElementById("ai-report"),
  aiRepConfidence: document.getElementById("ai-rep-confidence"),
  aiRepIssue: document.getElementById("ai-rep-issue"),
  aiRepDesc: document.getElementById("ai-rep-desc"),
  aiRepCost: document.getElementById("ai-rep-cost"),
  aiHireBtn: document.getElementById("ai-hire-btn"),
  aiResetBtn: document.getElementById("ai-reset-btn")
};

// 5. APPLICATION INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  // Load initial services
  renderServices("all");
  
  // Initialize price calculation
  calculateEstimate();
  
  // Sync admin options dropdown
  syncAdminDropdown();
  
  // Bind Event Listeners
  setupEventListeners();
});

// 6. EVENT LISTENERS BINDING
function setupEventListeners() {
  // Language Switcher
  DOM.langBtn.addEventListener("click", toggleLanguage);
  
  // Tracker searches
  DOM.trackerBtn.addEventListener("click", searchVehicle);
  DOM.trackerReset.addEventListener("click", resetTrackerUI);
  DOM.trackerInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchVehicle();
  });
  
  // Quick hints buttons
  document.querySelectorAll(".badge-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      DOM.trackerInput.value = btn.textContent;
      searchVehicle();
    });
  });

  // Price Estimator Inputs
  DOM.estCarSize.addEventListener("change", calculateEstimate);
  [DOM.srvOil, DOM.srvBrakes, DOM.srvDiagnostic, DOM.srvDetailing, DOM.srvTuning, DOM.estExpress].forEach(el => {
    el.addEventListener("change", calculateEstimate);
  });
  
  // Before / After detailing Slider
  DOM.sliderContainer.addEventListener("mousemove", handleSliderMove);
  DOM.sliderContainer.addEventListener("touchmove", handleSliderMoveTouch);
  
  // Services tabs
  DOM.tabButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      DOM.tabButtons.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      renderServices(e.target.dataset.tab);
    });
  });
  
  // Booking Form Submission
  DOM.bookingForm.addEventListener("submit", handleBookingSubmit);
  DOM.modalCloseBtn.addEventListener("click", () => {
    DOM.bookingModal.classList.add("hidden");
  });
  
  // Admin Mechanic simulator panel toggle
  DOM.adminHeaderToggle.addEventListener("click", toggleAdminPanel);
  DOM.adminUpdateBtn.addEventListener("click", updateVehicleStatus);
  
  // Testimonials slide dots
  DOM.carouselDots.forEach(dot => {
    dot.addEventListener("click", (e) => {
      const index = parseInt(e.target.dataset.index);
      goToSlide(index);
    });
  });

  // AI Chatbot listeners
  DOM.chatSendBtn.addEventListener("click", handleChatSend);
  DOM.chatTextInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleChatSend();
  });
  DOM.chatPhotoInput.addEventListener("change", handleChatPhotoUpload);
  DOM.aiHireBtn.addEventListener("click", handleAIHireMechanic);
  DOM.aiResetBtn.addEventListener("click", handleAIResetChat);
}

// 7. LANGUAGE LOCALIZATION LOGIC
function toggleLanguage() {
  currentLanguage = currentLanguage === "en" ? "hi" : "en";
  DOM.langBtn.textContent = currentLanguage === "en" ? "HI" : "EN";
  
  // Translate title
  document.title = TRANSLATIONS[currentLanguage]["title"];

  // Loop elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach(elem => {
    const key = elem.getAttribute("data-i18n");
    if (TRANSLATIONS[currentLanguage][key]) {
      // Check if it's option inside Select
      if (elem.tagName === "OPTION") {
        elem.text = TRANSLATIONS[currentLanguage][key];
      } else {
        elem.textContent = TRANSLATIONS[currentLanguage][key];
      }
    }
  });

  // Loop elements with data-i18n-placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach(elem => {
    const key = elem.getAttribute("data-i18n-placeholder");
    if (TRANSLATIONS[currentLanguage][key]) {
      elem.placeholder = TRANSLATIONS[currentLanguage][key];
    }
  });

  // Re-render components that are dynamically generated
  const activeTab = document.querySelector(".tab-btn.active").dataset.tab;
  renderServices(activeTab);
  
  // Update tracker results status descriptions if currently visible
  const activeSearchVal = DOM.trackerInput.value.trim().toUpperCase();
  if (activeSearchVal) {
    const vehicle = db.find(v => v.plate === activeSearchVal);
    if (vehicle) {
      updateTrackerStepperUI(vehicle);
    }
  }

  // Update AI Chatbot welcome message if still in step 0 (and no other chats have happened)
  if (chatStep === 0 && DOM.chatMessages.children.length === 1) {
    const firstBubble = DOM.chatMessages.querySelector(".ai-bubble p");
    if (firstBubble) {
      firstBubble.textContent = TRANSLATIONS[currentLanguage]["ai-msg-welcome"];
    }
  }

  // Translate active AI report if visible
  if (currentDiagnosis && !DOM.aiReport.classList.contains("hidden")) {
    performDiagnosis();
  }
}

// 8. SERVICES CATALOG RENDERER
function renderServices(categoryFilter) {
  DOM.servicesGrid.innerHTML = "";
  
  const filtered = SERVICES_CATALOG.filter(item => {
    return categoryFilter === "all" || item.category === categoryFilter;
  });
  
  filtered.forEach(srv => {
    const title = currentLanguage === "en" ? srv.title_en : srv.title_hi;
    const desc = currentLanguage === "en" ? srv.desc_en : srv.desc_hi;
    const duration = currentLanguage === "en" ? srv.duration_en : srv.duration_hi;
    const bookLabel = currentLanguage === "en" ? "Select Service" : "सेवा चुनें";
    
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
      <div class="srv-header">
        <span class="srv-icon">${srv.icon}</span>
        <span class="srv-price">$${srv.price}</span>
      </div>
      <div class="srv-body">
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
      <div class="srv-footer">
        <span class="srv-duration">⏱️ ${duration}</span>
        <button class="btn btn-secondary btn-sm select-srv-btn" data-service-name="${title}" data-price="${srv.price}">${bookLabel}</button>
      </div>
    `;
    
    DOM.servicesGrid.appendChild(card);
  });
  
  // Hook select buttons to form
  document.querySelectorAll(".select-srv-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const srvName = e.target.dataset.serviceName;
      // Scroll to booking form and preselect
      const selectElem = document.getElementById("bk-service");
      let found = false;
      
      for(let i=0; i<selectElem.options.length; i++) {
        if(selectElem.options[i].text.includes(srvName) || selectElem.options[i].value.includes(srvName)) {
          selectElem.selectedIndex = i;
          found = true;
          break;
        }
      }
      
      // Highlight booking container
      const bookingSection = document.getElementById("booking");
      bookingSection.style.borderColor = "var(--accent)";
      setTimeout(() => {
        bookingSection.style.borderColor = "var(--border-color)";
      }, 1500);
      
      bookingSection.scrollIntoView({ behavior: "smooth" });
    });
  });
}

// 9. REPAIR VEHICLE STATUS TRACKER
function searchVehicle() {
  const plateInput = DOM.trackerInput.value.trim().toUpperCase();
  DOM.trackerError.classList.add("hidden");
  
  if (!plateInput) {
    resetTrackerUI();
    return;
  }
  
  const vehicle = db.find(v => v.plate === plateInput);
  
  if (vehicle) {
    DOM.trackerReset.classList.remove("hidden");
    DOM.trackerResult.classList.remove("hidden");
    updateTrackerStepperUI(vehicle);
  } else {
    DOM.trackerReset.classList.remove("hidden");
    DOM.trackerResult.classList.add("hidden");
    DOM.trackerError.classList.remove("hidden");
  }
}

function resetTrackerUI() {
  DOM.trackerInput.value = "";
  DOM.trackerReset.classList.add("hidden");
  DOM.trackerResult.classList.add("hidden");
  DOM.trackerError.classList.add("hidden");
}

function updateTrackerStepperUI(vehicle) {
  DOM.resVehicleName.textContent = vehicle.name;
  DOM.resLicensePlate.textContent = vehicle.plate;
  DOM.resServiceType.textContent = vehicle.service;
  
  const statusTexts = {
    en: {
      1: "Queued in Workshop",
      2: "Diagnostic Review",
      3: "Mechanical Repair In Progress",
      4: "Final Detailing & QA Inspection",
      5: "Completed & Ready for Pickup"
    },
    hi: {
      1: "वर्कशॉप में क्यू में",
      2: "निदान समीक्षा",
      3: "यांत्रिक मरम्मत जारी है",
      4: "अंतिम डिटेलिंग और क्यूए निरीक्षण",
      5: "पूर्ण और पिक‑अप के लिए तैयार"
    }
  };

  const statusDescs = {
    en: {
      1: "Your vehicle has been received and checked into the shop workflow database.",
      2: "Our master mechanics are performing visual scans, electrical computer checks, and test diagnostics.",
      3: "Active repair work is underway. Certified technicians are updating gears, fluids, and parts.",
      4: "Repairs are complete. We are conducting road tests, systems checks, and a full hand polish wash.",
      5: "All services are finished and approved. Key is ready! You may pick up your car at your earliest convenience."
    },
    hi: {
      1: "आपका वाहन प्राप्त हो गया है और शॉप वर्कफ्लो डेटाबेस में दर्ज किया गया है।",
      2: "हमारे मास्टर मैकेनिक विज़ुअल स्कैन, इलेक्ट्रिकल कंप्यूटर जांच और टेस्ट डायग्नोस्टिक्स कर रहे हैं।",
      3: "सक्रिय मरम्मत कार्य जारी है। प्रमाणित तकनीशियन गियर, तरल पदार्थ और पुर्जे अपडेट कर रहे हैं।",
      4: "मरम्मत पूरी हो गई। हम रोड टेस्ट, सिस्टम जांच और पूर्ण हैंड पॉलिश वॉश कर रहे हैं।",
      5: "सभी सेवाएं पूर्ण और अनुमोदित हैं। चाबी तैयार है! आप अपनी सुविधानुसार कार ले जा सकते हैं।"
    }
  };

  DOM.resStatusText.textContent = statusTexts[currentLanguage][vehicle.status];
  DOM.resStatusDesc.textContent = statusDescs[currentLanguage][vehicle.status];
  
  // Reset stepper elements
  for (let i = 1; i <= 5; i++) {
    const stepEl = document.getElementById(`step-${i}`);
    const connEl = document.getElementById(`conn-${i}`);
    const timeEl = document.getElementById(`time-${i}`);
    
    stepEl.className = "step";
    if (connEl) connEl.className = "step-connector";
    
    // Set Timestamp if recorded
    if (vehicle.history[i]) {
      timeEl.textContent = vehicle.history[i];
    } else {
      timeEl.textContent = "--:--";
    }
    
    // Apply classes based on status index
    if (i < vehicle.status) {
      stepEl.classList.add("completed");
      if (connEl) connEl.classList.add("completed");
    } else if (i === vehicle.status) {
      stepEl.classList.add("active");
    }
  }
}

// 10. REPAIR PRICE ESTIMATOR CALCULATOR
function calculateEstimate() {
  const carSizeMultiplier = {
    sedan: 1.0,
    suv: 1.2,
    truck: 1.4
  };
  
  const size = DOM.estCarSize.value;
  const multiplier = carSizeMultiplier[size] || 1.0;
  
  let baseSum = 0;
  if (DOM.srvOil.checked) baseSum += parseFloat(DOM.srvOil.value);
  if (DOM.srvBrakes.checked) baseSum += parseFloat(DOM.srvBrakes.value);
  if (DOM.srvDiagnostic.checked) baseSum += parseFloat(DOM.srvDiagnostic.value);
  if (DOM.srvDetailing.checked) baseSum += parseFloat(DOM.srvDetailing.value);
  if (DOM.srvTuning.checked) baseSum += parseFloat(DOM.srvTuning.value);
  
  let total = baseSum * multiplier;
  
  // Express 20% surcharge
  if (DOM.estExpress.checked) {
    total = total * 1.2;
  }
  
  DOM.estTotalPrice.textContent = `$${total.toFixed(2)}`;
}

// 11. BEFORE / AFTER COMPARISON SLIDER
function handleSliderMove(e) {
  const containerRect = DOM.sliderContainer.getBoundingClientRect();
  const mouseX = e.clientX - containerRect.left;
  let percentage = (mouseX / containerRect.width) * 100;
  
  // Restrict bounds
  if (percentage < 0) percentage = 0;
  if (percentage > 100) percentage = 100;
  
  updateSliderPosition(percentage);
}

function handleSliderMoveTouch(e) {
  if (e.touches.length === 0) return;
  const containerRect = DOM.sliderContainer.getBoundingClientRect();
  const touchX = e.touches[0].clientX - containerRect.left;
  let percentage = (touchX / containerRect.width) * 100;
  
  if (percentage < 0) percentage = 0;
  if (percentage > 100) percentage = 100;
  
  updateSliderPosition(percentage);
}

function updateSliderPosition(percent) {
  DOM.beforeImg.style.width = `${percent}%`;
  DOM.sliderHandle.style.left = `${percent}%`;
}

// 12. SERVICE BOOKING WIZARD
function handleBookingSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById("bk-name").value.trim();
  const phone = document.getElementById("bk-phone").value.trim();
  const email = document.getElementById("bk-email").value.trim();
  const vehicleName = document.getElementById("bk-vehicle").value.trim();
  const plate = document.getElementById("bk-plate").value.trim().toUpperCase();
  const service = document.getElementById("bk-service").value;
  const date = document.getElementById("bk-date").value;
  const time = document.getElementById("bk-time").value;
  
  // 1. Create a database record for this vehicle repair tracking
  const newVehicle = {
    plate: plate,
    name: vehicleName,
    service: service,
    status: 1, // Queued initially
    history: {
      1: formatTime(new Date()),
      2: null,
      3: null,
      4: null,
      5: null
    }
  };
  
  // 2. Save to mock database state and update LocalStorage
  // Remove duplicate plate if it exists, to simulate re-checking in the vehicle
  db = db.filter(v => v.plate !== plate);
  db.push(newVehicle);
  localStorage.setItem("apex_garage_db", JSON.stringify(db));
  
  // 3. Log event to Admin logs
  logAdminEvent(`🛠️ New Vehicle Registered: ${vehicleName} [${plate}] for ${service}.`);
  
  // 4. Trigger Modal Confirmation UI
  DOM.modalPlateCode.textContent = plate;
  DOM.bookingModal.classList.remove("hidden");
  
  // 5. Prefill tracker input and do a mock lookup automatically
  DOM.trackerInput.value = plate;
  searchVehicle();
  
  // 6. Reset form & sync the mechanic options list
  DOM.bookingForm.reset();
  syncAdminDropdown();
}

function formatTime(date) {
  let hours = date.getHours();
  let minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0'+minutes : minutes;
  const strTime = hours + ':' + minutes + ' ' + ampm;
  return strTime;
}

// 13. WORKSHOP ADMIN PANEL (Mechanic Simulator)
function toggleAdminPanel() {
  DOM.adminPanelContent.classList.toggle("hidden");
  const icon = DOM.adminHeaderToggle.querySelector(".toggle-icon");
  icon.classList.toggle("open");
}

function syncAdminDropdown() {
  DOM.adminVehicleSelect.innerHTML = "";
  db.forEach(veh => {
    const opt = document.createElement("option");
    opt.value = veh.plate;
    opt.textContent = `${veh.name} (${veh.plate})`;
    DOM.adminVehicleSelect.appendChild(opt);
  });
}

function updateVehicleStatus() {
  const plate = DOM.adminVehicleSelect.value;
  const newStatus = parseInt(DOM.adminStatusSelect.value);
  
  if (!plate) return;
  
  const vehicleIndex = db.findIndex(v => v.plate === plate);
  if (vehicleIndex === -1) return;
  
  const vehicle = db[vehicleIndex];
  const oldStatus = vehicle.status;
  
  if (newStatus === oldStatus) {
    logAdminEvent(`⚠️ Status for ${vehicle.name} [${plate}] was already unchanged.`);
    return;
  }
  
  // Update state
  vehicle.status = newStatus;
  
  // Record time logic: if moving up, stamp all lower ones if empty, stamp new one
  const currentTime = formatTime(new Date());
  for(let i = 1; i <= newStatus; i++) {
    if (!vehicle.history[i]) {
      vehicle.history[i] = currentTime;
    }
  }
  
  // Save database
  localStorage.setItem("apex_garage_db", JSON.stringify(db));
  
  // Log update
  const statusStrings = { 1: "Queued", 2: "Diagnostics", 3: "In Repair", 4: "Detailing/QA", 5: "Ready" };
  logAdminEvent(`⚡ Update: ${vehicle.name} [${plate}] status changed to "${statusStrings[newStatus]}"`);
  
  // Trigger Live Tracker Update if the currently queried plate is this one
  const currentTrackerPlate = DOM.resLicensePlate.textContent;
  if (currentTrackerPlate === plate && !DOM.trackerResult.classList.contains("hidden")) {
    updateTrackerStepperUI(vehicle);
    
    // Add glowing visual pulse flash to show it updated live
    DOM.trackerResult.style.transform = "scale(1.01)";
    DOM.trackerResult.style.borderColor = "var(--warning)";
    setTimeout(() => {
      DOM.trackerResult.style.transform = "none";
      DOM.trackerResult.style.borderColor = "var(--border-color)";
    }, 400);
  }
}

function logAdminEvent(message) {
  const entry = document.createElement("div");
  entry.className = "log-entry update-log";
  entry.innerHTML = `<span>[${new Date().toLocaleTimeString()}]</span> <span>${message}</span>`;
  DOM.adminLog.appendChild(entry);
  DOM.adminLog.scrollTop = DOM.adminLog.scrollHeight;
}

// 14. REVIEW CAROUSEL LOGIC
let currentSlide = 0;
const totalSlides = 3;

function goToSlide(index) {
  currentSlide = index;
  
  // Translate reviews slider
  DOM.reviewsSlider.style.transform = `translateX(-${index * 100}%)`;
  
  // Update active dot indicators
  DOM.carouselDots.forEach((dot, idx) => {
    if (idx === index) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

// Auto-rotate reviews every 8 seconds
setInterval(() => {
  let nextSlide = (currentSlide + 1) % totalSlides;
  goToSlide(nextSlide);
}, 8000);

// 15. AI DIAGNOSTIC CHATBOT CONTROLLER
function handleChatSend() {
  const text = DOM.chatTextInput.value.trim();
  DOM.chatTextInput.value = "";
  
  if (!text) return;
  
  // 1. Add user bubble
  appendChatBubble(text, "user");
  
  // Accumulate symptoms
  userSymptoms += " " + text.toLowerCase();
  
  // 2. Trigger typing indicator
  showTypingIndicator();
  
  setTimeout(() => {
    hideTypingIndicator();
    
    // AI Conversation Router
    if (chatStep === 0) {
      const response = currentLanguage === "en" 
        ? "Got it. To help me perform a precise diagnosis, could you tell me: does this issue occur when starting, braking, accelerating, or idling? And are you hearing any specific noises (like grinding, squealing, or knocking)?"
        : "समझ गया। सटीक निदान के लिए, क्या आप बता सकते हैं: यह समस्या वाहन स्टार्ट करते, ब्रेक लगाते, त्वरण करते या आइडलिंग के दौरान होती है? क्या कोई विशेष आवाज़ (जैसे पीसना, चीखना या दस्तक) आ रही है?";
      
      appendChatBubble(response, "ai");
      chatStep = 1;
    } else if (chatStep === 1) {
      const analyzingMsg = currentLanguage === "en"
        ? "Analyzing vehicle symptoms and correlating sensor data..."
        : "वाहन के लक्षणों का विश्लेषण और सेंसर डेटा का संबंध जोड़ा जा रहा है...";
      
      appendChatBubble(analyzingMsg, "ai");
      
      showTypingIndicator();
      setTimeout(() => {
        hideTypingIndicator();
        performDiagnosis();
      }, 1800);
    }
  }, 1200);
}

function handleChatPhotoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(event) {
    uploadedImgDataUrl = event.target.result;
    
    // Add User Bubble with Image Preview
    const userBubble = document.createElement("div");
    userBubble.className = "chat-bubble user-bubble";
    const filenameLabel = currentLanguage === "en" 
      ? `Uploaded vehicle photo: ${file.name}` 
      : `वाहन फोटो अपलोड की: ${file.name}`;
      
    userBubble.innerHTML = `<p>${filenameLabel}</p><img src="${uploadedImgDataUrl}" class="chat-bubble-img" alt="Uploaded symptom" />`;
    DOM.chatMessages.appendChild(userBubble);
    DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
    
    // Clear input value
    DOM.chatPhotoInput.value = "";
    
    // Trigger typing response
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      
      const acknowledgment = currentLanguage === "en"
        ? "Thank you for the photo! Analyzing the visual evidence... Please describe what other symptoms you are experiencing so I can combine this with the photo data."
        : "फोटो के लिए धन्यवाद! दृश्य प्रमाण का विश्लेषण किया जा रहा है... कृपया बताएं कि आप और कौन से लक्षण अनुभव कर रहे हैं ताकि मैं इसे फोटो डेटा के साथ जोड़ सकूं।";
      
      appendChatBubble(acknowledgment, "ai");
    }, 1500);
  };
  reader.readAsDataURL(file);
}

function appendChatBubble(text, sender) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${sender}-bubble`;
  bubble.innerHTML = `<p>${text}</p>`;
  DOM.chatMessages.appendChild(bubble);
  DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
}

function showTypingIndicator() {
  DOM.typingIndicator.classList.remove("hidden");
  DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
}

function hideTypingIndicator() {
  DOM.typingIndicator.classList.add("hidden");
}

function performDiagnosis() {
  let issueKey = "general";
  
  // Keyword searching
  if (userSymptoms.includes("brake") || userSymptoms.includes("squeal") || userSymptoms.includes("grind") || userSymptoms.includes("screech") || userSymptoms.includes("stopping") || userSymptoms.includes("ब्रेक") || userSymptoms.includes("चीखना") || userSymptoms.includes("रुकना")) {
    issueKey = "brakes";
  } else if (userSymptoms.includes("oil") || userSymptoms.includes("leak") || userSymptoms.includes("smoke") || userSymptoms.includes("dripping") || userSymptoms.includes("burning") || userSymptoms.includes("तेल") || userSymptoms.includes("धुआं") || userSymptoms.includes("जलना")) {
    issueKey = "oil";
  } else if (userSymptoms.includes("start") || userSymptoms.includes("battery") || userSymptoms.includes("click") || userSymptoms.includes("turn over") || userSymptoms.includes("dead") || userSymptoms.includes("बैटरी") || userSymptoms.includes("स्टार्ट") || userSymptoms.includes("अल्टरनेटर")) {
    issueKey = "battery";
  } else if (userSymptoms.includes("shake") || userSymptoms.includes("vibrate") || userSymptoms.includes("steering") || userSymptoms.includes("wobble") || userSymptoms.includes("alignment") || userSymptoms.includes("कंपन") || userSymptoms.includes("स्टीयरिंग") || userSymptoms.includes("अलाइनमेंट")) {
    issueKey = "alignment";
  }

  // Database of diagnoses
  const diagnoses = {
    brakes: {
      title_en: "Worn Brake Pads & Thinning Rotors",
      title_hi: "घिसे हुए ब्रेक पैड और पतले रोटर",
      desc_en: "Your brake pad friction material is severely depleted, causing grinding noises against the metal rotors. Driving in this condition is unsafe and may damage the calipers.",
      desc_hi: "आपके वाहन के ब्रेक पैड की घर्षण सामग्री गंभीर रूप से समाप्त हो गई है, जिससे धातु रोटर के खिलाफ पीसने की आवाज़ आ रही है। इस स्थिति में ड्राइविंग असुरक्षित है और कैलीपर को नुकसान पहुंच सकता है।",
      cost: "$150 - $220",
      confidence: 94,
      service: "Brake Pads & Rotor Overhaul ($150)",
      serviceKey: "Brake System Overhaul"
    },
    oil: {
      title_en: "Engine Valve Cover Gasket Leak",
      title_hi: "इंजन वाल्व कवर गैस्केट लीक",
      desc_en: "There are clear symptoms of engine oil escaping, likely from a sealing gasket. This can lead to low oil levels, motor damage, or burning smell if oil drips on hot exhausts.",
      desc_hi: "इंजन ऑयल के बाहर निकलने के स्पष्ट लक्षण हैं, संभवतः एक सीलिंग गैस्केट से। इससे कम तेल स्तर, मोटर क्षति, या जलने की गंध हो सकती है यदि तेल गर्म एग्जॉस्ट पर टपकता है।",
      cost: "$120 - $180",
      confidence: 88,
      service: "Synthetic Oil Change ($80)",
      serviceKey: "Synthetic Oil Change"
    },
    battery: {
      title_en: "Battery Cell Depletion / Alternator Fault",
      title_hi: "बैटरी सेल समाप्ति / अल्टरनेटर खराबी",
      desc_en: "The vehicle alternator is either failing to charge or your battery has a dead cell, resulting in low voltage and clicking start sounds. Recommend testing battery load.",
      desc_hi: "वाहन अल्टरनेटर चार्ज नहीं कर रहा है या आपकी बैटरी में एक मृत सेल है, जिससे कम वोल्टेज और क्लिक करने वाली स्टार्ट आवाजें आ रही हैं। बैटरी लोड टेस्ट की सिफारिश की जाती है।",
      cost: "$95 - $140",
      confidence: 91,
      service: "Comprehensive Engine Diagnostic ($95)",
      serviceKey: "General Engine Diagnostics"
    },
    alignment: {
      title_en: "Wheel Imbalance & Steering Misalignment",
      title_hi: "पहिया असंतुलन और स्टीयरिंग गलत संरेखण",
      desc_en: "High-speed steering wheel vibrations point to unbalanced tires or steering components out of specifications. Alignment is required to prevent uneven tire wear.",
      desc_hi: "उच्च गति पर स्टीयरिंग व्हील कंपन असंतुलित टायर या विनिर्देशों से बाहर स्टीयरिंग घटकों की ओर इशारा करता है। असमान टायर घिसाव को रोकने के लिए अलाइनमेंट आवश्यक है।",
      cost: "$75 - $110",
      confidence: 85,
      service: "Comprehensive Engine Diagnostic ($95)",
      serviceKey: "General Engine Diagnostics"
    },
    general: {
      title_en: "Engine Sensor Error / Misfire Symptom",
      title_hi: "इंजन सेंसर त्रुटि / मिसफायर लक्षण",
      desc_en: "General symptoms point to an electronic sensor fault (like oxygen or airflow sensors) causing poor combustion. Full diagnostic scan is advised.",
      desc_hi: "सामान्य लक्षण एक इलेक्ट्रॉनिक सेंसर दोष (जैसे ऑक्सीजन या वायु प्रवाह सेंसर) की ओर इशारा करते हैं जिससे खराब दहन हो रहा है। पूर्ण डायग्नोस्टिक स्कैन की सलाह दी जाती है।",
      cost: "$100 - $160",
      confidence: 80,
      service: "Comprehensive Engine Diagnostic ($95)",
      serviceKey: "General Engine Diagnostics"
    }
  };

  const diag = diagnoses[issueKey];
  currentDiagnosis = diag;
  
  // Calculate final confidence
  let confidenceScore = diag.confidence;
  if (uploadedImgDataUrl) {
    confidenceScore = Math.min(98, confidenceScore + 4); // Add 4% for visual upload
  }
  
  // Display dynamic diagnosis report
  const title = currentLanguage === "en" ? diag.title_en : diag.title_hi;
  let desc = currentLanguage === "en" ? diag.desc_en : diag.desc_hi;
  
  if (uploadedImgDataUrl) {
    const visualPrefix = currentLanguage === "en"
      ? "*(Visual Analysis Enabled)* Looking at the uploaded vehicle photo: "
      : "*(दृश्य विश्लेषण सक्षम)* अपलोड किए गए वाहन फोटो को देखते हुए: ";
    desc = visualPrefix + desc;
  }
  
  DOM.aiRepIssue.textContent = title;
  DOM.aiRepDesc.textContent = desc;
  DOM.aiRepConfidence.textContent = `${confidenceScore}%`;
  DOM.aiRepCost.textContent = diag.cost;
  
  // Reveal report
  DOM.aiReport.classList.remove("hidden");
  DOM.aiReport.scrollIntoView({ behavior: "smooth" });
  
  // Add AI chat conclusion bubble
  const conclusion = currentLanguage === "en"
    ? "I have compiled your Diagnostic Report. Please see the detailed report below. You can book an immediate mechanic dispatch to fix this issue directly."
    : "मैंने आपकी निदान रिपोर्ट तैयार की है। कृपया नीचे विस्तृत रिपोर्ट देखें। आप इस समस्या को ठीक करने के लिए तत्काल मैकेनिक डिस्पैच बुक कर सकते हैं।";
  
  appendChatBubble(conclusion, "ai");
  
  // Disable input since we finished
  DOM.chatTextInput.disabled = true;
  DOM.chatSendBtn.disabled = true;
}

function handleAIHireMechanic() {
  if (!currentDiagnosis) return;
  
  // Pre-fill booking form
  document.getElementById("bk-name").value = currentLanguage === "en" ? "AI Assisted Client" : "AI सहायता प्राप्त ग्राहक";
  document.getElementById("bk-phone").value = "555-0199";
  document.getElementById("bk-email").value = "ai-diagnostic@apexgarage.com";
  document.getElementById("bk-vehicle").value = currentLanguage === "en" ? "Diagnosed Vehicle" : "निदान किया गया वाहन";
  document.getElementById("bk-plate").value = "AI-DISPATCH";
  
  // Select service
  const selectElem = document.getElementById("bk-service");
  const targetVal = currentDiagnosis.serviceKey;
  for (let i = 0; i < selectElem.options.length; i++) {
    if (selectElem.options[i].value === targetVal) {
      selectElem.selectedIndex = i;
      break;
    }
  }
  
  // Set date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById("bk-date").value = tomorrow.toISOString().substring(0, 10);
  
  // Scroll and highlight booking form
  const bookingSection = document.getElementById("booking");
  bookingSection.style.borderColor = "var(--success)";
  setTimeout(() => {
    bookingSection.style.borderColor = "var(--border-color)";
  }, 2000);
  
  bookingSection.scrollIntoView({ behavior: "smooth" });
  
  // Log Admin event
  logAdminEvent(`📞 AI Recommendation: Client booked mechanic dispatch for "${currentDiagnosis.title_en}" (License Plate: AI-DISPATCH). prefilled booking form.`);
}

function handleAIResetChat() {
  // Clear chat bubbles to welcome message
  DOM.chatMessages.innerHTML = "";
  chatStep = 0;
  userSymptoms = "";
  userVehicleType = "";
  uploadedImgDataUrl = null;
  currentDiagnosis = null;
  
  const welcomeText = currentLanguage === "en"
    ? "Welcome to Apex Garage! I am your AI diagnostic helper. To get started, please tell me: what kind of vehicle do you have (e.g. Sedan, SUV, Bike) and what symptoms or issues are you experiencing?"
    : "एपेक्स गैरेज में आपका स्वागत है! मैं आपका AI निदान सहायक हूँ। शुरू करने के लिए, कृपया बताएं: आपका वाहन किस प्रकार का है (जैसे सेडान, SUV, बाइक) और कौन-से लक्षण या समस्याएं हैं?";
    
  appendChatBubble(welcomeText, "ai");
  
  // Hide report and typing
  DOM.aiReport.classList.add("hidden");
  DOM.typingIndicator.classList.add("hidden");
  
  // Enable inputs
  DOM.chatTextInput.disabled = false;
  DOM.chatSendBtn.disabled = false;
  DOM.chatTextInput.value = "";
}

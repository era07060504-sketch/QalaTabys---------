const STORAGE_KEY = "qala_tabys_items_v2";
const THEME_KEY = "qala_tabys_theme_v1";
const LANG_KEY = "qala_tabys_lang_v1";
const AUTH_TOKEN_KEY = "qala_tabys_auth_token_v1";
const AUTH_USER_KEY = "qala_tabys_auth_user_v1";
const ALMATY_COORDS = { lat: 43.238949, lng: 76.889709 };
const DEFAULT_LANG = "kk";
const SUPPORTED_LANGS = ["kk", "ru", "en"];
const CATEGORY_KEYS = ["document", "electronics", "clothing", "accessory", "key", "other"];
const DISTRICT_KEYS = ["almaty", "bostandyk", "uyezov", "nauryzbay", "medeu", "turksib"];
const DISTRICT_COORDS = {
  almaty: { lat: 43.2551, lng: 76.9439 },
  bostandyk: { lat: 43.2057, lng: 76.9013 },
  uyezov: { lat: 43.2406, lng: 76.8468 },
  nauryzbay: { lat: 43.2184, lng: 76.7737 },
  medeu: { lat: 43.2309, lng: 76.9873 },
  turksib: { lat: 43.3354, lng: 76.9516 },
};
const DISTRICT_SCREEN_POSITIONS = {
  almaty: { x: 54, y: 45 },
  bostandyk: { x: 50, y: 68 },
  uyezov: { x: 34, y: 52 },
  nauryzbay: { x: 18, y: 64 },
  medeu: { x: 72, y: 43 },
  turksib: { x: 78, y: 22 },
};
const CATEGORY_EMOJI = {
  document: "📄",
  electronics: "📱",
  clothing: "👕",
  accessory: "👜",
  key: "🔑",
  other: "📦",
};
const API_BASE_URL = window.location.protocol === "file:"
  ? "http://localhost:4000"
  : `${window.location.protocol}//${window.location.hostname || "localhost"}:4000`;

// TODO: Replace this config with your Firebase project values
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const mapConfig = window.QALA_TABYS_MAP_CONFIG || {};
const MAP_PROVIDER_PREFERENCE = String(mapConfig.provider || "google").toLowerCase();
const GOOGLE_MAPS_API_KEY = String(mapConfig.googleMapsApiKey || "").trim();
const GOOGLE_PLACEHOLDER_KEY = "YOUR_GOOGLE_MAPS_API_KEY";
const GOOGLE_DARK_MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#0f172a" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0f172a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#cbd5e1" }] },
  { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#475569" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#94a3b8" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1e293b" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#334155" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#1d4ed8" }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#2563eb" }] },
  { featureType: "transit", elementType: "geometry", stylers: [{ color: "#172554" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0c4a6e" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#bfdbfe" }] },
];

const TRANSLATIONS = {
  kk: {
    appTitle: "QalaTabys",
    languageLabel: "РўС–Р»",
    themeLabel: "РўТЇРЅРіС– СЂРµР¶РёРј",
    heroDescription: "ТљР°Р»Р°РґР° Р¶РѕТ“Р°Р»Т“Р°РЅ РЅРµРјРµСЃРµ С‚Р°Р±С‹Р»Т“Р°РЅ Р·Р°С‚С‚Р°СЂРґС‹ Р¶С‹Р»РґР°Рј Р¶Р°СЂРёСЏР»Р°Рї, РёРµСЃС–РЅРµ Р¶РµС‚РєС–Р·СѓРіРµ РєУ©РјРµРєС‚РµСЃРµС‚С–РЅ РѕРЅР»Р°Р№РЅ СЃРµСЂРІРёСЃ.",
    newPostTitle: "Р–Р°ТЈР° С…Р°Р±Р°СЂР»Р°РјР°",
    tabLost: "Р–РѕТ“Р°Р»С‚С‚С‹Рј",
    tabFound: "РўР°РїС‚С‹Рј",
    foundItem: "РўР°РїС‹Р»Т“Р°РЅ Р·Р°С‚",
    lostItem: "Р–РѕТ“Р°Р»Т“Р°РЅ Р·Р°С‚",
    labelItemName: "Р—Р°С‚ Р°С‚Р°СѓС‹",
    placeholderItemName: "РњС‹СЃР°Р»С‹: ТљР°СЂР° У™РјРёСЏРЅ",
    labelCategory: "РЎР°РЅР°С‚",
    labelDistrict: "РђСѓРґР°РЅ",
    selectChoose: "РўР°ТЈРґР°ТЈС‹Р·",
    labelDate: "РљТЇРЅС–",
    labelContact: "Р‘Р°Р№Р»Р°РЅС‹СЃ",
    placeholderContact: "+7 7XX XXX XX XX",
    labelDescription: "РЎРёРїР°С‚С‚Р°РјР°СЃС‹",
    placeholderDescription: "ТљР°Р№ Р¶РµСЂРґРµ Р¶РѕТ“Р°Р»Т“Р°РЅ/С‚Р°ТЈС‹Р»Т“Р°РЅС‹, С‚ТЇСЃС–, РµСЂРµРєС€РµР»С–РіС–",
    labelImage: "Р—Р°С‚С‚С‹ТЈ СЃСѓСЂРµС‚С–",
    fileDropHint: "Р¤Р°Р№Р»РґС‹ СЃТЇР№СЂРµРї У™РєРµР»Сѓ РЅРµРјРµСЃРµ С‚Р°ТЈРґР°Сѓ",
    chooseLocationButton: "РћСЂРЅС‹РЅ С‚Р°ТЈРґР°ТЈС‹Р·",
    noLocationSelected: "РћСЂРЅР°Р»Р°СЃТ›Р°РЅ Р¶РµСЂ С‚Р°ТЈРґР°Р»РјР°Т“Р°РЅ",
    mapTitle: "РљР°СЂС‚Р°РґР°РЅ РѕСЂС‹РЅРґС‹ С‚Р°ТЈРґР°ТЈС‹Р·",
    publishButton: "Р–Р°СЂРёСЏР»Р°Сѓ",
    publishing: "Р–Р°СЂРёСЏР»Р°РЅС‹Рї Р¶Р°С‚С‹СЂ...",
    uploading: "Р–ТЇРєС‚РµР»СѓРґРµ",
    uploadError: "Р–ТЇРєС‚РµСѓ Т›Р°С‚РµСЃС–",
    publishedItemsTitle: "Р–Р°СЂРёСЏР»Р°РЅТ“Р°РЅ Р·Р°С‚С‚Р°СЂ",
    searchPlaceholder: "Р†Р·РґРµСѓ: Р°С‚Р°Сѓ, СЃРёРїР°С‚С‚Р°РјР°...",
    clearFiltersButton: "РўР°Р·Р°Р»Р°Сѓ",
    filterLostOnly: "РўРµРє Р¶РѕТ“Р°Р»Т“Р°РЅРґР°СЂ",
    filterFoundOnly: "РўРµРє С‚Р°Р±С‹Р»Т“Р°РЅРґР°СЂ",
    allCategories: "Р‘Р°СЂР»С‹Т› СЃР°РЅР°С‚С‚Р°СЂ",
    allDistricts: "Р‘Р°СЂР»С‹Т› Р°СѓРґР°РЅРґР°СЂ",
    emptyResult: "РќУ™С‚РёР¶Рµ С‚Р°Р±С‹Р»РјР°РґС‹.",
    noDescription: "РЎРёРїР°С‚С‚Р°РјР° Р¶РѕТ›.",
    contactPrefix: "Р‘Р°Р№Р»Р°РЅС‹СЃ:",
    deleteButton: "Р–РѕСЋ",
    viewMapButton: "РљР°СЂС‚Р°РґР° РєУ©СЂСЃРµС‚Сѓ",
    selectedPoint: "РўР°ТЈРґР°Р»Т“Р°РЅ РЅТЇРєС‚Рµ",
    mapLoadError: "РљР°СЂС‚Р° Р¶ТЇРєС‚РµР»РјРµРґС–. РРЅС‚РµСЂРЅРµС‚С‚С– С‚РµРєСЃРµСЂС–ТЈС–Р·.",
    imageTypeError: "РЎСѓСЂРµС‚ С„Р°Р№Р»С‹РЅ С‚Р°ТЈРґР°ТЈС‹Р·.",
    imageSizeError: "РЎСѓСЂРµС‚ 3MB-С‚Р°РЅ Р°Р· Р±РѕР»СѓС‹ РєРµСЂРµРє.",
    imageReadError: "РЎСѓСЂРµС‚С‚С– РѕТ›Сѓ РєРµР·С–РЅРґРµ Т›Р°С‚Рµ РїР°Р№РґР° Р±РѕР»РґС‹.",
    noFileChosen: "Р¤Р°Р№Р» С‚Р°ТЈРґР°Р»РјР°РґС‹",
    requiredField: "Р‘Т±Р» У©СЂС–СЃ РјС–РЅРґРµС‚С‚С–",
    contactError: "Р–Р°СЂР°РјРґС‹ С‚РµР»РµС„РѕРЅ РЅУ©РјС–СЂС–РЅ РµРЅРіС–Р·С–ТЈС–Р·",
    requiredLocation: "РљР°СЂС‚Р°РґР°РЅ РѕСЂС‹РЅРґС‹ С‚Р°ТЈРґР°ТЈС‹Р·",
    itemPublished: "Р–Р°СЂРёСЏР»Р°РЅРґС‹!",
    itemDeleted: "РҐР°Р±Р°СЂР»Р°РјР° Р¶РѕР№С‹Р»РґС‹",
    total: "Р‘Р°СЂР»С‹Т“С‹",
    lostCount: "Р–РѕТ“Р°Р»Т“Р°РЅРґР°СЂ",
    foundCount: "РўР°Р±С‹Р»Т“Р°РЅРґР°СЂ",
    resultCount: "РќУ™С‚РёР¶Рµ",
    districtSuffix: "Р°СѓРґР°РЅ",
    scrollTopAria: "Р–РѕТ“Р°СЂС‹Т“Р° Р¶С‹Р»Р¶Сѓ",
    possibleMatches: "Т°Т›СЃР°СЃ Р·Р°С‚С‚Р°СЂ",
    matchedItems: "Т°Т›СЃР°СЃ Р·Р°С‚С‚Р°СЂ С‚Р°Р±С‹Р»РґС‹",
    noMatches: "Т°Т›СЃР°СЃ Р·Р°С‚С‚Р°СЂ С‚Р°Р±С‹Р»Т“Р°РЅ Р¶РѕТ›",
    homeTab: "Р‘Р°СЃС‚С‹",
    findTab: "РњРµРЅС–ТЈ Р·Р°С‚С‹Рј С‚Р°Р±С‹Р»РґС‹ РјР°?",
    nearbyTab: "РџС–РєС–СЂР»РµСЂ",
    hotspotTab: "ТљС‹Р·Сѓ РЅТЇРєС‚РµР»РµСЂ",
    returnedTab: "ТљР°Р№С‚Р°СЂС‹Р»Т“Р°РЅ Р·Р°С‚С‚Р°СЂ",
    helpersTab: "РљУ©РјРµРєС€С–Р»РµСЂ",
    findPageDescription: "Р–РѕТ“Р°Р»Т“Р°РЅ Р·Р°С‚ С‚СѓСЂР°Р»С‹ РјУ™Р»С–РјРµС‚ Р±РµСЂС–ТЈС–Р·, Р±С–Р· С‚Р°Р±С‹Р»Т“Р°РЅ Р·Р°С‚С‚Р°СЂРґС‹ С‚Р°СѓС‹Рї РєУ©СЂСЃРµС‚РµРјС–Р·.",
    nearbyPageDescription: "РђТ“С‹РјРґР°Т“С‹ РѕСЂРЅС‹ТЈС‹Р·Т“Р° Р¶Р°Т›С‹РЅ Р¶РѕТ“Р°Р»Т“Р°РЅ Р¶У™РЅРµ С‚Р°Р±С‹Р»Т“Р°РЅ Р·Р°С‚С‚Р°СЂРґС‹ С‚Р°Р±С‹ТЈС‹Р·.",
    hotspotPageDescription: "ТљР°Р»Р°РЅС‹ТЈ Т›Р°Р№ Р±У©Р»С–РєС‚РµСЂС–РЅРґРµ Р·Р°С‚С‚Р°СЂ Р¶РёС– Р¶РѕТ“Р°Р»Р°С‚С‹РЅС‹РЅ РєУ©СЂС–ТЈС–Р·.",
    returnedPageDescription: "РЎУ™С‚С‚С– РѕТ›РёТ“Р°Р»Р°СЂРґС‹ РѕТ›С‹Рї, Р·Р°С‚С‚Р°СЂРґС‹ТЈ РёРµР»РµСЂС–РЅРµ Т›Р°Р»Р°Р№ Т›Р°Р№С‚Р°СЂС‹Р»Т“Р°РЅС‹РЅ Р±С–Р»С–ТЈС–Р·.",
    helpersPageDescription: "Р•ТЈ Р±РµР»СЃРµРЅРґС– РєУ©РјРµРєС‚РµСЃСѓС€С–Р»РµСЂРґС– РєУ©СЂС–Рї, РѕР»Р°СЂРґС‹ РјР°СЂР°РїР°С‚С‚Р°ТЈС‹Р·.",
    categoryDocument: "ТљТ±Р¶Р°С‚",
    categoryElectronics: "Р­Р»РµРєС‚СЂРѕРЅРёРєР°",
    categoryClothing: "РљРёС–Рј",
    categoryAccessory: "РђРєСЃРµСЃСЃСѓР°СЂ",
    categoryKey: "РљС–Р»С‚",
    categoryOther: "Р‘Р°СЃТ›Р°",
    filterTimeLabel: "РЈР°Т›С‹С‚ Р°СѓТ›С‹РјС‹",
    filterCategoryLabel: "РЎР°РЅР°С‚",
    filterTypeLabel: "РўТЇСЂС–",
    timeOption7Days: "РЎРѕТЈТ“С‹ 7 РєТЇРЅ",
    timeOption30Days: "РЎРѕТЈТ“С‹ Р°Р№",
    timeOption365Days: "РЎРѕТЈТ“С‹ Р¶С‹Р»",
    timeOptionAllTime: "Р‘Р°СЂР»С‹Т› СѓР°Т›С‹С‚",
    typeLostOnly: "РўРµРє Р¶РѕТ“Р°Р»Т“Р°РЅРґР°СЂ",
    typeFoundOnly: "РўРµРє С‚Р°Р±С‹Р»Т“Р°РЅРґР°СЂ",
    typeAllItems: "Р‘Р°СЂР»С‹Т“С‹",
    categoryDocument: "ТљТ±Р¶Р°С‚",
    categoryElectronics: "Р­Р»РµРєС‚СЂРѕРЅРёРєР°",
    categoryClothing: "РљРёС–Рј",
    categoryAccessory: "РђРєСЃРµСЃСЃСѓР°СЂ",
    categoryKey: "РљС–Р»С‚",
    categoryOther: "Р‘Р°СЃТ›Р°",
    hotspotStats: "РЎС‚Р°С‚РёСЃС‚РёРєР°",
    hotspotZoneInfo: "{{count}} Р·Р°С‚С‚Р°СЂ {{district}} Р°СѓРґР°РЅ",
  },
  ru: {
    appTitle: "QalaTabys",
    languageLabel: "РЇР·С‹Рє",
    themeLabel: "РўС‘РјРЅС‹Р№ СЂРµР¶РёРј",
    heroDescription: "РћРЅР»Р°Р№РЅ-СЃРµСЂРІРёСЃ РґР»СЏ Р±С‹СЃС‚СЂРѕРіРѕ СЂР°Р·РјРµС‰РµРЅРёСЏ РѕР±СЉСЏРІР»РµРЅРёР№ Рѕ РїРѕС‚РµСЂСЏРЅРЅС‹С… Рё РЅР°Р№РґРµРЅРЅС‹С… РІРµС‰Р°С… Рё РїРѕРјРѕС‰Рё РІ РёС… РІРѕР·РІСЂР°С‚Рµ.",
    newPostTitle: "РќРѕРІРѕРµ РѕР±СЉСЏРІР»РµРЅРёРµ",
    tabLost: "РџРѕС‚РµСЂСЏР»",
    tabFound: "РќР°С€С‘Р»",
    foundItem: "РќР°Р№РґРµРЅРЅС‹Р№ РїСЂРµРґРјРµС‚",
    lostItem: "РџРѕС‚РµСЂСЏРЅРЅС‹Р№ РїСЂРµРґРјРµС‚",
    labelItemName: "РќР°Р·РІР°РЅРёРµ РІРµС‰Рё",
    placeholderItemName: "РќР°РїСЂРёРјРµСЂ: Р§РµСЂРЅС‹Р№ РєРѕС€РµР»РµРє",
    labelCategory: "РљР°С‚РµРіРѕСЂРёСЏ",
    labelDistrict: "Р Р°Р№РѕРЅ",
    selectChoose: "Р’С‹Р±СЂР°С‚СЊ",
    labelDate: "Р”Р°С‚Р°",
    labelContact: "РљРѕРЅС‚Р°РєС‚",
    placeholderContact: "+7 7XX XXX XX XX",
    labelDescription: "РћРїРёСЃР°РЅРёРµ",
    placeholderDescription: "Р“РґРµ РїРѕС‚РµСЂСЏР»РѕСЃСЊ/РЅР°С€Р»РѕСЃСЊ, С†РІРµС‚, РґРµС‚Р°Р»Рё",
    labelImage: "Р¤РѕС‚Рѕ РІРµС‰Рё",
    fileDropHint: "РџРµСЂРµС‚Р°С‰РёС‚Рµ С„Р°Р№Р» РёР»Рё РІС‹Р±РµСЂРёС‚Рµ",
    chooseLocationButton: "Р’С‹Р±СЂР°С‚СЊ РјРµСЃС‚Рѕ",
    noLocationSelected: "РњРµСЃС‚Рѕ РЅРµ РІС‹Р±СЂР°РЅРѕ",
    mapTitle: "Р’С‹Р±РµСЂРёС‚Рµ РјРµСЃС‚Рѕ РЅР° РєР°СЂС‚Рµ",
    publishButton: "РћРїСѓР±Р»РёРєРѕРІР°С‚СЊ",
    publishing: "РџСѓР±Р»РёРєР°С†РёСЏ...",
    uploading: "Р—Р°РіСЂСѓР·РєР°",
    uploadError: "РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё",
    publishedItemsTitle: "РћРїСѓР±Р»РёРєРѕРІР°РЅРЅС‹Рµ РѕР±СЉСЏРІР»РµРЅРёСЏ",
    searchPlaceholder: "РџРѕРёСЃРє: РЅР°Р·РІР°РЅРёРµ, РѕРїРёСЃР°РЅРёРµ...",
    clearFiltersButton: "РћС‡РёСЃС‚РёС‚СЊ",
    filterLostOnly: "РўРѕР»СЊРєРѕ РїРѕС‚РµСЂСЏРЅРЅС‹Рµ",
    filterFoundOnly: "РўРѕР»СЊРєРѕ РЅР°Р№РґРµРЅРЅС‹Рµ",
    allCategories: "Р’СЃРµ РєР°С‚РµРіРѕСЂРёРё",
    allDistricts: "Р’СЃРµ СЂР°Р№РѕРЅС‹",
    emptyResult: "Р РµР·СѓР»СЊС‚Р°С‚С‹ РЅРµ РЅР°Р№РґРµРЅС‹.",
    noDescription: "РћРїРёСЃР°РЅРёРµ РѕС‚СЃСѓС‚СЃС‚РІСѓРµС‚.",
    contactPrefix: "РљРѕРЅС‚Р°РєС‚:",
    deleteButton: "РЈРґР°Р»РёС‚СЊ",
    viewMapButton: "РџРѕРєР°Р·Р°С‚СЊ РЅР° РєР°СЂС‚Рµ",
    selectedPoint: "Р’С‹Р±СЂР°РЅРЅР°СЏ С‚РѕС‡РєР°",
    mapLoadError: "РќРµ СѓРґР°Р»РѕСЃСЊ Р·Р°РіСЂСѓР·РёС‚СЊ РєР°СЂС‚Сѓ. РџСЂРѕРІРµСЂСЊС‚Рµ РёРЅС‚РµСЂРЅРµС‚.",
    imageTypeError: "Р’С‹Р±РµСЂРёС‚Рµ РёР·РѕР±СЂР°Р¶РµРЅРёРµ.",
    imageSizeError: "РР·РѕР±СЂР°Р¶РµРЅРёРµ РґРѕР»Р¶РЅРѕ Р±С‹С‚СЊ РјРµРЅСЊС€Рµ 3MB.",
    imageReadError: "РћС€РёР±РєР° С‡С‚РµРЅРёСЏ РёР·РѕР±СЂР°Р¶РµРЅРёСЏ.",
    noFileChosen: "Р¤Р°Р№Р» РЅРµ РІС‹Р±СЂР°РЅ",
    requiredField: "Р­С‚Рѕ РїРѕР»Рµ РѕР±СЏР·Р°С‚РµР»СЊРЅРѕ",
    contactError: "Р’РІРµРґРёС‚Рµ РєРѕСЂСЂРµРєС‚РЅС‹Р№ РЅРѕРјРµСЂ С‚РµР»РµС„РѕРЅР°",
    requiredLocation: "Р’С‹Р±РµСЂРёС‚Рµ РјРµСЃС‚Рѕ РЅР° РєР°СЂС‚Рµ",
    itemPublished: "РЈСЃРїРµС€РЅРѕ РѕРїСѓР±Р»РёРєРѕРІР°РЅРѕ!",
    itemDeleted: "РћР±СЉСЏРІР»РµРЅРёРµ СѓРґР°Р»РµРЅРѕ",
    total: "Р’СЃРµРіРѕ",
    lostCount: "РџРѕС‚РµСЂСЏРЅРЅС‹Рµ",
    foundCount: "РќР°Р№РґРµРЅРЅС‹Рµ",
    resultCount: "Р РµР·СѓР»СЊС‚Р°С‚",
    districtSuffix: "СЂР°Р№РѕРЅ",
    scrollTopAria: "РџСЂРѕРєСЂСѓС‚РёС‚СЊ РІРІРµСЂС…",
    possibleMatches: "Р’РѕР·РјРѕР¶РЅС‹Рµ СЃРѕРІРїР°РґРµРЅРёСЏ",
    matchedItems: "РќР°Р№РґРµРЅС‹ РїРѕС…РѕР¶РёРµ РїСЂРµРґРјРµС‚С‹",
    noMatches: "РџРѕС…РѕР¶РёС… РїСЂРµРґРјРµС‚РѕРІ РЅРµ РЅР°Р№РґРµРЅРѕ",
    homeTab: "Р“Р»Р°РІРЅР°СЏ",
    findTab: "РњРѕСЏ РІРµС‰СЊ РЅР°Р№РґРµРЅР°?",
    nearbyTab: "РџРѕР±Р»РёР·РѕСЃС‚Рё",
    hotspotTab: "РўРµРїР»РѕРІР°СЏ РєР°СЂС‚Р°",
    returnedTab: "Р’РѕР·РІСЂР°С‰РµРЅРЅС‹Рµ",
    helpersTab: "РџРѕРјРѕС‰РЅРёРєРё",
    findPageDescription: "Р’РІРµРґРёС‚Рµ РґР°РЅРЅС‹Рµ Рѕ РїРѕС‚РµСЂСЏРЅРЅРѕР№ РІРµС‰Рё, Рё РјС‹ РЅР°Р№РґРµРј РїРѕС…РѕР¶РёРµ РЅР°Р№РґРµРЅРЅС‹Рµ РѕР±СЉСЏРІР»РµРЅРёСЏ.",
    nearbyPageDescription: "РќР°Р№РґРёС‚Рµ РїРѕС‚РµСЂСЏРЅРЅС‹Рµ Рё РЅР°Р№РґРµРЅРЅС‹Рµ РІРµС‰Рё СЂСЏРґРѕРј СЃ РІР°С€РёРј С‚РµРєСѓС‰РёРј РјРµСЃС‚РѕРїРѕР»РѕР¶РµРЅРёРµРј.",
    hotspotPageDescription: "РЈР·РЅР°Р№С‚Рµ, РіРґРµ РІРµС‰Рё С‡Р°С‰Рµ РІСЃРµРіРѕ С‚РµСЂСЏСЋС‚СЃСЏ РІ РіРѕСЂРѕРґРµ.",
    returnedPageDescription: "Р§РёС‚Р°Р№С‚Рµ РёСЃС‚РѕСЂРёРё СѓСЃРїРµС…Р° Рё СѓР·РЅР°Р№С‚Рµ, РєР°Рє РІРµС‰Рё РІРµСЂРЅСѓР»РёСЃСЊ Рє РІР»Р°РґРµР»СЊС†Р°Рј.",
    helpersPageDescription: "РЈР·РЅР°Р№С‚Рµ Р»СѓС‡С€РёС… РїРѕРјРѕС‰РЅРёРєРѕРІ Рё РЅР°РіСЂР°РґРёС‚Рµ РёС… Р·Р° РїРѕРјРѕС‰СЊ.",
    filterTimeLabel: "Р’СЂРµРјРµРЅРЅРѕР№ РґРёР°РїР°Р·РѕРЅ",
    filterCategoryLabel: "РљР°С‚РµРіРѕСЂРёСЏ",
    filterTypeLabel: "РўРёРї",
    timeOption7Days: "РџРѕСЃР»РµРґРЅРёРµ 7 РґРЅРµР№",
    timeOption30Days: "РџРѕСЃР»РµРґРЅРёР№ РјРµСЃСЏС†",
    timeOption365Days: "РџРѕСЃР»РµРґРЅРёР№ РіРѕРґ",
    timeOptionAllTime: "Р’СЃС‘ РІСЂРµРјСЏ",
    typeLostOnly: "РўРѕР»СЊРєРѕ РїРѕС‚РµСЂСЏРЅРЅС‹Рµ",
    typeFoundOnly: "РўРѕР»СЊРєРѕ РЅР°Р№РґРµРЅРЅС‹Рµ",
    typeAllItems: "Р’СЃРµ РїСЂРµРґРјРµС‚С‹",
    hotspotStats: "РЎС‚Р°С‚РёСЃС‚РёРєР°",
    hotspotZoneInfo: "{{count}} РїСЂРµРґРјРµС‚РѕРІ {{district}} СЂР°Р№РѕРЅ",
  },
  en: {
    appTitle: "QalaTabys",
    languageLabel: "Language",
    themeLabel: "Dark mode",
    heroDescription: "An online service to quickly publish lost and found items and help return them to their owners.",
    newPostTitle: "New announcement",
    tabLost: "Lost",
    tabFound: "Found",
    foundItem: "Found item",
    lostItem: "Lost item",
    labelItemName: "Item name",
    placeholderItemName: "Example: Black wallet",
    labelCategory: "Category",
    labelDistrict: "District",
    selectChoose: "Choose",
    labelDate: "Date",
    labelContact: "Contact",
    placeholderContact: "+7 7XX XXX XX XX",
    labelDescription: "Description",
    placeholderDescription: "Where it was lost/found, color, details",
    labelImage: "Item photo",
    fileDropHint: "Drag & drop or select file",
    chooseLocationButton: "Choose location",
    noLocationSelected: "Location not selected",
    mapTitle: "Select a location on the map",
    publishButton: "Publish",
    publishing: "Publishing...",
    uploading: "Uploading",
    uploadError: "Upload failed",
    publishedItemsTitle: "Published items",
    searchPlaceholder: "Search: name, description...",
    clearFiltersButton: "Clear",
    filterLostOnly: "Lost only",
    filterFoundOnly: "Found only",
    allCategories: "All categories",
    allDistricts: "All districts",
    emptyResult: "No results found.",
    noDescription: "No description.",
    contactPrefix: "Contact:",
    deleteButton: "Delete",
    viewMapButton: "View on map",
    selectedPoint: "Selected point",
    mapLoadError: "Map failed to load. Check your internet.",
    imageTypeError: "Please choose an image file.",
    imageSizeError: "Image must be smaller than 3MB.",
    imageReadError: "Error reading the image.",
    noFileChosen: "No file chosen",
    requiredField: "This field is required",
    contactError: "Enter a valid phone number",
    requiredLocation: "Choose a location on the map",
    itemPublished: "Published successfully!",
    itemDeleted: "Announcement removed",
    total: "Total",
    lostCount: "Lost",
    foundCount: "Found",
    resultCount: "Result",
    districtSuffix: "district",
    scrollTopAria: "Scroll to top",
    possibleMatches: "Possible matches",
    matchedItems: "Similar items found",
    noMatches: "No similar items found",
    homeTab: "Home",
    findTab: "Did my item get found?",
    nearbyTab: "Nearby items",
    hotspotTab: "Hotspot map",
    returnedTab: "Returned stories",
    helpersTab: "Helpers",
    findPageDescription: "Enter your lost item details and we will search matching found posts.",
    nearbyPageDescription: "Discover lost and found items near your current location.",
    hotspotPageDescription: "See where items are often lost around the city.",
    returnedPageDescription: "Read success stories and see how items found their owners.",
    helpersPageDescription: "See top contributors and reward community helpers.",
    filterTimeLabel: "Time Range",
    filterCategoryLabel: "Category",
    filterTypeLabel: "Type",
    timeOption7Days: "Last 7 Days",
    timeOption30Days: "Last Month",
    timeOption365Days: "Last Year",
    timeOptionAllTime: "All Time",
    typeLostOnly: "Lost Only",
    typeFoundOnly: "Found Only",
    typeAllItems: "All Items",
    categoryDocument: "Document",
    categoryElectronics: "Electronics",
    categoryClothing: "Clothing",
    categoryAccessory: "Accessory",
    categoryKey: "Key",
    categoryOther: "Other",
    hotspotStats: "Statistics",
    hotspotZoneInfo: "{{count}} items {{district}} district",
  },
};

Object.assign(TRANSLATIONS.kk, {
  appTitle: "QalaTabys",
  languageLabel: "Тіл",
  themeLabel: "Түнгі режим",
  heroDescription: "Қалада жоғалған немесе табылған заттарды жылдам жариялап, иесіне жеткізуге көмектесетін онлайн сервис.",
  newPostTitle: "Жаңа хабарлама",
  tabLost: "Жоғалттым",
  tabFound: "Таптым",
  foundItem: "Табылған зат",
  lostItem: "Жоғалған зат",
  labelItemName: "Зат атауы",
  placeholderItemName: "Мысалы: қара әмиян",
  labelCategory: "Санат",
  labelDistrict: "Аудан",
  selectChoose: "Таңдаңыз",
  labelDate: "Күні",
  labelContact: "Байланыс",
  placeholderContact: "+7 7XX XXX XX XX",
  labelDescription: "Сипаттамасы",
  placeholderDescription: "Қай жерде жоғалғаны/табылғаны, түсі, ерекшелігі",
  labelImage: "Заттың суреті",
  fileDropHint: "Файлды сүйреп әкеліңіз немесе таңдаңыз",
  chooseLocationButton: "Орнын таңдаңыз",
  noLocationSelected: "Орналасқан жер таңдалмаған",
  mapTitle: "Картадан орынды таңдаңыз",
  publishButton: "Жариялау",
  publishing: "Жарияланып жатыр...",
  uploading: "Жүктелуде",
  uploadError: "Жүктеу қатесі",
  publishedItemsTitle: "Жарияланған заттар",
  searchPlaceholder: "Іздеу: атау, сипаттама...",
  clearFiltersButton: "Тазалау",
  filterLostOnly: "Тек жоғалғандар",
  filterFoundOnly: "Тек табылғандар",
  allCategories: "Барлық санаттар",
  allDistricts: "Барлық аудандар",
  emptyResult: "Нәтиже табылмады.",
  noDescription: "Сипаттама жоқ.",
  contactPrefix: "Байланыс:",
  deleteButton: "Жою",
  viewMapButton: "Картадан көру",
  selectedPoint: "Таңдалған нүкте",
  mapLoadError: "Карта жүктелмеді. Интернетті тексеріңіз.",
  imageTypeError: "Сурет файлын таңдаңыз.",
  imageSizeError: "Сурет 3MB-тан аз болуы керек.",
  imageReadError: "Суретті оқу кезінде қате пайда болды.",
  noFileChosen: "Файл таңдалмады",
  requiredField: "Бұл өріс міндетті",
  contactError: "Жарамды телефон нөмірін енгізіңіз",
  requiredLocation: "Картадан орынды таңдаңыз",
  itemPublished: "Жарияланды!",
  itemDeleted: "Хабарлама жойылды",
  total: "Барлығы",
  lostCount: "Жоғалғандар",
  foundCount: "Табылғандар",
  resultCount: "Нәтиже",
  districtSuffix: "ауданы",
  scrollTopAria: "Жоғарыға өту",
  possibleMatches: "Ұқсас заттар",
  matchedItems: "Ұқсас заттар табылды",
  noMatches: "Ұқсас заттар табылған жоқ",
  homeTab: "Басты",
  hotspotTab: "Қызу нүктелер",
  returnedTab: "Қайтарылған заттар",
  helpersTab: "Көмекшілер",
  safetyTab: "Қауіпсіздік",
  helpersPageDescription: "Ең белсенді көмекшілерді көріп, қауымдастыққа көмектескендерді марапаттаңыз.",
  filterTimeLabel: "Уақыт аралығы",
  filterCategoryLabel: "Санат",
  filterTypeLabel: "Түрі",
  timeOption7Days: "Соңғы 7 күн",
  timeOption30Days: "Соңғы ай",
  timeOption365Days: "Соңғы жыл",
  timeOptionAllTime: "Барлық уақыт",
  typeLostOnly: "Тек жоғалғандар",
  typeFoundOnly: "Тек табылғандар",
  typeAllItems: "Барлығы",
  categoryDocument: "Құжат",
  categoryElectronics: "Электроника",
  categoryClothing: "Киім",
  categoryAccessory: "Аксессуар",
  categoryKey: "Кілт",
  categoryOther: "Басқа",
  hotspotStats: "Статистика",
  hotspotZoneInfo: "{{count}} зат, {{district}} ауданы",
  hotspotExplainerTitle: "Қызу нүкте деген не?",
  hotspotExplainerText: "Қызу нүкте - жоғалған және табылған заттар туралы хабарламалар жиі кездесетін аймақ. Шеңбер неғұрлым үлкен болса, таңдалған сүзгілер бойынша сол жерде хабарлама соғұрлым көп.",
  hotspotAnalyticsTitle: "Қысқа аналитика",
  hotspotTopTitle: "Топ-3 қызу нүкте",
  hotspotMostActiveDistrict: "Ең белсенді аудан",
  hotspotPostsInPeriod: "Таңдалған кезеңдегі хабарламалар",
  hotspotMostCommonCategory: "Ең жиі санат",
  hotspotNoData: "Деректер жоқ",
  hotspotPostsCount: "{{count}} хабарлама",
  hotspotLegendHigh: "Жоғары",
  hotspotLegendMedium: "Орташа",
  hotspotLegendLow: "Төмен",
  returnedPageTitle: "Қайтарылған заттар туралы оқиғалар",
  returnedPageIntro: "Табылған зат туралы оқиғаңызды бөлісіп, басқа адамдарға үміт беріңіз.",
  commentPlaceholder: "Оқиғаңызды жазыңыз...",
  ratingLabel: "Бағасы",
  commentNamePlaceholder: "Атыңыз (міндетті емес)",
  sendButton: "Жіберу",
  anonymous: "Аноним",
  authorLabel: "Автор",
  commentRequired: "Пікіріңізді жазыңыз",
  commentSent: "Пікір жіберілді!",
  noComments: "Әлі пікір жоқ. Бірінші болыңыз!",
  backendRequiredForImages: "Сурет жүктеу үшін backend серверін іске қосыңыз.",
  topHelpersTitle: "Үздік көмекшілер",
  topHelpersText: "Ең белсенді қатысушыларды көрсетіңіз.",
  badgesTitle: "Белгілер",
  badgesText: "Заттарды қайтарған пайдаланушыларды марапаттаңыз.",
  impactTitle: "Қауымдастық әсері",
  impactText: "Қанша адамға көмек берілгенін көрсетіңіз.",
  safetyKicker: "Ресми көмек",
  safetyTitle: "Қауіпсіздік және ресми көмек",
  safetyIntro: "Қысқа нұсқаулықтар жоғалған зат бойынша не істеу керегін, полицияға қашан жүгіну қажет екенін және қандай деректер дайындау керек екенін түсінуге көмектеседі.",
  emergencyLabel: "Жедел байланыс",
  callButton: "Қоңырау шалу",
  whatToDoTitle: "Не істеу керек?",
  phoneHelpTitle: "Телефон",
  phoneHelpStep1: "Нөмірге қоңырау шалып, соңғы тұрған жерін анықтап көріңіз.",
  phoneHelpStep2: "Қауіп болса, SIM-картаны және аккаунттарды бұғаттаңыз.",
  phoneHelpStep3: "IMEI, модель, түс және ерекше белгілерін дайындаңыз.",
  docsHelpTitle: "Құжаттар",
  docsHelpStep1: "Құжат тапсырылуы мүмкін орындарды тексеріңіз: күзет, ресепшен, ХҚКО.",
  docsHelpStep2: "Жоғалған күнін, ауданын және жағдайын жазып алыңыз.",
  docsHelpStep3: "Алаяқтық қаупі болса, полицияға жүгініңіз.",
  cardHelpTitle: "Банк картасы",
  cardHelpStep1: "Картаны бірден қосымшада немесе банк арқылы бұғаттаңыз.",
  cardHelpStep2: "Соңғы операцияларды тексеріңіз.",
  cardHelpStep3: "Күдікті төлемдер болса, үзіндіні сақтап, полицияға жүгініңіз.",
  otherHelpTitle: "Басқа зат",
  otherHelpStep1: "Затты сипаттаңыз: бренд, түс, өлшем, сериялық нөмір.",
  otherHelpStep2: "Хабарландыру жариялап, ұқсас табылған заттарды тексеріңіз.",
  otherHelpStep3: "Кодтар мен жеке деректерді бейтаныс адамдарға бермеңіз.",
  statementTitle: "Өтініш үлгісі",
  copyStatementButton: "Көшіру",
  statementCopied: "Өтініш мәтіні көшірілді",
  statementTemplate: "Мен, [аты-жөні], маған тиесілі заттың жоғалғаны туралы өтініш қабылдауыңызды сұраймын: [зат атауы]. Жоғалу [күні] шамамен [уақыты] кезінде [мекенжай/аудан] аумағында болды. Заттың сипаттамасы: [түсі, моделі, ерекше белгілері, құжат нөмірі/сериялық нөмірі болса]. Байланыс телефоны: [телефон].",
  usefulInstructionsTitle: "Пайдалы нұсқаулықтар",
  bringTitle: "Өзіңізбен не алу керек",
  bringText: "Жеке куәлік, заттың фотосы, чек, құжат немесе сериялық нөмір болса алыңыз.",
  infoTitle: "Қандай ақпарат қажет",
  infoText: "Күні, шамамен уақыты, жоғалған орны, зат сипаттамасы және байланыс деректеріңіз.",
  policeTitle: "Полицияға қашан жүгіну керек",
  policeText: "Құжат, банк картасы, жеке дерегі бар телефон жоғалса немесе ұрлық белгісі болса.",
  authSignIn: "Кіру",
  authRegister: "Тіркелу",
  authSignOut: "Шығу",
  authLoginTitle: "Аккаунтқа кіру",
  authRegisterTitle: "Жаңа аккаунт",
  authEmailLabel: "Email",
  authPasswordLabel: "Құпиясөз",
  authNameLabel: "Атыңыз (міндетті емес)",
  authPasswordHint: "Кемінде 8 таңба",
  authSubmitLogin: "Кіру",
  authSubmitRegister: "Тіркелу",
  authToRegister: "Аккаунт жоқ па? Тіркелу",
  authToLogin: "Аккаунт бар ма? Кіру",
  authClose: "Жабу",
  adminBadge: "Әкімші",
  ownerBadge: "Сіздікі",
  authSignedIn: "Сіз кірдіңіз",
  authRegistered: "Аккаунт құрылды",
  authSignedOut: "Сіз шықтыңыз",
  markResolved: "Шешілді деп белгілеу",
  reopenItem: "Қайта ашу",
  resolvedBadge: "Шешілді",
  itemResolved: "Шешілді деп белгіленді",
  itemReopened: "Қайта ашылды",
  openInGoogleMaps: "Google Maps-та ашу",
});

Object.assign(TRANSLATIONS.ru, {
  appTitle: "QalaTabys",
  languageLabel: "Язык",
  themeLabel: "Темный режим",
  heroDescription: "Онлайн-сервис для быстрой публикации потерянных и найденных вещей и помощи в их возврате владельцам.",
  newPostTitle: "Новое объявление",
  tabLost: "Потерял",
  tabFound: "Нашел",
  foundItem: "Найденная вещь",
  lostItem: "Потерянная вещь",
  labelItemName: "Название вещи",
  placeholderItemName: "Например: черный кошелек",
  labelCategory: "Категория",
  labelDistrict: "Район",
  selectChoose: "Выберите",
  labelDate: "Дата",
  labelContact: "Контакт",
  placeholderContact: "+7 7XX XXX XX XX",
  labelDescription: "Описание",
  placeholderDescription: "Где потерялось/нашлось, цвет, детали",
  labelImage: "Фото вещи",
  fileDropHint: "Перетащите файл или выберите",
  chooseLocationButton: "Выбрать место",
  noLocationSelected: "Место не выбрано",
  mapTitle: "Выберите место на карте",
  publishButton: "Опубликовать",
  publishing: "Публикация...",
  uploading: "Загрузка",
  uploadError: "Ошибка загрузки",
  publishedItemsTitle: "Опубликованные вещи",
  searchPlaceholder: "Поиск: название, описание...",
  clearFiltersButton: "Очистить",
  filterLostOnly: "Только потерянные",
  filterFoundOnly: "Только найденные",
  allCategories: "Все категории",
  allDistricts: "Все районы",
  emptyResult: "Ничего не найдено.",
  noDescription: "Описание отсутствует.",
  contactPrefix: "Контакт:",
  deleteButton: "Удалить",
  viewMapButton: "Показать на карте",
  selectedPoint: "Выбранная точка",
  mapLoadError: "Не удалось загрузить карту. Проверьте интернет.",
  imageTypeError: "Выберите файл изображения.",
  imageSizeError: "Изображение должно быть меньше 3MB.",
  imageReadError: "Ошибка чтения изображения.",
  noFileChosen: "Файл не выбран",
  requiredField: "Это поле обязательно",
  contactError: "Введите корректный номер телефона",
  requiredLocation: "Выберите место на карте",
  itemPublished: "Опубликовано!",
  itemDeleted: "Объявление удалено",
  total: "Всего",
  lostCount: "Потерянные",
  foundCount: "Найденные",
  resultCount: "Результат",
  districtSuffix: "район",
  scrollTopAria: "Наверх",
  possibleMatches: "Похожие вещи",
  matchedItems: "Найдены похожие вещи",
  noMatches: "Похожие вещи не найдены",
  homeTab: "Главная",
  hotspotTab: "Карта",
  returnedTab: "Истории возврата",
  helpersTab: "Помощники",
  safetyTab: "Безопасность",
  helpersPageDescription: "Посмотрите самых активных участников и отметьте помощников сообщества.",
  filterTimeLabel: "Период",
  filterCategoryLabel: "Категория",
  filterTypeLabel: "Тип",
  timeOption7Days: "Последние 7 дней",
  timeOption30Days: "Последний месяц",
  timeOption365Days: "Последний год",
  timeOptionAllTime: "Все время",
  typeLostOnly: "Только потерянные",
  typeFoundOnly: "Только найденные",
  typeAllItems: "Все",
  categoryDocument: "Документ",
  categoryElectronics: "Электроника",
  categoryClothing: "Одежда",
  categoryAccessory: "Аксессуар",
  categoryKey: "Ключ",
  categoryOther: "Другое",
  hotspotStats: "Статистика",
  hotspotZoneInfo: "{{count}} вещей, {{district}} район",
  hotspotExplainerTitle: "Что такое горячая точка?",
  hotspotExplainerText: "Горячая точка - это зона, где чаще появляются объявления о потерянных и найденных вещах. Чем больше круг, тем больше объявлений сгруппировано там по выбранным фильтрам.",
  hotspotAnalyticsTitle: "Краткая аналитика",
  hotspotTopTitle: "Топ-3 горячих точек",
  hotspotMostActiveDistrict: "Самый активный район",
  hotspotPostsInPeriod: "Объявлений за период",
  hotspotMostCommonCategory: "Самая частая категория",
  hotspotNoData: "Нет данных",
  hotspotPostsCount: "{{count}} объявлений",
  hotspotLegendHigh: "Высокая",
  hotspotLegendMedium: "Средняя",
  hotspotLegendLow: "Низкая",
  returnedPageTitle: "Истории возвращенных вещей",
  returnedPageIntro: "Поделитесь историей найденной вещи и подарите другим людям надежду.",
  commentPlaceholder: "Напишите свою историю...",
  ratingLabel: "Оценка",
  commentNamePlaceholder: "Ваше имя (необязательно)",
  sendButton: "Отправить",
  anonymous: "Аноним",
  authorLabel: "Автор",
  commentRequired: "Напишите комментарий",
  commentSent: "Комментарий отправлен!",
  noComments: "Комментариев пока нет. Будьте первым!",
  backendRequiredForImages: "Для загрузки изображения запустите backend-сервер.",
  topHelpersTitle: "Лучшие помощники",
  topHelpersText: "Показывайте самых активных участников.",
  badgesTitle: "Значки",
  badgesText: "Награждайте пользователей за возврат вещей.",
  impactTitle: "Вклад сообщества",
  impactText: "Показывайте, скольким людям помогли.",
  safetyKicker: "Официальная помощь",
  safetyTitle: "Безопасность и официальная помощь",
  safetyIntro: "Короткие инструкции помогут быстро понять, что делать при потере вещи, когда обращаться в полицию и какие данные подготовить.",
  emergencyLabel: "Экстренная связь",
  callButton: "Позвонить",
  whatToDoTitle: "Что делать?",
  phoneHelpTitle: "Телефон",
  phoneHelpStep1: "Позвоните на номер и попробуйте определить последнее место.",
  phoneHelpStep2: "Заблокируйте SIM-карту и аккаунты, если есть риск доступа.",
  phoneHelpStep3: "Подготовьте IMEI, модель, цвет и особые приметы.",
  docsHelpTitle: "Документы",
  docsHelpStep1: "Проверьте места, где документ могли сдать: охрана, ресепшен, ЦОН.",
  docsHelpStep2: "Запишите дату, район и обстоятельства потери.",
  docsHelpStep3: "Обратитесь в полицию, если есть риск мошенничества.",
  cardHelpTitle: "Банковская карта",
  cardHelpStep1: "Сразу заблокируйте карту в приложении или через банк.",
  cardHelpStep2: "Проверьте последние операции.",
  cardHelpStep3: "При подозрительных списаниях сохраните выписку и обратитесь в полицию.",
  otherHelpTitle: "Другое",
  otherHelpStep1: "Опишите вещь: бренд, цвет, размер, серийный номер.",
  otherHelpStep2: "Разместите объявление и проверьте похожие находки.",
  otherHelpStep3: "Не передавайте коды и личные данные незнакомым людям.",
  statementTitle: "Шаблон заявления",
  copyStatementButton: "Копировать",
  statementCopied: "Текст заявления скопирован",
  statementTemplate: "Я, [ФИО], прошу принять заявление о потере принадлежащей мне вещи: [название вещи]. Потеря произошла [дата] примерно в [время] по адресу/в районе [место]. Описание вещи: [цвет, модель, особые приметы, номер документа/серийный номер при наличии]. Контакт для связи: [телефон].",
  usefulInstructionsTitle: "Полезные инструкции",
  bringTitle: "Что взять с собой",
  bringText: "Удостоверение личности, фото вещи, чеки, документы или серийные номера, если они есть.",
  infoTitle: "Какая информация потребуется",
  infoText: "Дата, примерное время, место потери, описание вещи и ваши контакты.",
  policeTitle: "Когда обращаться в полицию",
  policeText: "Если потеряны документы, банковская карта, телефон с личными данными или есть признаки кражи.",
  authSignIn: "Войти",
  authRegister: "Регистрация",
  authSignOut: "Выйти",
  authLoginTitle: "Вход в аккаунт",
  authRegisterTitle: "Новый аккаунт",
  authEmailLabel: "Email",
  authPasswordLabel: "Пароль",
  authNameLabel: "Имя (необязательно)",
  authPasswordHint: "Минимум 8 символов",
  authSubmitLogin: "Войти",
  authSubmitRegister: "Зарегистрироваться",
  authToRegister: "Нет аккаунта? Регистрация",
  authToLogin: "Уже есть аккаунт? Войти",
  authClose: "Закрыть",
  adminBadge: "Админ",
  ownerBadge: "Ваше",
  authSignedIn: "Вы вошли",
  authRegistered: "Аккаунт создан",
  authSignedOut: "Вы вышли",
  markResolved: "Отметить решённым",
  reopenItem: "Открыть снова",
  resolvedBadge: "Решено",
  itemResolved: "Отмечено как решённое",
  itemReopened: "Снова открыто",
  openInGoogleMaps: "Открыть в Google Maps",
});

Object.assign(TRANSLATIONS.en, {
  safetyTab: "Safety",
  returnedPageTitle: "Returned item stories",
  returnedPageIntro: "Share your found item story and give other people hope.",
  commentPlaceholder: "Write your story...",
  ratingLabel: "Rating",
  commentNamePlaceholder: "Your name (optional)",
  sendButton: "Send",
  anonymous: "Anonymous",
  authorLabel: "Author",
  commentRequired: "Write a comment",
  commentSent: "Comment sent!",
  noComments: "No comments yet. Be the first!",
  backendRequiredForImages: "Start the backend server to upload images.",
  topHelpersTitle: "Top helpers",
  topHelpersText: "Display the most active members.",
  badgesTitle: "Badges",
  badgesText: "Reward users for returning items.",
  impactTitle: "Community impact",
  impactText: "Show how many lives were helped.",
  hotspotExplainerTitle: "What is a hotspot?",
  hotspotExplainerText: "A hotspot is an area where lost and found posts appear more often. The larger the circle, the more posts are grouped there for the selected filters.",
  hotspotAnalyticsTitle: "Quick analytics",
  hotspotTopTitle: "Top 3 hotspots",
  hotspotMostActiveDistrict: "Most active district",
  hotspotPostsInPeriod: "Posts in selected period",
  hotspotMostCommonCategory: "Most common category",
  hotspotNoData: "No data",
  hotspotPostsCount: "{{count}} posts",
  hotspotLegendHigh: "High",
  hotspotLegendMedium: "Medium",
  hotspotLegendLow: "Low",
  safetyKicker: "Official guidance",
  safetyTitle: "Safety and official help",
  safetyIntro: "Short instructions help you quickly understand what to do after losing an item, when to contact police, and what details to prepare.",
  emergencyLabel: "Emergency contact",
  callButton: "Call",
  whatToDoTitle: "What should I do?",
  phoneHelpTitle: "Phone",
  phoneHelpStep1: "Call the number and try to identify the last known place.",
  phoneHelpStep2: "Block the SIM card and accounts if there is access risk.",
  phoneHelpStep3: "Prepare the IMEI, model, color, and identifying details.",
  docsHelpTitle: "Documents",
  docsHelpStep1: "Check places where documents may be handed in: security desk, reception, public service center.",
  docsHelpStep2: "Write down the date, district, and circumstances of the loss.",
  docsHelpStep3: "Contact police if there is a fraud risk.",
  cardHelpTitle: "Bank card",
  cardHelpStep1: "Block the card immediately in the app or through the bank.",
  cardHelpStep2: "Check recent transactions.",
  cardHelpStep3: "If you see suspicious charges, save a statement and contact police.",
  otherHelpTitle: "Other item",
  otherHelpStep1: "Describe the item: brand, color, size, serial number.",
  otherHelpStep2: "Publish a post and check similar found items.",
  otherHelpStep3: "Do not share codes or personal data with strangers.",
  statementTitle: "Statement template",
  copyStatementButton: "Copy",
  statementCopied: "Statement text copied",
  statementTemplate: "I, [full name], ask you to accept my statement about the loss of my item: [item name]. The loss happened on [date] at approximately [time] at/in [place]. Item description: [color, model, identifying details, document number/serial number if available]. Contact phone: [phone].",
  usefulInstructionsTitle: "Useful instructions",
  bringTitle: "What to bring",
  bringText: "ID, item photo, receipts, documents, or serial numbers if available.",
  infoTitle: "What information is needed",
  infoText: "Date, approximate time, place of loss, item description, and your contact details.",
  policeTitle: "When to contact police",
  policeText: "If documents, a bank card, a phone with personal data were lost, or there are signs of theft.",
  authSignIn: "Sign in",
  authRegister: "Register",
  authSignOut: "Sign out",
  authLoginTitle: "Sign in",
  authRegisterTitle: "Create account",
  authEmailLabel: "Email",
  authPasswordLabel: "Password",
  authNameLabel: "Name (optional)",
  authPasswordHint: "At least 8 characters",
  authSubmitLogin: "Sign in",
  authSubmitRegister: "Register",
  authToRegister: "No account? Register",
  authToLogin: "Have an account? Sign in",
  authClose: "Close",
  adminBadge: "Admin",
  ownerBadge: "Yours",
  authSignedIn: "Signed in",
  authRegistered: "Account created",
  authSignedOut: "Signed out",
  markResolved: "Mark as resolved",
  reopenItem: "Reopen",
  resolvedBadge: "Resolved",
  itemResolved: "Marked as resolved",
  itemReopened: "Reopened",
  openInGoogleMaps: "Open in Google Maps",
});

const CATEGORY_LABELS = {
  kk: {
    document: "ТљТ±Р¶Р°С‚",
    electronics: "Р­Р»РµРєС‚СЂРѕРЅРёРєР°",
    clothing: "РљРёС–Рј",
    accessory: "РђРєСЃРµСЃСЃСѓР°СЂ",
    key: "РљС–Р»С‚",
    other: "Р‘Р°СЃТ›Р°",
  },
  ru: {
    document: "Р”РѕРєСѓРјРµРЅС‚",
    electronics: "Р­Р»РµРєС‚СЂРѕРЅРёРєР°",
    clothing: "РћРґРµР¶РґР°",
    accessory: "РђРєСЃРµСЃСЃСѓР°СЂ",
    key: "РљР»СЋС‡",
    other: "Р”СЂСѓРіРѕРµ",
  },
  en: {
    document: "Document",
    electronics: "Electronics",
    clothing: "Clothing",
    accessory: "Accessory",
    key: "Key",
    other: "Other",
  },
};

const DISTRICT_LABELS = {
  kk: {
    unknown: "Р‘РµР»РіС–СЃС–Р· РѕСЂРЅР°Р»Р°СЃСѓ",
    almaty: "РђР»РјР°Р»С‹",
    bostandyk: "Р‘РѕСЃС‚Р°РЅРґС‹Т›",
    uyezov: "УСѓРµР·РѕРІ",
    nauryzbay: "РќР°СѓСЂС‹Р·Р±Р°Р№",
    medeu: "РњРµРґРµСѓ",
    turksib: "РўТЇСЂРєСЃС–Р±",
  },
  ru: {
    unknown: "РќРµРёР·РІРµСЃС‚РЅРѕРµ РјРµСЃС‚РѕРїРѕР»РѕР¶РµРЅРёРµ",
    almaty: "РђР»РјР°Р»С‹",
    bostandyk: "Р‘РѕСЃС‚Р°РЅРґС‹Рє",
    uyezov: "РђСѓСЌР·РѕРІ",
    nauryzbay: "РќР°СѓСЂС‹Р·Р±Р°Р№",
    medeu: "РњРµРґРµСѓ",
    turksib: "РўСѓСЂРєСЃРёР±",
  },
  en: {
    unknown: "Unknown Location",
    almaty: "Almaly",
    bostandyk: "Bostandyk",
    uyezov: "Uyezdov",
    nauryzbay: "Nauryzbay",
    medeu: "Medeu",
    turksib: "Turksib",
  },
};

Object.assign(CATEGORY_LABELS.kk, {
  document: "Құжат",
  electronics: "Электроника",
  clothing: "Киім",
  accessory: "Аксессуар",
  key: "Кілт",
  other: "Басқа",
});

Object.assign(CATEGORY_LABELS.ru, {
  document: "Документ",
  electronics: "Электроника",
  clothing: "Одежда",
  accessory: "Аксессуар",
  key: "Ключ",
  other: "Другое",
});

Object.assign(DISTRICT_LABELS.kk, {
  unknown: "Белгісіз орын",
  almaty: "Алмалы",
  bostandyk: "Бостандық",
  uyezov: "Әуезов",
  nauryzbay: "Наурызбай",
  medeu: "Медеу",
  turksib: "Түрксіб",
});

Object.assign(DISTRICT_LABELS.ru, {
  unknown: "Неизвестное место",
  almaty: "Алмалы",
  bostandyk: "Бостандык",
  uyezov: "Ауэзов",
  nauryzbay: "Наурызбай",
  medeu: "Медеу",
  turksib: "Турксиб",
});

const dom = {
  form: document.getElementById("itemForm"),
  title: document.getElementById("title"),
  category: document.getElementById("category"),
  district: document.getElementById("district"),
  date: document.getElementById("date"),
  contact: document.getElementById("contact"),
  description: document.getElementById("description"),
  image: document.getElementById("image"),
  itemType: document.getElementById("itemType"),
  publishBtn: document.getElementById("publishBtn"),
  typeTabs: Array.from(document.querySelectorAll(".toggle-btn")),
  chooseLocationBtn: document.getElementById("chooseLocationBtn"),
  fileDropZone: document.getElementById("fileDropZone"),
  fileName: document.getElementById("fileName"),
  selectedLocation: document.getElementById("selectedLocation"),
  mapContainer: document.getElementById("mapContainer"),
  latitude: document.getElementById("latitude"),
  longitude: document.getElementById("longitude"),
  map: document.getElementById("map"),
  search: document.getElementById("search"),
  filterCategory: document.getElementById("filterCategory"),
  filterDistrict: document.getElementById("filterDistrict"),
  filterLostOnly: document.getElementById("filterLostOnly"),
  filterFoundOnly: document.getElementById("filterFoundOnly"),
  clearFilters: document.getElementById("clearFilters"),
  list: document.getElementById("list"),
  stats: document.getElementById("stats"),
  matchPanel: document.getElementById("matchPanel"),
  matchList: document.getElementById("matchList"),
  uploadStatus: document.getElementById("uploadStatus"),
  imagePreview: document.getElementById("imagePreview"),
  themeToggle: document.getElementById("themeToggle"),
  toastContainer: document.getElementById("toastContainer"),
  scrollTopBtn: document.getElementById("scrollTopBtn"),
  languageSelect: document.getElementById("languageSelect"),
  pageLinks: Array.from(document.querySelectorAll(".page-link")),
  pages: Array.from(document.querySelectorAll(".page")),
  immersiveMap: document.getElementById("immersiveMap"),
  hotspotLeafletMap: document.getElementById("hotspotLeafletMap"),
  hotspotTimeFilter: document.getElementById("hotspotTimeFilter"),
  hotspotCategoryFilter: document.getElementById("hotspotCategoryFilter"),
  hotspotTypeFilter: document.getElementById("hotspotTypeFilter"),
  hotspotAnalytics: document.getElementById("hotspotAnalytics"),
  hotspotTopList: document.getElementById("hotspotTopList"),
  hotspotFallbackLayer: document.getElementById("hotspotFallbackLayer"),
  hotspotOverlayLayer: document.getElementById("hotspotOverlayLayer"),
};

if (
  !dom.form ||
  !dom.list ||
  !dom.stats ||
  !dom.themeToggle ||
  !dom.toastContainer ||
  !dom.map ||
  !dom.latitude ||
  !dom.longitude ||
  !dom.itemType ||
  !dom.publishBtn ||
  !dom.chooseLocationBtn ||
  !dom.fileDropZone ||
  !dom.fileName ||
  !dom.selectedLocation ||
  !dom.mapContainer ||
  !dom.filterLostOnly ||
  !dom.filterFoundOnly ||
  !dom.scrollTopBtn ||
  !dom.languageSelect
) {
  throw new Error("Required HTML elements are missing.");
}

const defaultItems = [
  {
    id: crypto.randomUUID(),
    type: "lost",
    title: "Қара әмиян",
    category: "accessory",
    district: "almaty",
    date: "2026-02-09",
    contact: "+7 701 111 22 33",
    description: "Алматыда жоғалтып алдым.",
    imageUrl: "",
    latitude: 43.2365,
    longitude: 76.9452,
    createdAt: Date.now() - 300000,
  },
  {
    id: crypto.randomUUID(),
    type: "found",
    title: "Табылған құжат",
    category: "document",
    district: "bostandyk",
    date: "2026-02-08",
    contact: "+7 707 444 88 11",
    description: "Құжат табылды.",
    imageUrl: "",
    latitude: 43.222,
    longitude: 76.8512,
    createdAt: Date.now() - 150000,
  },
  {
    id: crypto.randomUUID(),
    type: "lost",
    title: "Телефон",
    category: "electronics",
    district: "uyezov",
    date: "2026-02-07",
    contact: "+7 777 123 45 67",
    description: "Метрода жоғалттым.",
    imageUrl: "",
    latitude: 43.256,
    longitude: 76.928,
    createdAt: Date.now() - 200000,
  },
  {
    id: crypto.randomUUID(),
    type: "lost",
    title: "Кілттер",
    category: "key",
    district: "medeu",
    date: "2026-02-06",
    contact: "+7 705 987 65 43",
    description: "Дүкенде қалып қойды.",
    imageUrl: "",
    latitude: 43.18,
    longitude: 77.05,
    createdAt: Date.now() - 100000,
  },
  {
    id: crypto.randomUUID(),
    type: "found",
    title: "Әмиян",
    category: "accessory",
    district: "nauryzbay",
    date: "2026-02-05",
    contact: "+7 700 555 12 34",
    description: "Көшеде табылды.",
    imageUrl: "",
    latitude: 43.21,
    longitude: 76.82,
    createdAt: Date.now() - 50000,
  },
];

let currentLang = loadLanguage();
let state = loadItemsFromStorage();
let authToken = loadAuthToken();
let currentUser = loadAuthUser();
const authDom = {};
let authMode = "login";
let mapInstance = null;
let mapMarker = null;
let viewMapInstance = null;
let viewMapMarker = null;
let hotspotMapInstance = null;
let heatLayer = null;
let circleMarkers = [];
let leafletHotspotLayers = [];
let mapTooltip = null;
let hotspotMapInitialized = false;
let hotspotFilterListenersBound = false;
let isLoading = false;
let currentTypeFilter = "all";
let apiAvailable = false;
let googleMapsApiPromise = null;
let hotspotInfoWindow = null;
const COMMENTS_KEY = "qala_tabys_comments_v1";
let comments = [];

const hasFirebaseStorage =
  typeof firebase !== "undefined" &&
  firebaseConfig.apiKey !== "YOUR_API_KEY" &&
  firebaseConfig.projectId !== "YOUR_PROJECT_ID";

const HOTSPOT_DEBUG_PREFIX = "[HotspotMap]";
const HOTSPOT_MOCK_ITEMS = [
  {
    id: "hotspot-mock-1",
    type: "lost",
    title: "Mock backpack near Dostyk Plaza",
    category: "accessory",
    district: "medeu",
    date: "2026-05-01",
    contact: "+7 700 000 00 01",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.2338,
    longitude: 76.9562,
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "hotspot-mock-2",
    type: "lost",
    title: "Mock phone at Abay Avenue",
    category: "electronics",
    district: "almaty",
    date: "2026-05-04",
    contact: "+7 700 000 00 02",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.2451,
    longitude: 76.9285,
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
  {
    id: "hotspot-mock-3",
    type: "found",
    title: "Mock keys at Satpayev",
    category: "key",
    district: "bostandyk",
    date: "2026-05-06",
    contact: "+7 700 000 00 03",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.2187,
    longitude: 76.9103,
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: "hotspot-mock-4",
    type: "lost",
    title: "Mock document near Auezov",
    category: "document",
    district: "uyezov",
    date: "2026-05-09",
    contact: "+7 700 000 00 04",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.2388,
    longitude: 76.8544,
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: "hotspot-mock-5",
    type: "found",
    title: "Mock earbuds in Nauryzbay",
    category: "electronics",
    district: "nauryzbay",
    date: "2026-05-08",
    contact: "+7 700 000 00 05",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.2146,
    longitude: 76.7891,
    createdAt: Date.now() - 6 * 24 * 60 * 60 * 1000,
  },
  {
    id: "hotspot-mock-6",
    type: "lost",
    title: "Mock bag in Turksib",
    category: "clothing",
    district: "turksib",
    date: "2026-05-10",
    contact: "+7 700 000 00 06",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.3292,
    longitude: 76.9548,
    createdAt: Date.now() - 24 * 60 * 60 * 1000,
  },
  {
    id: "hotspot-mock-7",
    type: "lost",
    title: "Mock wallet by Panfilov",
    category: "accessory",
    district: "almaty",
    date: "2026-05-11",
    contact: "+7 700 000 00 07",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.2582,
    longitude: 76.9454,
    createdAt: Date.now() - 18 * 60 * 60 * 1000,
  },
  {
    id: "hotspot-mock-8",
    type: "found",
    title: "Mock watch by Esentai",
    category: "accessory",
    district: "bostandyk",
    date: "2026-05-12",
    contact: "+7 700 000 00 08",
    description: "Mock hotspot seed",
    imageUrl: "",
    latitude: 43.2172,
    longitude: 76.9287,
    createdAt: Date.now() - 12 * 60 * 60 * 1000,
  },
];

let storage = null;
if (hasFirebaseStorage) {
  firebase.initializeApp(firebaseConfig);
  storage = firebase.storage();
}

initTheme();
initLanguage();
initPageNavigation();
initTypeTabs();
initTypeFilters();
initFileDropZone();
initContactMask();
initMapToggle();
initBentoActions();
initScrollTop();
initComments();
initStatementTools();
initAuth();
initMapViewModal();
render();
void initializeItems();

function setLoading(loading) {
  isLoading = loading;
  if (dom.publishBtn) dom.publishBtn.disabled = loading;
  if (dom.publishBtn) dom.publishBtn.textContent = loading ? t("publishing") : t("publishButton");
}

function updateUploadStatus(message = "", isError = false) {
  if (!dom.uploadStatus) return;
  dom.uploadStatus.textContent = message;
  dom.uploadStatus.classList.toggle("upload-error", isError);
}

function initBentoActions() {
  document.querySelectorAll(".bento-card[data-action]").forEach((card) => {
    card.addEventListener("click", () => {
      const action = card.dataset.action;
      const searchInput = document.getElementById("search");

      if (action === "smart-search") {
        setActivePage("home");
        if (searchInput) searchInput.focus();
      }

      if (action === "matching-preview") {
        setActivePage("home");
        const matchPanel = document.getElementById("matchPanel");
        if (matchPanel) matchPanel.classList.remove("hidden");
        if (searchInput) searchInput.focus();
      }

      if (action === "saved-searches") {
        setActivePage("home");
        if (searchInput) searchInput.focus();
      }
    });
  });
}

function getSeedItems() {
  return defaultItems.map(normalizeItem);
}

function loadItemsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const seededItems = getSeedItems();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seededItems));
      return seededItems;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return getSeedItems();
    return parsed.map(normalizeItem);
  } catch {
    return getSeedItems();
  }
}

function saveItems(items = state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

async function requestApi(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (authToken) {
    headers.set("Authorization", `Bearer ${authToken}`);
  }
  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  const contentType = response.headers.get("content-type") || "";
  let payload = null;

  if (contentType.includes("application/json")) {
    payload = await response.json();
  } else {
    payload = await response.text();
  }

  if (!response.ok) {
    const message = typeof payload === "string" ? payload : payload?.error;
    throw new Error(message || t("uploadError"));
  }

  return payload;
}

async function loadItemsFromApi() {
  const items = await requestApi("/items");
  return Array.isArray(items) ? items.map(normalizeItem) : [];
}

async function createItemViaApi(formData) {
  const item = await requestApi("/items", {
    method: "POST",
    body: formData,
  });

  return normalizeItem(item);
}

async function deleteItemViaApi(id) {
  await requestApi(`/items/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

async function setItemResolvedViaApi(id, resolved) {
  const updated = await requestApi(`/items/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resolved }),
  });
  return normalizeItem(updated);
}

// --- Authentication ---

function loadAuthToken() {
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY) || null;
  } catch {
    return null;
  }
}

function loadAuthUser() {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveAuth(token, user) {
  authToken = token;
  currentUser = user;
  try {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  } catch {
    /* storage unavailable — keep in-memory session */
  }
  updateAuthUI();
  render();
}

function clearAuth() {
  authToken = null;
  currentUser = null;
  try {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  } catch {
    /* ignore */
  }
  updateAuthUI();
  render();
}

// A delete button is only shown when the current user owns the item or is admin.
function canDeleteItem(item) {
  if (!currentUser) return false;
  if (currentUser.isAdmin) return true;
  return Boolean(item.userId && item.userId === currentUser.id);
}

function initAuth() {
  authDom.box = document.getElementById("authBox");
  authDom.guest = document.getElementById("authGuest");
  authDom.user = document.getElementById("authUser");
  authDom.userName = document.getElementById("authUserName");
  authDom.adminBadge = document.getElementById("authAdminBadge");
  authDom.signInBtn = document.getElementById("authSignInBtn");
  authDom.registerBtn = document.getElementById("authRegisterBtn");
  authDom.signOutBtn = document.getElementById("authSignOutBtn");
  authDom.modal = document.getElementById("authModal");
  authDom.modalTitle = document.getElementById("authModalTitle");
  authDom.form = document.getElementById("authForm");
  authDom.nameGroup = document.getElementById("authNameGroup");
  authDom.name = document.getElementById("authName");
  authDom.email = document.getElementById("authEmail");
  authDom.password = document.getElementById("authPassword");
  authDom.error = document.getElementById("authError");
  authDom.submitBtn = document.getElementById("authSubmitBtn");
  authDom.switchBtn = document.getElementById("authSwitchBtn");

  if (!authDom.box || !authDom.form || !authDom.modal) return;

  authDom.signInBtn?.addEventListener("click", () => openAuthModal("login"));
  authDom.registerBtn?.addEventListener("click", () => openAuthModal("register"));
  authDom.signOutBtn?.addEventListener("click", handleSignOut);
  authDom.switchBtn?.addEventListener("click", () => {
    setAuthMode(authMode === "login" ? "register" : "login");
  });
  authDom.form.addEventListener("submit", handleAuthSubmit);

  authDom.modal.querySelectorAll("[data-auth-close]").forEach((el) => {
    el.addEventListener("click", closeAuthModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !authDom.modal.classList.contains("hidden")) {
      closeAuthModal();
    }
  });

  updateAuthUI();
  void verifyStoredSession();
}

// Validate a persisted token against the server; drop it if expired/invalid.
async function verifyStoredSession() {
  if (!authToken) return;
  try {
    const { user } = await requestApi("/auth/me");
    currentUser = user;
    try {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    } catch {
      /* ignore */
    }
    updateAuthUI();
    render();
  } catch {
    clearAuth();
  }
}

function setAuthMode(mode) {
  authMode = mode === "register" ? "register" : "login";
  const isRegister = authMode === "register";
  authDom.modalTitle.textContent = t(isRegister ? "authRegisterTitle" : "authLoginTitle");
  authDom.submitBtn.textContent = t(isRegister ? "authSubmitRegister" : "authSubmitLogin");
  authDom.switchBtn.textContent = t(isRegister ? "authToLogin" : "authToRegister");
  authDom.nameGroup.classList.toggle("hidden", !isRegister);
  authDom.password.setAttribute(
    "autocomplete",
    isRegister ? "new-password" : "current-password"
  );
  authDom.error.textContent = "";
}

function openAuthModal(mode) {
  authDom.form.reset();
  setAuthMode(mode);
  authDom.modal.classList.remove("hidden");
  authDom.email.focus();
}

function closeAuthModal() {
  authDom.modal.classList.add("hidden");
}

function updateAuthUI() {
  if (!authDom.box) return;
  const loggedIn = Boolean(currentUser);
  authDom.guest.classList.toggle("hidden", loggedIn);
  authDom.user.classList.toggle("hidden", !loggedIn);
  if (loggedIn) {
    authDom.userName.textContent = currentUser.name || currentUser.email;
    authDom.adminBadge.classList.toggle("hidden", !currentUser.isAdmin);
  }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const email = authDom.email.value.trim();
  const password = authDom.password.value;
  const name = authDom.name.value.trim();
  authDom.error.textContent = "";
  authDom.submitBtn.disabled = true;
  try {
    const isRegister = authMode === "register";
    const path = isRegister ? "/auth/register" : "/auth/login";
    const body = isRegister ? { email, password, name } : { email, password };
    const { token, user } = await requestApi(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    saveAuth(token, user);
    closeAuthModal();
    showToast(t(isRegister ? "authRegistered" : "authSignedIn"), "success");
  } catch (error) {
    authDom.error.textContent = error.message || t("uploadError");
  } finally {
    authDom.submitBtn.disabled = false;
  }
}

function handleSignOut() {
  clearAuth();
  showToast(t("authSignedOut"), "success");
}

async function initializeItems() {
  try {
    const apiItems = await loadItemsFromApi();
    apiAvailable = true;

    if (apiItems.length === 0) {
      const localItems = loadItemsFromStorage().filter(
        (item) => !item.id.startsWith("hotspot-mock") && !item.id.startsWith("default-")
      );
      if (localItems.length > 0) {
        console.log(`${HOTSPOT_DEBUG_PREFIX} migrating ${localItems.length} local items to API`);
        for (const item of localItems) {
          try {
            const fd = buildItemFormData(item, null);
            await requestApi("/items", { method: "POST", body: fd });
          } catch {
            // skip items that fail to migrate
          }
        }
        state = await loadItemsFromApi();
      } else {
        state = [];
      }
    } else {
      state = apiItems;
    }

    console.log(`${HOTSPOT_DEBUG_PREFIX} API /items loaded`, { count: state.length });
    saveItems(state);
  } catch (error) {
    apiAvailable = false;
    state = loadItemsFromStorage();
    console.warn("QalaTabys API is unavailable, using browser storage.", error);
  }

  render();
  syncHotspotView();
}

// ========== STORIES & COMMENTS =========
// Comments system

function loadComments() {
  try {
    const parsed = JSON.parse(localStorage.getItem(COMMENTS_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.map(comment => ({
      id: comment.id || Date.now(),
      text: comment.text || "",
      author: comment.author || t("anonymous"),
      rating: Number.isFinite(Number(comment.rating)) ? Math.max(0, Math.min(5, Number(comment.rating))) : 0,
      date: comment.date || new Date().toISOString()
    }));
  } catch {
    return [];
  }
}

function saveComments() {
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
}

function addComment(text, author, rating) {
  const comment = {
    id: Date.now(),
    text: (text || "").trim(),
    author: (author || "").trim() || t("anonymous"),
    rating: Number.isFinite(Number(rating)) ? Math.max(0, Math.min(5, Number(rating))) : 0,
    date: new Date().toISOString()
  };
  comments.unshift(comment);
  saveComments();
  return comment;
}

function renderComments() {
  const container = document.getElementById("commentsContainer");
  if (!container) return;

  if (comments.length === 0) {
    container.innerHTML = `
      <div class="empty-comments">
        <p>${escapeHTML(t("noComments"))}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = comments.map(comment => {
    const date = new Date(comment.date);
    const locale = currentLang === "ru" ? "ru-RU" : currentLang === "en" ? "en-US" : "kk-KZ";
    const formattedDate = date.toLocaleDateString(locale) + " " + date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
    const stars = "★".repeat(comment.rating) + "☆".repeat(Math.max(0, 5 - comment.rating));
    
    return `
      <div class="comment-card" data-comment-id="${comment.id}">
        <div class="comment-header">
          <span class="comment-author">${escapeHTML(t("authorLabel"))}: ${escapeHTML(comment.author)}</span>
          <span class="comment-date">${formattedDate}</span>
        </div>
        ${comment.rating ? `<div class="comment-rating" aria-label="${escapeHTML(t("ratingLabel"))}: ${comment.rating}/5"><span class="stars">${stars}</span></div>` : ""}
        <p class="comment-content">${escapeHTML(comment.text)}</p>
      </div>
    `;
  }).join("");
}

function initComments() {
  comments = loadComments();
  renderComments();

  // Character counter
  const textInput = document.getElementById("commentText");
  const charCount = document.getElementById("charCount");
  const ratingInput = document.getElementById("rating");
  const stars = Array.from(document.querySelectorAll("#ratingStars .star"));
  if (textInput && charCount) {
    textInput.addEventListener("input", () => {
      charCount.textContent = textInput.value.length;
    });
  }

  function updateRatingStars(value) {
    stars.forEach((star) => {
      const starValue = Number(star.dataset.rating || 0);
      star.classList.toggle("active", starValue <= value);
    });
  }

  stars.forEach((star) => {
    star.addEventListener("click", () => {
      const value = Number(star.dataset.rating || 0);
      if (ratingInput) ratingInput.value = String(value);
      updateRatingStars(value);
    });
  });

  updateRatingStars(Number(ratingInput?.value || 0));

  // Form submission
  const commentForm = document.getElementById("commentForm");
  if (commentForm) {
    commentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const text = document.getElementById("commentText").value;
      const author = document.getElementById("commentName").value;
      const rating = Number(ratingInput?.value || 0);

      if (!text.trim()) {
        showToast(t("commentRequired"), "error");
        return;
      }

      addComment(text, author, rating);
      renderComments();
      commentForm.reset();
      charCount.textContent = "0";
      if (ratingInput) ratingInput.value = "0";
      updateRatingStars(0);
      showToast(t("commentSent"), "success");
    });
  }
}

function initStatementTools() {
  const copyButton = document.getElementById("copyStatementBtn");
  const textarea = document.getElementById("statementTemplate");
  if (!copyButton || !textarea) return;

  copyButton.addEventListener("click", async () => {
    const text = textarea.value.trim();
    if (!text) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        textarea.select();
        document.execCommand("copy");
      }
      showToast(t("statementCopied"), "success");
    } catch {
      textarea.focus();
      textarea.select();
      showToast(t("statementTitle"), "error");
    }
  });
}

function validateImageFile(file) {
  if (!file) return true;
  if (!file.type.startsWith("image/")) {
    showToast(t("imageTypeError"), "error");
    return false;
  }
  if (file.size > 3 * 1024 * 1024) {
    showToast(t("imageSizeError"), "error");
    return false;
  }
  return true;
}

function showImagePreview(file) {
  if (!dom.imagePreview) return;
  if (!file) {
    dom.imagePreview.hidden = true;
    dom.imagePreview.src = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    dom.imagePreview.src = String(reader.result);
    dom.imagePreview.hidden = false;
  };
  reader.readAsDataURL(file);
}

function clearImagePreview() {
  if (!dom.imagePreview) return;
  dom.imagePreview.hidden = true;
  dom.imagePreview.src = "";
}

async function uploadImageToFirebase(file) {
  if (!file) return "";
  if (!storage) {
    throw new Error(t("backendRequiredForImages"));
  }

  const storageRef = storage.ref();
  const imageRef = storageRef.child(`items/${Date.now()}_${file.name}`);

  return new Promise((resolve, reject) => {
    const uploadTask = imageRef.put(file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        updateUploadStatus(`${t("uploading")}: ${progress}%`);
      },
      (error) => {
        updateUploadStatus(t("imageReadError"), true);
        reject(error);
      },
      async () => {
        try {
          const downloadUrl = await uploadTask.snapshot.ref.getDownloadURL();
          updateUploadStatus("");
          resolve(downloadUrl);
        } catch (error) {
          updateUploadStatus(t("imageReadError"), true);
          reject(error);
        }
      }
    );
  });
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(t("imageReadError")));
    reader.readAsDataURL(file);
  });
}

function normalizeItem(item) {
  const derivedType = item.type === "lost" || item.type === "found"
    ? item.type
    : item.found
      ? "found"
      : "lost";

  const createdAtValue = Number(item.createdAt);
  const createdAtTimestamp = Number.isFinite(createdAtValue) && createdAtValue > 0
    ? createdAtValue
    : new Date(item.createdAt).getTime();

  return {
    id: item.id || item._id || crypto.randomUUID(),
    type: derivedType,
    title: item.title || "",
    category: canonicalCategory(item.category),
    district: canonicalDistrict(item.district),
    date: item.date || "",
    contact: item.contact || "",
    description: item.description || "",
    imageUrl: item.imageUrl || "",
    latitude: Number.isFinite(Number(item.latitude)) ? Number(item.latitude) : null,
    longitude: Number.isFinite(Number(item.longitude)) ? Number(item.longitude) : null,
    createdAt: Number.isFinite(createdAtTimestamp) ? createdAtTimestamp : Date.now(),
    userId: item.userId || null,
    resolved: item.resolved ? 1 : 0,
  };
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");
}

function getKeywords(text) {
  const normalized = String(text || "").toLowerCase().normalize("NFKD");
  return [...new Set(
    normalized
      .replace(/[^--\p{L}\p{N}]+/gu, " ")
      .split(/\s+/u)
      .filter((word) => word.length >= 3)
  )];
}

function computeSimilarityScore(item, candidate) {
  const itemKeywords = getKeywords(`${item.title} ${item.description}`);
  const candidateKeywords = getKeywords(`${candidate.title} ${candidate.description}`);
  if (!itemKeywords.length || !candidateKeywords.length) return 0;

  const matchedKeywords = candidateKeywords.filter((keyword) => itemKeywords.includes(keyword));
  const titleKeywords = getKeywords(item.title);
  const titleMatchCount = getKeywords(candidate.title).filter((keyword) => titleKeywords.includes(keyword)).length;

  const keywordScore = matchedKeywords.length / Math.max(itemKeywords.length, 1);
  const titleScore = titleMatchCount / Math.max(titleKeywords.length, 1);
  const categoryScore = item.category === candidate.category ? 1 : 0;
  const typeScore = item.type !== candidate.type ? 1 : 0;

  const rawScore = keywordScore * 0.55 + titleScore * 0.25 + categoryScore * 0.15 + typeScore * 0.05;
  return Math.round(rawScore * 100);
}

function highlightText(text, keywords) {
  const escapedText = escapeHTML(text);
  if (!keywords.length) return escapedText;

  const regex = new RegExp(`\\b(${keywords.map(escapeRegExp).join("|")})\\b`, "gi");
  return escapedText.replace(regex, "<mark>$1</mark>");
}

function findSimilarItems(item, items) {
  const candidates = items
    .filter((candidate) => candidate.id !== item.id && candidate.type !== item.type)
    .map((candidate) => ({
      ...candidate,
      score: computeSimilarityScore(item, candidate),
    }))
    .filter((candidate) => candidate.score >= 18)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return candidates;
}

function showMatchResults(item, matches) {
  if (!dom.matchPanel || !dom.matchList) return;

  if (!matches.length) {
    dom.matchPanel.classList.add("hidden");
    dom.matchList.innerHTML = "";
    return;
  }

  dom.matchPanel.classList.remove("hidden");
  const keywords = getKeywords(`${item.title} ${item.description}`);

  dom.matchList.innerHTML = matches
    .map((match) => {
      const title = highlightText(match.title, keywords);
      const description = highlightText(match.description || t("noDescription"), keywords);
      const categoryLabel = getCategoryLabel(match.category);
      const typeLabel = match.type === "found" ? t("foundItem") : t("lostItem");

      return `
        <article class="match-item type-${match.type}">
          <div class="match-meta">
            <span class="match-score">${match.score}%</span>
            <span>${escapeHTML(typeLabel)}</span>
            <span>${escapeHTML(categoryLabel)}</span>
          </div>
          <h4>${title}</h4>
          <p>${description}</p>
        </article>
      `;
    })
    .join("");
}

function canonicalCategory(value) {
  const key = mapValueToKey(value, CATEGORY_LABELS);
  return CATEGORY_KEYS.includes(key) ? key : "other";
}

function canonicalDistrict(value) {
  const key = mapValueToKey(value, DISTRICT_LABELS);
  return DISTRICT_KEYS.includes(key) ? key : "almaty";
}

function mapValueToKey(value, labelMap) {
  if (!value) return "";

  const normalized = String(value).trim();
  const lowerValue = normalized.toLowerCase();

  for (const lang of SUPPORTED_LANGS) {
    const labels = labelMap[lang];
    for (const key of Object.keys(labels)) {
      if (labels[key].toLowerCase() === lowerValue) {
        return key;
      }
    }
  }

  if (Object.keys(labelMap.kk).includes(lowerValue)) return lowerValue;
  if (Object.keys(labelMap.ru).includes(lowerValue)) return lowerValue;
  if (Object.keys(labelMap.en).includes(lowerValue)) return lowerValue;

  return lowerValue;
}

function loadLanguage() {
  const saved = localStorage.getItem(LANG_KEY);
  return SUPPORTED_LANGS.includes(saved) ? saved : DEFAULT_LANG;
}

function saveLanguage(lang) {
  localStorage.setItem(LANG_KEY, lang);
}

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS[DEFAULT_LANG][key] || "";
}

function getCategoryLabel(key) {
  return CATEGORY_LABELS[currentLang][key] || key;
}

function getDistrictLabel(key) {
  return DISTRICT_LABELS[currentLang][key] || key;
}

function updateSelectOptions(select, keys, placeholderText, labelFn) {
  const currentValue = select.value;
  select.innerHTML =
    `<option value="">${escapeHTML(placeholderText)}</option>` +
    keys
      .map((key) => `<option value="${escapeHTML(key)}">${escapeHTML(labelFn(key))}</option>`)
      .join("");
  select.value = keys.includes(currentValue) ? currentValue : "";
}

function initLanguage() {
  dom.languageSelect.value = currentLang;
  dom.languageSelect.addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });
  translateUI();
}

function hasConfiguredGoogleMapsKey() {
  return GOOGLE_MAPS_API_KEY && GOOGLE_MAPS_API_KEY !== GOOGLE_PLACEHOLDER_KEY;
}

function getActiveMapProvider() {
  if (MAP_PROVIDER_PREFERENCE === "google" && hasConfiguredGoogleMapsKey()) return "google";
  if (hasConfiguredGoogleMapsKey()) return "google";
  return "leaflet";
}

function isGoogleMapReady() {
  return typeof google !== "undefined" && !!google.maps;
}

function isGoogleMapInstance(instance) {
  return isGoogleMapReady() && instance && typeof instance.getCenter === "function" && typeof instance.setCenter === "function";
}

function isLeafletMapInstance(instance) {
  return !!instance && typeof instance.invalidateSize === "function" && typeof instance.addLayer === "function";
}

function getGoogleMapOptions(overrides = {}) {
  const isDarkTheme = document.body.classList.contains("dark-mode");
  return {
    center: { lat: ALMATY_COORDS.lat, lng: ALMATY_COORDS.lng },
    zoom: 12,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    clickableIcons: false,
    styles: isDarkTheme ? GOOGLE_DARK_MAP_STYLES : [],
    ...overrides,
  };
}

async function loadGoogleMapsApi() {
  if (!hasConfiguredGoogleMapsKey()) {
    throw new Error("Google Maps API key is missing.");
  }

  if (isGoogleMapReady()) {
    return google.maps;
  }

  if (googleMapsApiPromise) {
    return googleMapsApiPromise;
  }

  googleMapsApiPromise = new Promise((resolve, reject) => {
    const existingScript = document.getElementById("googleMapsApiScript");
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(google.maps), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("Google Maps script failed to load.")), { once: true });
      return;
    }

    const callbackName = "__qalaTabysGoogleMapsReady";
    window[callbackName] = () => {
      resolve(google.maps);
      delete window[callbackName];
    };

    const script = document.createElement("script");
    script.id = "googleMapsApiScript";
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error("Google Maps script failed to load."));
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&v=weekly&loading=async&callback=${callbackName}`;
    document.head.appendChild(script);
  });

  return googleMapsApiPromise;
}

function triggerMapResize(instance) {
  if (!instance) return;

  if (isLeafletMapInstance(instance)) {
    instance.invalidateSize();
    return;
  }

  if (isGoogleMapInstance(instance)) {
    const center = instance.getCenter();
    google.maps.event.trigger(instance, "resize");
    if (center) instance.setCenter(center);
  }
}

async function waitForElementSize(element, attempts = 8) {
  for (let index = 0; index < attempts; index += 1) {
    if (element && element.clientWidth > 0 && element.clientHeight > 0) {
      return true;
    }
    await new Promise((resolve) => window.requestAnimationFrame(resolve));
  }
  return !!element && element.clientWidth > 0 && element.clientHeight > 0;
}

function applyProviderMapTheme() {
  if (!isGoogleMapReady()) return;

  const styles = document.body.classList.contains("dark-mode") ? GOOGLE_DARK_MAP_STYLES : [];
  if (isGoogleMapInstance(mapInstance)) {
    mapInstance.setOptions({ styles });
  }
  if (isGoogleMapInstance(hotspotMapInstance)) {
    hotspotMapInstance.setOptions({ styles });
  }
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) {
    lang = DEFAULT_LANG;
  }

  currentLang = lang;
  saveLanguage(lang);
  translateUI();
  renderComments();
  if (hotspotMapInstance) {
    updateHotspotMap();
  }
  render();
}

function buildItemPayload() {
  return {
    type: dom.itemType.value === "found" ? "found" : "lost",
    title: dom.title.value.trim(),
    category: dom.category.value,
    district: dom.district.value,
    date: dom.date.value,
    contact: dom.contact.value.trim(),
    description: dom.description.value.trim(),
    latitude: Number(dom.latitude.value),
    longitude: Number(dom.longitude.value),
  };
}

function buildItemFormData(payload, file) {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    formData.append(key, String(value));
  });

  if (file) {
    formData.append("image", file);
  }

  return formData;
}

function resetItemForm() {
  dom.form.reset();
  dom.fileName.textContent = t("noFileChosen");
  dom.selectedLocation.textContent = t("noLocationSelected");
  setFormType("lost");
  clearSelectedPoint();
  clearImagePreview();
  updateUploadStatus("");
}

function translateUI() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key) element.textContent = t(key);
  });

  const statementTemplate = document.getElementById("statementTemplate");
  if (statementTemplate) {
    statementTemplate.value = t("statementTemplate");
  }

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (key) element.placeholder = t(key);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (key) element.setAttribute("aria-label", t(key));
  });

  // Handle option elements
  document.querySelectorAll("option[data-i18n]").forEach((option) => {
    const key = option.dataset.i18n;
    if (key) option.textContent = t(key);
  });

  dom.languageSelect.value = currentLang;
  dom.themeToggle.setAttribute("aria-label", t("themeLabel"));
  dom.scrollTopBtn.setAttribute("aria-label", t("scrollTopAria"));
  dom.search.placeholder = t("searchPlaceholder");
  dom.fileName.textContent = dom.image.files?.[0] ? dom.image.files[0].name : t("noFileChosen");
  dom.selectedLocation.textContent = dom.latitude.value && dom.longitude.value
    ? `${t("selectedPoint")}: ${dom.latitude.value}, ${dom.longitude.value}`
    : t("noLocationSelected");

  updateSelectOptions(dom.category, CATEGORY_KEYS, t("selectChoose"), getCategoryLabel);
  updateSelectOptions(dom.district, DISTRICT_KEYS, t("selectChoose"), getDistrictLabel);
}

function setActivePage(pageId) {
  dom.pages.forEach((page) => {
    page.classList.toggle("active", page.id === `page-${pageId}`);
  });
  dom.pageLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.page === pageId);
  });

  // Initialize hotspot map on first visit
  if (pageId === "hotspot" && !hotspotMapInitialized) {
    setTimeout(() => {
      void initHotspotMap();
    }, 200);
  } else if (pageId === "hotspot" && hotspotMapInstance) {
    setTimeout(() => {
      triggerMapResize(hotspotMapInstance);
      refreshHotspotView();
    }, 200);
  }
}

function initPageNavigation() {
  dom.pageLinks.forEach((button) => {
    button.addEventListener("click", () => {
      const pageId = button.dataset.page;
      setActivePage(pageId);
      window.location.hash = pageId;
    });
  });

  const savedPage = window.location.hash.replace("#", "") || "home";
  const validPage = dom.pages.some((page) => page.id === `page-${savedPage}`) ? savedPage : "home";
  setActivePage(validPage);
}

function getFilteredHotspots() {
  const timeWindow = Number(dom.hotspotTimeFilter.value);
  const category = dom.hotspotCategoryFilter.value;
  const type = dom.hotspotTypeFilter.value;
  const now = Date.now();
  const cutoffTime = timeWindow === 0 ? 0 : now - (timeWindow * 24 * 60 * 60 * 1000);

  const filtered = state.filter((item) => {
    if (timeWindow !== 0 && item.createdAt < cutoffTime) return false;
    if (category && item.category !== category) return false;
    if (type && item.type !== type) return false;
    return true;
  });

  const hotspots = {};
  filtered.forEach((item) => {
    const district = item.district || "unknown";
    if (!hotspots[district]) {
      hotspots[district] = { count: 0, items: [], lost: 0, found: 0, lat: item.latitude || 0, lng: item.longitude || 0 };
    }
    hotspots[district].count++;
    hotspots[district].items.push(item);
    if (item.type === "lost") hotspots[district].lost++;
    else hotspots[district].found++;
  });

  return Object.entries(hotspots)
    .map(([district, data]) => ({ district, ...data }))
    .sort((a, b) => b.count - a.count);
}

function getFilteredHotspotsKK() {
  const timeWindow = Number(dom.hotspotTimeFilterKK.value);
  const category = dom.hotspotCategoryFilterKK.value;
  const type = dom.hotspotTypeFilterKK.value;
  const now = Date.now();
  const cutoffTime = timeWindow === 0 ? 0 : now - (timeWindow * 24 * 60 * 60 * 1000);

  const filtered = state.filter((item) => {
    if (timeWindow !== 0 && item.createdAt < cutoffTime) return false;
    if (category && item.category !== category) return false;
    if (type && item.type !== type) return false;
    return true;
  });

  const hotspots = {};
  filtered.forEach((item) => {
    const district = item.district || "unknown";
    if (!hotspots[district]) {
      hotspots[district] = { count: 0, items: [], lost: 0, found: 0, lat: item.latitude || 0, lng: item.longitude || 0 };
    }
    hotspots[district].count++;
    hotspots[district].items.push(item);
    if (item.type === "lost") hotspots[district].lost++;
    else hotspots[district].found++;
  });

  return Object.entries(hotspots)
    .map(([district, data]) => ({ district, ...data }))
    .sort((a, b) => b.count - a.count);
}

function getFilteredHotspotsRU() {
  const timeWindow = Number(dom.hotspotTimeFilterRU.value);
  const category = dom.hotspotCategoryFilterRU.value;
  const type = dom.hotspotTypeFilterRU.value;
  const now = Date.now();
  const cutoffTime = timeWindow === 0 ? 0 : now - (timeWindow * 24 * 60 * 60 * 1000);

  const filtered = state.filter((item) => {
    if (timeWindow !== 0 && item.createdAt < cutoffTime) return false;
    if (category && item.category !== category) return false;
    if (type && item.type !== type) return false;
    return true;
  });

  const hotspots = {};
  filtered.forEach((item) => {
    const district = item.district || "unknown";
    if (!hotspots[district]) {
      hotspots[district] = { count: 0, items: [], lost: 0, found: 0, lat: item.latitude || 0, lng: item.longitude || 0 };
    }
    hotspots[district].count++;
    hotspots[district].items.push(item);
    if (item.type === "lost") hotspots[district].lost++;
    else hotspots[district].found++;
  });

  return Object.entries(hotspots)
    .map(([district, data]) => ({ district, ...data }))
    .sort((a, b) => b.count - a.count);
}

function getFilteredHotspotsEN() {
  const timeWindow = Number(dom.hotspotTimeFilterEN.value);
  const category = dom.hotspotCategoryFilterEN.value;
  const type = dom.hotspotTypeFilterEN.value;
  const now = Date.now();
  const cutoffTime = timeWindow === 0 ? 0 : now - (timeWindow * 24 * 60 * 60 * 1000);

  const filtered = state.filter((item) => {
    if (timeWindow !== 0 && item.createdAt < cutoffTime) return false;
    if (category && item.category !== category) return false;
    if (type && item.type !== type) return false;
    return true;
  });

  const hotspots = {};
  filtered.forEach((item) => {
    const district = item.district || "unknown";
    if (!hotspots[district]) {
      hotspots[district] = { count: 0, items: [], lost: 0, found: 0, lat: item.latitude || 0, lng: item.longitude || 0 };
    }
    hotspots[district].count++;
    hotspots[district].items.push(item);
    if (item.type === "lost") hotspots[district].lost++;
    else hotspots[district].found++;
  });

  return Object.entries(hotspots)
    .map(([district, data]) => ({ district, ...data }))
    .sort((a, b) => b.count - a.count);
}

function getDistrictPosition(district) {
  // Create a simple hash for consistent positioning
  let hash = 0;
  for (let i = 0; i < district.length; i++) {
    hash = ((hash << 5) - hash) + district.charCodeAt(i);
    hash = hash & hash; // Convert to 32-bit integer
  }
  
  // Convert hash to position between 15% and 85%
  const offsetX = 15 + (Math.abs(hash) % 70);
  const offsetY = 15 + (Math.abs(hash >>> 8) % 70);
  
  return { offsetX, offsetY };
}

function getRiskLevel(count) {
  if (count >= 5) return "high";
  if (count >= 3) return "medium";
  return "low";
}

function renderHotspots() {
  if (!dom.hotspotMap || !dom.hotspotList) return;

  const hotspots = getFilteredHotspots();
  const maxCount = Math.max(...hotspots.map((h) => h.count), 1);

  dom.hotspotMap.innerHTML = hotspots
    .map((hotspot) => {
      const scale = 30 + (hotspot.count / maxCount) * 150;
      const riskLevel = getRiskLevel(hotspot.count);
      const { offsetX, offsetY } = getDistrictPosition(hotspot.district);

      return `
        <div 
          class="hotspot-heat-zone ${riskLevel}" 
          style="width: ${scale}px; height: ${scale}px; left: ${offsetX}%; top: ${offsetY}%; transform: translate(-50%, -50%);"
          title="${hotspot.district}: ${hotspot.count} items"
        >
          <div class="hotspot-zone-label">${hotspot.count}</div>
        </div>
      `;
    })
    .join("");

  dom.hotspotList.innerHTML = hotspots
    .map((hotspot) => {
      const riskLevel = getRiskLevel(hotspot.count);
      const label = DISTRICT_LABELS[currentLang][hotspot.district] || hotspot.district;

      return `
        <div class="hotspot-item">
          <div class="hotspot-item-info">
            <h4>${escapeHTML(label)}</h4>
            <p>${escapeHTML(hotspot.lost)} lost · ${escapeHTML(hotspot.found)} found</p>
          </div>
          <div class="hotspot-item-stats">
            <div class="hotspot-count">${hotspot.count}</div>
            <div class="hotspot-risk-level ${riskLevel}">
              ${riskLevel === "high" ? "High" : riskLevel === "medium" ? "Medium" : "Low"}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderHotspotsKK() {
  if (!dom.hotspotMapKK || !dom.hotspotListKK) return;

  const hotspots = getFilteredHotspotsKK();
  const maxCount = Math.max(...hotspots.map((h) => h.count), 1);

  dom.hotspotMapKK.innerHTML = hotspots
    .map((hotspot) => {
      const scale = 30 + (hotspot.count / maxCount) * 150;
      const riskLevel = getRiskLevel(hotspot.count);
      const { offsetX, offsetY } = getDistrictPosition(hotspot.district);

      return `
        <div 
          class="hotspot-heat-zone ${riskLevel}" 
          style="width: ${scale}px; height: ${scale}px; left: ${offsetX}%; top: ${offsetY}%; transform: translate(-50%, -50%);"
          title="${hotspot.district}: ${hotspot.count} items"
        >
          <div class="hotspot-zone-label">${hotspot.count}</div>
        </div>
      `;
    })
    .join("");

  dom.hotspotListKK.innerHTML = hotspots
    .map((hotspot) => {
      const riskLevel = getRiskLevel(hotspot.count);
      const label = DISTRICT_LABELS.kk[hotspot.district] || hotspot.district;

      return `
        <div class="hotspot-item">
          <div class="hotspot-item-info">
            <h4>${escapeHTML(label)}</h4>
            <p>${escapeHTML(hotspot.lost)} жоғалған · ${escapeHTML(hotspot.found)} табылған</p>
          </div>
          <div class="hotspot-item-stats">
            <div class="hotspot-count">${hotspot.count}</div>
            <div class="hotspot-risk-level ${riskLevel}">
              ${riskLevel === "high" ? "Жоғары" : riskLevel === "medium" ? "Орташа" : "Төмен"}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderHotspotsRU() {
  if (!dom.hotspotMapRU || !dom.hotspotListRU) return;

  const hotspots = getFilteredHotspotsRU();
  const maxCount = Math.max(...hotspots.map((h) => h.count), 1);

  dom.hotspotMapRU.innerHTML = hotspots
    .map((hotspot) => {
      const scale = 30 + (hotspot.count / maxCount) * 150;
      const riskLevel = getRiskLevel(hotspot.count);
      const { offsetX, offsetY } = getDistrictPosition(hotspot.district);

      return `
        <div 
          class="hotspot-heat-zone ${riskLevel}" 
          style="width: ${scale}px; height: ${scale}px; left: ${offsetX}%; top: ${offsetY}%; transform: translate(-50%, -50%);"
          title="${hotspot.district}: ${hotspot.count} items"
        >
          <div class="hotspot-zone-label">${hotspot.count}</div>
        </div>
      `;
    })
    .join("");

  dom.hotspotListRU.innerHTML = hotspots
    .map((hotspot) => {
      const riskLevel = getRiskLevel(hotspot.count);
      const label = DISTRICT_LABELS.ru[hotspot.district] || hotspot.district;

      return `
        <div class="hotspot-item">
          <div class="hotspot-item-info">
            <h4>${escapeHTML(label)}</h4>
            <p>${escapeHTML(hotspot.lost)} потерянных · ${escapeHTML(hotspot.found)} найденных</p>
          </div>
          <div class="hotspot-item-stats">
            <div class="hotspot-count">${hotspot.count}</div>
            <div class="hotspot-risk-level ${riskLevel}">
              ${riskLevel === "high" ? "Высокий" : riskLevel === "medium" ? "Средний" : "Низкий"}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderHotspotsEN() {
  if (!dom.hotspotMapEN || !dom.hotspotListEN) return;

  const hotspots = getFilteredHotspotsEN();
  const maxCount = Math.max(...hotspots.map((h) => h.count), 1);

  dom.hotspotMapEN.innerHTML = hotspots
    .map((hotspot) => {
      const scale = 30 + (hotspot.count / maxCount) * 150;
      const riskLevel = getRiskLevel(hotspot.count);
      const { offsetX, offsetY } = getDistrictPosition(hotspot.district);

      return `
        <div 
          class="hotspot-heat-zone ${riskLevel}" 
          style="width: ${scale}px; height: ${scale}px; left: ${offsetX}%; top: ${offsetY}%; transform: translate(-50%, -50%);"
          title="${hotspot.district}: ${hotspot.count} items"
        >
          <div class="hotspot-zone-label">${hotspot.count}</div>
        </div>
      `;
    })
    .join("");

  dom.hotspotListEN.innerHTML = hotspots
    .map((hotspot) => {
      const riskLevel = getRiskLevel(hotspot.count);
      const label = DISTRICT_LABELS.en[hotspot.district] || hotspot.district;

      return `
        <div class="hotspot-item">
          <div class="hotspot-item-info">
            <h4>${escapeHTML(label)}</h4>
            <p>${escapeHTML(hotspot.lost)} lost · ${escapeHTML(hotspot.found)} found</p>
          </div>
          <div class="hotspot-item-stats">
            <div class="hotspot-count">${hotspot.count}</div>
            <div class="hotspot-risk-level ${riskLevel}">
              ${riskLevel === "high" ? "High" : riskLevel === "medium" ? "Medium" : "Low"}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}


async function initHotspotMap() {
  if (!dom.hotspotTimeFilter || !dom.hotspotCategoryFilter || !dom.hotspotTypeFilter || !dom.immersiveMap || !dom.hotspotLeafletMap) {
    hotspotMapInitialized = false;
    return;
  }

  const containerWidth = dom.immersiveMap.clientWidth;
  const containerHeight = dom.immersiveMap.clientHeight;
  const provider = getActiveMapProvider();
  console.log(`${HOTSPOT_DEBUG_PREFIX} init requested`, {
    containerWidth,
    containerHeight,
    pageVisible: document.getElementById("page-hotspot")?.classList.contains("active") || false,
    hasLeaflet: typeof L !== "undefined",
    provider,
  });

  mapTooltip = document.getElementById("mapTooltip");
  bindHotspotFilterListeners();
  bindHotspotResizeListener();
  updateHotspotOverlayAndInsights();
  clearHotspotAuxiliaryLayers();

  if (provider !== "google") {
    try {
      await initLeafletHotspotMap();
      hotspotMapInitialized = true;
    } catch (error) {
      console.error(`${HOTSPOT_DEBUG_PREFIX} Leaflet hotspot init failed`, error);
      hotspotMapInitialized = false;
      showHotspotMapMessage(error.message || t("mapLoadError"));
    }
    return;
  }

  try {
    await initGoogleHotspotMap();
    hotspotMapInitialized = true;
  } catch (error) {
    console.error(`${HOTSPOT_DEBUG_PREFIX} Google hotspot init failed`, error);
    hotspotMapInitialized = false;
    hotspotMapInstance = null;
    hotspotInfoWindow = null;
    if (dom.hotspotLeafletMap) {
      dom.hotspotLeafletMap.innerHTML = "";
    }
    showHotspotMapMessage(error.message || t("mapLoadError"));
  }
}

async function initLeafletHotspotMap() {
  if (hotspotMapInstance && isLeafletMapInstance(hotspotMapInstance)) {
    triggerMapResize(hotspotMapInstance);
    updateHotspotMap();
    return;
  }

  await new Promise((resolve) => setTimeout(resolve, 250));

  const el = dom.hotspotLeafletMap;
  el.innerHTML = "";
  const parentH = dom.immersiveMap ? dom.immersiveMap.clientHeight : 0;
  el.style.height = (parentH > 100 ? parentH : 500) + "px";
  el.style.width = "100%";

  console.log(`${HOTSPOT_DEBUG_PREFIX} container size`, el.clientWidth, el.clientHeight);

  hotspotMapInstance = L.map(el).setView([ALMATY_COORDS.lat, ALMATY_COORDS.lng], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(hotspotMapInstance);

  console.log(`${HOTSPOT_DEBUG_PREFIX} Leaflet hotspot map initialized`);

  setTimeout(() => {
    hotspotMapInstance.invalidateSize();
    updateHotspotMap();
  }, 300);

  setTimeout(() => hotspotMapInstance.invalidateSize(), 800);
}

async function initGoogleHotspotMap() {
  await loadGoogleMapsApi();
  await google.maps.importLibrary("maps");
  await google.maps.importLibrary("marker");
  await waitForElementSize(dom.hotspotLeafletMap);

  if (hotspotMapInstance && isGoogleMapInstance(hotspotMapInstance)) {
    triggerMapResize(hotspotMapInstance);
    updateHotspotMap();
    return;
  }

  hotspotMapInstance = new google.maps.Map(
    dom.hotspotLeafletMap,
    getGoogleMapOptions({
      center: { lat: ALMATY_COORDS.lat, lng: ALMATY_COORDS.lng },
      zoom: 12,
    })
  );
  hotspotInfoWindow = new google.maps.InfoWindow();
  console.log(`${HOTSPOT_DEBUG_PREFIX} Google hotspot map initialized`);
  setTimeout(() => triggerMapResize(hotspotMapInstance), 120);
  updateHotspotMap();
}

function bindHotspotFilterListeners() {
  if (hotspotFilterListenersBound) return;
  dom.hotspotTimeFilter.addEventListener("change", refreshHotspotView);
  dom.hotspotCategoryFilter.addEventListener("change", refreshHotspotView);
  dom.hotspotTypeFilter.addEventListener("change", refreshHotspotView);
  hotspotFilterListenersBound = true;
}

function refreshHotspotView() {
  updateHotspotOverlayAndInsights();
  updateHotspotMap();
}

function updateHotspotMap() {
  if (isGoogleMapInstance(hotspotMapInstance)) {
    updateGoogleHotspotMap();
  } else if (isLeafletMapInstance(hotspotMapInstance)) {
    updateLeafletHotspotMap();
  }
}

function buildHotspotPopupHtml(group) {
  const districtLabel = escapeHTML(getDistrictLabel(group.district));

  const categoryCounts = {};
  (group.items || []).forEach((item) => {
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
  });
  const topCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat, cnt]) => `${CATEGORY_EMOJI[cat] || "📦"} ${escapeHTML(getCategoryLabel(cat))} — ${cnt}`)
    .join("<br>");

  const recentItems = (group.items || [])
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5)
    .map((item) => {
      const icon = item.type === "lost" ? "🔴" : "🟢";
      return `<div style="margin:3px 0;font-size:12px">${icon} ${escapeHTML(item.title)}</div>`;
    })
    .join("");

  return `
    <div style="font-family:sans-serif;line-height:1.5">
      <div style="font-weight:700;font-size:14px;margin-bottom:6px">${districtLabel}</div>
      <div style="margin-bottom:6px;font-size:13px">
        📊 Всего: <b>${group.count}</b> &nbsp;
        🔴 ${group.lost} &nbsp;
        🟢 ${group.found}
      </div>
      ${topCategories ? `<div style="margin-bottom:6px;font-size:12px;color:#555">${topCategories}</div>` : ""}
      ${recentItems ? `<hr style="margin:6px 0;border:none;border-top:1px solid #ddd"><div>${recentItems}</div>` : ""}
    </div>`;
}

// Quick hover label for a single item marker: icon + title + type.
function buildHotspotItemTooltip(item) {
  const icon = item.type === "lost" ? "🔴" : "🟢";
  const typeLabel = item.type === "found" ? t("foundItem") : t("lostItem");
  return `${icon} <b>${escapeHTML(item.title)}</b><br><span style="font-size:11px;color:#666">${escapeHTML(typeLabel)}</span>`;
}

// Click popup with the full details of one listing.
function buildHotspotItemPopupHtml(item) {
  const icon = item.type === "lost" ? "🔴" : "🟢";
  const typeLabel = item.type === "found" ? t("foundItem") : t("lostItem");
  const rows = [
    [t("labelCategory"), getCategoryLabel(item.category)],
    [t("labelDistrict"), `${getDistrictLabel(item.district)} ${t("districtSuffix")}`],
    [t("labelDate"), item.date],
  ]
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<div style="font-size:12px;margin:2px 0"><span style="color:#777">${escapeHTML(label)}:</span> ${escapeHTML(value)}</div>`
    )
    .join("");

  return `
    <div style="font-family:sans-serif;line-height:1.5;min-width:180px">
      <div style="font-weight:700;font-size:14px;margin-bottom:4px">${icon} ${escapeHTML(item.title)}</div>
      <div style="font-size:12px;color:#555;margin-bottom:6px">${escapeHTML(typeLabel)}</div>
      ${rows}
    </div>`;
}

// District counts shown on hover over the zone / count badge.
function buildHotspotZoneTooltip(group) {
  const districtLabel = escapeHTML(getDistrictLabel(group.district));
  return `<b>${districtLabel} ${escapeHTML(t("districtSuffix"))}</b><br>${escapeHTML(t("total"))}: ${group.count} · 🔴 ${group.lost} · 🟢 ${group.found}`;
}

function updateLeafletHotspotMap() {
  leafletHotspotLayers.forEach((layer) => layer.remove());
  leafletHotspotLayers = [];

  const filtered = getHotspotFilteredItems();
  const groups = buildHotspotGroups(filtered);
  updateHotspotOverlayAndInsights(filtered, groups);

  if (!groups.length) return;

  const maxCount = Math.max(...groups.map((g) => g.count), 1);
  const groupByDistrict = Object.fromEntries(groups.map((g) => [g.district, g]));
  const points = buildHotspotDisplayPoints(filtered, groupByDistrict);
  const bounds = [];

  // Zone circles for the busiest districts (visual emphasis), with hover counts.
  groups.slice(0, 3).forEach((group) => {
    const color = getHotspotColor(getRiskLevel(group.count));
    const radius = 300 + group.count * 100;
    const zone = L.circle([group.lat, group.lng], {
      radius,
      color,
      fillColor: color,
      fillOpacity: 0.14,
      weight: 2,
      opacity: 0.72,
    }).addTo(hotspotMapInstance);
    zone.bindTooltip(buildHotspotZoneTooltip(group), { sticky: true });
    leafletHotspotLayers.push(zone);
  });

  // One marker per listing: hover shows a quick label, click shows full details.
  points.forEach((point) => {
    const group = groupByDistrict[point.district] || { count: 1 };
    const color = getHotspotColor(getRiskLevel(group.count));
    const radius = 6 + Math.round((group.count / maxCount) * 4);
    const marker = L.circleMarker([point.lat, point.lng], {
      radius,
      color: "#ffffff",
      weight: 2,
      fillColor: color,
      fillOpacity: 0.95,
    });
    if (point.item) {
      marker.bindTooltip(buildHotspotItemTooltip(point.item), { direction: "top", offset: [0, -2] });
      marker.bindPopup(buildHotspotItemPopupHtml(point.item), { maxWidth: 260, minWidth: 180 });
    }
    marker.addTo(hotspotMapInstance);
    leafletHotspotLayers.push(marker);
    bounds.push([point.lat, point.lng]);
  });

  // A numbered count badge at each district centre (hover shows the breakdown).
  groups.forEach((group) => {
    const color = getHotspotColor(getRiskLevel(group.count));
    const badge = L.marker([group.lat, group.lng], {
      icon: L.divIcon({
        className: "hotspot-count-badge-wrap",
        html: `<span class="hotspot-count-badge" style="background:${color}">${group.count}</span>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      }),
      zIndexOffset: 1000,
    });
    badge.bindTooltip(buildHotspotZoneTooltip(group), { direction: "top", offset: [0, -12] });
    badge.addTo(hotspotMapInstance);
    leafletHotspotLayers.push(badge);
    bounds.push([group.lat, group.lng]);
  });

  if (bounds.length > 1) {
    hotspotMapInstance.fitBounds(bounds, { padding: [48, 48] });
  } else if (bounds[0]) {
    hotspotMapInstance.setView(bounds[0], 13);
  }
}

function updateGoogleHotspotMap() {
  if (!isGoogleMapInstance(hotspotMapInstance)) return;
  clearHotspotAuxiliaryLayers();

  circleMarkers.forEach((overlay) => {
    if (overlay && typeof overlay.setMap === "function") {
      overlay.setMap(null);
    }
  });
  circleMarkers = [];

  if (heatLayer && typeof heatLayer.setMap === "function") {
    heatLayer.setMap(null);
    heatLayer = null;
  }

  const filtered = getHotspotFilteredItems();
  const groups = buildHotspotGroups(filtered);
  updateHotspotOverlayAndInsights(filtered, groups);
  const maxCount = Math.max(...groups.map((group) => group.count), 1);
  const groupByDistrict = Object.fromEntries(groups.map((group) => [group.district, group]));
  const points = buildHotspotDisplayPoints(filtered, groupByDistrict);

  console.log(`${HOTSPOT_DEBUG_PREFIX} rendering with Google Maps`, {
    filteredCount: filtered.length,
    groupCount: groups.length,
    pointsCount: points.length,
    usingMockData: isUsingHotspotMockData(),
  });

  points.forEach((point) => {
    const group = groupByDistrict[point.district] || { count: 1 };
    const intensity = getRiskLevel(group.count);
    const color = getHotspotColor(intensity);
    const marker = new google.maps.Marker({
      position: { lat: point.lat, lng: point.lng },
      map: hotspotMapInstance,
      title: `${getDistrictLabel(point.district)}: ${group.count}`,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 6 + Math.round((group.count / maxCount) * 4),
        fillColor: color,
        fillOpacity: 0.95,
        strokeColor: "#ffffff",
        strokeWeight: 2,
      },
    });

    marker.addListener("mouseover", () => {
      if (!hotspotInfoWindow) return;
      hotspotInfoWindow.setContent(
        `<strong>${escapeHTML(getDistrictLabel(point.district))}</strong><br>${escapeHTML(t("hotspotPostsCount").replace("{{count}}", group.count))}`
      );
      hotspotInfoWindow.open({
        anchor: marker,
        map: hotspotMapInstance,
        shouldFocus: false,
      });
    });

    marker.addListener("mouseout", () => {
      hotspotInfoWindow?.close();
    });

    circleMarkers.push(marker);
  });

  groups.slice(0, 3).forEach((group) => {
    const intensity = getRiskLevel(group.count);
    const color = getHotspotColor(intensity);
    const zone = new google.maps.Circle({
      map: hotspotMapInstance,
      center: { lat: group.lat, lng: group.lng },
      radius: 260 + (group.count * 95),
      strokeColor: color,
      strokeOpacity: 0.72,
      strokeWeight: 2,
      fillColor: color,
      fillOpacity: 0.14,
    });
    circleMarkers.push(zone);
  });

  if (groups.length > 1) {
    const bounds = new google.maps.LatLngBounds();
    groups.forEach((group) => bounds.extend({ lat: group.lat, lng: group.lng }));
    hotspotMapInstance.fitBounds(bounds, 48);
  } else if (groups[0]) {
    hotspotMapInstance.setCenter({ lat: groups[0].lat, lng: groups[0].lng });
    hotspotMapInstance.setZoom(12);
  } else {
    hotspotMapInstance.setCenter({ lat: ALMATY_COORDS.lat, lng: ALMATY_COORDS.lng });
    hotspotMapInstance.setZoom(12);
  }
}

function getHotspotFilteredItems() {
  const timeWindow = Number(dom.hotspotTimeFilter.value);
  const category = dom.hotspotCategoryFilter.value;
  const type = dom.hotspotTypeFilter.value;
  const now = Date.now();
  const cutoffTime = timeWindow === 0 ? 0 : now - (timeWindow * 24 * 60 * 60 * 1000);
  const sourceItems = getHotspotSourceItems();

  return sourceItems.filter((item) => {
    if (timeWindow !== 0 && item.createdAt < cutoffTime) return false;
    if (category && item.category !== category) return false;
    if (type && item.type !== type) return false;
    return true;
  });
}

function getHotspotSourceItems() {
  if (state.length) {
    return state;
  }

  console.warn(`${HOTSPOT_DEBUG_PREFIX} state is empty, falling back to hotspot mock data`);
  return HOTSPOT_MOCK_ITEMS.map(normalizeItem);
}

function isUsingHotspotMockData() {
  return state.length === 0;
}

function updateHotspotOverlayAndInsights(preFiltered, preGroups) {
  const filtered = preFiltered || getHotspotFilteredItems();
  const groups = preGroups || buildHotspotGroups(filtered);
  renderHotspotInsights(filtered, groups);
  clearHotspotAuxiliaryLayers();
}

function clearHotspotAuxiliaryLayers() {
  if (dom.hotspotOverlayLayer) {
    dom.hotspotOverlayLayer.innerHTML = "";
  }
  if (dom.hotspotFallbackLayer) {
    dom.hotspotFallbackLayer.innerHTML = "";
    dom.hotspotFallbackLayer.classList.remove("is-active");
  }
}

function showHotspotMapMessage(message) {
  if (!dom.hotspotFallbackLayer) return;
  dom.hotspotFallbackLayer.classList.add("is-active");
  dom.hotspotFallbackLayer.innerHTML = `<div class="hotspot-empty-map">${escapeHTML(message)}</div>`;
}

function renderHotspotOverlayDots(items, groups) {
  if (!dom.hotspotOverlayLayer) return;

  const groupByDistrict = Object.fromEntries(groups.map((group) => [group.district, group]));
  const points = buildHotspotDisplayPoints(items, groupByDistrict);
  const maxCount = Math.max(...groups.map((group) => group.count), 1);

  dom.hotspotOverlayLayer.innerHTML = points.length
    ? points.map((point) => {
        const group = groupByDistrict[point.district] || { count: 1 };
        const intensity = getRiskLevel(group.count);
        const size = 9 + Math.round((group.count / maxCount) * 7);
        const position = getFallbackPointPosition(point);
        return `
          <button
            class="hotspot-map-point hotspot-map-point-${intensity}"
            type="button"
            style="left:${position.x}%;top:${position.y}%;width:${size}px;height:${size}px"
            title="${escapeHTML(getDistrictLabel(point.district))}: ${group.count}"
          ></button>
        `;
      }).join("")
    : "";
}

function renderFallbackHotspotMap() {
  const filtered = getHotspotFilteredItems();
  const groups = buildHotspotGroups(filtered);
  updateHotspotOverlayAndInsights(filtered, groups);

  if (!dom.hotspotFallbackLayer) return;

  const maxCount = Math.max(...groups.map((group) => group.count), 1);
  const groupByDistrict = Object.fromEntries(groups.map((group) => [group.district, group]));
  const points = buildHotspotDisplayPoints(filtered, groupByDistrict);
  dom.hotspotFallbackLayer.classList.add("is-active");
  dom.hotspotFallbackLayer.innerHTML = groups.length
    ? `
        ${points.map((point) => {
          const group = groupByDistrict[point.district] || { count: 1 };
          const intensity = getRiskLevel(group.count);
          const size = 10 + Math.round((group.count / maxCount) * 8);
          const position = getFallbackPointPosition(point);
          return `
            <button
              class="fallback-map-dot fallback-map-dot-${intensity}"
              type="button"
              style="left:${position.x}%;top:${position.y}%;width:${size}px;height:${size}px"
              title="${escapeHTML(getDistrictLabel(point.district))}: ${group.count}"
            ></button>
          `;
        }).join("")}
        ${groups.slice(0, 3).map((group) => {
          const intensity = getRiskLevel(group.count);
          const position = DISTRICT_SCREEN_POSITIONS[group.district] || { x: 50, y: 50 };
          const size = 28 + Math.min(group.count * 5, 26);
          return `
            <span
              class="fallback-hotspot-halo fallback-hotspot-halo-${intensity}"
              style="left:${position.x}%;top:${position.y}%;width:${size}px;height:${size}px"
              aria-hidden="true"
            ></span>
          `;
        }).join("")}
      `
    : `<div class="hotspot-empty-map">${escapeHTML(t("hotspotNoData"))}</div>`;
}

function buildHotspotDisplayPoints(items, groupByDistrict) {
  return items.map((item, index) => {
    const district = item.district || "unknown";
    const group = groupByDistrict[district];
    const fallback = DISTRICT_COORDS[district] || ALMATY_COORDS;
    const baseLat = isValidCoords(item.latitude, item.longitude) ? item.latitude : group?.lat || fallback.lat;
    const baseLng = isValidCoords(item.latitude, item.longitude) ? item.longitude : group?.lng || fallback.lng;
    const jitter = getHotspotJitter(index, district);

    return {
      district,
      lat: baseLat + jitter.lat,
      lng: baseLng + jitter.lng,
      index,
      item,
    };
  });
}

function getHotspotJitter(index, district) {
  const seed = [...String(district)].reduce((sum, char) => sum + char.charCodeAt(0), 0) + index * 37;
  const angle = (seed % 360) * Math.PI / 180;
  const distance = 0.004 + ((seed % 5) * 0.0017);
  return {
    lat: Math.sin(angle) * distance,
    lng: Math.cos(angle) * distance,
  };
}

function getFallbackPointPosition(point) {
  const districtPosition = DISTRICT_SCREEN_POSITIONS[point.district] || { x: 50, y: 50 };
  const jitter = getHotspotJitter(point.index, point.district);
  return {
    x: Math.min(92, Math.max(8, districtPosition.x + jitter.lng * 800)),
    y: Math.min(88, Math.max(10, districtPosition.y - jitter.lat * 800)),
  };
}

function getHotspotColor(intensity) {
  if (intensity === "high") return "#ef233c";
  if (intensity === "medium") return "#ff7a00";
  return "#2563eb";
}

function buildHotspotGroups(items) {
  const groups = {};

  items.forEach((item) => {
    const district = item.district || "unknown";
    const fallbackCoords = DISTRICT_COORDS[district] || ALMATY_COORDS;

    if (!groups[district]) {
      groups[district] = {
        district,
        count: 0,
        lost: 0,
        found: 0,
        items: [],
        latSum: 0,
        lngSum: 0,
        coordCount: 0,
        fallbackCoords,
      };
    }

    groups[district].count++;
    groups[district].items.push(item);
    if (item.type === "lost") groups[district].lost++;
    if (item.type === "found") groups[district].found++;

    if (isValidCoords(item.latitude, item.longitude)) {
      groups[district].latSum += item.latitude;
      groups[district].lngSum += item.longitude;
      groups[district].coordCount++;
    }
  });

  return Object.values(groups)
    .map((group) => ({
      ...group,
      lat: group.coordCount ? group.latSum / group.coordCount : group.fallbackCoords.lat,
      lng: group.coordCount ? group.lngSum / group.coordCount : group.fallbackCoords.lng,
    }))
    .sort((a, b) => b.count - a.count);
}

function renderHotspotInsights(items, groups) {
  if (dom.hotspotAnalytics) {
    const topDistrict = groups[0] ? getDistrictLabel(groups[0].district) : t("hotspotNoData");
    const topCategory = getMostCommonCategory(items);

    dom.hotspotAnalytics.innerHTML = [
      { label: t("hotspotMostActiveDistrict"), value: topDistrict, sub: groups[0] ? t("hotspotPostsCount").replace("{{count}}", groups[0].count) : "" },
      { label: t("hotspotPostsInPeriod"), value: String(items.length), sub: getHotspotFilterSummary() },
      { label: t("hotspotMostCommonCategory"), value: topCategory, sub: getMostCommonCategoryCount(items) },
    ].map((item) => `
      <div class="hotspot-metric">
        <span>${escapeHTML(item.label)}</span>
        <strong>${escapeHTML(item.value)}</strong>
        ${item.sub ? `<small>${escapeHTML(item.sub)}</small>` : ""}
      </div>
    `).join("");
  }

  if (dom.hotspotTopList) {
    const topGroups = groups.slice(0, 3);
    dom.hotspotTopList.innerHTML = topGroups.length
      ? topGroups.map((group, index) => `
          <article class="hotspot-top-card">
            <span class="hotspot-rank">${index + 1}</span>
            <div>
              <h4>${escapeHTML(getDistrictLabel(group.district))}</h4>
              <p>${escapeHTML(t("hotspotPostsCount").replace("{{count}}", group.count))}</p>
              <small>${escapeHTML(group.lost)} ${escapeHTML(t("lostCount"))} · ${escapeHTML(group.found)} ${escapeHTML(t("foundCount"))}</small>
            </div>
          </article>
        `).join("")
      : `<div class="hotspot-empty">${escapeHTML(t("hotspotNoData"))}</div>`;
  }
}

function getHotspotFilterSummary() {
  const timeValue = dom.hotspotTimeFilter?.value || "0";
  const selectedOption = Array.from(dom.hotspotTimeFilter?.options || []).find((option) => option.value === timeValue);
  return selectedOption?.textContent || t("timeOptionAllTime");
}

function getMostCommonCategory(items) {
  if (!items.length) return t("hotspotNoData");

  const counts = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const [category] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0] || [];
  return category ? getCategoryLabel(category) : t("hotspotNoData");
}

function getMostCommonCategoryCount(items) {
  if (!items.length) return "";

  const counts = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  const entry = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return entry ? t("hotspotPostsCount").replace("{{count}}", entry[1]) : "";
}

function showMapTooltip(latlng, group) {
  if (!mapTooltip) return;

  const location = getDistrictLabel(group.district);
  const hotspotItems = getHotspotSourceItems();
  const percentage = hotspotItems.length ? ((group.count / hotspotItems.length) * 100).toFixed(1) : 0;

  mapTooltip.innerHTML = `
    <div class="tooltip-content">
      <div class="tooltip-location">${escapeHTML(location)}</div>
      <div class="tooltip-activity">${escapeHTML(t("hotspotPostsCount").replace("{{count}}", group.count))} · ${percentage}%</div>
    </div>
  `;

  mapTooltip.classList.remove('hidden');
}

function hideMapTooltip() {
  if (!mapTooltip) return;
  mapTooltip.classList.add('hidden');
}

function updateMapTooltipPosition(containerPoint) {
  if (!mapTooltip) return;

  mapTooltip.style.left = `${containerPoint.x + 15}px`;
  mapTooltip.style.top = `${containerPoint.y - 10}px`;
}

function bindHotspotResizeListener() {
  if (bindHotspotResizeListener.bound) return;

  window.addEventListener("resize", () => {
    if (!hotspotMapInstance) return;
    triggerMapResize(hotspotMapInstance);
  }, { passive: true });

  bindHotspotResizeListener.bound = true;
}

function getLocationName(lat, lng) {
  // Simple reverse geocoding - in a real app, you'd use a geocoding service
  const districts = {
    '43.2389,76.8897': 'Almaly District',
    '43.2189,76.8897': 'Bostandyk District',
    '43.2589,76.8897': 'Medeu District',
    '43.2389,76.8697': 'Zhetysu District',
    '43.2389,76.9097': 'Auezov District'
  };

  // Find closest district (simplified)
  let closest = 'Unknown Location';
  let minDistance = Infinity;

  Object.entries(districts).forEach(([coords, name]) => {
    const [dLat, dLng] = coords.split(',').map(Number);
    const distance = Math.sqrt(Math.pow(lat - dLat, 2) + Math.pow(lng - dLng, 2));
    if (distance < minDistance) {
      minDistance = distance;
      closest = name;
    }
  });

  return closest;
}

function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (preferDark ? "dark" : "light");
  applyTheme(theme);
  dom.themeToggle.checked = theme === "dark";
}

function applyTheme(theme) {
  document.body.classList.toggle("dark-mode", theme === "dark");
  applyProviderMapTheme();
}

function initFileDropZone() {
  if (!dom.fileDropZone || !dom.image || !dom.fileName) return;

  dom.fileDropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dom.fileDropZone.classList.add("is-dragover");
  });

  dom.fileDropZone.addEventListener("dragleave", () => {
    dom.fileDropZone.classList.remove("is-dragover");
  });

  dom.fileDropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    dom.fileDropZone.classList.remove("is-dragover");

    const file = event.dataTransfer?.files?.[0];
    if (file) {
      dom.image.files = event.dataTransfer.files;
      dom.fileName.textContent = file.name;
      showImagePreview(file);
      updateUploadStatus("");
    }
  });

  dom.image.addEventListener("change", () => {
    const file = dom.image.files?.[0];
    dom.fileName.textContent = file ? file.name : t("noFileChosen");
    showImagePreview(file);
    updateUploadStatus("");
  });
}

function initContactMask() {
  if (!dom.contact) return;

  dom.contact.addEventListener("input", () => {
    const value = dom.contact.value.replace(/\D/g, "");
    dom.contact.value = formatPhone(value);
  });
}

function formatPhone(value) {
  const digits = value.replace(/^\+/, "").slice(0, 11);
  const cleaned = digits.startsWith("7") ? digits.slice(1) : digits;
  const part1 = cleaned.slice(0, 3);
  const part2 = cleaned.slice(3, 6);
  const part3 = cleaned.slice(6, 8);
  const part4 = cleaned.slice(8, 10);
  let result = "+7";
  if (part1) result += ` (${part1}`;
  if (part1 && part1.length === 3) result += ")";
  if (part2) result += ` ${part2}`;
  if (part3) result += `-${part3}`;
  if (part4) result += `-${part4}`;
  return result;
}

function initMapToggle() {
  if (!dom.chooseLocationBtn || !dom.mapContainer || !dom.map) return;
  dom.mapContainer.style.display = "none";
  let mapReady = false;
  dom.chooseLocationBtn.addEventListener("click", async () => {
    const isHidden = dom.mapContainer.style.display === "none";
    dom.mapContainer.style.display = isHidden ? "block" : "none";
    if (isHidden) {
      if (!mapReady) {
        await initMap();
        mapReady = true;
      }
      setTimeout(() => triggerMapResize(mapInstance), 100);
    }
  });
}

function showFieldError(element, message) {
  if (element) element.textContent = message;
}

function clearFieldError(element) {
  if (element) element.textContent = "";
}

function clearAllFieldErrors() {
  document.querySelectorAll(".field-error").forEach((el) => {
    el.textContent = "";
  });
}

function validateForm() {
  clearAllFieldErrors();
  let valid = true;
  if (!dom.title.value.trim()) {
    showFieldError(document.getElementById("titleHelp"), t("requiredField"));
    valid = false;
  }
  if (!dom.category.value) {
    showFieldError(document.getElementById("categoryHelp"), t("requiredField"));
    valid = false;
  }
  if (!dom.district.value) {
    showFieldError(document.getElementById("districtHelp"), t("requiredField"));
    valid = false;
  }
  if (!dom.date.value) {
    showFieldError(document.getElementById("dateHelp"), t("requiredField"));
    valid = false;
  }
  const digits = dom.contact.value.replace(/\D/g, "");
  if (!dom.contact.value.trim() || digits.length < 10) {
    showFieldError(document.getElementById("contactHelp"), t("contactError"));
    valid = false;
  }
  if (!dom.latitude.value || !dom.longitude.value) {
    showFieldError(document.getElementById("locationHelp"), t("requiredLocation"));
    valid = false;
  }
  return valid;
}

function updateLocationLabel(lat, lng) {
  dom.selectedLocation.textContent = `${t("selectedPoint")}: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}

function initTypeTabs() {
  setFormType("lost");

  dom.typeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const type = tab.dataset.type === "found" ? "found" : "lost";
      setFormType(type);
    });
  });
}

function setFormType(type) {
  dom.itemType.value = type;

  dom.typeTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.type === type);
  });

  dom.publishBtn.classList.toggle("is-found-submit", type === "found");
}

function initTypeFilters() {
  updateTypeFilterButtons();

  dom.filterLostOnly.addEventListener("click", () => {
    currentTypeFilter = currentTypeFilter === "lost" ? "all" : "lost";
    updateTypeFilterButtons();
    render();
  });

  dom.filterFoundOnly.addEventListener("click", () => {
    currentTypeFilter = currentTypeFilter === "found" ? "all" : "found";
    updateTypeFilterButtons();
    render();
  });
}

function updateTypeFilterButtons() {
  dom.filterLostOnly.classList.toggle("is-active", currentTypeFilter === "lost");
  dom.filterFoundOnly.classList.toggle("is-active", currentTypeFilter === "found");
}

function initScrollTop() {
  const toggleVisibility = () => {
    const show = window.scrollY > 360;
    dom.scrollTopBtn.classList.toggle("visible", show);
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  dom.scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  toggleVisibility();
}

function initMapViewModal() {
  const modal = document.getElementById("mapViewModal");
  if (!modal) return;
  modal.querySelectorAll("[data-mapview-close]").forEach((el) => {
    el.addEventListener("click", closeItemMap);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeItemMap();
    }
  });
}

// Show an item's location on an in-site Leaflet map (instead of leaving for Google Maps).
function openItemMap(item) {
  if (!item || !isValidCoords(item.latitude, item.longitude)) return;

  const googleUrl = `https://www.google.com/maps?q=${item.latitude},${item.longitude}`;

  // Fallback: if Leaflet failed to load, keep the old behaviour.
  if (typeof L === "undefined") {
    window.open(googleUrl, "_blank", "noopener,noreferrer");
    return;
  }

  const modal = document.getElementById("mapViewModal");
  const titleEl = document.getElementById("mapViewTitle");
  const mapEl = document.getElementById("mapViewMap");
  const googleLink = document.getElementById("mapViewGoogle");
  if (!modal || !mapEl) return;

  titleEl.textContent = item.title || t("selectedPoint");
  if (googleLink) googleLink.href = googleUrl;

  modal.classList.remove("hidden");

  const coords = [item.latitude, item.longitude];
  if (!viewMapInstance) {
    viewMapInstance = L.map(mapEl).setView(coords, 16);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap",
    }).addTo(viewMapInstance);
  } else {
    viewMapInstance.setView(coords, 16);
  }

  if (viewMapMarker) {
    viewMapMarker.setLatLng(coords);
  } else {
    viewMapMarker = L.marker(coords).addTo(viewMapInstance);
  }
  if (item.title) {
    viewMapMarker.bindPopup(escapeHTML(item.title)).openPopup();
  }

  // Leaflet needs a re-measure once the modal is visible.
  setTimeout(() => viewMapInstance.invalidateSize(), 60);
}

function closeItemMap() {
  const modal = document.getElementById("mapViewModal");
  if (modal) modal.classList.add("hidden");
}

async function initMap() {
  if (getActiveMapProvider() === "google") {
    try {
      await initGooglePickerMap();
      return;
    } catch (error) {
      console.error(`${HOTSPOT_DEBUG_PREFIX} Google picker init failed`, error);
    }
  }

  if (typeof L === "undefined") {
    showToast(t("mapLoadError"), "error");
    return;
  }

  mapInstance = L.map(dom.map).setView([ALMATY_COORDS.lat, ALMATY_COORDS.lng], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(mapInstance);

  mapInstance.on("click", (event) => {
    const { lat, lng } = event.latlng;
    setSelectedPoint(lat, lng);
  });

  setTimeout(() => mapInstance.invalidateSize(), 0);
}

async function initGooglePickerMap() {
  await loadGoogleMapsApi();
  await google.maps.importLibrary("maps");

  mapInstance = new google.maps.Map(
    dom.map,
    getGoogleMapOptions({
      center: { lat: ALMATY_COORDS.lat, lng: ALMATY_COORDS.lng },
      zoom: 12,
    })
  );

  mapInstance.addListener("click", (event) => {
    const lat = event.latLng?.lat?.();
    const lng = event.latLng?.lng?.();
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      setSelectedPoint(lat, lng);
    }
  });

  console.log(`${HOTSPOT_DEBUG_PREFIX} Google picker map initialized`);
}

function setSelectedPoint(lat, lng) {
  if (!mapInstance || !Number.isFinite(lat) || !Number.isFinite(lng)) return;

  const roundedLat = Number(lat.toFixed(6));
  const roundedLng = Number(lng.toFixed(6));

  dom.latitude.value = String(roundedLat);
  dom.longitude.value = String(roundedLng);
  updateLocationLabel(roundedLat, roundedLng);

  if (isGoogleMapInstance(mapInstance)) {
    const position = { lat: roundedLat, lng: roundedLng };

    if (mapMarker && typeof mapMarker.setMap === "function") {
      mapMarker.setPosition(position);
    } else {
      mapMarker = new google.maps.Marker({
        position,
        map: mapInstance,
        title: `${t("selectedPoint")}: ${roundedLat}, ${roundedLng}`,
      });
    }

    mapInstance.panTo(position);
    return;
  }

  if (mapMarker) {
    mapMarker.setLatLng([roundedLat, roundedLng]);
  } else {
    mapMarker = L.marker([roundedLat, roundedLng]).addTo(mapInstance);
  }

  mapMarker.bindPopup(`${t("selectedPoint")}: ${roundedLat}, ${roundedLng}`).openPopup();
}

function clearSelectedPoint() {
  dom.latitude.value = "";
  dom.longitude.value = "";

  if (mapMarker && typeof mapMarker.setMap === "function") {
    mapMarker.setMap(null);
    mapMarker = null;
    return;
  }

  if (mapMarker && mapInstance) {
    mapInstance.removeLayer(mapMarker);
    mapMarker = null;
  }
}

function isValidCoords(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng);
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setFilterOptions() {
  const categories = [...new Set(state.map((item) => item.category))].sort();
  const districts = [...new Set(state.map((item) => item.district))].sort();
  const selectedCategory = dom.filterCategory.value;
  const selectedDistrict = dom.filterDistrict.value;

  dom.filterCategory.innerHTML =
    `<option value=''>${escapeHTML(t("allCategories"))}</option>` +
    categories
      .map((value) => `<option value="${escapeHTML(value)}">${escapeHTML(getCategoryLabel(value))}</option>`)
      .join("");

  dom.filterDistrict.innerHTML =
    `<option value=''>${escapeHTML(t("allDistricts"))}</option>` +
    districts
      .map((value) => `<option value="${escapeHTML(value)}">${escapeHTML(getDistrictLabel(value))}</option>`)
      .join("");

  dom.filterCategory.value = categories.includes(selectedCategory) ? selectedCategory : "";
  dom.filterDistrict.value = districts.includes(selectedDistrict) ? selectedDistrict : "";
}

function getFilteredItems() {
  const query = dom.search.value.trim().toLowerCase();
  const category = dom.filterCategory.value;
  const district = dom.filterDistrict.value;

  return state
    .filter((item) => {
      if (category && item.category !== category) return false;
      if (district && item.district !== district) return false;
      if (currentTypeFilter !== "all" && item.type !== currentTypeFilter) return false;
      if (!query) return true;

      const haystack = `${item.title} ${item.description}`.toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => b.createdAt - a.createdAt);
}

function drawStats(items) {
  const total = state.length;
  const lostCount = state.filter((item) => item.type === "lost").length;
  const foundCount = total - lostCount;
  const resolvedCount = state.filter((item) => item.resolved).length;

  const heroLost = document.getElementById("heroStatLost");
  const heroFound = document.getElementById("heroStatFound");
  const heroResolved = document.getElementById("heroStatResolved");
  if (heroLost) heroLost.textContent = String(lostCount);
  if (heroFound) heroFound.textContent = String(foundCount);
  if (heroResolved) heroResolved.textContent = String(resolvedCount);

  dom.stats.innerHTML = [
    `${escapeHTML(t("total"))}: ${total}`,
    `${escapeHTML(t("lostCount"))}: ${lostCount}`,
    `${escapeHTML(t("foundCount"))}: ${foundCount}`,
    `${escapeHTML(t("resultCount"))}: ${items.length}`,
  ]
    .map((text) => `<span class="chip">${text}</span>`)
    .join("");
}

function render() {
  setFilterOptions();
  const items = getFilteredItems();
  drawStats(items);

  if (!items.length) {
    dom.list.innerHTML = `<div class='empty'>${escapeHTML(t("emptyResult"))}</div>`;
    return;
  }

  dom.list.innerHTML = items
    .map((item) => {
      const hasCoords = isValidCoords(item.latitude, item.longitude);
      const mapUrl = hasCoords ? `https://www.google.com/maps?q=${item.latitude},${item.longitude}` : "";
      const icon = item.type === "found" ? "+" : "-";
      const typeLabel = item.type === "found" ? t("foundItem") : t("lostItem");
      const categoryLabel = getCategoryLabel(item.category);
      const districtLabel = getDistrictLabel(item.district);

      const isResolved = Boolean(item.resolved);
      const canManage = canDeleteItem(item);

      return `
        <article class="item type-${item.type}${isResolved ? " is-resolved" : ""}">
          <span class="item-icon" title="${escapeHTML(typeLabel)}">${icon}</span>
          ${
            isResolved
              ? `<span class="resolved-badge">${escapeHTML(t("resolvedBadge"))}</span>`
              : ""
          }
          ${
            item.imageUrl
              ? `<img class="item-image" src="${item.imageUrl}" alt="${escapeHTML(item.title)}">`
              : ""
          }
          <h3>${escapeHTML(item.title)}</h3>
          <div class="meta">
            <span>${escapeHTML(typeLabel)}</span>
            <span>${escapeHTML(categoryLabel)}</span>
            <span>${escapeHTML(districtLabel)} ${escapeHTML(t("districtSuffix"))}</span>
            <span>${escapeHTML(item.date)}</span>
          </div>
          <p>${escapeHTML(item.description || t("noDescription"))}</p>
          <p><strong>${escapeHTML(t("contactPrefix"))}</strong> ${escapeHTML(item.contact)}</p>
          <div class="actions">
            ${
              canManage
                ? `<button class="btn-outline" type="button" data-action="toggle-resolved" data-id="${item.id}" data-resolved="${isResolved ? "1" : "0"}">${escapeHTML(isResolved ? t("reopenItem") : t("markResolved"))}</button>`
                : ""
            }
            ${
              canManage
                ? `<button class="btn-danger" type="button" data-action="delete" data-id="${item.id}">${escapeHTML(t("deleteButton"))}</button>`
                : ""
            }
            ${
              hasCoords
                ? `<button class="btn-outline" type="button" data-action="view-map" data-id="${item.id}">${escapeHTML(t("viewMapButton"))}</button>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");

  syncHotspotView();
}

function syncHotspotView() {
  if (!hotspotMapInitialized && !hotspotMapInstance) return;
  refreshHotspotView();
}

dom.form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!validateForm()) {
    showToast(t("requiredField"), "error");
    return;
  }

  const file = dom.image?.files?.[0];
  if (!validateImageFile(file)) return;

  try {
    setLoading(true);
    const payload = buildItemPayload();
    let normalizedItem;

    if (apiAvailable) {
      normalizedItem = await createItemViaApi(buildItemFormData(payload, file));
    } else {
      const imageUrl = file ? await uploadImageToFirebase(file) : "";
      normalizedItem = normalizeItem({
        ...payload,
        id: crypto.randomUUID(),
        imageUrl,
        createdAt: Date.now(),
      });
    }

    state.unshift(normalizedItem);
    saveItems();

    const similarItems = findSimilarItems(normalizedItem, state);
    showMatchResults(normalizedItem, similarItems);

    resetItemForm();
    render();
    showToast(t("itemPublished"), "success");
  } catch (error) {
    showToast(error.message || t("uploadError"), "error");
  } finally {
    setLoading(false);
  }
});

dom.list.addEventListener("click", async (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "delete") {
    try {
      setLoading(true);
      if (apiAvailable) {
        await deleteItemViaApi(id);
      }
      state = state.filter((item) => item.id !== id);
      saveItems();
      render();
      showToast(t("itemDeleted"), "success");
    } catch (error) {
      showToast(error.message || t("uploadError"), "error");
    } finally {
      setLoading(false);
    }
    return;
  }

  if (action === "toggle-resolved") {
    const nextResolved = button.dataset.resolved !== "1";
    try {
      setLoading(true);
      let updated = null;
      if (apiAvailable) {
        updated = await setItemResolvedViaApi(id, nextResolved);
      }
      state = state.map((item) =>
        item.id === id
          ? updated || { ...item, resolved: nextResolved ? 1 : 0 }
          : item
      );
      saveItems();
      render();
      showToast(t(nextResolved ? "itemResolved" : "itemReopened"), "success");
    } catch (error) {
      showToast(error.message || t("uploadError"), "error");
    } finally {
      setLoading(false);
    }
    return;
  }

  if (action === "view-map") {
    const item = state.find((entry) => entry.id === id);
    if (item) {
      openItemMap(item);
    }
  }
});

[dom.search, dom.filterCategory, dom.filterDistrict].forEach((el) => {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
});

dom.clearFilters.addEventListener("click", () => {
  dom.search.value = "";
  dom.filterCategory.value = "";
  dom.filterDistrict.value = "";
  currentTypeFilter = "all";
  updateTypeFilterButtons();
  render();
});

dom.themeToggle.addEventListener("change", () => {
  const theme = dom.themeToggle.checked ? "dark" : "light";
  applyTheme(theme);
  saveTheme(theme);
});

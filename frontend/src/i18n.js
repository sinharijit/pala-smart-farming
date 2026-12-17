import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', dir: 'ltr' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', dir: 'ltr' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', dir: 'ltr' },
  { code: 'brx', name: 'Bodo', native: 'बड़ो', dir: 'ltr' },
  { code: 'doi', name: 'Dogri', native: 'डोगरी', dir: 'ltr' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', dir: 'ltr' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', dir: 'ltr' },
  { code: 'ks', name: 'Kashmiri', native: 'کٲشُر', dir: 'rtl' },
  { code: 'kok', name: 'Konkani', native: 'कोंकणी', dir: 'ltr' },
  { code: 'mai', name: 'Maithili', native: 'मैथिली', dir: 'ltr' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', dir: 'ltr' },
  { code: 'mni', name: 'Manipuri', native: 'মৈতৈলোন্', dir: 'ltr' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', dir: 'ltr' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', dir: 'ltr' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', dir: 'ltr' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', dir: 'ltr' },
  { code: 'sa', name: 'Sanskrit', native: 'संस्कृतम्', dir: 'ltr' },
  { code: 'sat', name: 'Santali', native: 'ᱥᱟᱱᱛᱟᱲᱤ', dir: 'ltr' },
  { code: 'sd', name: 'Sindhi', native: 'سنڌي', dir: 'rtl' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', dir: 'ltr' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', dir: 'ltr' },
  { code: 'ur', name: 'Urdu', native: 'اردو', dir: 'rtl' },
];

// Native digit maps for Indian scripts
const DIGIT_MAPS = {
  bn: '০১২৩৪৫৬৭৮৯',
  as: '০১২৩৪৫৬৭৮৯',
  hi: '०१२३४५६७८९',
  mr: '०१२३४५६७८९',
  ne: '०१२३४५६७८९',
  sa: '०१२३४५६७८९',
  gu: '૦૧૨૩૪૫૬૭૮૯',
  pa: '੦੧੨੩੪੫੬੭੮੯',
  or: '୦୧୨୩୪୫୬୭୮୯',
  ta: '௦௧௨௩௪௫௬௭௮௯',
  te: '౦౧౨౩౪౫౬౭౮౯',
  kn: '೦೧೨೩೪೫೬೭೮೯',
  ml: '൦൧൨൩൪൫൬൭൮൯',
};

export function formatNumber(value, lang = 'en') {
  const str = String(value);
  const digits = DIGIT_MAPS[lang];
  if (!digits) return str;
  return str.replace(/\d/g, (d) => digits[Number(d)]);
}

const resources = {
  en: {
    translation: {
      appName: 'PALA',
      tagline: 'AI-Powered Multilingual Farming Assistant',
      analyzeBtn: 'Analyze Crop Risk',
      analyzing: 'Analyzing...',
      crop: 'Crop',
      growthStage: 'Growth Stage',
      latitude: 'Latitude',
      longitude: 'Longitude',
      weatherOverview: 'Live Weather',
      riskAssessment: 'Crop Risk Assessment',
      aiAdvisory: 'AI Recommendations',
      tempRange: 'Temp Range',
      humidity: 'Humidity',
      rainfall: 'Rainfall',
      wind: 'Wind',
      riskTitle: 'Risk',
      crops: { potato: 'Potato', rice: 'Rice', wheat: 'Wheat', maize: 'Maize', tomato: 'Tomato', mustard: 'Mustard' },
      stages: { sowing: 'Sowing', vegetative: 'Vegetative', flowering: 'Flowering', fruiting: 'Fruiting', harvest: 'Harvest' },
      severity: { low: 'LOW', moderate: 'MODERATE', high: 'HIGH' },
      riskTypes: { frost: 'Frost', heat: 'Heat', rainfall: 'Rainfall', disease: 'Disease' },
    },
  },
  bn: {
    translation: {
      appName: 'পালা (PALA)',
      tagline: 'এআই-চালিত বহুভাষিক কৃষি সহায়ক',
      analyzeBtn: 'ফসলের ঝুঁকি বিশ্লেষণ করুন',
      analyzing: 'বিশ্লেষণ চলছে...',
      crop: 'ফসল',
      growthStage: 'বৃদ্ধির পর্যায়',
      latitude: 'অক্ষাংশ',
      longitude: 'দ্রাঘিমাংশ',
      weatherOverview: 'বর্তমান আবহাওয়া',
      riskAssessment: 'ফসলের ঝুঁকি মূল্যায়ন',
      aiAdvisory: 'এআই পরামর্শ',
      tempRange: 'তাপমাত্রা',
      humidity: 'আর্দ্রতা',
      rainfall: 'বৃষ্টিপাত',
      wind: 'বাতাস',
      riskTitle: 'ঝুঁকি',
      crops: { potato: 'আলু', rice: 'ধান', wheat: 'গম', maize: 'ভুট্টা', tomato: 'টমেটো', mustard: 'সরিষা' },
      stages: { sowing: 'বপন', vegetative: 'বৃদ্ধি পর্যায়', flowering: 'ফুল আসা', fruiting: 'ফল ধরা', harvest: 'ফসল কাটা' },
      severity: { low: 'কম', moderate: 'মাঝারি', high: 'বেশি' },
      riskTypes: { frost: 'শৈত্যপ্রবাহ', heat: 'তাপদাহ', rainfall: 'অতিবৃষ্টি', disease: 'রোগবালাই' },
    },
  },
  hi: {
    translation: {
      appName: 'पाला (PALA)',
      tagline: 'एआई-संचालित बहुभाषी कृषि सहायक',
      analyzeBtn: 'फसल जोखिम का विश्लेषण करें',
      analyzing: 'विश्लेषण हो रहा है...',
      crop: 'फसल',
      growthStage: 'विकास चरण',
      latitude: 'अक्षांश',
      longitude: 'देशांतर',
      weatherOverview: 'लाइव मौसम',
      riskAssessment: 'फसल जोखिम आकलन',
      aiAdvisory: 'एआई सुझाव',
      tempRange: 'तापमान',
      humidity: 'नमी',
      rainfall: 'वर्षा',
      wind: 'हवा',
      riskTitle: 'जोखिम',
      crops: { potato: 'आलू', rice: 'धान', wheat: 'गेहूं', maize: 'मक्का', tomato: 'टमाटर', mustard: 'सरसों' },
      stages: { sowing: 'बुवाई', vegetative: 'वनस्पति चरण', flowering: 'फूल आना', fruiting: 'फल लगना', harvest: 'कटाई' },
      severity: { low: 'कम', moderate: 'मध्यम', high: 'अधिक' },
      riskTypes: { frost: 'पाला', heat: 'गर्मी', rainfall: 'वर्षा', disease: 'रोग' },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
'use strict';
/* UI strings: [English, Hindi]. Default language is English. */

var STR = {
  'page.title': ['Kaam Saathi - Local Repair & Service Finder', 'काम साथी - लोकल रिपेयर और सर्विस फाइंडर'],
  'brand': ['Kaam Saathi', 'काम साथी'],
  'brand.tag': ['Local Repair & Service Finder', 'लोकल रिपेयर और सर्विस फाइंडर'],
  'head.add': ['+ Add provider', '+ प्रोवाइडर जोड़ें'],

  'hero.title': ['Find a repair professional near you', 'अपने आस-पास मिस्त्री और कारीगर खोजें'],
  'hero.lede': ['Choose your area, choose the work, then call or message directly.', 'अपना इलाका चुनें, काम चुनें, और सीधे कॉल या मैसेज करें।'],

  'search.ph': ['Name, work or area...', 'नाम, काम या इलाका...'],
  'search.label': ['Search', 'खोजें'],
  'search.clear': ['Clear search', 'खोज साफ़ करें'],
  'area.label': ['Area', 'इलाका'],
  'area.all': ['All areas', 'सभी इलाके'],
  'sort.label': ['Sort', 'क्रम'],
  'sort.rating': ['Rating', 'रेटिंग'],
  'sort.reviews': ['Reviews', 'रीव्यू'],
  'sort.exp': ['Experience', 'अनुभव'],
  'sort.name': ['Name (A-Z)', 'नाम (A-Z)'],
  'chips.label': ['Choose work', 'काम चुनें'],
  'chips.all': ['All', 'सभी'],

  'stats.providers': ['Providers', 'प्रोवाइडर'],
  'stats.types': ['Work types', 'काम के प्रकार'],
  'stats.areas': ['Areas', 'इलाके'],

  'demo.note': ['<b>Sample data:</b> the 26 starting providers are demo entries with demo numbers. Add your own area\'s provider with "+ Add provider" - it is saved in this browser.', '<b>सैंपल डेटा:</b> शुरुआत के 26 प्रोवाइडर डेमो हैं, उनके नंबर भी डेमो हैं। अपने इलाके का असली प्रोवाइडर "+ प्रोवाइडर जोड़ें" से जोड़ें - वह इसी ब्राउज़र में सेव रहता है।'],

  'results.title': ['Providers', 'प्रोवाइडर'],
  'results.saved': ['Saved providers', 'सेव किए प्रोवाइडर'],
  'results.savedbtn': ['Saved', 'सेव किए'],
  'results.add': ['+ Add provider', '+ प्रोवाइडर जोड़ें'],

  'count.none': ['No provider found', 'कोई प्रोवाइडर नहीं मिला'],
  'count.one': ['{n} provider found', '{n} प्रोवाइडर मिला'],
  'count.many': ['{n} providers found', '{n} प्रोवाइडर मिले'],
  'count.savedonly': ['saved only', 'सिर्फ़ सेव किए'],

  'empty.title': ['Nothing found', 'कुछ नहीं मिला'],
  'empty.text': ['Clear the filters, or add your area\'s provider yourself.', 'फ़िल्टर हटाएं, या अपने इलाके का प्रोवाइडर खुद जोड़ें।'],
  'empty.reset': ['Reset filters', 'फ़िल्टर रीसेट करें'],

  'how.title': ['How it works', 'कैसे काम करता है'],
  'how.1.b': ['Choose the work', 'काम चुनें'],
  'how.1.s': ['Mason, plumber, electrician, AC, mobile, cycle - whatever you need.', 'मिस्त्री, प्लंबर, इलेक्ट्रीशियन, AC, मोबाइल, साइकिल - जो चाहिए।'],
  'how.2.b': ['Choose your area', 'अपना इलाका चुनें'],
  'how.2.s': ['Your village, mohalla or town. The nearest ones show first.', 'आपका गांव, मोहल्ला या कस्बा। पास वाले पहले दिखते हैं।'],
  'how.3.b': ['Call or message', 'कॉल या मैसेज करें'],
  'how.3.s': ['Talk directly. Rate and time you settle with the provider.', 'सीधे बात करें। रेट और समय आप खुद तय करें।'],

  'foot.note': ['Provider numbers in the sample list are demo numbers. Real providers you add stay in this browser only.', 'सैंपल सूची के नंबर डेमो हैं। आप जोड़े गए असली प्रोवाइडर सिर्फ़ इसी ब्राउज़र में रहते हैं।'],

  'card.yours': ['Yours', 'आपका'],
  'card.verified': ['Verified', 'वेरिफाइड'],
  'card.save': ['Save', 'सेव करें'],
  'card.unsave': ['Remove from saved', 'सेव से हटाएं'],
  'card.call': ['Call', 'कॉल'],
  'card.detail': ['Details', 'डिटेल'],
  'card.rate.ask': ['Ask for rate', 'रेट पूछें'],
  'card.rate.from': ['from ₹{n}', '₹{n} से'],
  'card.years': ['{n} yrs', '{n} साल'],
  'card.close': ['Close', 'बंद करें'],

  'detail.rating': ['Rating', 'रेटिंग'],
  'detail.exp': ['Experience', 'अनुभव'],
  'detail.exp.new': ['New', 'नया'],
  'detail.rate': ['Rate', 'रेट'],
  'detail.hours': ['Working hours', 'काम का समय'],
  'detail.hours.ask': ['Ask', 'पूछ लें'],
  'detail.mobile': ['Mobile', 'मोबाइल'],
  'detail.area': ['Area', 'इलाका'],
  'detail.call': ['Call', 'कॉल करें'],
  'detail.remove': ['Remove', 'हटाएं'],
  'detail.note.mine': ['You added this provider. It is saved only in this browser.', 'यह प्रोवाइडर आपने जोड़ा है। यह सिर्फ़ इसी ब्राउज़र में सेव है।'],
  'detail.note.demo': ['Sample data - the number is a demo number and will not connect. Add a real provider with "+ Add provider".', 'सैंपल डेटा - नंबर डेमो है, कॉल नहीं लगेगा। असली प्रोवाइडर "+ प्रोवाइडर जोड़ें" से जोड़ें।'],

  'add.title': ['Add a provider', 'नया प्रोवाइडर जोड़ें'],
  'add.sub': ['The details stay in this browser only. There is no server.', 'जो डिटेल भरेंगे वह सिर्फ़ इसी ब्राउज़र में रहेगी। कोई सर्वर नहीं।'],
  'add.name': ['Name', 'नाम'],
  'add.name.ph': ['e.g. Ramesh Kumar', 'जैसे: रमेश कुमार'],
  'add.work': ['Work', 'काम'],
  'add.area': ['Area', 'इलाका'],
  'add.newarea': ['New area name', 'नया इलाका का नाम'],
  'add.newarea.ph': ['e.g. Sonpur', 'जैसे: सोनपुर'],
  'add.newarea.opt': ['+ Type a new area', '+ नया इलाका लिखें'],
  'add.phone': ['Mobile number', 'मोबाइल नंबर'],
  'add.phone.ph': ['10 digit number', '10 अंकों का नंबर'],
  'add.exp': ['Years of experience', 'कितने साल का अनुभव'],
  'add.exp.ph': ['e.g. 8', 'जैसे: 8'],
  'add.rate': ['Rate (from ₹)', 'रेट (₹ से शुरू)'],
  'add.rate.ph': ['e.g. 200', 'जैसे: 200'],
  'add.hours': ['Working hours', 'काम का समय'],
  'add.hours.ph': ['e.g. 8 AM - 7 PM', 'जैसे: सुबह 8 - शाम 7'],
  'add.about': ['Work details', 'काम की डिटेल'],
  'add.about.ph': ['What work is done, which areas are covered...', 'क्या-क्या काम करते हैं, किन इलाकों में जाते हैं...'],
  'add.cancel': ['Cancel', 'कैंसिल'],
  'add.save': ['Save', 'सेव करें'],
  'add.err.name': ['Write the name (at least 2 letters).', 'नाम लिखें (कम से कम 2 अक्षर)।'],
  'add.err.area': ['Choose an area or type a new area name.', 'इलाका चुनें या नया इलाका का नाम लिखें।'],
  'add.err.phone': ['Enter a valid 10 digit mobile number (starting 6-9).', '10 अंकों का सही मोबाइल नंबर डालें (6-9 से शुरू)।'],

  'toast.saved': ['Added to saved', 'सेव में डाल दिया'],
  'toast.unsaved': ['Removed from saved', 'सेव से हटा दिया'],
  'toast.removed': ['Provider removed', 'प्रोवाइडर हटा दिया'],
  'toast.added': ['{name} added - see the list', '{name} जुड़ गया - सूची में देखें'],

  'wa.greeting': ['Hello {name}, I need work for {service} ({area}). Are you available today? - Kaam Saathi', 'नमस्ते {name}, मुझे {service} का काम करवाना है ({area})। आज उपलब्ध हैं? - काम साथी'],

  'hours.24': ['24 hours', '24 घंटे'],
  'hours.range': ['{a} - {b}', '{a} - {b}'],
  'hours.morning': ['{h} AM', 'सुबह {h}'],
  'hours.noon': ['12 PM', 'दोपहर 12'],
  'hours.afternoon': ['{h} PM', 'दोपहर {h}'],
  'hours.evening': ['{h} PM', 'शाम {h}'],
  'hours.night': ['{h} PM', 'रात {h}']
};

/* ---------- engine ---------- */
var LANG_KEY = 'kaamsaathi.lang';
var LANG = 'en';
try {
  var savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang === 'en' || savedLang === 'hi') LANG = savedLang;
} catch (e) {}

function t(key, vars) {
  var row = STR[key];
  var s = row ? row[LANG === 'hi' ? 1 : 0] : key;
  if (vars) {
    Object.keys(vars).forEach(function (k) {
      s = s.split('{' + k + '}').join(String(vars[k]));
    });
  }
  return s;
}

/* pick the right language from a [en, hi] pair, or pass a plain string through */
function L(pair) {
  if (pair && typeof pair === 'object' && pair.length === 2) return pair[LANG === 'hi' ? 1 : 0];
  return pair == null ? '' : String(pair);
}

function applyI18n(root) {
  var scope = root || document;
  scope.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  scope.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  });
  scope.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
  });
  scope.querySelectorAll('[data-i18n-label]').forEach(function (el) {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-label')));
  });
  document.documentElement.lang = LANG === 'hi' ? 'hi' : 'en';
  document.title = t('page.title');
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.setAttribute('aria-pressed', b.getAttribute('data-lang') === LANG ? 'true' : 'false');
  });
}

function setLang(next) {
  if (next !== 'en' && next !== 'hi') return;
  LANG = next;
  try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
  applyI18n();
  document.dispatchEvent(new CustomEvent('langchange'));
}

function getLang() { return LANG; }

window.t = t;
window.L = L;
window.applyI18n = applyI18n;
window.setLang = setLang;
window.getLang = getLang;

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  applyI18n();
});

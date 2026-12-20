/* Kaam Saathi - seed data
   Every starting provider is sample data (name and number are demo). */

const SERVICES = [
  { id: "mistri",      name: ["Mason / Rajmistri", "मिस्त्री / राजमिस्त्री"], icon: "\u{1F9F1}", about: ["Walls, roof, plaster, tiles, new construction", "दीवार, छत, प्लास्टर, टाइल, नया निर्माण"] },
  { id: "plumber",     name: ["Plumber", "प्लंबर"], icon: "\u{1F6BF}", about: ["Taps, tank, bathroom, leakage", "नल, टंकी, बाथरूम, लीकेज"] },
  { id: "electrician", name: ["Electrician", "इलेक्ट्रीशियन"], icon: "\u{1F4A1}", about: ["Wiring, MCB, fan, inverter, meter", "वायरिंग, MCB, पंखा, इनवर्टर, मीटर"] },
  { id: "ac",          name: ["AC / Fridge repair", "AC / फ्रिज रिपेयर"], icon: "\u2744\uFE0F", about: ["AC service, gas, fridge, cooler", "AC सर्विस, गैस, फ्रिज, कूलर"] },
  { id: "mobile",      name: ["Mobile repair", "मोबाइल रिपेयर"], icon: "\u{1F4F1}", about: ["Screen, battery, charging, software", "स्क्रीन, बैटरी, चार्जिंग, सॉफ्टवेयर"] },
  { id: "cycle",       name: ["Cycle / Scooty repair", "साइकिल / स्कूटी रिपेयर"], icon: "\u{1F6B2}", about: ["Puncture, brake, gear, servicing", "पंचर, ब्रेक, गियर, सर्विसिंग"] },
  { id: "carpenter",   name: ["Carpenter", "बढ़ई"], icon: "\u{1FA9A}", about: ["Cupboard, bed, kitchen, door", "अलमारी, बेड, किचन, दरवाज़ा"] },
  { id: "painter",     name: ["Painter", "पेंटर"], icon: "\u{1F3A8}", about: ["Putty, primer, paint, distemper", "पुट्टी, प्राइमर, पेंट, डिस्टेंपर"] },
  { id: "welder",      name: ["Welder / Grill", "वेल्डर / ग्रिल"], icon: "\u{1F527}", about: ["Gate, grill, roof shed, welding", "गेट, ग्रिल, छत का शेड, वेल्डिंग"] },
  { id: "pump",        name: ["Motor / Pump", "मोटर / पंप"], icon: "\u2699\uFE0F", about: ["Submersible, motor winding, boring", "सबमर्सिबल, मोटर वाइंडिंग, बोरिंग"] },
  { id: "tractor",     name: ["Tractor / Machine", "ट्रैक्टर / मशीन"], icon: "\u{1F69C}", about: ["Tractor, thresher, pump set", "ट्रैक्टर, थ्रेशर, पंप सेट"] },
  { id: "solar",       name: ["Solar / Inverter", "सोलर / इनवर्टर"], icon: "\u{1F506}", about: ["Solar panel, inverter, battery", "सोलर पैनल, इनवर्टर, बैटरी"] }
];

/* area id (also the stored value) and its display name */
const AREAS = [
  { id: "Sono", name: ["Sono", "सोनो"] },
  { id: "Jamui", name: ["Jamui", "जमुई"] },
  { id: "Khagaria", name: ["Khagaria", "खगड़िया"] },
  { id: "Begusarai", name: ["Begusarai", "बेगूसराय"] },
  { id: "Lakhisarai", name: ["Lakhisarai", "लखीसराय"] },
  { id: "Sheikhpura", name: ["Sheikhpura", "शेखपुरा"] },
  { id: "Munger", name: ["Munger", "मुंगेर"] },
  { id: "Bhagalpur", name: ["Bhagalpur", "भागलपुर"] }
];

var SEED_MORE = [
  { id: "p01", name: "Ramesh Kumar", service: "mistri", area: "Sono", phone: "0000000011", rating: 4.8, reviews: 41, exp: 20, rate: 500, verified: true,
    about: ["Walls, roof, plaster and tiles. Builds new houses and repairs old ones.", "दीवार, छत, प्लास्टर और टाइल का काम। नया मकान बनाते हैं और पुराना रिपेयर भी करते हैं।"], hours: [7, 19] },
  { id: "p02", name: "Suresh Mandal", service: "mistri", area: "Jamui", phone: "0000000012", rating: 4.5, reviews: 23, exp: 12, rate: 400, verified: true,
    about: ["Small repair work: roof leak, plaster, floor, bathroom tiles.", "छोटे-छोटे रिपेयर: छत का लीकेज, प्लास्टर, फर्श, बाथरूम टाइल।"], hours: [8, 18] },
  { id: "p03", name: "Md. Imran", service: "plumber", area: "Sono", phone: "0000000013", rating: 4.7, reviews: 56, exp: 9, rate: 200, verified: true,
    about: ["Tap fitting, tank, bathroom fitting, leakage and motor connection. Comes for emergencies too.", "नल फिटिंग, टंकी, बाथरूम फिटिंग, लीकेज और मोटर कनेक्शन। इमरजेंसी में भी आते हैं।"], hours: [0, 24] },
  { id: "p04", name: "Sanjay Paswan", service: "plumber", area: "Khagaria", phone: "0000000014", rating: 4.3, reviews: 18, exp: 7, rate: 150, verified: false,
    about: ["Plumbing repair for homes and shops. New connection and tank cleaning.", "घर और दुकान की प्लंबिंग रिपेयर। नया कनेक्शन और टंकी साफ़ करना।"], hours: [8, 20] },
  { id: "p05", name: "Ashok Sah", service: "electrician", area: "Sono", phone: "0000000015", rating: 4.9, reviews: 74, exp: 15, rate: 150, verified: true,
    about: ["House wiring, MCB, fan, light, inverter and motor connection.", "घर की वायरिंग, MCB, पंखा, लाइट, इनवर्टर और मोटर कनेक्शन।"], hours: [7, 21] },
  { id: "p06", name: "Vikash Kumar", service: "electrician", area: "Begusarai", phone: "0000000016", rating: 4.6, reviews: 33, exp: 8, rate: 200, verified: true,
    about: ["Wiring, switch board, meter, earthing. Full electric work for a new house.", "वायरिंग, स्विच बोर्ड, मीटर, अर्थिंग। नए घर का पूरा इलेक्ट्रिक काम।"], hours: [8, 19] },
  { id: "p07", name: "Pintu Kumar", service: "ac", area: "Sono", phone: "0000000017", rating: 4.4, reviews: 27, exp: 6, rate: 400, verified: false,
    about: ["AC service, gas filling, installation and fridge repair. Also repairs coolers.", "AC सर्विस, गैस फिलिंग, इंस्टॉलेशन और फ्रिज रिपेयर। कूलर भी ठीक करते हैं।"], hours: [9, 20] },
  { id: "p08", name: "Birendra Singh", service: "ac", area: "Jamui", phone: "0000000018", rating: 4.7, reviews: 45, exp: 11, rate: 500, verified: true,
    about: ["Split and window AC work. Fridge, washing machine and cooler repair.", "स्प्लिट और विंडो AC का काम। फ्रिज, वॉशिंग मशीन और कूलर रिपेयर।"], hours: [9, 19] },
  { id: "p09", name: "Sunil Das", service: "mobile", area: "Sono", phone: "0000000019", rating: 4.8, reviews: 88, exp: 10, rate: 100, verified: true,
    about: ["Screen replacement, battery, charging port, software and data transfer. Same day work.", "स्क्रीन बदलना, बैटरी, चार्जिंग पोर्ट, सॉफ्टवेयर और डेटा ट्रांसफर। उसी दिन काम।"], hours: [10, 20] },
  { id: "p10", name: "Ganesh Ram", service: "mobile", area: "Khagaria", phone: "0000000020", rating: 4.2, reviews: 19, exp: 5, rate: 100, verified: false,
    about: ["Mobile repair, screen guard, battery and charger. All brands.", "मोबाइल रिपेयर, स्क्रीन गार्ड, बैटरी और चार्जर। सभी ब्रांड।"], hours: [10, 20] },
  { id: "p11", name: "Arvind Mahto", service: "cycle", area: "Sono", phone: "0000000021", rating: 4.6, reviews: 31, exp: 14, rate: 50, verified: true,
    about: ["Cycle puncture, brake, gear and scooty servicing. Repairs at your home too.", "साइकिल पंचर, ब्रेक, गियर और स्कूटी सर्विसिंग। घर आकर भी ठीक करते हैं।"], hours: [7, 19] },
  { id: "p12", name: "Chhotu Kumar", service: "cycle", area: "Jamui", phone: "0000000022", rating: 4.1, reviews: 12, exp: 6, rate: 50, verified: false,
    about: ["Cycle and rickshaw repair. Tyre, tube, chain and bearing work.", "साइकिल और रिक्शा रिपेयर। टायर, ट्यूब, चेन और बेयरिंग का काम।"], hours: [8, 18] },
  { id: "p13", name: "Manoj Prasad", service: "carpenter", area: "Sono", phone: "0000000023", rating: 4.7, reviews: 38, exp: 18, rate: 600, verified: true,
    about: ["Cupboard, bed, kitchen, door and window. Repairs old furniture too.", "अलमारी, बेड, किचन, दरवाज़ा और खिड़की। पुराने फर्नीचर की रिपेयर भी।"], hours: [8, 18] },
  { id: "p14", name: "Anil Sahni", service: "painter", area: "Jamui", phone: "0000000024", rating: 4.5, reviews: 22, exp: 9, rate: 800, verified: true,
    about: ["Putty, primer, paint and distemper for homes and shops. Also suggests colours.", "घर और दुकान की पुट्टी, प्राइमर, पेंट और डिस्टेंपर। रंग भी सुझाते हैं।"], hours: [7, 18] },
  { id: "p15", name: "Ranjit Singh", service: "welder", area: "Sono", phone: "0000000025", rating: 4.4, reviews: 16, exp: 12, rate: 300, verified: false,
    about: ["Gate, grill, roof shed, railing and all welding work.", "गेट, ग्रिल, छत का शेड, रेलिंग और सारा वेल्डिंग का काम।"], hours: [8, 19] },
  { id: "p16", name: "Deepak Verma", service: "pump", area: "Khagaria", phone: "0000000026", rating: 4.6, reviews: 29, exp: 10, rate: 350, verified: true,
    about: ["Submersible pump, motor winding, boring pipe and starter repair.", "सबमर्सिबल पंप, मोटर वाइंडिंग, बोरिंग पाइप और स्टार्टर रिपेयर।"], hours: [7, 19] },
  { id: "p17", name: "Santosh Kumar", service: "tractor", area: "Sono", phone: "0000000027", rating: 4.3, reviews: 14, exp: 8, rate: 800, verified: false,
    about: ["Tractor, thresher and pump set repair. Comes to the field as well.", "ट्रैक्टर, थ्रेशर और पंप सेट की रिपेयर। खेत में भी आ जाते हैं।"], hours: [6, 19] },
  { id: "p18", name: "Shankar Bhagat", service: "solar", area: "Jamui", phone: "0000000028", rating: 4.8, reviews: 21, exp: 7, rate: 0, verified: true,
    about: ["Solar panel fitting, inverter and battery. Full set-up to cut the power bill.", "सोलर पैनल फिटिंग, इनवर्टर और बैटरी। बिजली बचाने का पूरा सेटअप।"], hours: [9, 18] },
  { id: "p19", name: "Nitesh Kumar", service: "electrician", area: "Lakhisarai", phone: "0000000029", rating: 4.5, reviews: 26, exp: 9, rate: 150, verified: true,
    about: ["Electric work for homes and shops. Inverter, stabilizer and motor starter.", "घर और दुकान की बिजली का काम। इनवर्टर, स्टेबलाइज़र और मोटर स्टार्टर।"], hours: [8, 20] },
  { id: "p20", name: "Sarfaraz Alam", service: "mobile", area: "Bhagalpur", phone: "0000000030", rating: 4.6, reviews: 52, exp: 11, rate: 150, verified: true,
    about: ["Mobile screen, battery, charging jack and software. Original and local parts.", "मोबाइल स्क्रीन, बैटरी, चार्जिंग जैक और सॉफ्टवेयर। ओरिजिनल और लोकल पार्ट।"], hours: [10, 21] },
  { id: "p21", name: "Umesh Thakur", service: "mistri", area: "Khagaria", phone: "0000000031", rating: 4.2, reviews: 17, exp: 15, rate: 450, verified: false,
    about: ["Walls, plaster, flooring and roof work. Takes contracts as well.", "दीवार, प्लास्टर, फर्श और छत का काम। ठेकेदारी भी करते हैं।"], hours: [7, 18] },
  { id: "p22", name: "Dilip Ravidas", service: "plumber", area: "Begusarai", phone: "0000000032", rating: 4.4, reviews: 24, exp: 8, rate: 180, verified: true,
    about: ["Bathroom fitting, taps, tank and leakage. Works at your home.", "बाथरूम फिटिंग, नल, टंकी और लीकेज। घर आकर काम करते हैं।"], hours: [8, 19] },
  { id: "p23", name: "Ajay Singh", service: "carpenter", area: "Munger", phone: "0000000033", rating: 4.7, reviews: 35, exp: 16, rate: 700, verified: true,
    about: ["Modular kitchen, cupboard, bed and door. Measures and builds new furniture.", "मॉड्यूलर किचन, अलमारी, बेड और दरवाज़ा। नाप लेकर नया भी बनाते हैं।"], hours: [8, 19] },
  { id: "p24", name: "Pappu Kumar", service: "painter", area: "Sono", phone: "0000000034", rating: 4.3, reviews: 11, exp: 5, rate: 700, verified: false,
    about: ["House painting, putty and whitewash. Takes small jobs too.", "घर की पेंटिंग, पुट्टी और सफ़ेदी। छोटे काम भी लेते हैं।"], hours: [7, 18] },
  { id: "p25", name: "Rajesh Tanti", service: "cycle", area: "Khagaria", phone: "0000000035", rating: 4.0, reviews: 9, exp: 4, rate: 60, verified: false,
    about: ["Cycle puncture, tyre, tube and brake. You can come to the shop.", "साइकिल पंचर, टायर, ट्यूब और ब्रेक। दुकान पर भी आ सकते हैं।"], hours: [8, 19] },
  { id: "p26", name: "Sanjeet Ram", service: "welder", area: "Jamui", phone: "0000000036", rating: 4.5, reviews: 13, exp: 9, rate: 350, verified: true,
    about: ["Gate, grill, shed and small welding work. Comes to your home too.", "गेट, ग्रिल, शेड और छोटा वेल्डिंग का काम। घर पर भी आते हैं।"], hours: [8, 18] }
];

var SEED_PROVIDERS = SEED_MORE;

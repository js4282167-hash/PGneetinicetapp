/* Sharma Bakers: one ordering system used by every design.
   Change the shop's details, menu and photos here. Everything else follows. */
const SHOP = {
  bakery: { name: 'Sharma Bakers', wa: '919816450604', phone: '98164 50604', last: 23 },   // last: no cakes for the same day after this hour (24 hour clock)
  food: { name: 'Sharma Fast Food', wa: '919816077752', phone: '98160 77752', open: 14, close: 23 },   // 24 hour clock, Kangra time
  map: 'https://www.google.com/maps/search/?api=1&query=Sharma+Fast+Food+Tehsil+Chowk+Kangra&query_place_id=ChIJAY2ciX9PGzkRWvW4T0vy-JU',
  route: 'https://www.google.com/maps/dir/?api=1&destination=Sharma+Fast+Food+Tehsil+Chowk+Kangra&destination_place_id=ChIJAY2ciX9PGzkRWvW4T0vy-JU',
};
// Real photos from the shop's Instagram: file, English, Hindi, and 1 if it is a cake people can ask for. Add more lines to grow the gallery.
const PHOTOS = [
  ['img/real/butterfly.webp', 'Purple butterfly cake', 'बैंगनी तितली केक', 1], ['img/real/nutella.webp', 'Nutella cake', 'नुटेला केक', 1], ['img/real/princess.webp', 'Princess and balloons cake', 'प्रिंसेस और गुब्बारे वाला केक', 1],
  ['img/real/roses.webp', 'Two-tier rose cake', 'दो मंज़िला गुलाब केक', 1], ['img/real/cookies.webp', 'Biscuits at the counter', 'काउंटर पर बिस्कुट', 0]];
// id, English, Hindi, colour of the writing on the cake
const FLAVOURS = [
  ['blackforest', 'Black forest', 'ब्लैक फ़ॉरेस्ट', '#3b140b'], ['chocolate', 'Chocolate', 'चॉकलेट', '#fff3df'], ['strawberry', 'Strawberry', 'स्ट्रॉबेरी', '#fffaf2'],
  ['butterscotch', 'Butterscotch', 'बटरस्कॉच', '#4a1c0c'], ['pineapple', 'Pineapple', 'पाइनएपल', '#6b1220']];
const SIZES = [['Half kg', 'आधा किलो'], ['1 kg', '1 किलो'], ['2 kg', '2 किलो'], ['Bigger than 2 kg', '2 किलो से बड़ा']];
// The printed menu, spelled as printed, except Tandoori and Lassi (corrected by the owner): id, English, Hindi, price in rupees. No price means "Price on WhatsApp": add the number at the end when you know it.
const MENU = [
  ['Indian Snacks', 'स्नैक्स', [['burger', 'Burger', 'बर्गर'], ['tikki', 'Tikki', 'टिक्की', 40], ['sandwich', 'Veg. Cheese Sandwich', 'वेज चीज़ सैंडविच', 40], ['frenchfries', 'French Fries', 'फ्रेंच फ्राइज़', 100], ['fries', 'French Fries Masala', 'फ्रेंच फ्राइज़ मसाला', 120], ['cheesefries', 'Chilli Cheese Fries', 'चिली चीज़ फ्राइज़', 160]]],
  ['Chinese', 'चाइनीज़', [['momos', 'Indian Magic Masala Momo', 'इंडियन मैजिक मसाला मोमो', 90], ['steammomo', 'Steam Momo', 'स्टीम मोमो', 70], ['friedmomo', 'Fried Momo', 'फ्राइड मोमो', 80], ['tandoorimomo', 'Tandoori Momo', 'तंदूरी मोमो', 120], ['cheesemomo', 'Cease Momo', 'चीज़ मोमो', 150], ['paneermomo', 'Cease Momo Paneer Masala', 'चीज़ मोमो पनीर मसाला', 220], ['chowmein', 'Chowmein (Noodles)', 'चाउमीन', 80], ['thukpa', 'Thukpa', 'थुकपा', 80], ['cheesechilli', 'Cheese Chilly', 'चीज़ चिली', 250], ['chillipotato', 'Chilli Potato', 'चिली पोटैटो', 160], ['honeypotato', 'Honey Chilli Potato', 'हनी चिली पोटैटो', 190]]],
  ['Pizza', 'पिज़्ज़ा', [['pizza1', 'Pizza Single Cheese', 'सिंगल चीज़ पिज़्ज़ा'], ['pizza2', 'Pizza Double Cheese', 'डबल चीज़ पिज़्ज़ा'], ['pizzata', 'Cheese Pizzata', 'चीज़ पिज़्ज़ाटा'], ['cornpizza', 'Sweet Corn Mushroom', 'स्वीट कॉर्न मशरूम पिज़्ज़ा'], ['paneerpizza', 'Chilly Paneer Pizza', 'चिली पनीर पिज़्ज़ा']]],
  ['Pasta', 'पास्ता', [['pasta', 'Cheese White Sauce Pasta', 'चीज़ व्हाइट सॉस पास्ता', 200], ['mushpasta', 'Mushroom White Sauce Pasta', 'मशरूम व्हाइट सॉस पास्ता', 220], ['oliveswhite', 'Cheese White Sauce Olive Pasta', 'चीज़ व्हाइट सॉस ऑलिव पास्ता', 220], ['redpasta', 'Tangy Red Sauce Pasta', 'टैंगी रेड सॉस पास्ता'], ['mixpasta', 'Mix Sauce Pasta', 'मिक्स सॉस पास्ता'], ['smokepasta', 'Tangy Red Sauce Smoke Pasta', 'टैंगी रेड सॉस स्मोक पास्ता'], ['olivesred', 'Tangy Red Sauce Olive Pasta', 'टैंगी रेड सॉस ऑलिव पास्ता', 180]]],
  ['Garlic Bread', 'गार्लिक ब्रेड', [['bread', 'Cheesy Garlic Bread', 'चीज़ी गार्लिक ब्रेड'], ['paneerbread', 'Mushroom Paneer Cheesy GB', 'मशरूम पनीर चीज़ी गार्लिक ब्रेड', 140]]],
  ['Soups', 'सूप', [['vegsoup', 'Mix Veg. Soup', 'मिक्स वेज सूप'], ['cornsoup', 'Sweet Corn Soup', 'स्वीट कॉर्न सूप', 50], ['tomatosoup', 'Tomato Soup', 'टमाटर सूप', 50]]],
  ['Shakes & Cold Drinks', 'शेक और कोल्ड ड्रिंक', [['shake', 'Chocolate Shake', 'चॉकलेट शेक', 80], ['shakeice', 'Chocolate Shake / Ice-Cream', 'आइसक्रीम वाला चॉकलेट शेक', 90], ['strawshake', 'Strawberry Shake', 'स्ट्रॉबेरी शेक', 70], ['strawice', 'Strawberry Shake / Ice-Cream', 'आइसक्रीम वाला स्ट्रॉबेरी शेक', 80], ['vanshake', 'Vanilla Shake', 'वनीला शेक', 70], ['vanice', 'Vanilla Shake / Ice-Cream', 'आइसक्रीम वाला वनीला शेक', 80], ['coffee', 'Cold Coffee', 'कोल्ड कॉफ़ी', 70], ['coffeeice', 'Cold Coffee / Ice-Cream', 'आइसक्रीम वाली कोल्ड कॉफ़ी', 80], ['soda', 'Masala Lemon Soda', 'मसाला लेमन सोडा', 50], ['lassi', 'Lassi', 'लस्सी', 50], ['strawlassi', 'Strawberry Lassi', 'स्ट्रॉबेरी लस्सी', 60]]],
  ['Bakery', 'बेकरी', [['browniehot', 'Brownie / Hot Chocolate', 'हॉट चॉकलेट वाली ब्राउनी'], ['brownieice', 'Brownie / Ice-Cream', 'आइसक्रीम वाली ब्राउनी', 150], ['lava', 'Choco-Lava Cup Cake', 'चोको लावा कप केक', 90]]]];
const ITEMS = MENU.flatMap(c => c[2]);
// The six dishes shown with pictures
const DISHES = ['momos', 'pasta', 'bread', 'burger', 'fries', 'shake'].map(id => ITEMS.find(d => d[0] === id));

const Shop = (() => {
  const T = {
    want: ['What would you like?', 'आपको क्या चाहिए?'], cake: ['Cake', 'केक'], both: ['Cake and pastries', 'केक और पेस्ट्री'], pastry: ['Pastries', 'पेस्ट्री'],
    writing: ['Name or message on the cake', 'केक पर क्या लिखें?'], writingEg: ['Aarav or माँ', 'आरव या माँ'], nowrite: ['Leave it empty for no writing.', 'कुछ नहीं लिखवाना हो तो खाली छोड़ दें।'], limit: ['That’s as much as fits on the cake.', 'केक पर इतना ही लिखा जा सकता है।'],
    flavour: ['Flavour', 'फ़्लेवर'], size: ['Size', 'साइज़'], egg: ['Egg or eggless', 'अंडे वाला या बिना अंडे का?'], eggless: ['Eggless', 'बिना अंडे का (एगलेस)'], withegg: ['With egg', 'अंडे वाला'],
    count: ['How many pastries?', 'कितनी पेस्ट्री?'], day: ['Pickup day', 'किस दिन चाहिए?'], time: ['Pickup time', 'किस समय?'], morning: ['Morning', 'सुबह'], afternoon: ['Afternoon', 'दोपहर'], evening: ['Evening', 'शाम'], choose: ['Choose', 'चुनें'],
    you: ['Your name', 'आपका नाम'], more: ['Add a budget or note', 'बजट या कोई और बात लिखें'], budget: ['Budget (optional)', 'बजट (ज़रूरी नहीं)'], note: ['Anything else? (optional)', 'कोई और बात? (ज़रूरी नहीं)'],
    send: ['Send on WhatsApp', 'WhatsApp पर भेजें'], after: ['You’ll see the message before it goes. We reply with the price and confirm, then you decide.', 'भेजने से पहले आप मैसेज देख सकते हैं। हम दाम बताएँगे, फिर आप तय करें।'],
    call: ['Call', 'कॉल करें'], copy: ['Copy order', 'ऑर्डर कॉपी करें'], copied: ['Copied', 'कॉपी हो गया'], nocopy: ['Couldn’t copy. Please call us.', 'कॉपी नहीं हुआ। कृपया कॉल करें।'],
    sent: ['Now press send in WhatsApp. Your order is confirmed once we reply. If WhatsApp didn’t open, call us or copy the order.', 'अब WhatsApp में “भेजें” का बटन दबाएँ। हमारे जवाब के बाद ऑर्डर पक्का होगा। WhatsApp न खुले तो कॉल करें या ऑर्डर कॉपी करें।'],
    yours: ['Your order', 'आपका ऑर्डर'], empty: ['Nothing here yet. Tap + next to a dish.', 'अभी कुछ नहीं चुना। डिश के आगे + दबाएँ।'], add: ['Add', 'जोड़ें'], less: ['One less', 'एक कम करें'], plus: ['One more', 'एक और जोड़ें'], big: ['For more than 20, please call us.', '20 से ज़्यादा के लिए कृपया कॉल करें।'],
    asap: ['As soon as possible', 'जल्द से जल्द'], today: ['Today', 'आज'], tomorrow: ['Tomorrow', 'कल'], confirm: ['Price on WhatsApp', 'दाम WhatsApp पर'], total: ['Total', 'कुल'], extra: ['plus items priced on WhatsApp', 'और वे चीज़ें जिनका दाम WhatsApp पर बताएँगे'], full: ['Full menu', 'पूरा मेन्यू'], ready: ['Please give us 12 to 15 minutes to make it.', 'बनाने में 12 से 15 मिनट लगते हैं।'],
    like: ['Ask for one like this', 'ऐसा ही केक चाहिए'], design: ['Cake design', 'केक का डिज़ाइन'], undo: ['Remove', 'हटाएँ'], afterFood: ['You’ll see the message before it goes. We reply to confirm the total and pickup time.', 'भेजने से पहले आप मैसेज देख सकते हैं। हम कुल दाम और समय कन्फ़र्म करेंगे।'],
    illusFood: ['Pictures of dishes are illustrations. The real food will vary.', 'खाने की तस्वीरें सिर्फ़ नमूना हैं। असली खाना थोड़ा अलग होगा।'], see: ['See order', 'ऑर्डर देखें'], other: ['Another day', 'कोई और दिन'], kilo: ['How many kg?', 'कितने किलो?'],
    eFlavour: ['Choose a flavour.', 'फ़्लेवर चुनें।'], eKilo: ['Tell us how many kg.', 'कितने किलो चाहिए, लिखें।'], eKg: ['Write a number bigger than 2, like 3.', '2 से बड़ी संख्या लिखें, जैसे 3।'], eLate: ['It’s too late for today. Choose another day.', 'आज के लिए देर हो गई है। कोई और दिन चुनें।'], fresh: ['Start a new order', 'नया ऑर्डर शुरू करें'], eGone: ['That time has passed. Choose a later one.', 'यह समय निकल चुका है। आगे का समय चुनें।'],
    eSize: ['Choose a size.', 'साइज़ चुनें।'], eEgg: ['Choose eggless or with egg.', 'अंडे वाला या बिना अंडे का, एक चुनें।'], eDay: ['Choose a pickup day.', 'दिन चुनें।'], ePast: ['That day has passed. Choose today or later.', 'यह दिन निकल चुका है। आज या आगे का दिन चुनें।'], eFar: ['Choose a day within the next year.', 'अगले एक साल के अंदर का दिन चुनें।'], eTime: ['Choose a time.', 'समय चुनें।'], eYou: ['Tell us your name.', 'अपना नाम लिखें।'], eItems: ['Add at least one dish.', 'कम से कम एक डिश जोड़ें।'],
    openNow: ['Kitchen open now, until 11 pm', 'अभी खुला है, रात 11 बजे तक'], opens: ['Kitchen opens at 2 pm today', 'आज दोपहर 2 बजे खुलेगा'], opensTom: ['Kitchen opens at 2 pm tomorrow', 'कल दोपहर 2 बजे खुलेगा'],
    chosen: ['Your chosen design, from our shop’s photo.', 'आपका चुना डिज़ाइन, हमारी दुकान की फ़ोटो से।'], anyFlavour: ['Not sure? Leave it and we’ll suggest one.', 'पक्का नहीं? छोड़ दें, हम बता देंगे।'],
    preview: ['Preview of your cake', 'आपके केक की झलक'], illus: ['Illustration. The finished cake will vary.', 'यह सिर्फ़ नमूना है। असली केक थोड़ा अलग होगा।'],
  };
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, KEY = 'sharma-order-1', MAX = 20;
  const blank = () => ({ lang: 'en', want: 'cake', flavour: -1, size: -1, kilo: '', egg: '', writing: '', theme: -1, pastry: 2, day: '', time: '', you: '', budget: '', note: '', qty: {}, fday: '0', fdate: '', ftime: 'asap', fnote: '', done: {} });
  let S = blank(), tries = { bakery: false, food: false }, sent = { bakery: '', food: '' }, subs = [];
  const L = () => S.lang === 'hi' ? 1 : 0, t = k => T[k][L()], esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const chars = s => 'Segmenter' in Intl ? [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : [...s];
  const one = s => String(s).replace(/\s+/g, ' ').trim();

  const kg = s => { const x = one(s).replace(/[०-९]/g, c => '०१२३४५६७८९'.indexOf(c)).replace(',', '.').replace(/\s*(kgs?|kilos?|किलो)\.?$/i, ''); return /^\d{1,3}(\.\d{1,2})?$/.test(x) && +x > 2 && +x <= 100 ? +x : 0 };   // "3", "3 kg" and "३ किलो" all mean 3

  // ---- the clock always runs on Kangra time ----
  function now(d = new Date()) {
    const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(x => p[x.type] = x.value);
    return { iso: `${p.year}-${p.month}-${p.day}`, h: +p.hour + p.minute / 60 };
  }
  const plus = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10) };
  const long = (iso, l = 'en-IN') => new Intl.DateTimeFormat(l, { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso + 'T12:00:00Z'));
  const clockHi = h => `${h < 12 ? 'सुबह' : h < 16 ? 'दोपहर' : h < 19 ? 'शाम' : 'रात'} ${(Math.floor(h) + 11) % 12 + 1}${h % 1 ? ':30' : ''} बजे`;
  const clock = h => { if (L()) return clockHi(h); const m = h % 1 ? ':30' : '', H = Math.floor(h); return `${(H + 11) % 12 + 1}${m} ${H < 12 ? 'am' : 'pm'}` };
  const isOpen = (n = now()) => n.h >= SHOP.food.open && n.h < SHOP.food.close;
  function slots(day, n = now()) {   // half hours the kitchen can still make
    const out = []; for (let h = SHOP.food.open + .5; h <= SHOP.food.close - .5; h += .5) if (day !== '0' || h >= n.h + .4) out.push(h); return out;
  }

  function roll(n = now()) {   // the pickup day is kept as a real date, so "tomorrow" becomes "today" overnight and never moves on by itself
    const was = S.fday + S.ftime; if (!S.fdate) S.fdate = plus(n.iso, +S.fday);
    if (S.fdate === n.iso) S.fday = '0'; else if (S.fdate === plus(n.iso, 1)) S.fday = '1'; else { S.fday = '0'; S.fdate = n.iso; if (S.ftime !== 'asap') S.ftime = '' } return was !== S.fday + S.ftime;
  }

  // ---- what is missing, and the message staff receive ----
  function check(who) {
    const e = {}, n = now();
    if (who === 'bakery') {
      if (S.want !== 'pastry') { if (S.flavour < 0 && S.theme < 0) e.flavour = 'eFlavour'; if (S.size < 0) e.size = 'eSize'; else if (S.size === 3 && !kg(S.kilo)) e.kilo = one(S.kilo) ? 'eKg' : 'eKilo'; if (!S.egg) e.egg = 'eEgg' }
      if (!/^\d{4}-\d\d-\d\d$/.test(S.day)) e.day = 'eDay'; else if (S.day < n.iso) e.day = 'ePast'; else if (S.day > plus(n.iso, 366)) e.day = 'eFar'; else if (gone(S.day, 'evening', n)) e.day = 'eLate';
      if (!S.time) e.time = 'eTime'; else if (!e.day && gone(S.day, S.time, n)) e.time = 'eGone';
    } else { roll(n); if (!count()) e.items = 'eItems'; if (!S.ftime || (S.ftime === 'asap' ? S.fday !== '0' || !isOpen(n) : !slots(S.fday, n).includes(+S.ftime))) e.ftime = 'eTime' }
    if (!one(S.you)) e.you = 'eYou'; return e;
  }
  const total = () => ITEMS.reduce((a, d) => a + (S.qty[d[0]] || 0) * (d[3] || 0), 0), unpriced = () => ITEMS.some(d => S.qty[d[0]] && !d[3]), money = n => '₹' + n.toLocaleString('en-IN');
  const flav = () => FLAVOURS[Math.max(0, S.flavour)], gone = (d, k, n = now()) => d === n.iso && (k === 'morning' && n.h >= 12 || k === 'afternoon' && n.h >= 17 || n.h >= SHOP.bakery.last);   // black forest is only the first picture, never a silent choice
  const count = () => ITEMS.reduce((a, d) => a + (S.qty[d[0]] || 0), 0);
  // In Hindi mode the customer reads Hindi and staff still see the English item name beside it
  function message(who) {
    const m = [], hi = L(), W = (en, h) => hi ? h : en, two = (en, h) => hi ? `${h} (${en})` : en, T3 = k => T[k][hi], dt = d => long(d, hi ? 'hi-IN' : 'en-IN'), q = W('(?)', '(?)');
    if (who === 'bakery') {
      m.push(`*${W('Order for', 'ऑर्डर:')} ${SHOP.bakery.name}*`);
      if (S.want !== 'pastry') {
        const f = FLAVOURS[S.flavour], z = SIZES[S.size]; m.push(`${W('Cake', 'केक')}: ${f ? two(f[1], f[2]) : S.theme >= 0 ? W('flavour as you suggest', 'फ़्लेवर आप बताएँ') : q}, ${!z ? q : S.size === 3 ? (kg(S.kilo) || q) + ' kg' : z[hi]}`);
        if (S.theme >= 0) m.push(`${W('Design: like your photo', 'डिज़ाइन: आपकी फ़ोटो जैसा')}: ${two(PHOTOS[S.theme][1], PHOTOS[S.theme][2])}`);
        m.push(`${W('Egg', 'अंडा')}: ${S.egg === 'no' ? W('Eggless', 'बिना अंडे का (Eggless)') : S.egg === 'yes' ? W('With egg', 'अंडे वाला (With egg)') : q}`, `${W('Write on cake', 'केक पर लिखें')}: ${one(S.writing) || W('Nothing', 'कुछ नहीं')}`);
      }
      if (S.want !== 'cake') m.push(`${W('Pastries', 'पेस्ट्री')}: ${S.pastry}`);
      m.push(`${W('Pickup', 'कब लेंगे')}: ${S.day ? dt(S.day) : q}, ${S.time ? T3(S.time) : q}`);
    } else {
      roll(); m.push(`*${W('Order for', 'ऑर्डर:')} ${SHOP.food.name}*`, ...ITEMS.filter(d => S.qty[d[0]]).map(d => `${S.qty[d[0]]} x ${two(d[1], d[2])}${d[3] ? ` = ${money(S.qty[d[0]] * d[3])}` : W(' (price?)', ' (दाम?)')}`));
      if (total()) m.push(`${W('Menu total', 'मेन्यू के हिसाब से कुल')}: ${money(total())}${unpriced() ? W(' + items marked (price?)', ' (जिनके आगे “दाम?” लिखा है, उनका दाम अलग)') : ''}`);
      m.push(`${W('Pickup', 'कब लेंगे')}: ${dt(S.fdate)}, ${S.ftime === 'asap' ? T3('asap').toLowerCase() : S.ftime ? clock(+S.ftime) : q}`);
    }
    m.push(`${W('Name', 'नाम')}: ${one(S.you) || q}`); if (who === 'bakery' && one(S.budget)) m.push(`${W('Budget', 'बजट')}: ${one(S.budget)}`); const x = one(who === 'bakery' ? S.note : S.fnote); if (x) m.push(`${W('Note', 'और बात')}: ${x}`);
    m.push('', W('Please confirm the price and pickup time.', 'कृपया दाम और समय कन्फ़र्म करें।')); return m.join('\n');
  }
  const link = who => `https://wa.me/${SHOP[who].wa}?text=${encodeURIComponent(message(who))}`;

  // ---- the name, wrapped around the front of the cake picture ----
  const E = 13 * Math.PI / 180, CAM = { d: 12.9, z: 1.55, f: 85 / 36, R: 1.512 };
  function spot(a, z, W) {   // angle round the cake and height to a pixel, matching the camera used for the pictures
    const x = Math.sin(a) * CAM.R, y = -Math.cos(a) * CAM.R + Math.cos(E) * CAM.d, w = z - CAM.z - Math.sin(E) * CAM.d, dep = y * Math.cos(E) - w * Math.sin(E), up = y * Math.sin(E) + w * Math.cos(E);
    return [W / 2 + CAM.f * W * x / dep, W / 2 - CAM.f * W * up / dep];
  }
  function pipe(cv, text, colour) {
    const W = cv.width, c = cv.getContext('2d'); c.clearRect(0, 0, W, W); text = one(text); if (!text) return;
    const half = .88, tw = 1600, th = 520, src = document.createElement('canvas'); src.width = tw; src.height = th; const s = src.getContext('2d');
    // long wishes break into two balanced lines
    const w = text.split(' '); let lines = [text]; if (chars(text).length > 8 && w.length > 1) { let best = 1e9; for (let k = 1; k < w.length; k++) { const a = w.slice(0, k).join(' '), b = w.slice(k).join(' '), g = Math.abs(chars(a).length - chars(b).length); if (g < best) { best = g; lines = [a, b] } } }
    const gap = lines.length > 1 ? 1.02 : 0; let size = 300; const font = () => s.font = `700 ${size}px Kalam, "Noto Sans Devanagari", cursive`; font(); s.textAlign = 'center'; s.textBaseline = 'alphabetic';
    const box = () => { const a = lines.map(x => s.measureText(x)); return { w: Math.max(...a.map(x => x.width)), up: a[0].actualBoundingBoxAscent, down: a[a.length - 1].actualBoundingBoxDescent + gap * size } }; let m = box(); size = Math.min(300, 300 * (tw - 90) / m.w, 300 * (th - 34) / (m.up + m.down)); font(); m = box();
    const base = (th + m.up - m.down) / 2, dark = parseInt(colour.slice(1, 3), 16) < 140; s.lineJoin = 'round'; s.lineWidth = size * .045;
    const put = (col, dx, dy) => { s.fillStyle = s.strokeStyle = col; lines.forEach((x, k) => { const y = base + dy + k * gap * size; s.strokeText(x, tw / 2 + dx, y); s.fillText(x, tw / 2 + dx, y) }) };
    put(colour, 0, 0); s.globalCompositeOperation = 'source-atop'; put(dark ? 'rgba(0,0,0,.4)' : 'rgba(120,70,40,.28)', size * .012, size * .016); put(colour, -size * .006, -size * .008);
    s.lineWidth = size * .012; s.strokeStyle = dark ? 'rgba(255,225,205,.16)' : 'rgba(255,255,255,.9)'; lines.forEach((x, k) => s.strokeText(x, tw / 2 - size * .014, base - size * .018 + k * gap * size));
    // bend the flat lettering round the cake one pixel column at a time, then add a single soft shadow to the finished word
    const bent = document.createElement('canvas'); bent.width = bent.height = W; const d = bent.getContext('2d'), zt = 2.02, zb = 1.09, x0 = Math.ceil(spot(-half, zt, W)[0]), x1 = Math.floor(spot(half, zt, W)[0]); let i = 0; const N = 900, at = [];
    for (let k = 0; k <= N; k++) { const a = (k / N * 2 - 1) * half; at.push([k / N * tw, ...spot(a, zt, W), spot(a, zb, W)[1]]) }
    for (let x = x0; x < x1; x++) { while (i < N - 1 && at[i + 1][1] < x) i++; let j = i; while (j < N && at[j][1] < x + 1) j++; const y = at[i][2]; d.drawImage(src, at[i][0], 0, Math.max(1, Math.min(tw, at[j][0]) - at[i][0]), th, x, y, 1, at[i][3] - y) }
    d.globalCompositeOperation = 'source-atop'; const g = d.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(40,10,0,.1)'); g.addColorStop(.35, 'rgba(40,10,0,0)'); g.addColorStop(1, 'rgba(40,10,0,.34)'); d.fillStyle = g; d.fillRect(0, 0, W, W);
    c.shadowColor = 'rgba(30,5,0,.42)'; c.shadowBlur = W * .006; c.shadowOffsetX = W * .003; c.shadowOffsetY = W * .004; c.drawImage(bent, 0, 0); c.shadowColor = 'transparent';
  }

  // ---- pieces of page the system draws ----
  const field = (id, label, input, hint = '') => `<div class="o-field" data-f="${id}"><label for="o-${id}">${t(label)}</label>${input}${hint}<p class="o-err" id="e-${id}"></p></div>`;
  const pickers = (id, label, list, val) => `<fieldset class="o-field" data-f="${id}"><legend>${t(label)}</legend><div class="o-picks o-${id}">${list.map(([v, txt, pic]) => `<label><input type="radio" name="o-${id}" value="${v}" ${String(val) === String(v) ? 'checked' : ''} aria-describedby="e-${id}"><span>${pic || ''}${txt}</span></label>`).join('')}</div><p class="o-err" id="e-${id}"></p></fieldset>`;
  const stepper = (id, n, name) => `<span class="o-step" role="group" aria-label="${esc(name)}"><button type="button" data-q="${id}" data-d="-1" aria-label="${t('less')}: ${esc(name)}">−</button><output>${n}</output><button type="button" data-q="${id}" data-d="1" aria-label="${t('plus')}: ${esc(name)}">+</button></span>`;
  const foot = who => `<div class="o-send"><a class="o-go" data-go="${who}" target="_blank" rel="noopener" href="${link(who)}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300a.4.4 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .1-1.200c0-.1-.2-.2-.5-.3Z"/></svg><span>${t('send')}</span></a>
    <p class="o-note ${sent[who] ? 'sent' : ''}" data-note="${who}" aria-live="polite">${t(sent[who] ? 'sent' : who === 'food' ? 'afterFood' : 'after')}</p><p class="o-alt"><a href="tel:+${SHOP[who].wa}">${t('call')} ${SHOP[who].phone}</a><button type="button" data-copy="${who}">${t('copy')}</button><button type="button" data-fresh="${who}" ${S.done[who] ? '' : 'hidden'}>${t('fresh')}</button></p></div>`;
  const dayPick = n => { const T1 = plus(n.iso, 1), k = S.day === n.iso ? 0 : S.day === T1 ? 1 : 2, r = (v, x, on) => `<label><input type="radio" name="o-quick" value="${v}" ${on ? 'checked' : ''}><span>${x}</span></label>`;
    return `<fieldset class="o-field o-dayf" data-f="day"><legend>${t('day')}</legend><div class="o-picks o-days">${r(n.iso, t('today'), k === 0)}${r(T1, t('tomorrow'), k === 1)}<label class="o-date ${k === 2 && S.day ? 'on' : ''}"><span>${k === 2 && S.day ? long(S.day, L() ? 'hi-IN' : 'en-IN') : t('other')}</span><input id="o-day" type="date" value="${esc(S.day)}" min="${n.iso}" max="${plus(n.iso, 366)}" aria-label="${t('other')}" aria-describedby="e-day"></label></div><p class="o-err" id="e-day"></p></fieldset>` };
  function days() { const b = $('.o-days'); if (!b) return; const n = now(), T1 = plus(n.iso, 1), far = S.day && S.day !== n.iso && S.day !== T1, l = $('.o-date', b); $$('[name="o-quick"]', b).forEach(i => { i.checked = i.value === S.day; i.disabled = gone(i.value, 'evening', n) }); l.classList.toggle('on', !!far); $('span', l).textContent = far ? long(S.day, L() ? 'hi-IN' : 'en-IN') : t('other'); const d = $('#o-day'); if (d.value !== S.day) d.value = S.day;
    $$('[name="o-time"]').forEach(i => { i.disabled = gone(S.day, i.value, n); if (i.disabled && i.checked) { i.checked = false; S.time = '' } }) }
  function bakeryForm() {
    const cake = S.want !== 'pastry', n = now();
    return pickers('want', 'want', [['cake', t('cake')], ['both', t('both')], ['pastry', t('pastry')]], S.want) +
      (cake && S.theme >= 0 ? `<div class="o-field o-design"><img src="${PHOTOS[S.theme][0].replace('.webp', '-s.webp')}" alt="" width="72" height="72"><span><small>${t('design')}</small><b>${PHOTOS[S.theme][1 + L()]}</b></span><button type="button" data-theme="-1">${t('undo')}</button></div>` : '') +
      (cake ? field('writing', 'writing', `<input id="o-writing" value="${esc(S.writing)}" placeholder="${t('writingEg')}" autocomplete="off" enterkeyhint="done" aria-describedby="h-writing">`, `<p class="o-hint" id="h-writing">${t('nowrite')}</p>`) +
        pickers('flavour', 'flavour', FLAVOURS.map((f, i) => [i, f[1 + L()], `<img src="img/cake-${f[0]}-s.webp" alt="" width="64" height="64" loading="lazy">`]), S.flavour) + (S.theme >= 0 ? `<p class="o-hint o-any">${t('anyFlavour')}</p>` : '') +
        pickers('size', 'size', SIZES.map((s, i) => [i, s[L()]]), S.size) + (S.size === 3 ? field('kilo', 'kilo', `<input id="o-kilo" value="${esc(S.kilo)}" inputmode="decimal" maxlength="8" autocomplete="off" aria-describedby="e-kilo">`) : '') + pickers('egg', 'egg', [['no', t('eggless')], ['yes', t('withegg')]], S.egg) : '') +
      (S.want !== 'cake' ? `<div class="o-field o-row"><span>${t('count')}</span>${stepper('pastry', S.pastry, t('pastry'))}<small class="o-max" data-max role="status"></small></div>` : '') +
      dayPick(n) + pickers('time', 'time', ['morning', 'afternoon', 'evening'].map(k => [k, t(k)]), S.time) +
      field('you', 'you', `<input id="o-you" value="${esc(S.you)}" autocomplete="name" maxlength="60" aria-describedby="e-you">`) +
      `<details class="o-more" ${S.budget || S.note ? 'open' : ''}><summary>${t('more')}</summary>${field('budget', 'budget', `<input id="o-budget" value="${esc(S.budget)}" maxlength="40" autocomplete="off">`)}${field('note', 'note', `<textarea id="o-note" rows="2" maxlength="300">${esc(S.note)}</textarea>`)}</details>` + foot('bakery');
  }
  const price = d => d[3] ? money(d[3]) : t('confirm');
  const row = (d, pic) => `<li data-item="${d[0]}">${pic ? `<img src="img/${d[0]}-s.webp" alt="" width="72" height="72" loading="lazy">` : ''}<span><b>${d[1 + L()]}</b><small>${price(d)}</small></span>${stepper(d[0], S.qty[d[0]] || 0, d[1 + L()])}</li>`;
  const openCats = new Set();   // menu groups the visitor has opened stay open
  const fullMenu = () => `<div class="o-full"><h3>${t('full')}</h3>${MENU.map((c, i) => `<details data-cat="${i}" ${openCats.has(i) ? 'open' : ''}><summary><span>${c[L()]}</span></summary><ul class="o-dishes o-plain">${c[2].map(d => row(d)).join('')}</ul></details>`).join('')}</div>`;
  function foodForm() {
    const n = now(), s0 = slots('0', n); roll(n); if (S.fday === '0' && !s0.length && !isOpen(n)) { S.fday = '1'; S.fdate = plus(n.iso, 1); S.ftime = '' }
    const list = [...(S.fday === '0' && isOpen(n) ? [['asap', t('asap')]] : []), ...slots(S.fday, n).map(h => [h, clock(h)])]; if (S.ftime === 'asap' && !isOpen(n)) S.ftime = ''; if (S.ftime && !list.some(x => String(x[0]) === String(S.ftime))) S.ftime = '';
    return `<p class="o-open" data-open></p><ul class="o-dishes">${DISHES.map(d => row(d, 1)).join('')}</ul>${fullMenu()}<p class="o-total" data-total aria-live="polite"></p><p class="o-err" id="e-items" data-f="items" tabindex="-1"></p><p class="o-hint" id="o-big" aria-live="polite"></p>` +
      `<div class="o-two">${field('fday', 'day', `<select id="o-fday">${s0.length || isOpen(n) ? `<option value="0" ${S.fday === '0' ? 'selected' : ''}>${t('today')}</option>` : ''}<option value="1" ${S.fday === '1' ? 'selected' : ''}>${t('tomorrow')}</option></select>`)}${field('ftime', 'time', `<select id="o-ftime" aria-describedby="e-ftime"><option value="">${t('choose')}</option>${list.map(([v, x]) => `<option value="${v}" ${String(S.ftime) === String(v) ? 'selected' : ''}>${x}</option>`).join('')}</select>`)}</div>` +
      field('you2', 'you', `<input id="o-you2" value="${esc(S.you)}" autocomplete="name" maxlength="60" aria-describedby="e-you2">`) + `<p class="o-hint">${t('ready')}</p>` + field('fnote', 'note', `<textarea id="o-fnote" rows="2" maxlength="300">${esc(S.fnote)}</textarea>`) + foot('food');
  }
  function errors() {
    for (const who of ['bakery', 'food']) { const e = tries[who] ? check(who) : {}, box = $(`[data-order="${who}"]`); if (!box) continue;
      $$('[data-f]', box).forEach(f => { const k = f.dataset.f, x = e[k === 'you2' ? 'you' : k], p = f.matches('.o-err') ? f : $('.o-err', f); if (p) p.textContent = x ? t(x) : ''; f.classList.toggle('bad', !!x); $$('input,select', f).forEach(i => x ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid')) }) }
  }
  let quiet = false;
  function save() { if (quiet) return; S.saved = now().iso; try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { } try { window.claude?.hot?.snapshot?.(() => S) } catch { } }
  function links() { for (const w of ['bakery', 'food']) { $$(`[data-go="${w}"]`).forEach(a => a.href = link(w));
    if (sent[w] && sent[w] !== message(w)) { sent[w] = ''; note(w) } } }   // changed after sending: it has to be sent again
  function note(w) { const e = $(`[data-note="${w}"]`); if (e) { e.textContent = t(sent[w] ? 'sent' : w === 'food' ? 'afterFood' : 'after'); e.classList.toggle('sent', !!sent[w]) } $$(`[data-fresh="${w}"]`).forEach(b => b.hidden = !S.done[w]) }
  function fresh(w) { const b = blank(); for (const k of w === 'food' ? ['qty', 'fday', 'fdate', 'ftime', 'fnote'] : ['want', 'flavour', 'size', 'kilo', 'egg', 'writing', 'theme', 'pastry', 'day', 'time', 'budget', 'note']) S[k] = b[k]; delete S.done[w]; sent[w] = ''; tries[w] = false; all(); const o = $('#order'); o?.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); $(`[data-tab="${w === 'food' ? 'food' : 'cake'}"]`)?.focus({ preventScroll: true }) }
  let shown = '';
  function cakes() {
    const f = flav();
    $$('[data-cake]').forEach(b => { let i = $('img', b), c = $('canvas', b); const w = b.dataset.cake, id = w && w !== 'live' ? w : f[0], F = FLAVOURS.find(x => x[0] === id) || f;
      if (!i) { b.innerHTML = '<img alt="" width="1000" height="1000"><canvas width="1000" height="1000" aria-hidden="true"></canvas>'; i = $('img', b); c = $('canvas', b); if (b.dataset.eager !== undefined) i.fetchPriority = 'high' }
      const real = S.theme >= 0 && w === 'live' && b.closest('#order'); b.classList.toggle('real', !!real);
      if (real) { i.src = PHOTOS[S.theme][0]; i.alt = PHOTOS[S.theme][1 + L()]; pipe(c, '', F[3]); return }   // a chosen photo takes the place of the drawn cake
      const src = `img/cake-${id}.webp`; if (i.getAttribute('src') !== src) i.src = src; const txt = S.writing || b.dataset.sample || ''; i.alt = `${F[1 + L()]} ${t('cake')}${txt ? ': ' + txt : ''}`; pipe(c, txt, F[3]) });
  }
  function caption() { $$('#order [data-t="illus"]').forEach(e => e.textContent = t(S.theme >= 0 && !e.closest('[data-panel="food"]') ? 'chosen' : 'illus')) }
  function counts() {
    const n = count(); $$('[data-count]').forEach(e => { e.textContent = n || ''; e.hidden = !n }); $$('[data-bar]').forEach(e => e.classList.toggle('has', n > 0)); $$('[data-bartext]').forEach(e => e.textContent = n ? (L() ? `ऑर्डर में ${n}` : `${n} in your order`) : '');
    $$('[data-step]').forEach(e => { const d = ITEMS.find(x => x[0] === e.dataset.step), q = S.qty[d[0]] || 0; e.innerHTML = q ? stepper(d[0], q, d[1 + L()]) + (q >= MAX ? `<small class="o-max">${t('big')}</small>` : '') : `<button type="button" class="o-add" data-q="${d[0]}" data-d="1" aria-label="${t('add')}: ${esc(d[1 + L()])}">${t('add')}</button>` });
    $$('[data-item]').forEach(li => { const q = S.qty[li.dataset.item] || 0; $('output', li).textContent = q; li.classList.toggle('picked', q > 0) });
    $$('[data-price]').forEach(e => { const d = ITEMS.find(x => x[0] === e.dataset.price); if (d) e.textContent = price(d) });
    $$('[data-total]').forEach(e => { const m = total(); e.hidden = !n; e.innerHTML = m ? `<b>${t('total')} ${money(m)}</b>${unpriced() ? ` <small>${t('extra')}</small>` : ''}` : n ? `<b>${t('confirm')}</b>` : '' }); $$('[data-order="bakery"] .o-step output').forEach(o => o.textContent = S.pastry); $$('[data-max]').forEach(e => e.textContent = S.pastry >= MAX ? t('big') : '');
  }
  function live() { const n = now(), o = isOpen(n), k = o ? 'openNow' : n.h < SHOP.food.open ? 'opens' : 'opensTom'; $$('[data-open]').forEach(e => { e.textContent = t(k); e.classList.toggle('on', o) }) }
  function forms() { const b = $('[data-order="bakery"]'), f = $('[data-order="food"]'); if (b) b.innerHTML = bakeryForm(); if (f) f.innerHTML = foodForm() }
  function words() {
    document.documentElement.lang = S.lang; $$('[data-hi]').forEach(e => { if (e.dataset.en === undefined) e.dataset.en = e.textContent; e.textContent = L() ? e.dataset.hi : e.dataset.en });
    $$('[data-hi-label]').forEach(e => { if (e.dataset.enLabel === undefined) e.dataset.enLabel = e.getAttribute('aria-label') || ''; e.setAttribute('aria-label', L() ? e.dataset.hiLabel : e.dataset.enLabel) });
    $$('[data-hi-alt]').forEach(e => { if (e.dataset.enAlt === undefined) e.dataset.enAlt = e.alt; e.alt = L() ? e.dataset.hiAlt : e.dataset.enAlt }); $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === S.lang));
  }
  function all() { words(); forms(); gallery(); menus(); $$('[data-writing]').forEach(i => i.value = S.writing); counts(); cakes(); caption(); days(); live(); errors(); links(); save(); subs.forEach(f => f(S)) }
  function soft() { days(); counts(); live(); errors(); links(); save(); subs.forEach(f => f(S)) }
  function redraw(who, focus) { const b = $(`[data-order="${who}"]`); if (!b) return; b.innerHTML = who === 'bakery' ? bakeryForm() : foodForm(); live(); days(); errors(); counts(); links(); if (focus) $(focus)?.focus({ preventScroll: true }) }

  function tab(k, focus) { $$('[data-tab]').forEach(b => { const on = b.dataset.tab === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus() }); $$('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== k); subs.forEach(f => f(S)) }
  function route(e) {   // #order-cake and #order-food open the right side of the order section
    const h = location.hash.slice(1); if (h === 'order-cake' || h === 'order-food') { tab(h.slice(6)); const o = $('#order'); if (o) requestAnimationFrame(() => o.scrollIntoView({ behavior: calm || !e ? 'auto' : 'smooth', block: 'start' })) }
  }
  async function copy(who, b) {
    const m = message(who); let ok = false; try { await navigator.clipboard.writeText(m); ok = true } catch { const a = document.createElement('textarea'); a.value = m; a.style.cssText = 'position:fixed;opacity:0;font-size:16px'; document.body.append(a); a.select(); a.setSelectionRange(0, m.length); try { ok = document.execCommand('copy') } catch { } a.remove() }
    b.textContent = t(ok ? 'copied' : 'nocopy'); setTimeout(() => { if (b.isConnected) b.textContent = t('copy') }, 2600);
  }
  function setQty(id, d, box) {
    if (id === 'pastry') S.pastry = Math.max(1, Math.min(MAX, S.pastry + d)); else { const was = S.qty[id] || 0, q = Math.max(0, Math.min(MAX, was + d)); if (q) S.qty[id] = q; else delete S.qty[id]; const h = $('#o-big'); if (h) h.textContent = was + d > MAX ? t('big') : '' }
    soft(); if (box) ($(`[data-q="${id}"][data-d="${d}"]`, box) || $('[data-q]', box))?.focus({ preventScroll: true });
  }
  function gallery() { $$('[data-photos]').forEach(g => { g.hidden = !PHOTOS.length; const l = $('[data-photolist]', g) || g; l.innerHTML = PHOTOS.map((p, i) => `<figure><img src="${esc(p[0])}" alt="${esc(p[1 + L()])}" loading="lazy"><figcaption><span>${esc(p[1 + L()])}</span>${p[3] ? `<a href="#order-cake" data-theme="${i}" aria-label="${t('like')}: ${esc(p[1 + L()])}">${t('like')}</a>` : ''}</figcaption></figure>`).join('') }) }
  function menus() {   // the whole printed menu with prices, for reading and adding
    $$('[data-fullmenu]').forEach(m => m.innerHTML = MENU.map(c => `<section><h3>${c[L()]}</h3><ul>${c[2].map(d => `<li><span class="m-name">${d[1 + L()]}</span><span class="m-price">${price(d)}</span><span data-step="${d[0]}"></span></li>`).join('')}</ul></section>`).join(''));
  }
  function map() {
    $$('[data-map]').forEach(m => { if (/claude|anthropic/.test(location.hostname + document.referrer) || location.protocol === 'file:') return;   // Claude previews block Google's map, so the drawn address card stays
      const go = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { go.disconnect(); m.innerHTML = '<iframe title="Google map of Sharma Bakers and Sharma Fast Food, Tehsil Chowk, Kangra" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0" src="https://www.google.com/maps?q=Sharma+Fast+Food,+Tehsil+Chowk,+Kangra,+Himachal+Pradesh+176001&z=17&output=embed"></iframe>' } }, { rootMargin: '300px' }); go.observe(m) });
  }
  function clean(d) {   // only accept saved values that still make sense
    const o = blank(); if (!d || typeof d !== 'object') return o; for (const k of ['writing', 'kilo', 'you', 'budget', 'note', 'fnote']) if (typeof d[k] === 'string') o[k] = (k === 'writing' ? chars(d[k]).slice(0, 24).join('') : d[k].slice(0, 300)).replace(/[\uD800-\uDBFF]$/, '');
    if (d.lang === 'hi') o.lang = 'hi'; if (['cake', 'both', 'pastry'].includes(d.want)) o.want = d.want; const pick = (v, list) => Number.isInteger(v) && v >= 0 && v < list.length; if (pick(d.flavour, FLAVOURS)) o.flavour = d.flavour; if (pick(d.size, SIZES)) o.size = d.size; if (['yes', 'no'].includes(d.egg)) o.egg = d.egg; if (d.pastry >= 1 && d.pastry <= MAX) o.pastry = Math.round(d.pastry);
    if (typeof d.day === 'string' && d.day >= now().iso) o.day = d.day; if (['morning', 'afternoon', 'evening'].includes(d.time)) o.time = d.time; if (Number.isInteger(d.theme) && PHOTOS[d.theme]?.[3]) o.theme = d.theme; for (const [id] of ITEMS) { const q = d.qty?.[id]; if (q >= 1 && q <= MAX) o.qty[id] = Math.round(q) } for (const w of ['bakery', 'food']) if (d.done?.[w] === true) o.done[w] = true;
    if (Object.keys(o.qty).length || +d.ftime && d.fdate >= now().iso) {   // a chosen pickup time is kept with the basket; one that has passed must be chosen again
      const T0 = now().iso, on = [T0, plus(T0, 1)].includes(d.fdate) ? d.fdate : !d.fdate && d.saved === T0 && (d.fday === '0' || d.fday === '1') ? plus(T0, +d.fday) : ''; if (on) { o.fdate = on; o.fday = on === T0 ? '0' : '1' }
      o.ftime = d.ftime === 'asap' ? 'asap' : on && +d.ftime ? String(+d.ftime) : '' }
    return o;
  }
  function start(saved) {
    if (!saved?.qty) try { saved = JSON.parse(localStorage.getItem(KEY)) } catch { } S = clean(saved);
    document.addEventListener('click', e => {
      const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
      if (d.q) { const box = b.closest('[data-step],li,.o-row'); setQty(d.q, +d.d, box) } else if (d.lang) { S.lang = d.lang; all(); if (!b.offsetParent) $$('[data-lang]').find(x => x.offsetParent)?.focus({ preventScroll: true }) } else if (d.tab) tab(d.tab); else if (d.copy) copy(d.copy, b); else if (d.fresh) fresh(d.fresh);
      else if (d.flavour) { const i = FLAVOURS.findIndex(f => f[0] === d.flavour); if (i >= 0) { S.flavour = i; if (S.want === 'pastry') S.want = 'both'; redraw('bakery'); cakes(); soft() } }
      else if (d.theme) { S.theme = +d.theme; if (S.want === 'pastry') S.want = 'both'; redraw('bakery', S.theme < 0 ? '#o-writing' : ''); cakes(); caption(); soft() }
      else if (d.want) { S.want = d.want; redraw('bakery'); soft() }
      else if (d.go) { tries[d.go] = true; const moved = d.go === 'food' && roll(), er = check(d.go), k = Object.keys(er)[0]; if (d.go === 'food' && (k || moved)) redraw('food'); errors(); links(); b.href = link(d.go);
        if (k) { e.preventDefault(); const f = $(`[data-order="${d.go}"] [data-f="${k === 'you' && d.go === 'food' ? 'you2' : k}"]`), i = f?.matches('.o-err') ? f : f && $('input,select', f); i?.focus({ preventScroll: true }); f?.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }) }
        else { sent[d.go] = message(d.go); S.done[d.go] = true; note(d.go); save() } }
      const h = b.getAttribute('href'); if ((h === '#order-cake' || h === '#order-food') && location.hash === h) { e.preventDefault(); route(true) }
    });
    document.addEventListener('keydown', e => { const b = e.target.closest?.('[data-tab]'); if (b && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); tab(b.dataset.tab === 'cake' ? 'food' : 'cake', true) } if (e.key === 'Enter' && e.target.matches?.('.o-field input')) e.preventDefault() });
    let composing = false; document.addEventListener('compositionstart', () => composing = true); document.addEventListener('compositionend', e => { composing = false; if (e.target.matches?.('[data-writing]')) e.target.dispatchEvent(new Event('input', { bubbles: true })); else typed(e) });
    const typed = e => { const id = e.target.id || '', k = id.slice(2); if (!id.startsWith('o-')) return;
      if (k === 'writing') { const c = chars(e.target.value), h = $('#h-writing'); if (c.length > 24 && !composing) e.target.value = c.slice(0, 24).join(''); S.writing = e.target.value; if (h) h.textContent = t(c.length >= 24 ? 'limit' : 'nowrite'); $$('[data-writing]').forEach(i => { if (i !== e.target) i.value = S.writing }); cakes(); soft() }
      else if (k === 'you2') { S.you = e.target.value; const o = $('#o-you'); if (o) o.value = S.you; soft() } else if (k === 'you') { S.you = e.target.value; const o = $('#o-you2'); if (o) o.value = S.you; soft() }
      else if (['budget', 'note', 'fnote', 'day', 'kilo'].includes(k)) { S[k] = e.target.value; soft() } };
    document.addEventListener('input', e => { if (e.target.matches('[data-writing]')) { const c = chars(e.target.value); if (c.length > 24 && !composing) e.target.value = c.slice(0, 24).join(''); S.writing = e.target.value; const o = $('#o-writing'); if (o) o.value = S.writing; cakes(); soft() } else typed(e) });
    document.addEventListener('change', e => { const n = e.target.name, v = e.target.value, id = e.target.id;
      if (n === 'o-want') { S.want = v; redraw('bakery', `[name="o-want"][value="${v}"]`); soft() } else if (n === 'o-flavour') { S.flavour = +v; cakes(); soft() } else if (n === 'o-size') { const was = S.size; S.size = +v; if (was === 3 || S.size === 3) redraw('bakery', `[name="o-size"][value="${v}"]`); soft() } else if (n === 'o-quick') { S.day = v; soft() } else if (n === 'o-time') { S.time = v; soft() } else if (n === 'o-egg') { S.egg = v; soft() }
      else if (id === 'o-fday') { S.fday = v; S.fdate = plus(now().iso, +v); S.ftime = v === '0' && isOpen() ? 'asap' : ''; redraw('food', '#o-fday'); soft() } else if (id === 'o-ftime') { S.ftime = v; soft() } });
    all(); $$('[data-writing]').forEach(i => i.value = S.writing); tab('cake'); map(); document.addEventListener('toggle', e => { const c = e.target.dataset?.cat; if (c) e.target.open ? openCats.add(+c) : openCats.delete(+c) }, true); route(); addEventListener('hashchange', route);
    let last = now(); const wake = () => { const n = now();
      const f = document.activeElement?.closest?.('[data-order="food"]') ? document.activeElement : null, day = n.iso !== last.iso;
      if (day || isOpen(n) !== isOpen(last) && !f) redraw('food', day && f?.id ? '#' + f.id : ''); last = n; days(); live(); links(); const d = $('#o-day'); if (d) d.min = n.iso }; setInterval(wake, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { wake(); if (!document.activeElement?.closest?.('[data-order]')) redraw('food') } });
    addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; try { S = clean(JSON.parse(e.newValue)) } catch { return } quiet = true; try { all() } finally { quiet = false } });   // two open tabs share one order
    if (document.fonts) {   // the icing font may arrive after the page: ask again when its stylesheet lands, then redraw
      const ice = () => document.fonts.load('700 100px Kalam', 'Aमाँ').then(f => { if (f.length) cakes() }, () => { }); ice(); addEventListener('load', ice);
      $$('link[rel=stylesheet]').forEach(l => l.addEventListener('load', () => setTimeout(ice, 30)));
    }
  }
  if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
  return { get state() { return S }, message, link, check, now, slots, on: f => { subs.push(f); f(S) }, set: o => { Object.assign(S, o); if ('fday' in o) S.fdate = plus(now().iso, +S.fday); all() }, tab, pipe, calm, flav };
})();

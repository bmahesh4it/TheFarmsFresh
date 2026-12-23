import type { Text } from '../i18n';

/** Date the figures in this file were last checked. Update it whenever you re-check them. */
export const CHECKED_ON: Text = ['23 December 2026', '23 दिसंबर 2026'];

export interface MspRow {
  crop: Text;
  price: number;
  previous: number;
}

export const MSP_TABLES: { id: string; title: Text; note: Text; source: string; rows: MspRow[] }[] = [
  {
    id: 'rabi',
    title: ['Rabi crops: marketing season 2027-28', 'रबी फसलें: विपणन वर्ष 2027-28'],
    note: ['For the crop now in the field, sold from spring 2027.', 'अभी खेत में खड़ी फसल के लिए, जो 2027 के बसंत से बिकेगी।'],
    source: 'https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160617&id=160617&lang=1&reg=3',
    rows: [
      { crop: ['Wheat', 'गेहूं'], price: 2610, previous: 2585 },
      { crop: ['Barley', 'जौ'], price: 2286, previous: 2150 },
      { crop: ['Gram', 'चना'], price: 5958, previous: 5875 },
      { crop: ['Lentil (Masur)', 'मसूर'], price: 7390, previous: 7000 },
      { crop: ['Rapeseed & mustard', 'सरसों और तोरिया'], price: 6613, previous: 6200 },
      { crop: ['Safflower', 'कुसुम'], price: 7215, previous: 6540 },
    ],
  },
  {
    id: 'kharif',
    title: ['Kharif crops: marketing season 2026-27', 'खरीफ फसलें: विपणन वर्ष 2026-27'],
    note: ['For the crop harvested in autumn 2026.', '2026 की शरद ऋतु में कटी फसल के लिए।'],
    source: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2260618&lang=1&reg=3',
    rows: [
      { crop: ['Paddy, common', 'धान, सामान्य'], price: 2441, previous: 2369 },
      { crop: ['Paddy, Grade A', 'धान, ग्रेड ए'], price: 2461, previous: 2389 },
      { crop: ['Jowar, hybrid', 'ज्वार, संकर'], price: 4023, previous: 3699 },
      { crop: ['Jowar, Maldandi', 'ज्वार, मालदंडी'], price: 4073, previous: 3749 },
      { crop: ['Bajra', 'बाजरा'], price: 2900, previous: 2775 },
      { crop: ['Ragi', 'रागी'], price: 5205, previous: 4886 },
      { crop: ['Maize', 'मक्का'], price: 2410, previous: 2400 },
      { crop: ['Tur (Arhar)', 'अरहर (तुअर)'], price: 8450, previous: 8000 },
      { crop: ['Moong', 'मूंग'], price: 8780, previous: 8768 },
      { crop: ['Urad', 'उड़द'], price: 8200, previous: 7800 },
      { crop: ['Groundnut', 'मूंगफली'], price: 7517, previous: 7263 },
      { crop: ['Sunflower seed', 'सूरजमुखी'], price: 8343, previous: 7721 },
      { crop: ['Soybean, yellow', 'सोयाबीन, पीला'], price: 5708, previous: 5328 },
      { crop: ['Sesamum (Til)', 'तिल'], price: 10346, previous: 9846 },
      { crop: ['Nigerseed', 'रामतिल'], price: 10052, previous: 9537 },
      { crop: ['Cotton, medium staple', 'कपास, मध्यम रेशा'], price: 8267, previous: 7710 },
      { crop: ['Cotton, long staple', 'कपास, लंबा रेशा'], price: 8667, previous: 8110 },
    ],
  },
];

export interface Scheme {
  id: string;
  name: Text;
  purpose: Text;
  benefit: Text;
  who: Text;
  apply: Text;
  warning?: Text;
  url: string;
}

export const SCHEMES: Scheme[] = [
  {
    id: 'pm-kisan', name: ['PM-KISAN', 'पीएम-किसान सम्मान निधि'], purpose: ['Income support', 'आय सहायता'],
    benefit: ['₹6,000 a year, paid to your bank account in three instalments of ₹2,000.', '₹6,000 सालाना, ₹2,000 की तीन किस्तों में सीधे बैंक खाते में।'],
    who: ['Farmer families who own cultivable land. Income tax payers, most government employees, pensioners getting ₹10,000 or more a month and some professionals are excluded.', 'खेती योग्य जमीन के मालिक किसान परिवार। आयकर दाता, अधिकतर सरकारी कर्मचारी, ₹10,000 या अधिक मासिक पेंशन वाले और कुछ पेशेवर पात्र नहीं।'],
    apply: ['Register on the website or at a Common Service Centre. eKYC and an Aadhaar-linked bank account are required.', 'वेबसाइट या जन सेवा केंद्र (CSC) पर पंजीकरण करें। eKYC और आधार से जुड़ा बैंक खाता जरूरी है।'],
    url: 'https://www.pmkisan.gov.in/',
  },
  {
    id: 'pmfby', name: ['PM Fasal Bima Yojana', 'पीएम फसल बीमा योजना'], purpose: ['Crop insurance', 'फसल बीमा'],
    benefit: ['You pay at most 2% of the sum insured for kharif, 1.5% for rabi, and 5% for commercial and horticultural crops. Government pays the rest.', 'किसान का अधिकतम प्रीमियम: खरीफ 2%, रबी 1.5%, व्यावसायिक व बागवानी फसल 5% (बीमित राशि का)। बाकी सरकार देती है।'],
    who: ['Farmers growing a notified crop in a notified area. Not every state takes part.', 'अधिसूचित क्षेत्र में अधिसूचित फसल उगाने वाले किसान। सभी राज्य इसमें शामिल नहीं हैं।'],
    apply: ['Apply through your bank, a Common Service Centre or the website before the season’s cut-off date.', 'मौसम की अंतिम तिथि से पहले बैंक, जन सेवा केंद्र या वेबसाइट से आवेदन करें।'],
    warning: ['Report local calamity or post-harvest loss within 72 hours. Call 14447.', 'स्थानीय आपदा या कटाई के बाद के नुकसान की सूचना 72 घंटे के भीतर 14447 पर दें।'],
    url: 'https://pmfby.gov.in/',
  },
  {
    id: 'kcc', name: ['Kisan Credit Card (KCC)', 'किसान क्रेडिट कार्ड (केसीसी)'], purpose: ['Low-interest loan', 'सस्ता ऋण'],
    benefit: ['Short-term loans up to ₹3 lakh at 7% interest, or 4% if you repay on time. No collateral needed up to ₹2 lakh.', '₹3 लाख तक का अल्पकालीन ऋण 7% ब्याज पर, समय पर चुकाने पर 4%। ₹2 लाख तक बिना गारंटी।'],
    who: ['Owners, tenant farmers and sharecroppers, plus dairy, poultry and fish farmers.', 'भूमि मालिक, किराएदार किसान, बटाईदार, तथा डेयरी, मुर्गी और मछली पालक।'],
    apply: ['Ask at any bank or cooperative society with identity proof, land papers and crop details.', 'पहचान पत्र, जमीन के कागज और फसल विवरण लेकर किसी बैंक या सहकारी समिति में जाएं।'],
    warning: ['A higher ₹5 lakh limit has been announced. Ask your bank which limit it applies.', '₹5 लाख की बढ़ी सीमा की घोषणा हुई है। बैंक से पूछें कि कौन सी सीमा लागू है।'],
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238004&lang=1&reg=3',
  },
  {
    id: 'pdmc', name: ['Per Drop More Crop', 'प्रति बूंद अधिक फसल'], purpose: ['Drip and sprinkler subsidy', 'ड्रिप और स्प्रिंकलर अनुदान'],
    benefit: ['55% assistance for small and marginal farmers and 45% for others, up to 5 hectares. Some states add more.', 'छोटे व सीमांत किसानों को 55%, अन्य को 45% सहायता, 5 हेक्टेयर तक। कुछ राज्य अतिरिक्त देते हैं।'],
    who: ['Farmers installing drip or sprinkler irrigation.', 'ड्रिप या स्प्रिंकलर लगाने वाले किसान।'],
    apply: ['Apply to your state agriculture or horticulture department before buying the system.', 'सिस्टम खरीदने से पहले राज्य के कृषि या बागवानी विभाग में आवेदन करें।'],
    url: 'https://pdmc.da.gov.in/',
  },
  {
    id: 'smam', name: ['Farm machinery subsidy (SMAM)', 'कृषि यंत्र अनुदान (SMAM)'], purpose: ['Machines and equipment', 'मशीन और उपकरण'],
    benefit: ['50% of machine cost for small, marginal, women, SC/ST and North-East/Himalayan farmers; 40% for others. Each machine has a maximum limit.', 'छोटे, सीमांत, महिला, SC/ST और पूर्वोत्तर/हिमालयी किसानों को 50%, अन्य को 40%। हर मशीन की अधिकतम सीमा तय है।'],
    who: ['Individual farmers. If there are too many applications, states may use a lottery.', 'व्यक्तिगत किसान। आवेदन अधिक होने पर राज्य लॉटरी कर सकते हैं।'],
    apply: ['Apply on your state’s farm machinery portal. A Soil Health Card may be asked for.', 'राज्य के कृषि यंत्र पोर्टल पर आवेदन करें। मृदा स्वास्थ्य कार्ड मांगा जा सकता है।'],
    url: 'https://agrimachinery.nic.in/',
  },
  {
    id: 'shc', name: ['Soil Health Card', 'मृदा स्वास्थ्य कार्ड'], purpose: ['Soil testing', 'मिट्टी जांच'],
    benefit: ['A report on your soil’s nutrients with crop-wise fertiliser advice.', 'मिट्टी के पोषक तत्वों की रिपोर्ट और फसल अनुसार खाद की सलाह।'],
    who: ['All farmers.', 'सभी किसान।'],
    apply: ['Contact your agriculture office, KVK or nearest soil testing lab.', 'कृषि कार्यालय, केवीके या नजदीकी मिट्टी जांच लैब से संपर्क करें।'],
    url: 'https://soilhealth.dac.gov.in/',
  },
  {
    id: 'pmkmy', name: ['PM Kisan Maandhan', 'पीएम किसान मानधन'], purpose: ['Pension', 'पेंशन'],
    benefit: ['At least ₹3,000 pension a month after age 60. You pay ₹55–₹200 a month by joining age, and government adds the same.', '60 वर्ष के बाद कम से कम ₹3,000 मासिक पेंशन। उम्र अनुसार ₹55–₹200 मासिक अंशदान, उतना ही सरकार देती है।'],
    who: ['Farmers aged 18–40 with up to 2 hectares, whose names were in land records on 1 August 2019. NPS, ESI and EPF members are excluded.', '18–40 वर्ष के किसान, 2 हेक्टेयर तक जमीन, नाम 1 अगस्त 2019 को भू-अभिलेख में हो। NPS, ESI, EPF सदस्य पात्र नहीं।'],
    apply: ['Enrol at a Common Service Centre with Aadhaar and bank passbook.', 'आधार और बैंक पासबुक लेकर जन सेवा केंद्र पर नामांकन करें।'],
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2309204&lang=1&reg=48',
  },
  {
    id: 'pkvy', name: ['Organic farming (PKVY)', 'जैविक खेती (PKVY)'], purpose: ['Organic farming', 'जैविक खेती'],
    benefit: ['₹31,500 per hectare over 3 years, of which ₹15,000 comes directly to the farmer for organic inputs.', '3 साल में ₹31,500 प्रति हेक्टेयर, जिसमें ₹15,000 जैविक सामग्री के लिए सीधे किसान को।'],
    who: ['Farmers who join an organic cluster.', 'जैविक क्लस्टर में शामिल किसान।'],
    apply: ['Ask your district agriculture office about clusters near you.', 'पास के क्लस्टर के लिए जिला कृषि कार्यालय से पूछें।'],
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294268&lang=1&reg=1',
  },
  {
    id: 'nmnf', name: ['National Mission on Natural Farming', 'राष्ट्रीय प्राकृतिक खेती मिशन'], purpose: ['Chemical-free farming', 'रसायन मुक्त खेती'],
    benefit: ['₹4,000 per acre a year for 2 years, for up to 1 acre per farmer.', '2 साल तक ₹4,000 प्रति एकड़ सालाना, प्रति किसान 1 एकड़ तक।'],
    who: ['Farmers in the mission’s village clusters.', 'मिशन के गांव क्लस्टर के किसान।'],
    apply: ['Contact your Krishi Sakhi, KVK or agriculture office.', 'कृषि सखी, केवीके या कृषि कार्यालय से संपर्क करें।'],
    url: 'https://naturalfarming.dac.gov.in/',
  },
  {
    id: 'enam', name: ['e-NAM', 'ई-नाम'], purpose: ['Online mandi', 'ऑनलाइन मंडी'],
    benefit: ['More traders can bid for your produce online, and payment comes to your bank account.', 'ज्यादा व्यापारी ऑनलाइन बोली लगाते हैं और भुगतान बैंक खाते में आता है।'],
    who: ['Farmers selling through a mandi connected to e-NAM.', 'ई-नाम से जुड़ी मंडी में बेचने वाले किसान।'],
    apply: ['Register free at the mandi or online with identity proof and bank details.', 'पहचान पत्र और बैंक विवरण से मंडी या ऑनलाइन मुफ्त पंजीकरण करें।'],
    url: 'https://enam.gov.in/',
  },
  {
    id: 'aif', name: ['Agriculture Infrastructure Fund', 'कृषि अवसंरचना कोष'], purpose: ['Warehouse and cold storage loan', 'गोदाम और कोल्ड स्टोर ऋण'],
    benefit: ['3% interest relief on loans up to ₹2 crore, for up to 7 years.', '₹2 करोड़ तक के ऋण पर 7 साल तक 3% ब्याज छूट।'],
    who: ['Farmers, producer organisations, cooperatives, self-help groups and agri businesses.', 'किसान, एफपीओ, सहकारी समितियां, स्वयं सहायता समूह और कृषि उद्यमी।'],
    apply: ['Apply online with a project report.', 'परियोजना रिपोर्ट के साथ ऑनलाइन आवेदन करें।'],
    warning: ['Running on a temporary extension to 31 March 2027. Ask your bank if it is approving new loans before spending money.', 'योजना 31 मार्च 2027 तक अस्थायी रूप से बढ़ी है। खर्च से पहले बैंक से पूछें कि नए ऋण मंजूर हो रहे हैं या नहीं।'],
    url: 'https://agriinfra.dac.gov.in/',
  },
  {
    id: 'kusum', name: ['PM-KUSUM solar pumps', 'पीएम-कुसुम सोलर पंप'], purpose: ['Solar irrigation', 'सौर सिंचाई'],
    benefit: ['The first phase gave large subsidies on solar pumps. New terms are awaited.', 'पहले चरण में सोलर पंप पर बड़ा अनुदान था। नई शर्तों का इंतजार है।'],
    who: ['To be announced under the proposed second phase.', 'प्रस्तावित दूसरे चरण में घोषित होगा।'],
    apply: ['Check only the official website or your state’s energy agency.', 'केवल आधिकारिक वेबसाइट या राज्य की ऊर्जा एजेंसी से जानकारी लें।'],
    warning: ['Only projects already in the pipeline are being completed. Beware of fake websites asking for a registration fee.', 'अभी केवल पहले से स्वीकृत परियोजनाएं पूरी हो रही हैं। पंजीकरण शुल्क मांगने वाली नकली वेबसाइटों से बचें।'],
    url: 'https://pmkusum.mnre.gov.in/',
  },
];

export const HELPLINES: { name: Text; number: string; dial: string; detail: Text }[] = [
  { name: ['Kisan Call Centre', 'किसान कॉल सेंटर'], number: '1800-180-1551', dial: '18001801551', detail: ['Free farming advice in 22 languages, 6 am to 10 pm every day', '22 भाषाओं में मुफ्त खेती सलाह, रोज सुबह 6 से रात 10 बजे'] },
  { name: ['Crop insurance', 'फसल बीमा'], number: '14447', dial: '14447', detail: ['Report crop loss within 72 hours', 'फसल नुकसान की सूचना 72 घंटे में दें'] },
  { name: ['PM-KISAN', 'पीएम-किसान'], number: '155261', dial: '155261', detail: ['Check instalment and application status', 'किस्त और आवेदन की स्थिति जानें'] },
  { name: ['Animal health', 'पशु चिकित्सा'], number: '1962', dial: '1962', detail: ['Mobile veterinary van, in states where available', 'चलित पशु चिकित्सा वाहन, जहां उपलब्ध हो'] },
  { name: ['e-NAM', 'ई-नाम'], number: '1800-270-0224', dial: '18002700224', detail: ['Help with online mandi trading', 'ऑनलाइन मंडी व्यापार में मदद'] },
  { name: ['Emergency', 'आपातकाल'], number: '112', dial: '112', detail: ['Police, fire and ambulance', 'पुलिस, अग्निशमन और एम्बुलेंस'] },
];

export const LINKS: { name: Text; url: string }[] = [
  { name: ['Weather forecast and warnings (IMD)', 'मौसम पूर्वानुमान और चेतावनी (IMD)'], url: 'https://mausam.imd.gov.in/' },
  { name: ['Daily mandi prices (Agmarknet)', 'दैनिक मंडी भाव (Agmarknet)'], url: 'https://agmarknet.gov.in/' },
  { name: ['Find your Krishi Vigyan Kendra', 'अपना कृषि विज्ञान केंद्र खोजें'], url: 'https://kvk.icar.gov.in/' },
  { name: ['Find any government scheme (myScheme)', 'कोई भी सरकारी योजना खोजें (myScheme)'], url: 'https://www.myscheme.gov.in/' },
];

export const FAQS: { q: Text; a: Text }[] = [
  { q: ['My PM-KISAN money has not come. What should I do?', 'पीएम-किसान का पैसा नहीं आया। क्या करूं?'], a: ['Open “Know Your Status” on the PM-KISAN website. Check that eKYC is complete, Aadhaar is linked to your bank account and land records are verified. If it is still stuck, call 155261 or visit your agriculture office.', 'पीएम-किसान वेबसाइट पर “Know Your Status” देखें। eKYC पूरी हो, आधार बैंक खाते से जुड़ा हो और भू-अभिलेख सत्यापित हों। फिर भी समस्या हो तो 155261 पर कॉल करें या कृषि कार्यालय जाएं।'] },
  { q: ['Hail or flood damaged my insured crop. What now?', 'ओले या बाढ़ से बीमित फसल खराब हो गई। अब क्या करें?'], a: ['Call 14447 within 72 hours. Take photos, and keep your policy number, survey number and bank details ready. Note your complaint number.', '72 घंटे के भीतर 14447 पर कॉल करें। फोटो लें; पॉलिसी नंबर, खसरा नंबर और बैंक विवरण तैयार रखें। शिकायत नंबर लिख लें।'] },
  { q: ['Will the government always buy my crop at MSP?', 'क्या सरकार हमेशा मेरी फसल एमएसपी पर खरीदेगी?'], a: ['No. MSP is announced for these crops, but buying depends on your state, the crop, open centres and quality limits such as moisture. Register early and ask your nearest centre.', 'नहीं। एमएसपी घोषित होता है, पर खरीद राज्य, फसल, खुले केंद्र और नमी जैसे गुणवत्ता नियमों पर निर्भर है। जल्दी पंजीकरण करें और नजदीकी केंद्र से पूछें।'] },
  { q: ['How do I know which fertiliser my field needs?', 'कैसे जानूं कि खेत को कौन सी खाद चाहिए?'], a: ['Test your soil. The report gives fertiliser advice for your crop, so you do not spend on what the soil already has.', 'मिट्टी की जांच कराएं। रिपोर्ट में फसल के अनुसार खाद की सलाह होती है, जिससे फालतू खर्च बचता है।'] },
  { q: ['How can I avoid fake seed and pesticide?', 'नकली बीज और दवा से कैसे बचूं?'], a: ['Buy from a licensed dealer, check the seal, batch number and expiry date, and always take a proper bill. Keep the bill and packet until harvest.', 'लाइसेंसधारी दुकान से खरीदें; सील, बैच नंबर और अंतिम तिथि देखें; पक्का बिल लें। बिल और पैकेट कटाई तक रखें।'] },
];

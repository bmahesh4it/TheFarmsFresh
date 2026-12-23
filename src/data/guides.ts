import type { Text } from '../i18n';

export interface Guide {
  id: string;
  title: Text;
  intro: Text;
  sections: { heading: Text; points: Text[] }[];
}

export const GUIDES: Guide[] = [
  {
    id: 'soil', title: ['Soil and fertiliser', 'मिट्टी और खाद'],
    intro: ['Test first, then feed the soil. It saves money and keeps the land productive.', 'पहले जांच, फिर खाद। इससे पैसा बचता है और जमीन उपजाऊ रहती है।'],
    sections: [
      { heading: ['How to take a soil sample', 'मिट्टी का नमूना कैसे लें'], points: [
        ['Sample after harvest, before adding manure or fertiliser.', 'कटाई के बाद, खाद डालने से पहले नमूना लें।'],
        ['Walk in a zigzag and dig at 8–10 spots, about 15 cm deep.', 'टेढ़े-मेढ़े चलकर 8–10 जगह से लगभग 15 सेमी गहराई की मिट्टी लें।'],
        ['Avoid bunds, trees, manure heaps and wet spots.', 'मेड़, पेड़, खाद के ढेर और गीली जगह से न लें।'],
        ['Mix it, keep about half a kilo, dry it in shade and label it with your name and field number.', 'मिलाकर लगभग आधा किलो रखें, छाया में सुखाएं, नाम और खेत नंबर लिखें।'],
      ] },
      { heading: ['Use fertiliser well', 'खाद का सही उपयोग'], points: [
        ['Follow your soil test, not your neighbour’s dose.', 'पड़ोसी की मात्रा नहीं, अपनी मिट्टी जांच का पालन करें।'],
        ['Give nitrogen (urea) in 2–3 parts, when the crop needs it.', 'नाइट्रोजन (यूरिया) 2–3 बार में, जरूरत के समय दें।'],
        ['Do not spread urea before heavy rain or in standing water.', 'तेज बारिश से पहले या भरे पानी में यूरिया न डालें।'],
        ['Too much urea invites pests and makes crops fall over.', 'अधिक यूरिया से कीट बढ़ते हैं और फसल गिरती है।'],
      ] },
      { heading: ['Build healthy soil', 'मिट्टी को स्वस्थ बनाएं'], points: [
        ['Add well-rotted farmyard manure or vermicompost every year. Fresh dung attracts termites.', 'हर साल सड़ी गोबर खाद या केंचुआ खाद डालें। कच्चे गोबर से दीमक लगती है।'],
        ['Grow dhaincha or sunn hemp as green manure before paddy.', 'धान से पहले ढैंचा या सनई की हरी खाद लें।'],
        ['Rotate cereals with pulses.', 'अनाज के बाद दलहन उगाएं।'],
        ['Never burn crop residue. It destroys nutrients and useful soil life.', 'फसल अवशेष कभी न जलाएं। इससे पोषक तत्व और उपयोगी जीव नष्ट होते हैं।'],
      ] },
    ],
  },
  {
    id: 'water', title: ['Water and irrigation', 'पानी और सिंचाई'],
    intro: ['Water at the right stage matters more than a lot of water.', 'ज्यादा पानी से जरूरी है सही समय पर पानी।'],
    sections: [
      { heading: ['Choose a method', 'तरीका चुनें'], points: [
        ['Drip: vegetables, fruit, cotton and sugarcane. Saves the most water.', 'ड्रिप: सब्जी, फल, कपास, गन्ना। सबसे अधिक पानी बचाती है।'],
        ['Sprinkler: wheat, gram, groundnut and uneven or sandy land.', 'स्प्रिंकलर: गेहूं, चना, मूंगफली और ऊंची-नीची या रेतीली जमीन।'],
        ['Furrow: water every second furrow for row crops when water is short.', 'नाली: पानी कम हो तो कतार वाली फसल में एक छोड़कर एक नाली में पानी दें।'],
      ] },
      { heading: ['Save water', 'पानी बचाएं'], points: [
        ['Level the field, with laser levelling if you can hire it.', 'खेत समतल करें, संभव हो तो लेजर लेवलर से।'],
        ['Irrigate in the early morning or evening.', 'सुबह जल्दी या शाम को सिंचाई करें।'],
        ['Cover soil with straw or crop residue.', 'मिट्टी को पुआल या फसल अवशेष से ढकें।'],
        ['Collect rain in a farm pond and strengthen bunds before June.', 'खेत तालाब में बारिश का पानी जमा करें; जून से पहले मेड़ मजबूत करें।'],
      ] },
      { heading: ['When rain fails or floods', 'सूखा या बाढ़ होने पर'], points: [
        ['Dry spell: weed, mulch and save water for flowering stage.', 'सूखा: निराई और मल्च करें, फूल की अवस्था के लिए पानी बचाएं।'],
        ['Flood: drain water quickly, then ask your KVK about recovery feeding.', 'बाढ़: जल्दी पानी निकालें, फिर पोषण के लिए केवीके से सलाह लें।'],
        ['Check the IMD forecast before sowing, spraying or irrigating.', 'बुवाई, छिड़काव या सिंचाई से पहले IMD पूर्वानुमान देखें।'],
      ] },
    ],
  },
  {
    id: 'pests', title: ['Pests and safe spraying', 'कीट और सुरक्षित छिड़काव'],
    intro: ['Look, identify, then act. Spraying is the last step, not the first.', 'देखें, पहचानें, फिर कदम उठाएं। छिड़काव आखिरी उपाय है, पहला नहीं।'],
    sections: [
      { heading: ['Prevent problems', 'पहले से बचाव'], points: [
        ['Use resistant varieties and treated seed.', 'रोग रोधी किस्म और उपचारित बीज लें।'],
        ['Rotate crops and remove diseased plants.', 'फसल चक्र अपनाएं और रोगी पौधे हटाएं।'],
        ['Walk through the field twice a week and look under leaves.', 'हफ्ते में दो बार खेत देखें, पत्तियों के नीचे भी।'],
        ['Use yellow sticky traps, pheromone traps and bird perches.', 'पीले चिपचिपे ट्रैप, फेरोमोन ट्रैप और पक्षियों के बैठने की खूंटी लगाएं।'],
      ] },
      { heading: ['Before you spray', 'छिड़काव से पहले'], points: [
        ['Confirm the problem with your KVK or call 1800-180-1551.', 'केवीके या 1800-180-1551 से समस्या की पुष्टि करें।'],
        ['Neem-based products can help at an early stage.', 'शुरुआती अवस्था में नीम आधारित उत्पाद मदद कर सकते हैं।'],
        ['Buy only a product approved for your crop, and use the dose on the label.', 'अपनी फसल के लिए स्वीकृत दवा ही लें और लेबल की मात्रा रखें।'],
        ['Do not mix chemicals unless an expert advises it.', 'विशेषज्ञ की सलाह बिना दवाएं न मिलाएं।'],
      ] },
      { heading: ['Stay safe', 'सुरक्षित रहें'], points: [
        ['Wear gloves, mask, full sleeves and closed shoes.', 'दस्ताने, मास्क, पूरी बांह के कपड़े और बंद जूते पहनें।'],
        ['Spray with the wind behind you, never in strong wind or midday heat.', 'हवा की दिशा में छिड़कें, तेज हवा या दोपहर की गर्मी में नहीं।'],
        ['Keep children and animals away. Observe the waiting period before harvest.', 'बच्चों और पशुओं को दूर रखें। कटाई से पहले प्रतीक्षा अवधि रखें।'],
        ['In poisoning, call 112 and take the packet to hospital.', 'जहर के असर पर 112 पर कॉल करें और पैकेट अस्पताल ले जाएं।'],
      ] },
    ],
  },
  {
    id: 'livestock', title: ['Dairy and livestock', 'डेयरी और पशुपालन'],
    intro: ['Clean water, balanced feed and timely vaccines prevent most losses.', 'साफ पानी, संतुलित आहार और समय पर टीके से अधिकतर नुकसान रुकता है।'],
    sections: [
      { heading: ['Daily care', 'रोज की देखभाल'], points: [
        ['Keep clean drinking water available all day.', 'पूरे दिन साफ पीने का पानी रखें।'],
        ['Feed green fodder, dry fodder, concentrate and mineral mixture together.', 'हरा चारा, सूखा चारा, दाना और खनिज मिश्रण साथ दें।'],
        ['Keep the shed dry, airy and shaded.', 'पशुशाला सूखी, हवादार और छायादार रखें।'],
        ['Wash hands and udder before milking.', 'दूध निकालने से पहले हाथ और थन धोएं।'],
      ] },
      { heading: ['Vaccines and health', 'टीके और स्वास्थ्य'], points: [
        ['Foot and mouth disease: usually every 6 months.', 'खुरपका-मुंहपका: आमतौर पर हर 6 महीने।'],
        ['Haemorrhagic septicaemia and black quarter: before the monsoon each year.', 'गलघोंटू और लंगड़ा बुखार: हर साल मानसून से पहले।'],
        ['Brucellosis: female calves of 4–8 months.', 'ब्रुसेलोसिस: 4–8 महीने की बछिया को।'],
        ['Separate a sick animal and call a vet or 1962.', 'बीमार पशु को अलग करें और पशु चिकित्सक या 1962 पर कॉल करें।'],
      ] },
      { heading: ['Extra income', 'अतिरिक्त आय'], points: [
        ['Goats and backyard poultry need little land to start.', 'बकरी और घरेलू मुर्गी पालन कम जमीन में शुरू हो सकता है।'],
        ['Beekeeping gives honey and helps pollinate mustard and fruit.', 'मधुमक्खी पालन से शहद मिलता है और सरसों व फलों का परागण होता है।'],
        ['Fish can be raised in a farm pond that holds water long enough.', 'पर्याप्त समय पानी रहे तो खेत तालाब में मछली पालें।'],
        ['Take KVK training before you invest.', 'पैसा लगाने से पहले केवीके से प्रशिक्षण लें।'],
      ] },
    ],
  },
  {
    id: 'selling', title: ['Storage and selling', 'भंडारण और बिक्री'],
    intro: ['Good drying, grading and price checks can earn more from the same harvest.', 'सही सुखाई, छंटाई और भाव की जांच से उसी फसल से ज्यादा कमाई हो सकती है।'],
    sections: [
      { heading: ['Store safely', 'सुरक्षित भंडारण'], points: [
        ['Dry cereals to about 12% moisture and pulses to about 10%.', 'अनाज लगभग 12% और दाल लगभग 10% नमी तक सुखाएं।'],
        ['Use clean metal bins or airtight bags.', 'साफ धातु की कोठी या हवाबंद बोरे उपयोग करें।'],
        ['Keep sacks on wooden planks, away from walls.', 'बोरे लकड़ी के तख्ते पर, दीवार से दूर रखें।'],
        ['Check every two weeks for insects, damp and rats.', 'हर दो हफ्ते कीट, नमी और चूहे देखें।'],
      ] },
      { heading: ['Get a better price', 'बेहतर दाम पाएं'], points: [
        ['Compare prices in 2–3 mandis on Agmarknet before you travel.', 'जाने से पहले Agmarknet पर 2–3 मंडियों के भाव देखें।'],
        ['Clean and grade produce. Mixed lots sell at the lowest grade.', 'उपज साफ करें और छांटें। मिली-जुली उपज सबसे कम ग्रेड पर बिकती है।'],
        ['A farmer producer organisation (FPO) can sell in bulk and share transport.', 'किसान उत्पादक संगठन (FPO) थोक में बेच सकता है और ढुलाई बांट सकता है।'],
        ['A warehouse receipt may let you borrow against stored grain instead of selling when prices are low.', 'गोदाम रसीद पर ऋण मिल सकता है, जिससे कम भाव पर बेचना न पड़े।'],
      ] },
      { heading: ['Protect your payment', 'भुगतान सुरक्षित रखें'], points: [
        ['Watch the weighing and ask for a written receipt.', 'तौल अपने सामने कराएं और लिखित रसीद लें।'],
        ['Ask about all deductions before you agree.', 'सौदे से पहले सभी कटौतियां पूछें।'],
        ['Never share an OTP or PIN. You do not need either to receive money.', 'OTP या PIN कभी न बताएं। पैसे पाने के लिए इनकी जरूरत नहीं होती।'],
      ] },
    ],
  },
];

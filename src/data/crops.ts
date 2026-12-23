import type { Text } from '../i18n';

export type Season = 'kharif' | 'rabi' | 'zaid' | 'long';

export const SEASONS: Record<Season, { name: Text; months: Text }> = {
  kharif: { name: ['Kharif', 'खरीफ'], months: ['Sown June–July, with the monsoon', 'बुवाई जून–जुलाई, मानसून के साथ'] },
  rabi: { name: ['Rabi', 'रबी'], months: ['Sown October–December, in winter', 'बुवाई अक्टूबर–दिसंबर, सर्दियों में'] },
  zaid: { name: ['Zaid', 'जायद'], months: ['Sown February–April, in summer', 'बुवाई फरवरी–अप्रैल, गर्मियों में'] },
  long: { name: ['Long duration', 'लंबी अवधि'], months: ['In the field about a year', 'खेत में लगभग एक साल'] },
};

export interface Crop {
  id: string;
  name: Text;
  seasons: Season[];
  sowing: Text;
  harvest: Text;
  soil: Text;
  seed: Text;
  water: Text;
  problems: Text;
  tip: Text;
}

export const CROPS: Crop[] = [
  {
    id: 'paddy', name: ['Paddy (Rice)', 'धान'], seasons: ['kharif'],
    sowing: ['Nursery May–June, transplant June–July', 'नर्सरी मई–जून, रोपाई जून–जुलाई'],
    harvest: ['October–November', 'अक्टूबर–नवंबर'],
    soil: ['Clay or clay loam that holds water', 'पानी रोकने वाली चिकनी या चिकनी दोमट मिट्टी'],
    seed: ['8–12 kg per acre (transplanted)', '8–12 किलो प्रति एकड़ (रोपाई)'],
    water: ['Keep shallow water after transplanting. Later, let water drain below the surface before the next irrigation to save water.', 'रोपाई के बाद उथला पानी रखें। बाद में पानी सतह से नीचे जाने पर ही अगली सिंचाई करें, इससे पानी बचता है।'],
    problems: ['Stem borer, brown plant hopper, blast, bacterial leaf blight', 'तना छेदक, भूरा फुदका, झोंका (ब्लास्ट), जीवाणु झुलसा'],
    tip: ['Transplant 20–25 day old seedlings, 2–3 per hill.', '20–25 दिन की पौध लगाएं, एक जगह 2–3 पौधे।'],
  },
  {
    id: 'wheat', name: ['Wheat', 'गेहूं'], seasons: ['rabi'],
    sowing: ['November (late sowing up to mid-December)', 'नवंबर (देर से बुवाई मध्य दिसंबर तक)'],
    harvest: ['March–April', 'मार्च–अप्रैल'],
    soil: ['Well-drained loam or clay loam', 'अच्छे जल निकास वाली दोमट या चिकनी दोमट'],
    seed: ['About 40 kg per acre; more if sown late', 'लगभग 40 किलो प्रति एकड़; देर से बुवाई पर अधिक'],
    water: ['4–6 irrigations. The first, about 21 days after sowing at crown root stage, matters most.', '4–6 सिंचाई। पहली सिंचाई बुवाई के लगभग 21 दिन बाद (ताज मूल अवस्था) सबसे जरूरी है।'],
    problems: ['Yellow and brown rust, aphids, termites, Phalaris minor weed', 'पीला व भूरा रतुआ, माहू, दीमक, गुल्ली डंडा खरपतवार'],
    tip: ['Timely sowing protects grain filling from March heat.', 'समय पर बुवाई से मार्च की गर्मी में दाना सिकुड़ने से बचता है।'],
  },
  {
    id: 'maize', name: ['Maize', 'मक्का'], seasons: ['kharif', 'rabi', 'zaid'],
    sowing: ['Kharif June–July; rabi October–November; spring February', 'खरीफ जून–जुलाई; रबी अक्टूबर–नवंबर; बसंत फरवरी'],
    harvest: ['About 90–120 days; rabi crop takes longer', 'लगभग 90–120 दिन; रबी फसल में अधिक समय'],
    soil: ['Well-drained loam; cannot stand waterlogging', 'अच्छे जल निकास वाली दोमट; जलभराव सहन नहीं करता'],
    seed: ['About 8 kg per acre', 'लगभग 8 किलो प्रति एकड़'],
    water: ['Do not let it dry at tasselling, silking and grain filling.', 'नर मंजरी, रेशे और दाना भरते समय नमी की कमी न होने दें।'],
    problems: ['Fall armyworm, stem borer, leaf blight', 'फॉल आर्मीवर्म, तना छेदक, पत्ती झुलसा'],
    tip: ['Check the leaf whorl twice a week in the first month for armyworm.', 'पहले महीने में हफ्ते में दो बार पौधे की गोभ में आर्मीवर्म देखें।'],
  },
  {
    id: 'bajra', name: ['Bajra (Pearl millet)', 'बाजरा'], seasons: ['kharif', 'zaid'],
    sowing: ['July with the first good rains; summer crop February–March', 'जुलाई में पहली अच्छी बारिश पर; गर्मी की फसल फरवरी–मार्च'],
    harvest: ['75–90 days after sowing', 'बुवाई के 75–90 दिन बाद'],
    soil: ['Sandy to light loam; suits dry areas', 'रेतीली से हल्की दोमट; सूखे क्षेत्रों के लिए उपयुक्त'],
    seed: ['1.5–2 kg per acre', '1.5–2 किलो प्रति एकड़'],
    water: ['Mostly rainfed. If possible irrigate once at flowering.', 'अधिकतर वर्षा आधारित। हो सके तो फूल आने पर एक सिंचाई करें।'],
    problems: ['Downy mildew, ergot, shoot fly', 'हरित बाली रोग, अर्गट, तना मक्खी'],
    tip: ['Choose a downy mildew resistant hybrid.', 'हरित बाली रोग रोधी संकर किस्म चुनें।'],
  },
  {
    id: 'gram', name: ['Gram (Chana)', 'चना'], seasons: ['rabi'],
    sowing: ['Mid-October to mid-November', 'मध्य अक्टूबर से मध्य नवंबर'],
    harvest: ['February–April', 'फरवरी–अप्रैल'],
    soil: ['Well-drained loam to black soil', 'अच्छे जल निकास वाली दोमट से काली मिट्टी'],
    seed: ['30–35 kg per acre; large kabuli seed needs more', '30–35 किलो प्रति एकड़; मोटे काबुली चने में अधिक'],
    water: ['1–2 light irrigations, before flowering and at pod filling. Avoid excess water.', '1–2 हल्की सिंचाई, फूल से पहले और फली भरते समय। अधिक पानी न दें।'],
    problems: ['Pod borer, wilt', 'फली छेदक, उकठा रोग'],
    tip: ['Treat seed with Rhizobium culture and Trichoderma.', 'बीज को राइजोबियम कल्चर और ट्राइकोडर्मा से उपचारित करें।'],
  },
  {
    id: 'tur', name: ['Tur (Arhar)', 'अरहर (तुअर)'], seasons: ['kharif'],
    sowing: ['June–July', 'जून–जुलाई'],
    harvest: ['December–March, depending on variety', 'दिसंबर–मार्च, किस्म के अनुसार'],
    soil: ['Deep, well-drained loam or black soil', 'गहरी, अच्छे जल निकास वाली दोमट या काली मिट्टी'],
    seed: ['5–6 kg per acre', '5–6 किलो प्रति एकड़'],
    water: ['Usually rainfed. Irrigate at flowering and podding if dry.', 'आमतौर पर वर्षा आधारित। सूखा हो तो फूल और फली के समय सिंचाई करें।'],
    problems: ['Pod borer, wilt, sterility mosaic', 'फली छेदक, उकठा, बंझा रोग'],
    tip: ['Grow with soybean, bajra or jowar as an intercrop to spread risk.', 'जोखिम घटाने के लिए सोयाबीन, बाजरा या ज्वार के साथ अंतरवर्ती खेती करें।'],
  },
  {
    id: 'moong', name: ['Moong (Green gram)', 'मूंग'], seasons: ['kharif', 'zaid'],
    sowing: ['Summer: March–early April; kharif: July', 'गर्मी: मार्च–अप्रैल शुरू; खरीफ: जुलाई'],
    harvest: ['60–75 days after sowing', 'बुवाई के 60–75 दिन बाद'],
    soil: ['Well-drained loam or sandy loam', 'अच्छे जल निकास वाली दोमट या बलुई दोमट'],
    seed: ['6–8 kg per acre; more for summer crop', '6–8 किलो प्रति एकड़; गर्मी में अधिक'],
    water: ['Summer crop needs 3–4 light irrigations. Stop once pods begin to ripen.', 'गर्मी की फसल में 3–4 हल्की सिंचाई। फली पकने लगे तो बंद करें।'],
    problems: ['Yellow mosaic virus, whitefly, thrips', 'पीला मोजेक, सफेद मक्खी, थ्रिप्स'],
    tip: ['Fits between wheat harvest and paddy, and adds nitrogen to the soil.', 'गेहूं कटाई और धान के बीच उगाएं; मिट्टी में नाइट्रोजन बढ़ाती है।'],
  },
  {
    id: 'mustard', name: ['Mustard', 'सरसों'], seasons: ['rabi'],
    sowing: ['October', 'अक्टूबर'],
    harvest: ['February–March', 'फरवरी–मार्च'],
    soil: ['Sandy loam to loam', 'बलुई दोमट से दोमट'],
    seed: ['1.5–2 kg per acre', '1.5–2 किलो प्रति एकड़'],
    water: ['1–2 irrigations: before flowering and at pod formation.', '1–2 सिंचाई: फूल से पहले और फली बनते समय।'],
    problems: ['Aphids, white rust, Alternaria blight', 'माहू (चेपा), सफेद रतुआ, आल्टरनेरिया झुलसा'],
    tip: ['Sow on time: late crops suffer much more from aphids.', 'समय पर बोएं: देर से बोई फसल में माहू बहुत अधिक लगता है।'],
  },
  {
    id: 'soybean', name: ['Soybean', 'सोयाबीन'], seasons: ['kharif'],
    sowing: ['Mid-June to early July, after 75–100 mm of rain', 'मध्य जून से जुलाई शुरू, 75–100 मिमी बारिश के बाद'],
    harvest: ['September–October', 'सितंबर–अक्टूबर'],
    soil: ['Well-drained black or loam soil', 'अच्छे जल निकास वाली काली या दोमट मिट्टी'],
    seed: ['25–30 kg per acre', '25–30 किलो प्रति एकड़'],
    water: ['Rainfed. Protect from dry spells at flowering and pod filling; drain extra water.', 'वर्षा आधारित। फूल और दाना भरते समय सूखे से बचाएं; अतिरिक्त पानी निकालें।'],
    problems: ['Girdle beetle, semilooper, yellow mosaic, rust', 'चक्र भृंग, सेमीलूपर, पीला मोजेक, रतुआ'],
    tip: ['Test germination of saved seed. Sow only if at least 70% sprouts.', 'घर के बीज का अंकुरण जांचें। कम से कम 70% अंकुरण हो तभी बोएं।'],
  },
  {
    id: 'groundnut', name: ['Groundnut', 'मूंगफली'], seasons: ['kharif', 'zaid'],
    sowing: ['Kharif June–July; summer January–February', 'खरीफ जून–जुलाई; गर्मी जनवरी–फरवरी'],
    harvest: ['100–130 days after sowing', 'बुवाई के 100–130 दिन बाद'],
    soil: ['Loose, well-drained sandy loam', 'भुरभुरी, अच्छे जल निकास वाली बलुई दोमट'],
    seed: ['40–50 kg kernels per acre', '40–50 किलो दाना प्रति एकड़'],
    water: ['Pegging and pod formation must not go dry.', 'सुई बनने और फली बनने पर नमी की कमी न हो।'],
    problems: ['Tikka leaf spot, collar rot, white grub', 'टिक्का रोग, कॉलर रॉट, सफेद लट'],
    tip: ['Apply gypsum at flowering if advised, and dry pods well to prevent toxic mould.', 'सलाह अनुसार फूल आने पर जिप्सम डालें; जहरीली फफूंद से बचने को फली अच्छी तरह सुखाएं।'],
  },
  {
    id: 'cotton', name: ['Cotton', 'कपास'], seasons: ['kharif'],
    sowing: ['April–May where irrigated; June–July where rainfed', 'सिंचित क्षेत्र अप्रैल–मई; वर्षा आधारित जून–जुलाई'],
    harvest: ['Picking October–January', 'चुनाई अक्टूबर–जनवरी'],
    soil: ['Deep black soil or well-drained loam', 'गहरी काली मिट्टी या अच्छे जल निकास वाली दोमट'],
    seed: ['Follow the hybrid seed packet and local spacing', 'संकर बीज के पैकेट और स्थानीय दूरी के अनुसार'],
    water: ['Flowering and boll formation are critical. Drip suits cotton well.', 'फूल और टिंडे बनते समय पानी जरूरी। ड्रिप कपास के लिए अच्छी है।'],
    problems: ['Pink bollworm, whitefly, jassids, leaf curl virus', 'गुलाबी सुंडी, सफेद मक्खी, हरा तेला, पत्ती मरोड़'],
    tip: ['Use pheromone traps, and finish the crop on time so pink bollworm does not carry over.', 'फेरोमोन ट्रैप लगाएं और फसल समय पर खत्म करें ताकि गुलाबी सुंडी आगे न बढ़े।'],
  },
  {
    id: 'sugarcane', name: ['Sugarcane', 'गन्ना'], seasons: ['long'],
    sowing: ['Spring: February–March; autumn: October', 'बसंत: फरवरी–मार्च; शरद: अक्टूबर'],
    harvest: ['10–14 months after planting', 'बुवाई के 10–14 महीने बाद'],
    soil: ['Deep, fertile loam with good drainage', 'गहरी, उपजाऊ दोमट, अच्छा जल निकास'],
    seed: ['About 14,000–16,000 three-bud setts per acre', 'लगभग 14,000–16,000 तीन आंख वाले टुकड़े प्रति एकड़'],
    water: ['Needs regular water, most of all while tillering in summer. Trash mulch and drip save water.', 'नियमित पानी चाहिए, खासकर गर्मी में कल्ले फूटते समय। पत्ती की मल्च और ड्रिप से पानी बचता है।'],
    problems: ['Red rot, early shoot borer, top borer', 'लाल सड़न, अगेती तना छेदक, चोटी बेधक'],
    tip: ['Take setts only from healthy, disease-free cane.', 'बीज के टुकड़े केवल स्वस्थ, रोगमुक्त गन्ने से लें।'],
  },
  {
    id: 'potato', name: ['Potato', 'आलू'], seasons: ['rabi'],
    sowing: ['October to mid-November in the plains', 'मैदानी क्षेत्र में अक्टूबर से मध्य नवंबर'],
    harvest: ['January–March', 'जनवरी–मार्च'],
    soil: ['Loose sandy loam', 'भुरभुरी बलुई दोमट'],
    seed: ['10–12 quintal tubers per acre', '10–12 क्विंटल कंद प्रति एकड़'],
    water: ['Light, frequent irrigation. Stop 10–15 days before digging.', 'हल्की और बार-बार सिंचाई। खुदाई से 10–15 दिन पहले बंद करें।'],
    problems: ['Late blight, early blight, aphids', 'पछेती झुलसा, अगेती झुलसा, माहू'],
    tip: ['Watch closely for late blight in cool, cloudy, damp weather.', 'ठंडे, बादल वाले, नम मौसम में पछेती झुलसा पर नजर रखें।'],
  },
  {
    id: 'onion', name: ['Onion', 'प्याज'], seasons: ['kharif', 'rabi'],
    sowing: ['Rabi: transplant December–January; kharif: July–August', 'रबी: रोपाई दिसंबर–जनवरी; खरीफ: जुलाई–अगस्त'],
    harvest: ['Rabi April–May; kharif October–December', 'रबी अप्रैल–मई; खरीफ अक्टूबर–दिसंबर'],
    soil: ['Fertile, well-drained loam', 'उपजाऊ, अच्छे जल निकास वाली दोमट'],
    seed: ['3–4 kg per acre for nursery', 'नर्सरी के लिए 3–4 किलो प्रति एकड़'],
    water: ['Shallow roots need light, regular water. Stop 10–15 days before harvest.', 'जड़ें उथली हैं, हल्का नियमित पानी दें। खुदाई से 10–15 दिन पहले बंद करें।'],
    problems: ['Thrips, purple blotch', 'थ्रिप्स, बैंगनी धब्बा'],
    tip: ['Cure bulbs in shade before storing. Rabi onion stores best.', 'भंडारण से पहले प्याज को छाया में सुखाएं। रबी प्याज सबसे अच्छा टिकता है।'],
  },
  {
    id: 'tomato', name: ['Tomato', 'टमाटर'], seasons: ['kharif', 'rabi', 'zaid'],
    sowing: ['Transplant June–July, October–November or January–February by region', 'क्षेत्र अनुसार रोपाई जून–जुलाई, अक्टूबर–नवंबर या जनवरी–फरवरी'],
    harvest: ['Starts 60–80 days after transplanting', 'रोपाई के 60–80 दिन बाद शुरू'],
    soil: ['Well-drained loam rich in organic matter', 'जैविक पदार्थ वाली, अच्छे जल निकास की दोमट'],
    seed: ['60–80 g hybrid seed per acre', '60–80 ग्राम संकर बीज प्रति एकड़'],
    water: ['Even moisture prevents fruit cracking. Drip with mulch works best.', 'एक समान नमी से फल नहीं फटते। मल्च के साथ ड्रिप सबसे अच्छी।'],
    problems: ['Fruit borer, leaf curl virus, blight, bacterial wilt', 'फल छेदक, पत्ती मरोड़, झुलसा, जीवाणु उकठा'],
    tip: ['Stake the plants and stagger planting to avoid selling everything at one low price.', 'पौधों को सहारा दें और अलग-अलग समय पर लगाएं ताकि सारी उपज एक ही कम भाव पर न बिके।'],
  },
];

/** Farm work for each month, January first. General guide for the northern and central plains. */
export const CALENDAR: { month: Text; work: Text[] }[] = [
  { month: ['January', 'जनवरी'], work: [['Irrigate wheat and protect vegetables from frost', 'गेहूं की सिंचाई करें, सब्जियों को पाले से बचाएं'], ['Check mustard for aphids and potato for late blight', 'सरसों में माहू और आलू में पछेती झुलसा देखें'], ['Transplant rabi onion', 'रबी प्याज की रोपाई करें']] },
  { month: ['February', 'फरवरी'], work: [['Plant spring sugarcane', 'बसंतकालीन गन्ना बोएं'], ['Watch wheat for yellow rust', 'गेहूं में पीला रतुआ देखें'], ['Sow summer vegetables such as cucumber, gourd and okra', 'खीरा, लौकी, भिंडी जैसी गर्मी की सब्जियां बोएं']] },
  { month: ['March', 'मार्च'], work: [['Harvest mustard and gram', 'सरसों और चना काटें'], ['Irrigate wheat lightly if it turns hot, on a calm day', 'गर्मी बढ़े तो शांत मौसम में गेहूं की हल्की सिंचाई करें'], ['Sow summer moong', 'ग्रीष्मकालीन मूंग बोएं']] },
  { month: ['April', 'अप्रैल'], work: [['Harvest, thresh and dry wheat', 'गेहूं की कटाई, मड़ाई और सुखाई करें'], ['Take soil samples from empty fields', 'खाली खेतों से मिट्टी के नमूने लें'], ['Sell at MSP centres or store dry grain', 'एमएसपी केंद्र पर बेचें या सूखा अनाज भंडार करें']] },
  { month: ['May', 'मई'], work: [['Deep plough empty fields to expose pests and weeds', 'कीट और खरपतवार नष्ट करने को खाली खेत की गहरी जुताई करें'], ['Repair bunds and farm ponds', 'मेड़ और खेत तालाब की मरम्मत करें'], ['Buy certified kharif seed and prepare paddy nursery', 'खरीफ का प्रमाणित बीज लें, धान की नर्सरी तैयार करें']] },
  { month: ['June', 'जून'], work: [['Sow kharif crops only after enough rain', 'पर्याप्त बारिश के बाद ही खरीफ फसल बोएं'], ['Start transplanting paddy', 'धान की रोपाई शुरू करें'], ['Vaccinate cattle before the monsoon', 'मानसून से पहले पशुओं का टीकाकरण कराएं']] },
  { month: ['July', 'जुलाई'], work: [['Finish paddy transplanting and sow bajra, tur and soybean', 'धान रोपाई पूरी करें; बाजरा, अरहर, सोयाबीन बोएं'], ['Buy crop insurance before your state’s cut-off date', 'राज्य की अंतिम तिथि से पहले फसल बीमा कराएं'], ['Plant fruit and timber trees', 'फलदार और इमारती पेड़ लगाएं']] },
  { month: ['August', 'अगस्त'], work: [['Weed fields and drain standing water', 'निराई करें और रुका पानी निकालें'], ['Top-dress nitrogen as advised by your soil test', 'मिट्टी जांच के अनुसार नाइट्रोजन की टॉप ड्रेसिंग करें'], ['Scout twice a week for pests', 'हफ्ते में दो बार कीट निगरानी करें']] },
  { month: ['September', 'सितंबर'], work: [['Harvest early moong, bajra and soybean', 'अगेती मूंग, बाजरा, सोयाबीन काटें'], ['Watch paddy for plant hopper and blast', 'धान में फुदका और झोंका रोग देखें'], ['Prepare land for mustard and potato', 'सरसों और आलू के लिए खेत तैयार करें']] },
  { month: ['October', 'अक्टूबर'], work: [['Sow mustard, gram and potato', 'सरसों, चना, आलू बोएं'], ['Harvest paddy and dry it before sale', 'धान काटें और बेचने से पहले सुखाएं'], ['Do not burn stubble; mix it in or bale it', 'पराली न जलाएं; मिट्टी में मिलाएं या गांठ बनाएं']] },
  { month: ['November', 'नवंबर'], work: [['Main sowing time for wheat', 'गेहूं की बुवाई का मुख्य समय'], ['Treat seed before sowing', 'बुवाई से पहले बीज उपचार करें'], ['Give the first irrigation to mustard', 'सरसों की पहली सिंचाई करें']] },
  { month: ['December', 'दिसंबर'], work: [['Give wheat its first irrigation about 21 days after sowing', 'बुवाई के लगभग 21 दिन बाद गेहूं की पहली सिंचाई करें'], ['Control weeds in wheat at 30–35 days', '30–35 दिन पर गेहूं में खरपतवार नियंत्रण करें'], ['Insure rabi crops before the cut-off date; keep animals warm', 'अंतिम तिथि से पहले रबी फसल का बीमा कराएं; पशुओं को ठंड से बचाएं']] },
];

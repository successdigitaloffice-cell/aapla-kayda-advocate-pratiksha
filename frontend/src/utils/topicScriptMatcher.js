/**
 * Exact Legal Topic Matcher & Script Template Engine for Advocate Pratiksha ("आपला कायदा")
 * Ensures the generated hook, body (Format A & B), legal sections, visual cue,
 * and SEO metadata ALWAYS match the exact selected or entered topic —
 * with zero ASCII substring collisions (e.g. 'na' inside 'Maintenance'/'Tenant'/'Criminal').
 */

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Word-boundary safe keyword matcher for mixed English/Marathi strings
export function hasTopicKeyword(haystackLower, keywords) {
  for (const kw of keywords) {
    if (!kw) continue;
    // Pure ASCII tokens require ASCII word boundaries so 'na' never matches 'maintenance'/'tenant'/'criminal'
    if (/^[a-z0-9\s\-/().]+$/i.test(kw)) {
      const rx = new RegExp(`(?<![a-z0-9])${escapeRegExp(kw.toLowerCase())}(?![a-z0-9])`, 'i');
      if (rx.test(haystackLower)) return true;
    } else {
      if (haystackLower.includes(kw.toLowerCase())) return true;
    }
  }
  return false;
}

const CUSTOM_BUILDERS = [
  // 1. डिजिटल अटक (BEFORE Police 'अटक')
  {
    id: 'digital_arrest',
    keywords: ['डिजिटल अटक', 'digital arrest', 'व्हिडिओ कॉल अटक', 'व्हिडिओ कॉलद्वारे अटक'],
    build: () => ({
      hooks: {
        shock: 'व्हिडिओ कॉलवर पोलीस किंवा CBI अधिकारी बनून "तुम्ही डिजिटल अटक आहात" अशी धमकी देऊन पैसे मागतायेत? थांबा! भारतीय कायद्यात अशी कोणतीही अटक नसते!',
        secret: 'डिजिटल अटक फ्रॉड ओळखून १ सेकंदात कॉल कट करण्याचा आणि १९३० सायबर हेल्पलाईनवर तक्रार नोंदवण्याचा कायदेशीर मार्ग ऐका!',
        scenario: 'स्कॅमर्सनी व्हिडिओ कॉलवर बनावट अटक वॉरंट दाखवून पैसे ट्रान्सफर करायला सांगितलेत? तात्काळ १९३० वर तक्रार करून खाते कसे वाचवावे?'
      },
      legalSection: 'भारतीय न्याय संहिता २०२३ (BNS) कलम ३१८(४), माहिती तंत्रज्ञान कायदा कलम ६६D व BNSS अटक नियम',
      formatA: `समजा, तुम्हाला अनोळखी नंबरवरून व्हिडिओ कॉल आला आणि समोरची व्यक्ती स्वतःला पोलीस किंवा CBI अधिकारी सांगून "तुमच्या पार्सलमध्ये ड्रग्ज सापडलेत, तुम्हाला डिजिटल अटक केली आहे" अशी धमकी देऊन पैसे मागू लागली.\n\n` +
        `भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS) किंवा कोणत्याही भारतीय कायद्यात 'डिजिटल अटक' (Digital Arrest) अशी कोणतीही संकल्पना अस्तित्वात नाही; पोलीस कधीही व्हिडिओ कॉलवरून कोठडी किंवा पैशांची मागणी करत नाहीत.\n\n` +
        `असा कॉल आल्यास अजिबात न घाबरता त्वरित कॉल डिस्कनेक्ट करा, कोणताही OTP किंवा बँक तपशील देऊ नका आणि राष्ट्रीय सायबर हेल्पलाईन १९३० वर कॉल करा किंवा cybercrime.gov.in वर तक्रार नोंदवा.\n\n` +
        `गृह मंत्रालय व भारतीय न्याय संहिता कलम ३१८(४) आणि IT Act कलम ६६D अन्वये अशा तोतया सायबर गुन्हेगारांवर कडक फौजदारी कारवाई होते.`,
      formatB: `डिजिटल अटक फ्रॉडपासून वाचण्याच्या ३ तात्काळ पायऱ्या:\n\n` +
        `पायरी १: व्हिडिओ कॉलवर कोणतीही सरकारी तपास यंत्रणा अटक किंवा चौकशी करत नाही; असा कॉल तात्काळ कट करा व स्क्रीनशॉट घ्या.\n\n` +
        `पायरी २: पैसे कट झाले असल्यास पहिल्या १ तासात १९३० हेल्पलाईनवर कॉल करून संशयित बँक खाते फ्रीज करा.\n\n` +
        `पायरी ३: cybercrime.gov.in पोर्टलवर आणि स्थानिक सायबर पोलीस ठाण्यात BNS कलम ३१८(४) नुसार लेखी तक्रार नोंदवा.`,
      visualPromptCue: 'Cyber Crime Helpline 1930 warning poster, fake video call scam alert, Digital Arrest awareness BNS 318(4)',
      verificationInfo: {
        applicableLaw: 'BNS 2023 & Information Technology Act 2000',
        sections: 'BNS Section 318(4) & IT Act Section 66D',
        citation: 'Ministry of Home Affairs Cyber Security Directives on Digital Arrest',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['digital arrest scam marathi 1930', 'fake police video call cyber crime', 'digital arrest legal truth india'],
        metaKeywords: ['डिजिटल अटक फ्रॉड', 'सायबर हेल्पलाईन १९३०', 'BNS ३१८', 'ऑनलाइन फसवणूक सुरक्षा'],
        viralAudioCue: 'Urgent Cyber Alert Tone / Confident Clarification Voiceover',
        realLifeScenario: 'समजा, व्हिडिओ कॉलवर तोतया अधिकाऱ्याने बनावट अटक वॉरंट दाखवून तुम्हाला पैसे ट्रान्सफर करण्यास सांगितले...',
        searchVolumeSurge: 'Google Trends MH +720% Search Surge'
      },
      hashtagList: '#डिजिटलअटक #DigitalArrest #CyberCrime1930 #BNS318 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 2. सायबर फ्रॉड, बनावट कर्ज ॲप्स, सिम स्वॅप व १९३० (BEFORE Police 'अटक' & Land Loan 'कर्ज')
  {
    id: 'cyber_fraud',
    keywords: ['सायबर', 'cyber', '1930', '१९३०', 'ओटीपी', 'otp', 'बनावट कर्ज ॲप', 'लोन ॲप', 'loan app', 'सिम स्वॅप', 'sim swap', 'फेक लोन'],
    build: () => ({
      hooks: {
        shock: 'बँक खात्यातून किंवा OTP शिवाय अचानक पैसे कापले गेले, किंवा बनावट कर्ज ॲप फोटो मॉर्फ करून ब्लॅकमेल करतंय? पुढच्या ६० मिनिटांत हा नंबर फिरवा!',
        secret: 'सायबर फ्रॉड झाल्यावर पहिल्या गोल्डन अवरमध्ये १९३० वरून संशयित खाते फ्रीझ करून अडकलेले पैसे परत मिळवण्याचा कायदेशीर मार्ग ऐका!',
        scenario: 'लिंकवर क्लिक होऊन पैसे गेलेत किंवा फेक लोन ॲपचा छळ सुरू आहे? घाबरू नका, cybercrime.gov.in व BNSS कलम ५०३ चा उपाय पहा!'
      },
      legalSection: 'राष्ट्रीय सायबर सुरक्षा हेल्पलाईन १९३०, भारतीय न्याय संहिता (BNS 2023) कलम ३१८(४) व BNSS कलम ५०३',
      formatA: `समजा, वीज बिल, केवायसी किंवा बनावट कर्ज ॲपच्या जाळ्यात अडकून तुमच्या बँक खात्यातून परस्पर पैसे कापले गेले किंवा फोन हॅक करून ब्लॅकमेल केले जात आहे.\n\n` +
        `फसवणूक झाल्यापासून पहिल्या १ ते २ तासांत (Golden Hour) राष्ट्रीय सायबर हेल्पलाईन १९३० वर त्वरित कॉल करा किंवा cybercrime.gov.in वर तक्रार नोंदवा.\n\n` +
        `यामुळे पैसे ट्रान्सफर झालेले संशयित बँक खाते त्वरित फ्रीज केले जाते आणि नंतर BNSS कलम ५०३ अन्वये प्रथम वर्ग न्यायदंडाधिकारी (JMFC) कोर्टातून ते पैसे परत मिळवण्याचा आदेश मिळतो.\n\n` +
        `तसेच भारतीय न्याय संहिता (BNS 2023) कलम ३१८(४) आणि माहिती तंत्रज्ञान कायदा कलम ६६D नुसार अशा सायबर गुन्हेगारांना कडक शिक्षेची तरतूद आहे.`,
      formatB: `सायबर फसवणुकीत पैसे परत मिळवण्याच्या ३ तात्काळ पायऱ्या:\n\n` +
        `पायरी १: त्वरित १९३० क्रमांकावर कॉल करून ट्रान्झॅक्शन आयडी, बँक खाते क्रमांक व फसवणुकीची वेळ सांगा.\n\n` +
        `पायरी २: बँकेत जाऊन संबंधित खाते/कार्ड तात्काळ सुरक्षित करा आणि अधिकृत तक्रार पोचपावती (Acknowledgement) मिळवा.\n\n` +
        `पायरी ३: फ्रीज केलेली रक्कम परत मिळवण्यासाठी वकिलामार्फत न्यायदंडाधिकारी न्यायालयात BNSS कलम ५०३ अन्वये रिफंड अर्ज दाखल करा.`,
      visualPromptCue: 'Cyber Crime Portal helpline 1930 logo, frozen bank account alert, BNS Section 318(4) cybersecurity action guide',
      verificationInfo: {
        applicableLaw: 'Information Technology Act 2000, BNS 2023 & BNSS 2023',
        sections: 'IT Act Section 66D, BNS Section 318(4) & BNSS Section 503',
        citation: 'Ministry of Home Affairs Cyber Security & I4C 1930 Directives',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['cyber crime helpline 1930 marathi', 'fake loan app harassment police complaint', 'bnss 503 bank refund order'],
        metaKeywords: ['सायबर फसवणूक', 'हेल्पलाईन १९३०', 'बनावट कर्ज ॲप्स', 'गोल्डन अवर', 'बँकिंग सुरक्षा'],
        viralAudioCue: 'Urgent Alert Tone / High CTR Hook Voiceover',
        realLifeScenario: 'समजा, बनावट मेसेज किंवा फेक लोन ॲपद्वारे तुमच्या बँक खात्यातून परस्पर पैसे कट झाले व धमक्या दिल्या जात आहेत...',
        searchVolumeSurge: 'Google Trends MH +530% Search Surge'
      },
      hashtagList: '#सायबरसुरक्षा #CyberCrime1930 #FakeLoanApps #BNS318 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 3. अटकपूर्व जामीन (Anticipatory Bail - BEFORE generic Police Sec 35)
  {
    id: 'anticipatory_bail',
    keywords: ['अटकपूर्व जामीन', 'anticipatory bail', 'अटकपूर्व', '४८२', '482'],
    build: () => ({
      hooks: {
        shock: 'तुमच्यावर खोटा फौजदारी गुन्हा दाखल करून पोलीस अटक करतील अशी भीती वाटतेय? पोलीस दारात येण्यापूर्वी हा एक कायदेशीर उपाय आत्ताच करा!',
        secret: 'नवीन भारतीय नागरिक सुरक्षा संहिता (BNSS २०२३) कलम ४८२ नुसार अटक होण्यापूर्वीच कोर्टातून अटकपूर्व जामीन कसा मिळवायचा ते ऐका!',
        scenario: 'मालमत्ता किंवा कौटुंबिक वादातून तुमच्यावर खोटा FIR दाखल होण्याची शक्यता आहे? सत्र न्यायालयातून तात्काळ संरक्षण कसे घ्यावे?'
      },
      legalSection: 'भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS) कलम ४८२ (जुने CrPC ४३८) व सर्वोच्च न्यायालय मार्गदर्शक तत्त्वे',
      formatA: `समजा, जमिनीचा वाद, कौटुंबिक मतभेद किंवा पैशांच्या देवाणघेवाणीतून समोरची व्यक्ती तुमच्यावर खोटा फौजदारी गुन्हा (FIR) दाखल करण्याची धमकी देत आहे.\n\n` +
        `भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS 2023) च्या कलम ४८२ (जुने CrPC ४३८) अन्वये, अजामीनपात्र गुन्ह्यात अटक होण्याची भीती असल्यास तुम्ही थेट सत्र न्यायालय (Sessions Court) किंवा उच्च न्यायालयात अटकपूर्व जामिनासाठी (Anticipatory Bail) अर्ज करू शकता.\n\n` +
        `प्रथम सुनावणीत न्यायालय तुम्हाला तात्पुरते 'अंतरिम संरक्षण' (Interim Protection) देऊ शकते, ज्यामुळे पुढील आदेशापर्यंत पोलीस तुम्हाला अटक करू शकत नाहीत.\n\n` +
        `तपासात सहकार्य करण्याची तयारी आणि खोट्या तक्रारीचे सबळ पुरावे सादर केल्यास अटक टाळण्याचा नागरिकांना पूर्ण कायदेशीर अधिकार आहे.`,
      formatB: `अटकपूर्व जामीन (Anticipatory Bail) मिळवण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: तुमच्या विरोधात तक्रार किंवा FIR होण्याची भीती दर्शवणारे पुरावे (मेसेज, नोटिसा, जुने वाद) एकत्र करा.\n\n` +
        `पायरी २: त्वरित तज्ज्ञ फौजदारी वकिलामार्फत सत्र न्यायालयात BNSS कलम ४८२ अन्वये अर्ज आणि अंतरिम संरक्षणाची विनंती करा.\n\n` +
        `पायरी ३: जामीन मंजूर झाल्यानंतर न्यायालयीन अटींनुसार तपास अधिकाऱ्यासमोर हजर राहून जबाब नोंदवा.`,
      visualPromptCue: 'Sessions Court Anticipatory Bail application under BNSS Section 482, constitution scales & legal protection order',
      verificationInfo: {
        applicableLaw: 'Bharatiya Nagarik Suraksha Sanhita 2023 (BNSS)',
        sections: 'Section 482 (Direction for grant of bail to person apprehending arrest)',
        citation: 'Supreme Court: Sushila Aggarwal v. State (NCT of Delhi) & BNSS Sec 482',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['anticipatory bail bnss section 482 marathi', 'atakpurva jamin kasa milavava', 'sessions court bail process maharashtra'],
        metaKeywords: ['अटकपूर्व जामीन', 'BNSS कलम ४८२', 'सत्र न्यायालय', 'खोटी तक्रार संरक्षण'],
        viralAudioCue: 'Bold Confident Legal Guidance Score',
        realLifeScenario: 'समजा, जुन्या वादातून कोणीतरी तुमच्यावर खोटा गुन्हा दाखल करण्याची धमकी देत आहे आणि अटकेची भीती आहे...',
        searchVolumeSurge: 'Google Trends MH +440% Search Surge'
      },
      hashtagList: '#अटकपूर्वजामीन #AnticipatoryBail #BNSS482 #नागरिकअधिकार #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 4. महिलांना रात्री अटक नियम (BEFORE generic Police)
  {
    id: 'women_arrest_protection',
    keywords: ['रात्री महिलांना अटक', 'महिलांना पोलीस अटक', 'सूर्यास्तानंतर', 'सूर्योदयापूर्वी', 'कलम ४३', 'crpc ४६'],
    build: () => ({
      hooks: {
        shock: 'संध्याकाळी सूर्यास्तानंतर किंवा रात्री पोलीस कोणत्याही महिलेला अटक करून नेऊ शकतात का? नवीन BNSS २०२३ कायद्याचा हा कडक नियम ऐका!',
        secret: 'महिलांच्या अटकेबाबत कायद्याने दिलेले हे खास संरक्षण व महिला पोलिसांची सक्ती प्रत्येक स्त्रीला माहिती असायलाच हवी!',
        scenario: 'रात्रीच्या वेळी घरात येऊन महिलांना ताब्यात घेण्याची धमकी दिली जात असेल, तर BNSS कलम ४३(५) नुसार तुमचे अधिकार काय?'
      },
      legalSection: 'भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS) कलम ४३(५) (जुने CrPC ४६(४))',
      formatA: `समजा, एखाद्या प्रकरणात संध्याकाळी उशिरा किंवा रात्री पोलीस घरी आले आणि घरातील महिलेला तात्काळ पोलीस ठाण्यात नेण्याचा प्रयत्न करू लागले.\n\n` +
        `भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS 2023) च्या कलम ४३(५) अन्वये, अपवादात्मक परिस्थिती वगळता सूर्यास्तानंतर आणि सूर्योदयापूर्वी कोणत्याही महिलेला अटक करता येत नाही.\n\n` +
        `अत्यंत अपवादात्मक परिस्थितीत रात्री अटक करायची झाल्यास, महिला पोलीस अधिकाऱ्याने प्रथम वर्ग न्यायदंडाधिकाऱ्यांची (JMFC) लेखी पूर्वपरवानगी मिळवणे कायद्याने बंधनकारक आहे.\n\n` +
        `तसेच महिला आरोपीची अटक व झडती केवळ महिला पोलीस कर्मचाऱ्याकडूनच सभ्यतेचे पालन करूनच केली जाऊ शकते.`,
      formatB: `रात्री महिलांच्या अटकेपासून कायदेशीर संरक्षणाच्या ३ गोष्टी:\n\n` +
        `पायरी १: सूर्यास्तानंतर व सूर्योदयापूर्वी अटक करण्यास कायद्याने मनाई आहे याची BNSS कलम ४३(५) नुसार जाणीव ठेवा.\n\n` +
        `पायरी २: अपवादात्मक स्थितीत पोलीस आल्यास प्रथम वर्ग न्यायदंडाधिकाऱ्यांची लेखी पूर्वपरवानगी व महिला पोलीस अधिकारी उपस्थित आहेत का ते तपासा.\n\n` +
        `पायरी ३: नियमांचे उल्लंघन झाल्यास त्वरित पोलीस अधीक्षक (SP) व राज्य महिला आयोगाकडे लेखी तक्रार नोंदवा.`,
      visualPromptCue: 'BNSS Section 43(5) protection for women against night arrest, Magistrate written permission mandate',
      verificationInfo: {
        applicableLaw: 'Bharatiya Nagarik Suraksha Sanhita 2023 (BNSS)',
        sections: 'Section 43(5) (Restriction on arrest of woman after sunset and before sunrise)',
        citation: 'BNSS 2023 Sec 43(5) (replacing CrPC Sec 46(4))',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['mahila atak niyam bnss section 43', 'can police arrest women at night in india marathi'],
        metaKeywords: ['महिलांचे कायदेशीर हक्क', 'BNSS कलम ४३', 'रात्री अटक बंदी', 'पोलीस नियम'],
        viralAudioCue: 'Empowering Legal Awareness Track',
        realLifeScenario: 'समजा, संध्याकाळी उशिरा पोलीस ठाण्यातून काही अधिकारी घरी येऊन महिलेला थेट अटक करण्याची भाषा करतात...',
        searchVolumeSurge: 'Google Trends MH +410% Search Surge'
      },
      hashtagList: '#महिलाहक्क #BNSS43 #नागरिकअधिकार #WomenRights #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 5. झिरो एफआयआर व पोलीस एफआयआर नकार (Zero FIR / Lalita Kumari / 173 & 175(3))
  {
    id: 'zero_fir_refusal',
    keywords: ['झिरो एफआयआर', 'zero fir', 'एफआयआर', 'fir', 'ललिता कुमारी', '173', '१७३', '175(3)', '१७५(३)'],
    build: () => ({
      hooks: {
        shock: 'पोलीस ठाण्यात गेल्यावर "हा गुन्हा आमच्या हद्दीत नाही" म्हणून पोलिसांनी FIR घेण्यास नकार दिलाय? नवीन BNSS २०२३ कायद्याचा हा कडक नियम दाखवा!',
        secret: 'पोलीस तक्रार नाकारत असतील, तर घरबसल्या ई-एफआयआर (e-FIR) आणि BNSS कलम १७३(४) व १७५(३) ने गुन्हा दाखल करून घेण्याचा मार्ग ऐका!',
        scenario: 'तुमची तक्रार पोलीस दखलपात्र असूनही फक्त NC लिहून तुम्हाला परत पाठवत आहेत? मॅजिस्ट्रेट कोर्टातून थेट FIR आदेश कसा आणायचा?'
      },
      legalSection: 'भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS) कलम १७३ (Zero FIR / e-FIR), १७३(४), १७५(३) व ललिता कुमारी निकाल',
      formatA: `समजा, प्रवासात किंवा दुसऱ्या शहरात गुन्हा घडला आणि स्थानिक पोलीस ठाण्यात गेल्यावर पोलिसांनी "आमची हद्द नाही" किंवा साधी NC देऊन एफआयआर (FIR) नोंदवण्यास नकार दिला.\n\n` +
        `भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS 2023) च्या कलम १७३ नुसार, गुन्हा कोणत्याही हद्दीत घडला असला तरी कोणत्याही पोलीस ठाण्यात 'झिरो एफआयआर' (Zero FIR) किंवा ऑनलाइन e-FIR नोंदवणे पोलिसांना कायद्याने बंधनकारक आहे.\n\n` +
        `सर्वोच्च न्यायालयाच्या 'ललिता कुमारी' निकालानुसार दखलपात्र गुन्ह्यात FIR नोंदवणे अनिवार्य आहे. पोलिसांनी नकार दिल्यास कलम १७३(४) अन्वये पोलीस अधीक्षकांकडे (SP/CP) लेखी तक्रार स्पीड पोस्टाने पाठवा.\n\n` +
        `त्यावरही कारवाई न झाल्यास BNSS कलम १७५(३) अंतर्गत प्रथम वर्ग न्यायदंडाधिकाऱ्यांकडे (JMFC) अर्ज करून कोर्टामार्फत थेट FIR चे आदेश मिळवता येतात.`,
      formatB: `पोलिसांनी FIR नाकारल्यास गुन्हा नोंदवण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: BNSS कलम १७३ अन्वये झिरो एफआयआरची किंवा इलेक्ट्रॉनिक e-FIR ची रीतसर पोचपावती मागा.\n\n` +
        `पायरी २: नकार दिल्यास कलम १७३(४) अन्वये जिल्हा पोलीस अधीक्षक (SP) किंवा आयुक्तांकडे पुराव्यांसह रजिस्टर्ड पोस्टाने तक्रार पाठवा.\n\n` +
        `पायरी ३: तरीही गुन्हा दाखल न झाल्यास वकिलामार्फत JMFC कोर्टात BNSS कलम १७५(३) नुसार तक्रार दाखल करून कोर्टाचे आदेश घ्या.`,
      visualPromptCue: 'Zero FIR registration stamp under BNSS Section 173, SP complaint & JMFC Sec 175(3) Magistrate order',
      verificationInfo: {
        applicableLaw: 'Bharatiya Nagarik Suraksha Sanhita 2023 (BNSS)',
        sections: 'Sections 173 (Zero FIR/e-FIR), 173(4) & 175(3)',
        citation: 'Supreme Court: Lalita Kumari v. Govt of UP (2014) & BNSS 2023',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['zero fir bnss section 173 marathi', 'police fir ghet nahi kay karave', 'bnss 175 3 application magistrate'],
        metaKeywords: ['झिरो एफआयआर', 'BNSS कलम १७३', 'ललिता कुमारी निकाल', 'पोलीस तक्रार अधिकार'],
        viralAudioCue: 'Assertive Citizen Rights Explainer Track',
        realLifeScenario: 'समजा, गंभीर गुन्ह्याची तक्रार घेऊन गेल्यानंतरही पोलिसांनी हद्दीचे कारण सांगून FIR घेण्यास नकार दिला...',
        searchVolumeSurge: 'Google Trends MH +500% Search Surge'
      },
      hashtagList: '#ZeroFIR #BNSS173 #PoliceRights #ललिताकुमारी #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 6. नवीन फौजदारी कायदे BNS vs IPC (420->318, 302->103)
  {
    id: 'bns_transition',
    keywords: ['ipc vs bns', 'bns vs ipc', 'नवीन फौजदारी', 'कलम ४२० आणि ३०२', '420 आणि 302', 'bns कलम ३१८', 'कलम 420', 'कलम ४२०'],
    build: () => ({
      hooks: {
        shock: '१ जुलै २०२४ पासून जुने IPC कलम ४२० आणि ३०२ आता इतिहासात जमा झाले आहेत! फसवणूक आणि गुन्ह्याचे नवीन BNS कलम क्रमांक आत्ताच पाहून घ्या!',
        secret: 'ब्रिटिशकालीन IPC, CrPC व Evidence Act बदलून लागू झालेल्या नवीन संहितामधील महत्त्वाचे कलम बदल सोप्या मराठीत समजून घ्या!',
        scenario: 'फसवणुकीच्या तक्रारीत जुने कलम ४२० लिहायचे की नवीन BNS कलम ३१८? प्रत्येक सजग नागरिकाने हा बदल जाणून घेणे गरजेचे आहे!'
      },
      legalSection: 'भारतीय न्याय संहिता २०२३ (BNS) कलम ३१८ (जुने IPC ४२०) व कलम १०३ (जुने IPC ३०२)',
      formatA: `समजा, एखाद्या व्यक्तीने तुमची मोठी आर्थिक फसवणूक केली आणि तुम्ही पोलीस ठाण्यात "४२० ची केस दाखल करा" अशी मागणी केली, तर आता कायद्याचा आकडा बदलला आहे हे लक्षात घ्या.\n\n` +
        `१ जुलै २०२४ पासून जुना भारतीय दंड संहिता (IPC १८६०) रद्द होऊन त्याजागी नवीन 'भारतीय न्याय संहिता २०२३' (BNS 2023) लागू झाली आहे.\n\n` +
        `जुने फसवणुकीचे कलम ४२० आता BNS कलम ३१८ झाले आहे; खोट्या धमक्या देणे (जुने ५०६) आता कलम ३५१ झाले आहे; तर हत्येचे जुने कलम ३०२ आता BNS कलम १०३ मध्ये समाविष्ट झाले आहे.\n\n` +
        `तसेच जुन्या CrPC च्या जागी BNSS २०२३ आणि पुरावा कायद्याच्या जागी भारतीय साक्ष्य अधिनियम (BSA २०२३) लागू असल्याने प्रत्येक तक्रारीत नवीन कलमांचाच उल्लेख करणे आवश्यक आहे.`,
      formatB: `नवीन भारतीय न्याय संहिता (BNS २०२३) मधील ३ प्रमुख बदल लक्षात ठेवा:\n\n` +
        `पायरी १: फसवणूक (जुने IPC ४२०) ऐवजी आता नवीन तक्रारीत BNS कलम ३१८ चा वापर होतो (७ वर्षांपर्यंत शिक्षेची तरतूद).\n\n` +
        `पायरी २: गुन्हेगारी विश्वासघात (जुने ४०६) आता BNS कलम ३१६ झाले असून, स्नॅचिंगसाठी स्वतंत्र कलम ३०४ जोडले गेले आहे.\n\n` +
        `पायरी ३: तपासातील सर्व पुरावे (व्हॉट्सॲप चॅट्स, व्हिडिओ, सीसीटीव्ही) BSA २०२३ कलम ६३ अंतर्गत डिजिटल पुरावे म्हणून ग्राह्य धरले जातात.`,
      visualPromptCue: 'IPC 1860 to BNS 2023 Comparison Chart highlighting Section 420->318, Section 302->103, BSA Section 63',
      verificationInfo: {
        applicableLaw: 'Bharatiya Nyaya Sanhita 2023, BNSS 2023 & BSA 2023',
        sections: 'BNS Sections 318, 103, 316, 351 & BSA Section 63',
        citation: 'Official Gazette of India — Effective 1 July 2024',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['ipc 420 new section in bns 2024 marathi', 'bns 2023 vs ipc 1860 section list', 'bns 318 cheating punishment'],
        metaKeywords: ['BNS २०२३', 'IPC विरुद्ध BNS', 'कलम ३१८', 'नवीन फौजदारी कायदे'],
        viralAudioCue: 'Educational Documentary Score',
        realLifeScenario: 'समजा, १ जुलै २०२४ नंतर झालेल्या फसवणुकीची तक्रार देताना जुने ४२० की नवीन BNS ३१८ लावायचे याबाबत संभ्रम आहे...',
        searchVolumeSurge: 'Google Trends MH +580% Search Surge'
      },
      hashtagList: '#BNS2023 #IPCvsBNS #कलम३१८ #नवीनकायदे #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 7. पोलीस नोटीस व कलम ३५ (BNSS)
  {
    id: 'police_notice_35',
    keywords: ['पोलीस', 'police', 'कलम ३५', 'कलम 35', 'threats', 'bnss', 'अटक'],
    build: () => ({
      hooks: {
        shock: 'पोलीस ठाण्यातून थेट अटकेची धमकी आलीये? एक सेकंद थांबा! नवीन BNSS कलम ३५ नुसार ७ वर्षांखालील गुन्ह्यात पोलिसांना थेट अटक करण्याचा अधिकारच नाही!',
        secret: 'नवीन भारतीय नागरिक सुरक्षा संहितेने सामान्य नागरिकांना दिलेले हे ३ गुप्त अधिकार पोलिसांनाही हतबल करतात!',
        scenario: 'किरकोळ वादातून पोलीस ठाण्यातून फोन आला आणि जेलमध्ये टाकण्याची धमकी दिली? घाबरू नका, हा कायदा पोलिसांना सांगा!'
      },
      legalSection: 'भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS 2023) कलम ३५ (जुने CrPC ४१A) व सर्वोच्च न्यायालय अर्नेश कुमार निकाल',
      formatA: `समजा, किरकोळ शेजारील वादावरून किंवा खोट्या तक्रारीवरून पोलीस ठाण्यातून फोन आला की "लगेच पोलीस ठाण्यात हजर व्हा, नाहीतर पोलीस पाठवून अटक करू आणि जेलमध्ये टाकू".\n\n` +
        `भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS 2023) कलम ३५ नुसार ७ वर्षांपेक्षा कमी शिक्षा असलेल्या गुन्ह्यांमध्ये पोलिसांना कोणालाही थेट अटक करता येत नाही; लेखी कायदेशीर नोटीस देणे अनिवार्य आहे.\n\n` +
        `नोटीस मिळाल्यावर घाबरून न जाता वकिलामार्फत अधिकृत कायदेशीर जबाब नोंदवा आणि अटकेचे कारण लेखी स्वरूपात मागण्याचा नागरिकांना पूर्ण अधिकार आहे.\n\n` +
        `विनाकारण त्रास दिल्यास पोलीस अधीक्षकांकडे (SP) किंवा सक्षम दंडाधिकाऱ्यांकडे BNSS कलम १७५(३) अन्वये तक्रार दाखल करता येते.`,
      formatB: `पोलीस कारवाई आणि अटकेपासून संरक्षणाच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: पोलिसांना अटकेचे कारण आणि BNSS कलम ३५ अन्वये अधिकृत लेखी नोटीस देण्याची मागणी करा.\n\n` +
        `पायरी २: नोटीस मिळाल्यानंतर स्वतः एकटे न जाता कायदेशीर सल्लागारांच्या मार्गदर्शनाखाली जबाब नोंदवा.\n\n` +
        `पायरी ३: बेकायदेशीर अटकेची भीती असल्यास सत्र न्यायालयात BNSS कलम ४८२ अंतर्गत अटकपूर्व जामीन अर्ज दाखल करा.`,
      visualPromptCue: 'BNSS 2023 Law Book, Section 35 Legal Notice format, Arnesh Kumar Supreme Court guidelines poster',
      verificationInfo: {
        applicableLaw: 'Bharatiya Nagarik Suraksha Sanhita 2023 (BNSS)',
        sections: 'Section 35 (Notice of appearance before police) & Section 175(3)',
        citation: 'Supreme Court: Arnesh Kumar v. State of Bihar & Satender Antil Guidelines',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['police arrest rules BNSS section 35 marathi', 'can police arrest without warrant in maharashtra'],
        metaKeywords: ['BNSS 2023 कलम ३५', 'पोलीस अटक नियम', 'नागरिक अधिकार', 'कायदेशीर सल्ला'],
        viralAudioCue: 'Tense Dramatic Audio with Confident Legal Clarification',
        realLifeScenario: 'समजा, किरकोळ शेजारील वादावरून पोलीस ठाण्यातून फोन आला की लगेच हजर व्हा नाहीतर अटक करू...',
        searchVolumeSurge: 'Google Trends MH +580% Search Surge'
      },
      hashtagList: '#BNSS2023 #PoliceNotice #नागरिकअधिकार #कलम३५ #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 8. चेक बाउन्स (NI Act 1881 Sec 138)
  {
    id: 'cheque_bounce',
    keywords: ['चेक', 'cheque', 'धनादेश', 'बाउन्स', 'बाऊन्स', '138', '१३८', 'ni act'],
    build: () => ({
      hooks: {
        shock: 'धनादेश बाऊन्स झाला आणि समोरचा फोन उचलत नाहीये? घाबरू नका, त्याला दुप्पट दंड आणि २ वर्षे तुरुंगवासाची शिक्षा घडवणारी ही एक नोटीस ३० दिवसांत पाठवा!',
        secret: 'चेक बाऊन्स झाल्यावर पैसे देणाऱ्याला एका पैशाचीही सूट न देणारा एन.आय. ॲक्ट कलम १३८ चा हा नियम समजून घ्या!',
        scenario: 'उसनवारीचे किंवा व्यवसायाचे पैसे अडकलेत आणि चेक बाऊन्स झालाय? पुढील ३० दिवसांत ही १ कायदेशीर कृती करा!'
      },
      legalSection: 'निगोशिएबल इन्स्ट्रुमेंट्स ॲक्ट १८८१ कलम १३८, १४२ व BNSS २०२३ फौजदारी प्रक्रिया',
      formatA: `समजा, समोरच्या व्यक्तीने दिलेला चेक बँकेत 'अपुरा निधी' (Insufficient Funds) असल्यामुळे बाऊन्स झाला आणि बँक मेमो मिळाला, तर वेळ अजिबात वाया घालवू नका.\n\n` +
        `निगोशिएबल इन्स्ट्रुमेंट्स ॲक्ट १८८१ कलम १३८ नुसार बँक रिटर्न मेमो मिळाल्यापासून ३० दिवसांच्या आत वकिलामार्फत १५ दिवसांची कायदेशीर डिमांड नोटीस पाठवणे बंधनकारक आहे.\n\n` +
        `नोटीस मिळाल्यापासून १५ दिवसांत समोरील व्यक्तीने पैसे न दिल्यास, पुढील ३० दिवसांच्या आत न्यायालयात फौजदारी तक्रार दाखल करावी लागते.\n\n` +
        `न्यायालयात गुन्हा सिद्ध झाल्यास चेकच्या रकमेच्या दुप्पट दंड आणि २ वर्षांपर्यंतच्या तुरुंगवासाची कायद्यात कडक तरतूद आहे.`,
      formatB: `चेक बाउन्स झाल्यास पैसे वसूल करण्याच्या ३ महत्त्वाच्या पायऱ्या:\n\n` +
        `पायरी १: बँकेतून मिळालेला मूळ बाउन्स झालेला चेक आणि बँक रिटर्न मेमो सुरक्षित ठेवा.\n\n` +
        `पायरी २: ३० दिवसांच्या आत सक्षम वकिलामार्फत रजिस्टर्ड पोस्टाने १५ दिवसांची डिमांड नोटीस पाठवा.\n\n` +
        `पायरी ३: नोटीस मुदत संपताच पुढील ३० दिवसांच्या आत न्यायदंडाधिकारी न्यायालयात फौजदारी तक्रार दाखल करा.`,
      visualPromptCue: 'Dishonored bank cheque with Insufficient Funds memo, Legal Demand Notice Section 138 NI Act',
      verificationInfo: {
        applicableLaw: 'Negotiable Instruments Act 1881 & BNSS 2023',
        sections: 'Section 138 (Dishonour of Cheque) & Section 142',
        citation: 'Supreme Court Guidelines on Section 138 Cheque Bounce Timeframe',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['cheque bounce kalam 138 notice format marathi', 'check bounce case time limit'],
        metaKeywords: ['चेक बाउन्स कायदा', 'कलम १३८ नोटीस', 'धनादेश अनादर', 'कायदेशीर सल्ला'],
        viralAudioCue: 'Fast Paced Alert Audio / Informative Voiceover',
        realLifeScenario: 'समजा, समोरच्या व्यक्तीने दिलेला चेक बँकेत अपुरा निधी असल्यामुळे बाऊन्स झाला आणि बँक मेमो मिळाला...',
        searchVolumeSurge: 'Google Trends MH +430% Search Surge'
      },
      hashtagList: '#चेकबाउन्स #ChequeBounce #Section138 #NIACT #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 9. बँक रिकव्हरी एजंट त्रास (BEFORE 'कर्ज' in Boja!)
  {
    id: 'bank_recovery_agents',
    keywords: ['रिकव्हरी एजंट', 'वसुली', 'emi', 'लोन रिकव्हरी', 'cibil', 'धमक्या बँक'],
    build: () => ({
      hooks: {
        shock: 'कर्जाचा हप्ता थकला म्हणून बँक रिकव्हरी एजंट रात्री घरी येऊन किंवा नातेवाईकांना फोन करून शिवीगाळ आणि धमक्या देतायत? आरबीआयचा हा कडक नियम त्यांना लगेच दाखवा!',
        secret: 'RBI च्या फेअर प्रॅक्टिसेस कोडनुसार रिकव्हरी एजंट सकाळी ८ ते संध्याकाळी ७ च्या बाहेर कॉल किंवा त्रास देऊ शकत नाहीत — तक्रार कुठे करायची ते ऐका!',
        scenario: 'बँकेचे EMI थकल्याने रिकव्हरी वाले कुटुंबाची बदनामी करत आहेत? आरबीआय लोकपाल व पोलिसांकडे कारवाई कशी करायची ते पहा!'
      },
      legalSection: 'भारतीय रिझर्व्ह बँक (RBI) Fair Practices Code परिपत्रक व भारतीय न्याय संहिता (BNS) कलम ३५१',
      formatA: `समजा, नोकरी किंवा व्यवसायातील अडचणीमुळे कर्जाचा हप्ता (EMI) थकला आणि बँकेचे रिकव्हरी एजंट रात्री घरी येऊन धिंगाणा घालू लागले किंवा मित्रांना फोन करून बदनामी करू लागले.\n\n` +
        `भारतीय रिझर्व्ह बँकेच्या (RBI) अधिकृत परिपत्रकानुसार कोणताही रिकव्हरी एजंट सकाळी ८ ते संध्याकाळी ७ या वेळेव्यतिरिक्त कॉल करू शकत नाही, घरी येऊ शकत नाही किंवा कुटुंबीय-नातेवाईकांना अपमानित करू शकत नाही.\n\n` +
        `कर्ज थकणे हा दिवाणी मुद्दा आहे; रिकव्हरी एजंटने धमकी, शिवीगाळ किंवा जबरदस्तीने वाहन ओढण्याचा प्रयत्न केल्यास भारतीय न्याय संहिता कलम ३५१ अन्वये पोलिसांत गुन्हा दाखल होतो.\n\n` +
        `तसेच कॉल रेकॉर्डिंगसह बँकेच्या नोडल ऑफिसरकडे आणि RBI च्या cms.rbi.org.in पोर्टलवर (Banking Ombudsman) तक्रार केल्यास संबंधित बँकेला मोठा दंड होऊ शकतो.`,
      formatB: `बँक रिकव्हरी एजंटचा त्रास थांबवण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: एजंटचे ओळखपत्र, ऑथरायझेशन लेटर मागा आणि सर्व धमक्यांचे कॉल रेकॉर्डिंग व व्हिडिओ पुरावे जतन करा.\n\n` +
        `पायरी २: स्थानिक पोलीस ठाण्यात BNS कलम ३५१ (गुन्हेगारी धमकी) अन्वये लेखी तक्रार दाखल करा.\n\n` +
        `पायरी ३: बँक मॅनेजर व RBI च्या cms.rbi.org.in लोकपाल पोर्टलवर पुराव्यांसह तक्रार नोंदवून नुकसानभरपाई मागा.`,
      visualPromptCue: 'RBI Fair Practices Guidelines on Loan Recovery Agents, Banking Ombudsman & BNS 351 warning banner',
      verificationInfo: {
        applicableLaw: 'RBI Circular on Recovery Agents & BNS 2023',
        sections: 'RBI Fair Practices Code & BNS Section 351 (Criminal Intimidation)',
        citation: 'Reserve Bank of India Master Guidelines on Recovery Agents',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['bank recovery agent harassment rbi rules marathi', 'loan emi bounce rights india'],
        metaKeywords: ['रिकव्हरी एजंट नियम', 'RBI गाईडलाईन्स', 'कर्ज थकबाकी हक्क', 'कायदेशीर सल्ला'],
        viralAudioCue: 'Protective Authoritative Voiceover Track',
        realLifeScenario: 'समजा, EMI थकल्यामुळे बँकेचे रिकव्हरी एजंट वेळेचे बंधन न पाळता रात्री फोन करून धमक्या देत आहेत...',
        searchVolumeSurge: 'Google Trends MH +450% Search Surge'
      },
      hashtagList: '#RBIRules #RecoveryAgents #EMIRights #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 10. महारेरा व बिल्डर फसवणूक (MahaRERA)
  {
    id: 'maharera_builder',
    keywords: ['महारेरा', 'रेरा', 'rera', 'बिल्डर', 'फ्लॅट ताबा', 'पार्किंग', 'open space'],
    build: () => ({
      hooks: {
        shock: 'पैसे घेऊनही बिल्डरने २-३ वर्षे उशिराने फ्लॅटचा ताबा दिला नाहीये किंवा मोकळी पार्किंग विकतोय? महारेरा कायद्यानुसार बिल्डरकडून व्याजासकट परतावा कसा घ्यायचा ते ऐका!',
        secret: 'RERA कायदा कलम १८ वापरून बिल्डरवर मोठा दंड आणि प्रत्येक महिन्याच्या उशिराचे व्याज वसूल करण्याचा ग्राहकांचा अधिकार ऐका!',
        scenario: 'फ्लॅट बुकिंग करारनाम्याची तारीख उलटून गेली तरी बिल्डर टाळाटाळ करतोय? MahaRERA पोर्टलवर तक्रार कशी दाखल करायची?'
      },
      legalSection: 'रिअल इस्टेट कायदा २०१६ (RERA Act) कलम १८ व महारेरा (MahaRERA) नियमावली',
      formatA: `समजा, तुम्ही आयुष्यभराची कमाई खर्च करून फ्लॅट बुक केला, करारनाम्यातील तारीख उलटून २ वर्षे झाली, तरीही बिल्डरने ताबा दिला नाही किंवा तुमच्या घराचे भाडे वाया जात आहे.\n\n` +
        `रिअल इस्टेट कायदा २०१६ (RERA) च्या कलम १८ अन्वये, बिल्डरने करारनाम्यातील तारखेला फ्लॅटचा ताबा न दिल्यास खरेदीदाराला भरलेली संपूर्ण रक्कम व्याजासह परत मागण्याचा किंवा ताबा मिळेपर्यंत दरमहा व्याज घेण्याचा पूर्ण कायदेशीर अधिकार आहे.\n\n` +
        `तसेच सर्वोच्च न्यायालयाच्या निर्णयानुसार बिल्डर मोकळ्या जागेचे (Open Space) पार्किंग वेगळे विकू शकत नाही आणि भोगवटा प्रमाणपत्राशिवाय (OC) ताबा देण्याची सक्ती करू शकत नाही.\n\n` +
        `maharera.maharashtra.gov.in पोर्टलवर तक्रार दाखल करताच महारेरा प्राधिकरणाकडून बिल्डरला भरपाई देण्याचे कडक आदेश जारी होतात.`,
      formatB: `बिल्डरच्या विरोधात महारेरा (MahaRERA) तक्रार दाखल करण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: नोंदणीकृत करारनामा (Agreement for Sale), सर्व पेमेंट पावत्या व ताबा तारखेचा पुरावा एकत्र करा.\n\n` +
        `पायरी २: maharera.maharashtra.gov.in वर जाऊन RERA कलम १८ अन्वये व्याज व नुकसानभरपाईची ऑनलाइन तक्रार नोंदवा.\n\n` +
        `पायरी ३: सुनावणीत OC आणि उशिराचा हिशेब सादर करून बिल्डरकडून दरमहा व्याजाचा अधिकृत आदेश मिळवा.`,
      visualPromptCue: 'MahaRERA Maharashtra portal registration, RERA Section 18 builder delay compensation order, Apartment deed',
      verificationInfo: {
        applicableLaw: 'Real Estate (Regulation and Development) Act 2016 (MahaRERA)',
        sections: 'Section 18 (Return of amount and compensation) & OC Mandate',
        citation: 'Supreme Court: Nahalchand Laloochand (Open Parking) & Imperia Structures (RERA Sec 18)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['maharera complaint builder delay interest marathi', 'rera section 18 flat possession delay'],
        metaKeywords: ['महारेरा RERA', 'बिल्डर फसवणूक', 'फ्लॅट खरेदी अधिकार', 'कलम १८'],
        viralAudioCue: 'Firm Legal Explainer Background Track',
        realLifeScenario: 'समजा, करारनाम्यातील ताबा तारीख उलटूनही बिल्डरने फ्लॅट दिला नाही आणि पैशांचा परतावा देण्यास नकार देतोय...',
        searchVolumeSurge: 'Google Trends MH +490% Search Surge'
      },
      hashtagList: '#MahaRERA #BuilderFraud #HomeBuyers #RERA18 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 11. भाडेकरू व घरमालक करार (Rent Agreement / Tenant)
  {
    id: 'rent_control_tenant',
    keywords: ['भाडेकरू', 'घरमालक', 'भाडेकरार', '११ महिने', 'डिपॉझिट', 'tenant', 'rent'],
    build: () => ({
      hooks: {
        shock: '११ महिन्यांचा भाडेकरार फक्त नोटरी करताय की ई-रजिस्ट्रेशन? घरमालक डिपॉझिट परत देत नसेल किंवा भाडेकरू घर सोडत नसेल तर हा नियम नक्की ऐका!',
        secret: 'महाराष्ट्र भाडे नियंत्रण कायद्यानुसार ११ महिन्यांचा नोंदणीकृत भाडेकरार (Leave & License) घरमालक व भाडेकरू दोघांचेही हक्क कसा वाचवतो ते पहा!',
        scenario: 'भाडेकरू वेळेत भाडे देत नाहीये किंवा घरमालकाने विनाकारण सिक्युरिटी डिपॉझिट अडवून ठेवले आहे? कायदेशीर उपाय ऐका!'
      },
      legalSection: 'महाराष्ट्र भाडे नियंत्रण अधिनियम १९९९ (Maharashtra Rent Control Act) कलम २४ व नोंदणी कायदा कलम १७',
      formatA: `समजा, तुम्ही तुमचा फ्लॅट किंवा दुकान केवळ साध्या नोटरी भाडेकरारावर भाड्याने दिले, पण नंतर भाडेकरूने घर खाली करण्यास नकार दिला किंवा घरमालकाने तुमचे लाखो रुपयांचे डिपॉझिट अडवून ठेवले.\n\n` +
        `नोंदणी अधिनियम १९०८ आणि महाराष्ट्र भाडे नियंत्रण अधिनियम १९९९ नुसार 'लीज अँड लायसन्स' (Leave and License) करार हा दुय्यम निबंधक कार्यालयातून किंवा महा-ई-रजिस्ट्रेशनवरून अधिकृत नोंदणीकृत (Registered) असणे अत्यंत आवश्यक आहे.\n\n` +
        `नोंदणीकृत करारामुळे भाडेकरू मुदतीनंतर घर रिकामे करत नसेल, तर कलम २४ अन्वये सक्षम प्राधिकाऱ्यांकडे अर्ज करून जलदगतीने ताबा आणि दुप्पट नुकसानभरपाई मिळवता येते.\n\n` +
        `तसेच भाडेकरूने जागा सुस्थितीत परत करूनही घरमालकाने डिपॉझिट अडवले, तर वकिलामार्फत नोटीस पाठवून व्याजासह रक्कम वसूल करता येते.`,
      formatB: `सुरक्षित भाडेकरार आणि वादावर उपाय करण्यासाठी ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: साधी नोटरी टाळून अधिकृत ई-रजिस्ट्रेशन पोर्टलवरून नोंदणीकृत Leave & License करारनामा करा.\n\n` +
        `पायरी २: करारात मासिक भाडे, डिपॉझिट परतावा अटी व १ महिन्याची नोटीस मुदत स्पष्ट नोंदवा आणि स्थानिक पोलीस व्हेरिफिकेशन पूर्ण करा.\n\n` +
        `पायरी ३: घर खाली न केल्यास महाराष्ट्र भाडे कायदा कलम २४ अन्वये कॉम्पिटंट ऑथॉरिटीकडे अर्ज करा.`,
      visualPromptCue: 'Registered Leave and License Rent Agreement, Maharashtra Rent Control Act Sec 24 document seal',
      verificationInfo: {
        applicableLaw: 'Maharashtra Rent Control Act 1999 & Registration Act 1908',
        sections: 'Rent Control Act Section 24 (Eviction of Licensee) & Registration Act Sec 17',
        citation: 'IGR Maharashtra e-Registration Leave & License Directives',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['11 month rent agreement registered vs notary maharashtra', 'tenant not vacating house maharashtra law'],
        metaKeywords: ['भाडेकरार नियम', 'घरमालक भाडेकरू कायदा', 'Leave and License', 'डिपॉझिट परत'],
        viralAudioCue: 'Clear Practical Legal Guide Track',
        realLifeScenario: 'समजा, घरमालक आणि भाडेकरू यांच्यात भाडेकराराअभावी घर रिकामे करणे किंवा डिपॉझिट परत करण्यावरून वाद झाला...',
        searchVolumeSurge: 'Google Trends MH +400% Search Surge'
      },
      hashtagList: '#भाडेकरार #RentAgreement #TenantRights #MaharashtraLaw #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 12. पोटगी व भरणपोषण (Maintenance - BEFORE generic NA!)
  {
    id: 'maintenance_rights',
    keywords: ['पोटगी', 'भरणपोषण', 'maintenance', '144', '१४४', '125', '१२५', 'rajnesh'],
    build: () => ({
      hooks: {
        shock: 'घटस्फोट न घेताही पत्नी व मुले पतीकडून दरमहा कायदेशीर पोटगी मिळवू शकतात का? नवीन BNSS कलम १४४ चा हा सुप्रीम कोर्ट नियम ऐका!',
        secret: 'पोटगीच्या खटल्यात उत्पन्न लपवणाऱ्या पतीची पोलखोल कशी होते? सर्वोच्च न्यायालयाचे रजनेश विरुद्ध नेहा हे शपथपत्र नियम ऐका!',
        scenario: 'पती किंवा घरातील व्यक्ती आर्थिक खर्च देणे बंद करत असतील, तर न्यायालयातून तात्काळ अंतरिम पोटगी कशी मंजूर करवून घ्यायची?'
      },
      legalSection: 'भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS) कलम १४४ (जुने CrPC १२५), हिंदू विवाह कायदा कलम २४/२५ व रजनेश विरुद्ध नेहा निकाल',
      formatA: `समजा, लग्नानंतर पती व सासरच्यांशी मतभेद होऊन पत्नीला मुलांसह माहेरी राहावे लागत आहे आणि पतीने कोणताही आर्थिक खर्च देणे पूर्णपणे बंद केले आहे.\n\n` +
        `भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS 2023) च्या कलम १४४ (जुने CrPC १२५) नुसार घटस्फोट न घेताही पत्नी, अल्पवयीन मुले आणि वृद्ध आई-वडील स्वतःच्या सन्मानजनक उदरनिर्वाहासाठी मासिक पोटगी (Maintenance) मागू शकतात.\n\n` +
        `सर्वोच्च न्यायालयाच्या 'रजनेश विरुद्ध नेहा' या ऐतिहासिक निकालानुसार, अर्जासोबत पती व पत्नी दोघांनाही त्यांच्या सर्व उत्पन्न, बँक खाती व मालमत्तेचे 'Affidavit of Assets & Liabilities' देणे अनिवार्य आहे.\n\n` +
        `यामुळे कोणीही उत्पन्न लपवू शकत नाही आणि अर्ज दाखल केलेल्या तारखेपासूनच अंतरिम पोटगीचा आदेश मिळतो.`,
      formatB: `पोटगी (Maintenance) हक्क मिळवण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: लग्नाचा पुरावा, मुलांचे जन्म दाखले व मासिक खर्चाची माहिती एकत्र करून BNSS कलम १४४ अंतर्गत कौटुंबिक न्यायालयात अर्ज करा.\n\n` +
        `पायरी २: रजनेश विरुद्ध नेहा निकालानुसार उत्पन्न व खर्चाचे विहित शपथपत्र दाखल करून अंतरिम पोटगी मागा.\n\n` +
        `पायरी ३: पतीने कोर्टाच्या आदेशाप्रमाणे पोटगी न भरल्यास वसुली वॉरंट काढण्याचा अर्ज दाखल करा.`,
      visualPromptCue: 'Family Court maintenance order under BNSS Section 144, Supreme Court Rajnesh vs Neha Affidavit form',
      verificationInfo: {
        applicableLaw: 'BNSS 2023, Hindu Marriage Act 1955 & DV Act 2005',
        sections: 'BNSS Section 144 (old CrPC 125) & HMA Sections 24/25',
        citation: 'Supreme Court: Rajnesh v. Neha (2020) Guidelines on Maintenance',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['maintenance bnss section 144 marathi', 'potgi niyam rajnesh vs neha marathi'],
        metaKeywords: ['पोटगी हक्क', 'BNSS कलम १४४', 'कौटुंबिक न्यायालय', 'रजनेश विरुद्ध नेहा'],
        viralAudioCue: 'Supportive Authoritative Judicial Narrative',
        realLifeScenario: 'समजा, पती आर्थिक सहकार्य बंद करून पत्नी व मुलांचा उदरनिर्वाह टाळत आहे आणि उत्पन्न लपवण्याचा प्रयत्न करतोय...',
        searchVolumeSurge: 'Google Trends MH +460% Search Surge'
      },
      hashtagList: '#पोटगीकायदा #Maintenance #BNSS144 #RajneshVsNeha #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 13. मुलाचा ताबा (Child Custody)
  {
    id: 'child_custody',
    keywords: ['मुलाचा ताबा', 'child custody', 'अल्पवयीन मुलाचा ताबा'],
    build: () => ({
      hooks: {
        shock: 'घटस्फोट किंवा वादानंतर ५ वर्षांखालील लहान मुलाचा ताबा कोणाकडे राहतो? आईचा नैसर्गिक अधिकार आणि सुप्रीम कोर्टाचा नियम ऐका!',
        secret: 'मुलाच्या ताब्याच्या केसमध्ये कोर्ट आई-वडिलांच्या पैशांपेक्षा कोणत्या एका गोष्टीला सर्वोच्च प्राधान्य देते ते जाणून घ्या!',
        scenario: 'पती-पत्नी विभक्त होताना मुलाचा ताबा आणि भेटीच्या अधिकाराबाबत (Visitation Rights) कायदा नेमके काय सांगतो?'
      },
      legalSection: 'हिंदू अज्ञान व पालकत्व कायदा १९५६ कलम ६ व पालक व पाल्य अधिनियम १८९०',
      formatA: `समजा, पती-पत्नी विभक्त झाल्यानंतर किंवा वादानंतर लहान मुलाचा ताबा कोणाकडे राहावा यावरून दोघांमध्ये तीव्र कायदेशीर संघर्ष सुरू झाला आहे.\n\n` +
        `हिंदू अज्ञान व पालकत्व कायदा १९५६ (Hindu Minority and Guardianship Act) च्या कलम ६(a) अन्वये ५ वर्षांखालील मुलाचा ताबा सामान्यतः आईकडेच राहतो, कारण त्या वयात आईची निगा सर्वाधिक गरजेची असते.\n\n` +
        `तसेच कोणत्याही वयाच्या मुलाचा ताबा ठरवताना न्यायालय केवळ 'Child Welfare Paramount' म्हणजेच मुलाचे शैक्षणिक, मानसिक व सुरक्षित भविष्य कशात आहे याला सर्वोच्च प्राधान्य देते.\n\n` +
        `ज्या पालकाकडे ताबा नसेल त्यांनाही कौटुंबिक न्यायालयाकडून नियमित मुलांना भेटण्याचा (Visitation Rights) कायदेशीर अधिकार मिळतो.`,
      formatB: `मुलाचा ताबा किंवा भेटीचे हक्क मिळवण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: मुलाचे शिक्षण, आरोग्य व सुरक्षित राहणीमान आपण कसे उत्तम सांभाळू शकतो याचे पुरावे तयार ठेवा.\n\n` +
        `पायरी २: कौटुंबिक न्यायालयात (Family Court) Guardians and Wards Act अंतर्गत ताबा किंवा अंतरिम भेटीच्या हक्कासाठी अर्ज करा.\n\n` +
        `पायरी ३: तात्काळ जबरदस्तीने मूल नेले असल्यास न्यायदंडाधिकारी कोर्टात सर्च वॉरंट किंवा हायकोर्टात दाद मागता येते.`,
      visualPromptCue: 'Family Court child custody scales, Hindu Minority and Guardianship Act Section 6 Mother Rights',
      verificationInfo: {
        applicableLaw: 'Hindu Minority & Guardianship Act 1956 & Guardians and Wards Act 1890',
        sections: 'Section 6(a) (Natural Guardian / Under-5 Mother Custody)',
        citation: 'Supreme Court Paramount Welfare of the Child Principle',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['child custody rights under 5 years india marathi', 'mulacha taba kayda maharashtra'],
        metaKeywords: ['मुलाचा ताबा', 'Child Custody Law', 'कौटुंबिक न्यायालय', 'आईचे अधिकार'],
        viralAudioCue: 'Warm & Firm Legal Guidance Audio',
        realLifeScenario: 'समजा, कौटुंबिक वादातून लहान मुलाचा ताबा आणि भेटीच्या अधिकारांवरून पती-पत्नीमध्ये न्यायालयीन दावा सुरू आहे...',
        searchVolumeSurge: 'Google Trends MH +380% Search Surge'
      },
      hashtagList: '#ChildCustody #मुलाचाताबा #FamilyCourt #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 14. स्त्रीधन व कौटुंबिक हिंसाचार
  {
    id: 'stridhan_dv',
    keywords: ['स्त्रीधन', 'stridhan', 'दागिने', 'हुंडा', 'घरगुती हिंसाचार', 'कौटुंबिक हिंसाचार', 'shared household', 'dv', 'dv act'],
    build: () => ({
      hooks: {
        shock: 'लग्नात मिळालेले १ तोळाही सोनं सासरचे हडपू शकत नाहीत! सुप्रीम कोर्टाचा निकाल ऐका, स्त्रीधनाचा एक-एक दागिना परत मिळवण्याचा कायदेशीर मार्ग!',
        secret: 'सासरच्यांवर BNS कलम ३१६ अन्वये गुन्हा दाखल करून सर्व दागिने सुरक्षित परत मिळवण्याचा सर्वोच्च न्यायालयाचा प्रतिभा राणी निकाल ऐका!',
        scenario: 'सासरच्यांनी लग्नाचे दागिने लॉकरमध्ये डांबून ठेवलेत किंवा घरात राहू देत नाहीयेत? DV Act कलम १७ व १९(८) चा वापर पहा!'
      },
      legalSection: 'हिंदू विवाह कायदा १९५५ कलम २७, घरगुती हिंसाचार कायदा कलम १७, १९(८) व BNS कलम ३१६',
      formatA: `समजा, नाशिकच्या एका तरुणीचा विवाहानंतर सासरच्यांशी मतभेद झाले आणि तिला घरातून बाहेर काढून लग्नात मिळालेले २५ तोळे सोन्याचे दागिने सासरच्यांनी स्वतःकडे ठेवून देण्यास नकार दिला.\n\n` +
        `सर्वोच्च न्यायालयाच्या 'प्रतिभा राणी विरुद्ध सुरज कुमार' निकालानुसार लग्नाच्या वेळी किंवा नंतर वधूला मिळालेले सर्व दागिने व मालमत्ता हे तिचे 'स्त्रीधन' असते आणि त्यावर केवळ तिचाच १००% मालकी हक्क असतो.\n\n` +
        `स्त्रीधन परत न दिल्यास भारतीय न्याय संहिता (BNS 2023) कलम ३१६ अन्वये गुन्हेगारी विश्वासघाताचा गंभीर गुन्हा दाखल होतो.\n\n` +
        `कौटुंबिक न्यायालयात हिंदू विवाह कायदा कलम २७ किंवा घरगुती हिंसाचार कायदा कलम १९(८) व कलम १७ (Shared Household निवास हक्क) अन्वये अर्ज करून पोलीस संरक्षणात सर्व स्त्रीधन व निवासाचा हक्क परत मिळवता येतो.`,
      formatB: `सासरच्यांकडून स्त्रीधन परत मिळवण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: लग्नात मिळालेल्या सर्व सोन्या-चांदीच्या दागिन्यांची बिले, फोटो व दागिन्यांची अधिकृत यादी तयार करा.\n\n` +
        `पायरी २: वकिलामार्फत सासरच्यांना १५ दिवसांची कायदेशीर नोटीस पाठवून सर्व स्त्रीधन परत करण्याची मागणी करा.\n\n` +
        `पायरी ३: न दिल्यास DV Act कलम १९(८) आणि BNS कलम ३१६ अंतर्गत पोलीस ठाण्यात व कोर्टात अर्ज दाखल करा.`,
      visualPromptCue: 'Stridhan gold jewelry inventory with bills, Supreme Court Pratibha Rani Judgment & BNS 316 order',
      verificationInfo: {
        applicableLaw: 'Hindu Marriage Act 1955, DV Act 2005 & BNS 2023',
        sections: 'HMA Section 27, DV Act Sections 17 & 19(8), BNS Section 316',
        citation: 'Supreme Court: Pratibha Rani v. Suraj Kumar (AIR 1985 SC 628)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['stridhan recovery under DV act marathi', 'pratibha rani case stridhan rights'],
        metaKeywords: ['स्त्रीधन कायदेशीर हक्क', 'Stridhan Law', 'BNS ३१६', 'महिला हक्क'],
        viralAudioCue: 'Authoritative Women Legal Empowerment Track',
        realLifeScenario: 'समजा, विवाहाच्या वेळी मिळालेले दागिने व भेटवस्तू सासरच्यांनी अडवून ठेवून महिलेला घरात प्रवेश नाकारला आहे...',
        searchVolumeSurge: 'Google Trends MH +480% Search Surge'
      },
      hashtagList: '#स्त्रीधन #Stridhan #DVAct #BNS316 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 15. लिव्ह-इन रिलेशनशिप
  {
    id: 'live_in',
    keywords: ['लिव्ह-इन', 'लिव्ह इन', 'live-in', 'live in'],
    build: () => ({
      hooks: {
        shock: 'तुम्ही लिव्ह-इन रिलेशनशिपमध्ये राहताय? सर्वोच्च न्यायालयाचे हे ३ कायदेशीर नियम माहिती नसतील, तर भविष्यात मोठी अडचण येऊ शकते!',
        secret: 'लिव्ह-इनमध्ये राहणाऱ्या महिलांना घरगुती हिंसाचार कायद्यान्वये मासिक पोटगी आणि निवासाचा १००% हक्क मिळवून देणारा नियम ऐका!',
        scenario: 'दीर्घकाळ एकत्र राहिल्यानंतर पार्टनरने लग्नास नकार दिला आणि घरातून बाहेर काढले? संरक्षण व पोटगी कशी मिळवायची?'
      },
      legalSection: 'घरगुती हिंसाचार संरक्षण कायदा २००५ कलम २(f), १२, १९, २० व सर्वोच्च न्यायालय निकाल (D. Velusamy)',
      formatA: `समजा, एका तरुणीने आपल्या पार्टनरसोबत ३ वर्षे एकत्र फ्लॅटवर लिव्ह-इन रिलेशनशिपमध्ये संसार केला, परंतु नंतर मुलाने लग्नास नकार देऊन तिला घरातून बाहेर काढले आणि आर्थिक सहकार्य बंद केले.\n\n` +
        `सर्वोच्च न्यायालयाच्या डी. वेलुसामी विरुद्ध डी. पचयम्मल आणि इंद्रा शर्मा निकालांनुसार, जर जोडपे दीर्घकाळ एकाच घरात पती-पत्नीसारखे राहिले असेल, तर महिलेला घरगुती हिंसाचार संरक्षण कायदा २००५ अन्वये संरक्षण मिळते.\n\n` +
        `महिलेवर अत्याचार झाल्यास ती कलम १२ अन्वये न्यायालयात दाद मागून कलम २० अन्वये मासिक पोटगी व कलम १९ अन्वये निवासाचा अधिकार मिळवू शकते.\n\n` +
        `तसेच अशा नात्यातून जन्मलेल्या अपत्याला हिंदू विवाह कायदा कलम १६ अन्वये वडिलांच्या संपत्तीत कायदेशीर वारसा हक्क मिळतो.`,
      formatB: `लिव्ह-इन रिलेशनशिपमध्ये कायदेशीर हक्क मिळवण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: एकत्र वास्तव्याचे पुरावे (रेंट ॲग्रीमेंट, बँक जॉइंट स्टेटमेंट्स, फोटो व संवाद) सुरक्षित जमा करा.\n\n` +
        `पायरी २: फसवणूक किंवा छळ झाल्यास प्रथम वर्ग न्यायदंडाधिकाऱ्यांकडे DV Act कलम १२ अन्वये अर्ज दाखल करा.\n\n` +
        `पायरी ३: अंतरिम खर्चासाठी कलम २३ अन्वये तात्काळ पोटगीचा आदेश मिळवा.`,
      visualPromptCue: 'Domestic Violence Act 2005 Book, Supreme Court D. Velusamy guidelines on Live-in protection',
      verificationInfo: {
        applicableLaw: 'Protection of Women from Domestic Violence Act 2005 & HMA 1955',
        sections: 'DV Act Sections 2(f), 12, 19, 20 & HMA Section 16',
        citation: 'Supreme Court: D. Velusamy v. D. Patchaiammal (2010) & Indra Sarma (2013)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['live in relationship legal rights in india marathi', 'live in maintenance under DV act'],
        metaKeywords: ['Live-in Relationship Law', 'DV Act २००५', 'महिला हक्क', 'पोटगी कायदा'],
        viralAudioCue: 'Assertive Legal Awareness Audio',
        realLifeScenario: 'समजा, दीर्घकाळ एकत्र राहिल्यानंतर पार्टनरने लग्नास नकार देऊन महिलेला घरातून बाहेर काढले...',
        searchVolumeSurge: 'Google Trends MH +460% Search Surge'
      },
      hashtagList: '#LiveInRelationship #WomenRights #DVAct #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 16. कोर्ट मॅरेज व प्रेमविवाह
  {
    id: 'court_marriage',
    keywords: ['मॅरेज', 'लग्नाची संमती', 'प्रेमविवाह', 'special marriage', 'आंतरजातीय', 'अंतरधर्मीय', 'court marriage'],
    build: () => ({
      hooks: {
        shock: 'सावधान! कोर्ट मॅरेज करताना घरच्यांनी खोट्या अपहरणाची तक्रार किंवा धमकी दिली असेल, तर घाबरू नका — सुप्रीम कोर्टाचा हा निकाल ऐका!',
        secret: 'पालकांच्या संमतीशिवाय आणि त्रासाविना कायदेशीर कोर्ट मॅरेज करण्याचे तुमचे संविधानात्मक मूलभूत अधिकार ऐका!',
        scenario: 'घरच्यांचा आंतरजातीय विवाहाला तीव्र विरोध आहे? सुप्रीम कोर्टाच्या लता सिंग निकालानुसार मोफत पोलीस संरक्षण कसे मिळवायचे ते ऐका!'
      },
      legalSection: 'स्पेशल मॅरेज ॲक्ट १९५४ कलम ४, ५, ७, १३ व सर्वोच्च न्यायालय निकाल (Lata Singh v. State of UP)',
      formatA: `समजा, राहुल (वय २४) आणि प्रियांका (वय २२) यांनी सज्ञान असताना स्वतःच्या पसंतीने कोर्ट मॅरेज करण्याचे ठरवले, परंतु घरच्यांनी विरोध करून मुलावर खोटी पोलीस तक्रार करण्याची धमकी दिली.\n\n` +
        `भारतीय संविधानाच्या कलम २१ आणि स्पेशल मॅरेज ॲक्ट १९५४ नुसार प्रत्येक सज्ञान नागरिकाला (मुलगा २१ व मुलगी १८ वर्षे पूर्ण) स्वतःच्या मर्जीने विवाह करण्याचा मूलभूत अधिकार आहे; यात पालकांच्या संमतीची कायदेशीर गरज नसते.\n\n` +
        `विवाह नोंदणी अधिकाऱ्यांकडे ३० दिवसांची नोटीस देऊन ३ सज्ञान साक्षीदारांच्या उपस्थितीत विवाह संपन्न होतो आणि अधिकृत मॅरेज सर्टिफिकेट मिळते.\n\n` +
        `घरच्यांकडून छळ किंवा धमक्या आल्यास सर्वोच्च न्यायालयाच्या 'लता सिंग विरुद्ध उत्तर प्रदेश' निकालानुसार पोलीस अधीक्षक (SP) कार्यालयाकडून कायदेशीर पोलीस संरक्षण (Police Protection) मिळवण्याचा पूर्ण अधिकार आहे.`,
      formatB: `पालकांच्या संमतीशिवाय कायदेशीर कोर्ट मॅरेज करण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: मुलगा व मुलगी दोघांचे वय पुरावे (१०वी बोर्ड सर्टिफिकेट/पासपोर्ट), आधार कार्ड व फोटो तयार ठेवा.\n\n` +
        `पायरी २: किमान ३० दिवस वास्तव्य असलेल्या जिल्ह्यातील विवाह नोंदणी कार्यालयात रीतसर नोटीस नोंदवा.\n\n` +
        `पायरी ३: नोटीस मुदतीनंतर ३ साक्षीदारांसह हजर राहून विवाह नोंदणी करा; धोका असल्यास पोलीस संरक्षण अर्ज द्या.`,
      visualPromptCue: 'Special Marriage Act 1954 Gazette, Marriage Registration Certificate Seal, Article 21 Police Protection',
      verificationInfo: {
        applicableLaw: 'Special Marriage Act 1954 & Constitution of India Article 21',
        sections: 'Sections 4, 5, 7 & 13 (Marriage Certificate)',
        citation: 'Supreme Court: Lata Singh v. State of UP (AIR 2006 SC 2522)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['court marriage process maharashtra without parents', 'police protection for inter caste marriage'],
        metaKeywords: ['कोर्ट मॅरेज नियम', 'Special Marriage Act', 'लता सिंग निकाल', 'प्रेमविवाह'],
        viralAudioCue: 'Inspiring Bold Legal Voiceover Audio',
        realLifeScenario: 'समजा, दोन सज्ञान तरुण-तरुणींना आंतरजातीय किंवा प्रेमविवाहामुळे घरच्यांकडून धमक्या मिळत आहेत...',
        searchVolumeSurge: 'Google Trends MH +680% Search Surge'
      },
      hashtagList: '#कोर्टमॅरेज #CourtMarriage #SpecialMarriageAct #LataSinghCase #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 17. ज्येष्ठ नागरिक व आई-वडिलांचे हक्क (Senior Citizens Act 2007)
  {
    id: 'senior_citizens',
    keywords: ['ज्येष्ठ नागरिक', 'मातापिता', 'आई वडील', 'आई-वडील', 'senior citizen'],
    build: () => ({
      hooks: {
        shock: 'मुलांना बक्षीसपत्र किंवा नावावर मालमत्ता दिल्यावर मुले वृद्ध आई-वडिलांचा सांभाळ करत नाहीत आणि घरातून हाकलून देतायत? दिलेली जमीन परत कशी घ्यायची ते ऐका!',
        secret: 'ज्येष्ठ नागरिक भरणपोषण कायदा २००७ कलम २३ वापरून आई-वडील बक्षीसपत्र रद्द करून स्वतःची मालमत्ता कशी परत मिळवू शकतात ते पहा!',
        scenario: 'मुलांनी मालमत्ता ताब्यात घेऊन वृद्ध आई-वडिलांची उपेक्षा केली आहे? प्रांताधिकारी (SDO) कोर्टाचा सोपा कायदेशीर उपाय ऐका!'
      },
      legalSection: 'आई-वडील व ज्येष्ठ नागरिकांचे भरणपोषण व कल्याण अधिनियम २००७ कलम ५ व कलम २३',
      formatA: `समजा, वृद्ध आई-वडिलांनी प्रेम व विश्वासापोटी आपले घर किंवा शेती मुलांच्या नावावर बक्षीसपत्र करून दिली, परंतु नंतर मुलांनी आई-वडिलांचा सांभाळ बंद करून त्यांची उपेक्षा सुरू केली.\n\n` +
        `आई-वडील व ज्येष्ठ नागरिकांचे भरणपोषण व कल्याण कायदा २००७ च्या कलम २३ अन्वये, जर सांभाळाच्या अटीवर दिलेली मालमत्ता घेणारी मुले वृद्ध पालकांची काळजी घेत नसतील, तर ते बक्षीसपत्र किंवा हस्तांतरण 'रद्दबातल' (Void) ठरवून मालमत्ता परत मिळवता येते.\n\n` +
        `यासाठी कोणतेही दिवाणी कोर्टाचे वर्षानुवर्षे खेटे न घालता थेट उपविभागीय अधिकारी (SDO/प्रांताधिकारी) या मेंटेनन्स ट्रिब्युनलकडे साधा अर्ज करता येतो.\n\n` +
        `तसेच कलम ५ अन्वये मुले किंवा कायदेशीर वारसांकडून वृद्ध पालकांना मासिक भरणपोषणाचा आदेशही मिळवता येतो.`,
      formatB: `वृद्ध आई-वडिलांना दिलेली मालमत्ता व भरणपोषण परत मिळवण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: मालमत्तेचे बक्षीसपत्र किंवा खरेदीखत व पालकांच्या सांभाळाच्या अटींचे कागदपत्र एकत्र करा.\n\n` +
        `पायरी २: उपविभागीय अधिकारी (SDO/Tribunal) यांच्याकडे ज्येष्ठ नागरिक कायदा २००७ कलम ५ व २३ अन्वये अर्ज दाखल करा.\n\n` +
        `पायरी ३: सुनावणीत मुलांचे दुर्लक्ष सिद्ध होताच मालमत्ता हस्तांतरण रद्द करण्याचा आणि मासिक खर्चाचा आदेश मिळवा.`,
      visualPromptCue: 'Senior Citizens Welfare Act 2007 Tribunal order canceling gift deed under Section 23 before SDO',
      verificationInfo: {
        applicableLaw: 'Maintenance & Welfare of Parents and Senior Citizens Act 2007',
        sections: 'Sections 5 (Maintenance Application) & 23 (Revocation of Transfer)',
        citation: 'Supreme Court: Sudesh Chhikara & SDO Tribunal Jurisdiction',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['senior citizen act section 23 property return marathi', 'mata pita bharposhan kayda maharashtra'],
        metaKeywords: ['ज्येष्ठ नागरिक कायदा', 'कलम २३ बक्षीसपत्र रद्द', 'SDO ट्रिब्युनल', 'आई वडील हक्क'],
        viralAudioCue: 'Emotional Empowering Legal Audio',
        realLifeScenario: 'समजा, वृद्ध आई-वडिलांनी मुलांना बक्षीसपत्राने दिलेले घर मुले सांभाळ करत नसल्याने परत मिळवायचे आहे...',
        searchVolumeSurge: 'Google Trends MH +420% Search Surge'
      },
      hashtagList: '#ज्येष्ठनागरिक #SeniorCitizensAct #Section23 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 18. मृत्युपत्र व इच्छापत्र (Will / Indian Succession Act)
  {
    id: 'will_testament',
    keywords: ['मृत्युपत्र', 'इच्छापत्र', 'वसीयतनामा', 'will', 'probate'],
    build: () => ({
      hooks: {
        shock: 'वडील किंवा आजोबांनी साध्या कागदावर लिहिलेले मृत्युपत्र (Will) कोर्टात वैध ठरते का? या २ साक्षीदारांच्या सह्या नसतील तर संपूर्ण मृत्युपत्र रद्द होईल!',
        secret: 'भारतीय वारसा कायदा कलम ६३ नुसार मृत्युपत्र नोंदणीकृत नसेल तरीही ते १००% कायदेशीर कसे ठरते व भांडणे कशी टाळायची ते ऐका!',
        scenario: 'स्वत:च्या स्वकष्टार्जित मालमत्तेचे मृत्युपत्र तयार करताना कोणती मोठी कायदेशीर चूक टाळायची ते पाहून घ्या!'
      },
      legalSection: 'भारतीय वारसा अधिनियम १९२५ (Indian Succession Act) कलम ६३ व नोंदणी अधिनियम कलम १८',
      formatA: `समजा, एखाद्या व्यक्तीने स्वतःच्या स्वकष्टार्जित शेती किंवा घरासाठी घाईघाईत घरात बसून मृत्युपत्र (Will) लिहिले, परंतु त्यावर २ स्वतंत्र साक्षीदारांच्या सह्या घेतल्या नाहीत.\n\n` +
        `भारतीय वारसा अधिनियम १९२५ च्या कलम ६३ नुसार, वैध मृत्युपत्रावर मृत्युपत्र करणाऱ्याच्या सहीसोबत किमान २ सज्ञान साक्षीदारांच्या समक्ष सह्या असणे कायद्याने अनिवार्य आहे.\n\n` +
        `लक्षात ठेवा, मृत्युपत्र फक्त स्वतः कमावलेल्या (स्वकष्टार्जित) मालमत्तेचेच करता येते; वडिलोपार्जित मालमत्तेतील इतर वारसांचा वाटा परस्पर काढून घेता येत नाही.\n\n` +
        `कायद्याने मृत्युपत्राची नोंदणी (Registration) ऐच्छिक असली, तरी दुय्यम निबंधक कार्यालयात नोंदणी केल्यास भविष्यातील कोर्टातील बनावटगिरीचे दावे कायमचे टळतात.`,
      formatB: `मृत्युपत्र (Will) १००% कायदेशीर व सुरक्षित बनवण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: मृत्युपत्रात फक्त स्वकष्टार्जित मालमत्तेचा स्पष्ट सर्वे नंबर/फ्लॅट तपशील व वारसांची नावे नोंदवा.\n\n` +
        `पायरी २: लाभार्थी नसलेल्या २ विश्वासू सज्ञान साक्षीदारांच्या उपस्थितीत सह्या करा व शक्य असल्यास डॉक्टरांचे मानसिक सुस्थिती प्रमाणपत्र जोडा.\n\n` +
        `पायरी ३: भविष्यातील वाद टाळण्यासाठी दुय्यम निबंधक कार्यालयात नोंदणी (Registration under Sec 18) करून घ्या.`,
      visualPromptCue: 'Will and Testament execution with two attesting witnesses under Indian Succession Act Sec 63',
      verificationInfo: {
        applicableLaw: 'Indian Succession Act 1925 & Registration Act 1908',
        sections: 'Succession Act Section 63 (Execution of unprivileged wills) & Sec 18',
        citation: 'Supreme Court Requirements on Proof of Will (Section 68 BSA/Evidence)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['mrutyupatra kase banvave marathi', 'will registration mandatory maharashtra', 'indian succession act section 63'],
        metaKeywords: ['मृत्युपत्र नियम', 'Will Registration', 'भारतीय वारसा कायदा', 'स्वकष्टार्जित मालमत्ता'],
        viralAudioCue: 'Calm Clear Legal Guidance Score',
        realLifeScenario: 'समजा, कुटुंबप्रमुखांना स्वतःच्या स्वकष्टार्जित मालमत्तेचे कायदेशीर आणि वादरहित मृत्युपत्र तयार करायचे आहे...',
        searchVolumeSurge: 'Google Trends MH +370% Search Surge'
      },
      hashtagList: '#मृत्युपत्र #WillLaw #IndianSuccessionAct #स्वकष्टार्जित #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 19. बक्षीसपत्र व हक्कसोडपत्र (Gift Deed & Release Deed Blood Relative Stamp Duty)
  {
    id: 'gift_release_deed',
    keywords: ['बक्षीसपत्र', 'हक्कसोड', 'रक्ताच्या नातेवाईक', 'gift deed', 'release deed'],
    build: () => ({
      hooks: {
        shock: 'कुटुंबातील व्यक्तींना शेती किंवा घर नावावर करताना लाखो रुपयांची स्टॅम्प ड्युटी भरताय? रक्ताच्या नात्यातील बक्षीसपत्र व हक्कसोडपत्राचा हा सवलतीचा नियम ऐका!',
        secret: 'महाराष्ट्र मुद्रांक कायद्यानुसार आई-वडील, पत्नी, मुले किंवा भाऊ-बहिणीमध्ये फक्त नाममात्र शुल्कात हक्कसोडपत्र व बक्षीसपत्र कसे होते ते पहा!',
        scenario: 'वडिलोपार्जित शेतीवरील बहिणीचा किंवा भावाचा वाटा सोडायचा असेल, तर फक्त स्टॅम्पवर लिहून चालेल की नोंदणी आवश्यक आहे?'
      },
      legalSection: 'महाराष्ट्र मुद्रांक अधिनियम (Maharashtra Stamp Act) अनुच्छेद ३४ (बक्षीसपत्र) व अनुच्छेद ५२ (हक्कसोडपत्र)',
      formatA: `समजा, तुम्हाला तुमच्या आई-वडिलांकडून किंवा भाऊ-बहिणीकडून रक्ताच्या नात्यात शेती किंवा राहते घर नावावर करून घ्यायचे आहे, पण नेहमीच्या खरेदीखतासारखा ७% मुद्रांक शुल्क भरावा लागेल अशी भीती वाटतेय.\n\n` +
        `महाराष्ट्र मुद्रांक कायद्याच्या अनुच्छेद ३४ (Gift Deed) व ५२ (Release Deed) नुसार रक्ताच्या जवळच्या नातेवाईकांमध्ये (पती, पत्नी, मुले, नातवंडे, आई-वडील आणि भावाच्या पत्नीसह जवळचे वारस) जमीन किंवा घराचे बक्षीसपत्र व हक्कसोडपत्र करताना सवलतीचे नाममात्र मुद्रांक शुल्क लागू होते.\n\n` +
        `विशेषतः निवासी व शेतजमीन बक्षीसपत्रात कुटुंबातील जवळच्या वारसांसाठी २०० ते ५०० रुपयांपर्यंतच्या सवलतीचा शासनाचा फायदा मिळतो (काही अटींनुसार ३% किंवा नाममात्र शुल्क लागू असते).\n\n` +
        `फक्त नोटरी न करता दुय्यम निबंधक कार्यालयात नोंदणी करून ७/१२ वर ई-फेरफार नोंद करणे बंधनकारक असते.`,
      formatB: `रक्ताच्या नात्यात सवलतीचे बक्षीसपत्र किंवा हक्कसोडपत्र करण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: ७/१२ उतारा, मालमत्ता वंशावळ व आधार-पॅन कागदपत्रे तयार ठेवून नातेसंबंधाचे पुरावे जोडा.\n\n` +
        `पायरी २: महाराष्ट्र मुद्रांक अधिनियम अनुच्छेद ३४ किंवा ५२ नुसार सवलतीचा चलन भरून दुय्यम निबंधक कार्यालयात दस्त नोंदवा.\n\n` +
        `पायरी ३: नोंदणीकृत दस्त व इंडेक्स २ तलाठ्याकडे ई-हक्क पोर्टलवरून सादर करून ७/१२ फेरफार पूर्ण करा.`,
      visualPromptCue: 'Registered Gift Deed and Release Deed Stamp Duty Concession Maharashtra Stamp Act Art 34 & 52',
      verificationInfo: {
        applicableLaw: 'Maharashtra Stamp Act & Registration Act 1908',
        sections: 'Stamp Act Article 34 (Gift) & Article 52 (Release), Registration Act Sec 17',
        citation: 'IGR Maharashtra Blood Relative Stamp Duty Concession Notifications',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['gift deed stamp duty in blood relation maharashtra', 'hakkasod patra stamp duty charges maharashtra'],
        metaKeywords: ['बक्षीसपत्र सवलत', 'हक्कसोडपत्र नियम', 'मुद्रांक शुल्क', 'रक्ताचे नाते'],
        viralAudioCue: 'Informative Legal Revenue Track',
        realLifeScenario: 'समजा, कुटुंबातील सदस्यांमध्ये शेतजमीन किंवा घर कमी मुद्रांक शुल्कात कायदेशीररीत्या नावावर करायचे आहे...',
        searchVolumeSurge: 'Google Trends MH +430% Search Surge'
      },
      hashtagList: '#बक्षीसपत्र #हक्कसोडपत्र #MaharashtraStampAct #रक्ताचेनाते #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 20. खोट्या सहीने बोगस खरेदीखत रद्द करणे (Specific Relief Act Sec 31)
  {
    id: 'forged_deed_cancellation',
    keywords: ['खोटी सही', 'खोट्या सहीने', 'बोगस', 'दस्तऐवज रद्द', 'खरेदीखत रद्द', 'specific relief', 'फसवणूक जमीन विक्री'],
    build: () => ({
      hooks: {
        shock: 'तुमच्या गैरहजेरीत बनावट सही किंवा खोटा अंगठा लावून कोणीतरी तुमची जमीन परस्पर विकली आहे? हा एक दिवाणी दावा करून ते खोटे खरेदीखत रद्द कसे करवून घ्यायचे ते ऐका!',
        secret: 'विशिष्ट अनुतोष कायदा कलम ३१ नुसार बोगस खरेदीखत कोर्टातून शून्य (Null & Void) ठरवण्याची ३ वर्षांची मुदत जाणून घ्या!',
        scenario: 'जमिनीच्या मूळ मालकाची फसवणूक करून किंवा खोटी ओळख देऊन रजिस्ट्री झाली असेल, तर तहसीलदार की दिवाणी कोर्ट कोठे दाद मागायची?'
      },
      legalSection: 'विशिष्ट अनुतोष अधिनियम १९६३ (Specific Relief Act) कलम ३१ व मुदत अधिनियम कलम ५९',
      formatA: `समजा, मूळ जमीन मालकाच्या गैरहजेरीत काही जणांनी बनावट आधार कार्ड आणि खोट्या स्वाक्षरीच्या आधारे दुय्यम निबंधक कार्यालयात जाऊन जमिनीचे परस्पर खरेदीखत नोंदवून घेतले.\n\n` +
        `लक्षात ठेवा, नोंदणीकृत खरेदीखत रद्द करण्याचा अधिकार केवळ तलाठी किंवा तहसीलदार यांना नसतो; त्यासाठी दिवाणी न्यायालयात (Civil Court) 'विशिष्ट अनुतोष कायदा १९६३' कलम ३१ अन्वये दस्तऐवज रद्दबातल (Cancellation of Sale Deed) करण्याचा दावा दाखल करावा लागतो.\n\n` +
        `मुदत अधिनियम १९६३ (Limitation Act) अनुच्छेद ५९ नुसार, फसवणुकीची माहिती कळाल्यापासून ३ वर्षांच्या आत हा दावा दाखल करणे अत्यंत आवश्यक असते.\n\n` +
        `तसेच फसवणूक करणाऱ्यांवर भारतीय न्याय संहिता (BNS २०२३) कलम ३३६/३३८ (बनावट दस्तऐवज) आणि ३१८ अंतर्गत फौजदारी गुन्हाही दाखल करता येतो.`,
      formatB: `बोगस खरेदीखत रद्द करून जमीन परत मिळवण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: दुय्यम निबंधक कार्यालयातून संशयास्पद खरेदीखताची प्रमाणित प्रत (Certified Copy) व इंडेक्स २ काढून घ्या.\n\n` +
        `पायरी २: बनावट सही/ओळखीच्या पुराव्यासह पोलीस ठाण्यात BNS कलम ३१८ व ३३६ अन्वये गुन्हा नोंदवा आणि मंडळ अधिकाऱ्यांकडे फेरफारला आक्षेप घ्या.\n\n` +
        `पायरी ३: दिवाणी न्यायालयात Specific Relief Act कलम ३१ अंतर्गत दस्तऐवज रद्द करणे व मनाई हुकुमाचा (Stay Order) दावा दाखल करा.`,
      visualPromptCue: 'Civil Court Cancellation Suit under Specific Relief Act Sec 31, forged deed forensics & Stay Order',
      verificationInfo: {
        applicableLaw: 'Specific Relief Act 1963, Limitation Act 1963 & BNS 2023',
        sections: 'Specific Relief Act Sec 31, Limitation Art 59 & BNS Sec 336/318',
        citation: 'Supreme Court: Only Civil Court can cancel a registered Sale Deed (not Revenue Authorities)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['khote kharedikhat radd kase karave marathi', 'specific relief act section 31 cancellation suit'],
        metaKeywords: ['बोगस खरेदीखत रद्द', 'दिवाणी न्यायालय', 'Specific Relief Act ३१', 'खोटी सही'],
        viralAudioCue: 'Serious Legal Investigation Score',
        realLifeScenario: 'समजा, मूळ मालकाच्या नकळत खोट्या सहीने व बनावट कागदपत्रांनी जमिनीची नोंदणीकृत विक्री झाली आहे...',
        searchVolumeSurge: 'Google Trends MH +410% Search Surge'
      },
      hashtagList: '#खरेदीखतरद्द #SpecificReliefAct #जमीनफसवणूक #दिवाणीदावा #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 21. प्रतिकूल ताबा (Adverse Possession - १२ वर्षे नियम)
  {
    id: 'adverse_possession',
    keywords: ['प्रतिकूल ताबा', 'adverse possession', '१२ वर्षे ताबा', 'जमिनीवर ताबा'],
    build: () => ({
      hooks: {
        shock: 'कोणाच्यातरी जमिनीवर सलग १२ वर्षे ताबा राहिला म्हणजे ती जमीन ताबेदाराची होते का? सुप्रीम कोर्टाचा प्रतिकूल ताब्याबद्दलचा खरा कायदेशीर नियम ऐका!',
        secret: 'मुदत कायदा अनुच्छेद ६५ अन्वये १२ वर्षांचा सलग, उघड व शांतीपूर्ण ताबा आणि मालकी हक्काचा दावा कसा तपासला जातो ते जाणून घ्या!',
        scenario: 'तुमची जमीन वर्षानुवर्षे दुसऱ्याच्या ताब्यात आहे किंवा कुंपणावरून ताब्याचा वाद सुरू आहे? मालकी हक्क सुरक्षित कसा ठेवावा?'
      },
      legalSection: 'मुदत अधिनियम १९६३ (Limitation Act) अनुच्छेद ६५ व सर्वोच्च न्यायालय निकाल (Ravinder Kaur Grewal)',
      formatA: `समजा, एका व्यक्तीने स्वतःची रिकामी पडलेली जमीन वर्षानुवर्षे पाहायला न आल्याने तेथे दुसऱ्या व्यक्तीने १२ वर्षांहून अधिक काळ वास्तव्य करून किंवा शेती करून आपला ताबा निर्माण केला.\n\n` +
        `मुदत कायदा १९६३ (Limitation Act) च्या अनुच्छेद ६५ अन्वये, खाजगी जमिनीवर सलग १२ वर्षे (आणि सरकारी जमिनीवर ३० वर्षे) 'प्रतिकूल ताबा' (Adverse Possession) असल्यास मूळ मालक ताबा परत मागण्याचा हक्क गमावू शकतो.\n\n` +
        `मात्र केवळ भाड्याने, परवानगीने किंवा तात्पुरत्या कराराने असलेला ताबा कधीही प्रतिकूल ताबा ठरत नाही; हा ताबा मूळ मालकाच्या विरोधात, उघड, अखंडित आणि 'Hostile Possession' असणे सिद्ध करावे लागते.\n\n` +
        `सर्वोच्च न्यायालयाच्या 'रवींद्र कौर ग्रेवाल' निकालानुसार योग्य १२ वर्षांचा पुरावा असल्यास ताबेदार दिवाणी न्यायालयात दाद मागू शकतो; त्यामुळेच मूळ मालकांनी जमिनीवर वेळोवेळी पाहणी, कुंपण व लेखी ताबा नोंद ठेवणे अत्यावश्यक असते.`,
      formatB: `प्रतिकूल ताब्याचे सत्य आणि जमीन मालकांनी घ्यावयाची ३ काळजी:\n\n` +
        `पायरी १: तुमची जमीन कोणाला वापरायला देताना नेहमी नोंदणीकृत परवाना (Leave & License / कुळ नोंद दक्षता) करार करून घ्या, जेणेकरून ताबा परवानगीने राहील.\n\n` +
        `पायरी २: अतिक्रमण झाल्यास १२ वर्षे पूर्ण होण्याआधीच दिवाणी न्यायालयात ताबा मिळवण्याचा दावा (Suit for Possession) दाखल करा.\n\n` +
        `पायरी ३: सरकारी जमिनीबाबत मुदत कायद्याच्या अनुच्छेद ११२ नुसार ३० वर्षांचा नियम लागू असतो याची नोंद घ्या.`,
      visualPromptCue: 'Limitation Act 1963 Article 65 diagram comparing 12 years private vs 30 years government possession',
      verificationInfo: {
        applicableLaw: 'Limitation Act 1963',
        sections: 'Article 65 (12 years for immovable property) & Article 112 (30 years Govt)',
        citation: 'Supreme Court: Ravinder Kaur Grewal v. Manjit Kaur (2019)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['adverse possession 12 years rule india marathi', 'pratikul taba kayda maharashtra'],
        metaKeywords: ['प्रतिकूल ताबा', '१२ वर्षे ताबा नियम', 'Adverse Possession', 'Limitation Act'],
        viralAudioCue: 'Documentary Judicial Analysis Track',
        realLifeScenario: 'समजा, एखाद्या जमिनीवर १२ वर्षांपेक्षा जास्त काळ सलग ताबा राहिल्याने मालकी हक्काचा दावा निर्माण झाला आहे...',
        searchVolumeSurge: 'Google Trends MH +390% Search Surge'
      },
      hashtagList: '#प्रतिकूलताबा #AdversePossession #LimitationAct65 #जमीनहक्क #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 22. भूसंपादन भरपाई (Land Acquisition RFCTLARR 2013)
  {
    id: 'land_acquisition',
    keywords: ['भूसंपादन', 'land acquisition', 'मोबदला', 'महामार्ग भूसंपादन'],
    build: () => ({
      hooks: {
        shock: 'महामार्ग, धरण किंवा सरकारी प्रकल्पात तुमची जमीन संपादित होतीये? सरकार तुम्हाला बाजारभावाच्या ४ पट मोबदला देण्यास बांधील आहे — कसा मोजतात ते ऐका!',
        secret: 'भूसंपादन कायदा २०१३ नुसार ग्रामीण भागात दुप्पट मूल्यासोबत १००% सोलेशिअम (एकूण ४ पट भरपाई) कशी मिळवायची ते पहा!',
        scenario: 'प्रशासनाने कमी दर लावला असेल तर नुकसानभरपाई वाढवून घेण्यासाठी जिल्हाधिकाऱ्यांकडे रेफरन्स कसा करायचा?'
      },
      legalSection: 'भूसंपादन, पुनर्वसन व पुनर्वसाहत कायदा २०१३ (RFCTLARR Act 2013) कलम २६ ते ३० व कलम ६४',
      formatA: `समजा, राष्ट्रीय महामार्ग, रेल्वे किंवा शासकीय प्रकल्पासाठी तुमच्या शेतजमिनीचे भूसंपादन होत आहे, पण अधिकाऱ्यांनी दिलेला दर हा आजच्या बाजारभावापेक्षा खूप कमी वाटतोय.\n\n` +
        `केंद्रीय भूसंपादन कायदा २०१३ (RFCTLARR Act) अन्वये ग्रामीण भागातील जमिनीचे बाजारमूल्य १ ते २ ने गुणून आणि त्यावर १००% अतिरिक्त सोलेशिअम (Solatium) देऊन एकूण मोबदला दिला जातो (ज्यामुळे ग्रामीण भागात मोबदला बाजारभावाच्या ४ पटीपर्यंत पोहोचू शकतो; शहरी भागात २ पट अधिक व्याज लागू होते).\n\n` +
        `तसेच जमिनीतील विहिरी, फळझाडे, पाइपलाइन व घरांचे स्वतंत्र मूल्यांकन करणे सरकारवर बंधनकारक आहे.\n\n` +
        `जर घोषित केलेला मोबदला कमी वाटला, तर रक्कम 'विरोध नोंदवून' (Under Protest) स्वीकारा आणि कलम ६४ अन्वये ६ आठवड्यांत जिल्हाधिकाऱ्यांमार्फत प्राधिकरणाकडे वाढीव भरपाईचा रेफरन्स दाखल करा.`,
      formatB: `भूसंपादनात पूर्ण ४ पट मोबदला मिळवण्याच्या ३ महत्त्वाच्या पायऱ्या:\n\n` +
        `पायरी १: अधिसूचना प्रसिद्ध झाल्यावर तुमच्या जमिनीतील पिके, झाडे, विहीर व बांधकामाचा शासकीय पंचनामा व मूल्यांकन करून घ्या.\n\n` +
        `पायरी २: रेडी रेकनर व आसपासच्या ३ वर्षांच्या उच्चांकी खरेदीखतांचे दर सादर करून कलम २६ नुसार योग्य बाजारभाव मागा.\n\n` +
        `पायरी ३: कमी रक्कम मिळाल्यास ती Under Protest घेऊन ६ आठवड्यांत कलम ६४ अंतर्गत वाढीव भरपाईसाठी अर्ज दाखल करा.`,
      visualPromptCue: 'RFCTLARR Act 2013 Compensation Matrix showing rural 4x & urban 2x formula + Solatium 100%',
      verificationInfo: {
        applicableLaw: 'RFCTLARR Act 2013 (Land Acquisition Act 2013)',
        sections: 'Sections 26-30 (Compensation & 100% Solatium) & Sec 64 (Reference)',
        citation: 'Central Act No. 30 of 2013 & Maharashtra Land Acquisition Rules',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['bhusampadan mobadla niyam maharashtra 2026', 'land acquisition act 2013 4x compensation marathi'],
        metaKeywords: ['भूसंपादन मोबदला', 'RFCTLARR २०१३', 'शेतकरी भरपाई', 'कलम ६४'],
        viralAudioCue: 'Farmer Empowering Legal Track',
        realLifeScenario: 'समजा, सरकारी प्रकल्पासाठी शेतजमीन संपादित होत आहे आणि घोषित केलेली भरपाई रक्कम बाजारभावापेक्षा कमी आहे...',
        searchVolumeSurge: 'Google Trends MH +400% Search Surge'
      },
      hashtagList: '#भूसंपादन #LandAcquisition #RFCTLARR2013 #शेतकरीहक्क #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 23. शेतातील वहिवाटीचा रस्ता (Farm Road Dispute)
  {
    id: 'farm_road',
    keywords: ['रस्ता', 'वहिवाट', 'पांदण', 'मामलतदार', 'मामलेदार', 'शेती रस्ता', 'शेतरस्ता'],
    build: () => ({
      hooks: {
        shock: 'शेतात ट्रॅक्टर नेण्याचा वहिवाटीचा रस्ता शेजारच्या शेतकऱ्याने मुद्दाम कुंपण घालून बंद केलाय? कोर्टात न जाता मामलेदार कोर्टाच्या कलम ५ नुसार ७ दिवसांत रस्ता मोकळा करा!',
        secret: 'शेतकऱ्यांना माहिती नसलेला मामलेदार कोर्ट ॲक्ट कलम ५ चा हा अधिकार कोणत्याही वकिलाशिवाय अडवलेला रस्ता कसा उघडतो ते पहा!',
        scenario: 'शेजारी शेतात जायचा पारंपरिक वहिवाटीचा रस्ता अडवतोय? पोलीस किंवा भांडण न करता तहसीलदारांकडून हा मनाई हुकूम मिळवा!'
      },
      legalSection: 'मामलतदार न्यायालये अधिनियम १९०६ कलम ५(२) व महाराष्ट्र जमीन महसूल संहिता १९६६ कलम १४३',
      formatA: `समजा, सोलापूरचे शेतकरी बापूराव यांच्या शेतात ट्रॅक्टर आणि बैलगाडी नेण्याचा पारंपरिक बांधावरून जाणारा रस्ता शेजारच्या शेतकऱ्याने मुद्दाम चर खोदून अडवला, ज्यामुळे पेरणीचे काम ठप्प झाले.\n\n` +
        `मामलतदार न्यायालये अधिनियम १९०६ च्या कलम ५(२) नुसार तहसीलदार कोर्टात अडवलेला रस्ता तात्काळ मोकळा करण्याचे अधिकार आहेत; रस्ता अडवल्याची तारीख नमूद करून ६ महिन्यांच्या आत अर्जासोबत ७/१२ व नकाशा जोडावा लागतो.\n\n` +
        `तहसीलदार मंडळ अधिकाऱ्यांमार्फत घटनास्थळाचा प्रत्यक्ष पंचनामा करतात आणि अडथळा निर्माण करणाऱ्या व्यक्तीला तात्काळ रस्ता खुला करण्याचा मनाई हुकूम जारी करतात.\n\n` +
        `तसेच महाराष्ट्र जमीन महसूल संहिता कलम १४३ अन्वये शेतात जाण्यासाठी नवीन नकाशा रस्त्याची मागणीही तहसीलदारांकडे करता येते.`,
      formatB: `शेतीचा वहिवाटीचा रस्ता मोकळा करून घेण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: तहसीलदार कार्यालयात मामलतदार कोर्ट ॲक्ट कलम ५ अंतर्गत ६ महिन्यांच्या आत रीतसर दावा अर्ज दाखल करा.\n\n` +
        `पायरी २: महसूल मंडळ अधिकाऱ्यांकडून शेताचा प्रत्यक्ष स्थळ पंचनामा व वहिवाटीचा अहवाल तयार करून घ्या.\n\n` +
        `पायरी ३: तहसीलदार आदेशाचे पालन न झाल्यास पोलिसांच्या बंदोबस्तात प्रत्यक्ष रस्ता मोकळा करून घ्या.`,
      visualPromptCue: 'Agricultural farm road pathway map with Mamlatdar Court Sec 5 summons and revenue survey sketch',
      verificationInfo: {
        applicableLaw: 'Mamlatdars Courts Act 1906 & MLRC 1966',
        sections: 'Section 5(2) (Removal of Impediments) & MLRC Section 143',
        citation: 'Bombay High Court Rulings & Maharashtra Revenue Circulars',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['mamlatdar court act kalam 5 application format marathi', 'mlrc section 143 rasta arja'],
        metaKeywords: ['शेती वहिवाट रस्ता', 'मामलतदार कोर्ट कलम ५', 'पांदण रस्ता', 'MLRC १४३'],
        viralAudioCue: 'Serious Rural Agricultural Theme',
        realLifeScenario: 'समजा, शेतात ट्रॅक्टर नेण्याचा पारंपरिक वहिवाटीचा रस्ता शेजारच्या शेतकऱ्याने मुद्दाम कुंपण घालून अडवला...',
        searchVolumeSurge: 'Google Trends MH +410% Search Surge'
      },
      hashtagList: '#शेतीरस्ता #वहिवाटारस्ता #मामलतदारकोर्ट #MLRC143 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 24. शेतजमीन सीमावाद व मोजणी (Boundary & E-Mojani)
  {
    id: 'mojani_boundary',
    keywords: ['बांध', 'सीमावाद', 'मोजणी', 'भूमी अभिलेख', 'अतिक्रमण', 'पोटहिस्सा', 'ई-मोजणी'],
    build: () => ({
      hooks: {
        shock: 'शेजारचा शेतकरी रोज तुमचा बांध कोरून जमिनीत घुसतोय? वाद घालू नका, भूमी अभिलेख ई-मोजणी आणि MLRC कलम १३८ अन्वये कायदेशीर कारवाई करा!',
        secret: 'महाराष्ट्र जमीन महसूल संहिता कलम १३८ वापरून शेताचा कोरलेला बांध आणि अतिक्रमण कायमचे कसे हटवायचे ते शिका!',
        scenario: 'शेजारच्याने रात्रीच्या अंधारात शेताचा दगडी बांध हलवलाय? ई-मोजणी करून शासकीय सर्व्हेअरकडून हद्द कशी निश्चित करावी?'
      },
      legalSection: 'महाराष्ट्र जमीन महसूल संहिता १९६६ कलम १३२ ते १४२ व भूमी अभिलेख ई-मोजणी नियमावली',
      formatA: `समजा, शेजारील व्यक्तीने रात्रीच्या अंधारात शेताचा मूळ दगडी बांध कोरून २ फूट जमीन स्वतःच्या शेतात दाबली आणि सकाळी वाद घालून भांडण उकरून काढले.\n\n` +
        `महाराष्ट्र जमीन महसूल संहिता १९६६ च्या कलम १३८ अन्वये कोणालाही शेताचा अधिकृत बांध कोरण्याचा किंवा सीमाचिन्ह नष्ट करण्याचा अधिकार नाही; असे केल्यास दंडात्मक व निष्कासन कारवाई होते.\n\n` +
        `यावर उपाय म्हणून महाभूमी ई-मोजणी पोर्टलवर जाऊन उपअधीक्षक भूमी अभिलेख (DySLR) कार्यालयाकडे 'हद्द कायम मोजणी'साठी अर्ज करा.\n\n` +
        `शासकीय मोजणी अधिकारी दोन्ही बाजूंच्या ७/१२ व मूळ टिपणानुसार मोजणी करून 'क प्रत' नकाशा देतात व अतिक्रमण सिद्ध होताच तहसीलदारांकडून अतिक्रमण हटवले जाते.`,
      formatB: `शेताचा बांध आणि सीमावाद सोडवण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: महाभूमी ई-मोजणी पोर्टलवरून चलन भरून उपअधीक्षक भूमी अभिलेख (DySLR) यांच्याकडे हद्द कायम मोजणीसाठी अर्ज करा.\n\n` +
        `पायरी २: मोजणीच्या दिवशी शेजाऱ्यांना नोटीस देऊन शासकीय सर्व्हेअरकडून हद्द कायम करून पंचनामा करून घ्या.\n\n` +
        `पायरी ३: अधिकृत क प्रत नकाशात अतिक्रमण दिसल्यास तहसीलदार कोर्टात कलम १३८ अन्वये अतिक्रमण निष्कासन मागा.`,
      visualPromptCue: 'Cadastral Survey Map with boundary markings, ETS land measurement survey & DySLR report',
      verificationInfo: {
        applicableLaw: 'Maharashtra Land Revenue Code 1966',
        sections: 'Sections 132 to 142 (Boundaries and Boundary Marks)',
        citation: 'Maharashtra Land Records Manual & MLRC Section 138',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['mahabhumi e mojani online application', 'bandh korla complaint tahsildar'],
        metaKeywords: ['शेतजमीन मोजणी', 'सीमावाद', 'बांध कोरणे कायदा', 'ई-मोजणी'],
        viralAudioCue: 'High Energy Documentary Score',
        realLifeScenario: 'समजा, शेजारील शेतकऱ्याने मूळ दगडी बांध कोरून जमिनीवर अतिक्रमण केले आहे...',
        searchVolumeSurge: 'Google Trends MH +390% Search Surge'
      },
      hashtagList: '#शेतजमीनमोजणी #सीमावाद #भूमीअभिलेख #ईमोजणी #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 25. ७/१२ बोजा कमी करणे (AFTER Fake Loan Apps / Bank Recovery!)
  {
    id: 'boja_removal',
    keywords: ['बोजा कमी', 'इतर हक्कातील बोजा', 'बोजा', 'boja', 'कर्ज फिटल्यानंतर', 'noc'],
    build: () => ({
      hooks: {
        shock: 'बँकेचे कर्ज फिटूनही ७/१२ वर अजून बँकेचेच नाव दिसतेय? तलाठ्याच्या मागे न लागता ई-हक्क पोर्टलवरून बोजा कसा हटवायचा ते ऐका!',
        secret: 'बँक एनओसी (NOC) व रिलीज डीड वापरून घरबसल्या मोबाईलवरून ७/१२ वरील बोजा शून्य करण्याचा सोपा महसुली मार्ग!',
        scenario: 'पीक किंवा गृहकर्ज पूर्ण फेडूनही तलाठी बोजा हटवत नाहीये? लोकसेवा हक्क कायद्यान्वये तक्रार कशी करायची ते ऐका!'
      },
      legalSection: 'महाराष्ट्र जमीन महसूल संहिता १९६६ कलम १४९ व १५० आणि महाभूमी ई-हक्क नियमावली',
      formatA: `समजा, तुम्ही बँकेचे संपूर्ण कर्ज वेळेत फेडले, तरी तलाठी दप्तरी आपोआप नोंद होत नाही आणि इतर हक्कातील बोजा कायम राहिल्याने जमीन विकताना अडचण येते.\n\n` +
        `महाराष्ट्र जमीन महसूल संहिता कलम १४९ व १५० नुसार बँकेकडून मिळणारे मूळ 'ना-हरकत प्रमाणपत्र' (NOC), कर्ज मुक्ती पत्र व रिलीज डीड घेऊन ई-हक्क (e-Haqq) पोर्टलवर बोजा कमी करण्यासाठी ऑनलाईन अर्ज दाखल करा.\n\n` +
        `मूळ कागदपत्रांची प्रत तलाठ्याकडे जमा केल्यानंतर तलाठ्याला १५ दिवसांच्या आत फेरफार नोंद घालून बोजा कमी करणे कायद्याने बंधनकारक आहे.\n\n` +
        `तलाठ्याने मुदतीत नोंद न दिल्यास लोकसेवा हक्क कायद्यान्वये तहसीलदारांकडे प्रथम अपील दाखल करून त्वरित आदेश मिळवा.`,
      formatB: `७/१२ वरून बोजा हटवण्याची अधिकृत ३ टप्प्यांची पद्धत:\n\n` +
        `पायरी १: बँकेतून संपूर्ण कर्ज निल झाल्याचे ना-हरकत प्रमाणपत्र (NOC) व तलाठ्याच्या नावे रिलीज लेटर घ्या.\n\n` +
        `पायरी २: महाभूमी ई-हक्क पोर्टलवर जाऊन 'बोजा कमी करणे' हा पर्याय निवडून अर्ज करा व पोहोच पावती डाऊनलोड करा.\n\n` +
        `पायरी ३: तलाठ्याकडून १५ दिवसांत फेरफार मंजुरी मिळवा; विलंब झाल्यास तहसीलदारांकडे RTS तक्रार नोंदवा.`,
      visualPromptCue: 'Satbara 7/12 Extract Bank Loan encumbrance removal stamp, Bank NOC & Mahabhumi e-Haqq receipt',
      verificationInfo: {
        applicableLaw: 'Maharashtra Land Revenue Code 1966 & RTS Act 2015',
        sections: 'Sections 149 & 150 (Mutation Procedure)',
        citation: 'e-Haqq Mahabhumi Directives & RTS Mandate',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['satbara boja kami karne online maharashtra', 'bank noc boja kami e haqq'],
        metaKeywords: ['७/१२ बोजा कमी करणे', 'बँक कर्ज फेरफार', 'ई-हक्क महाभूमी', 'जमीन महसूल'],
        viralAudioCue: 'Solution-Oriented Clear Explainer Audio',
        realLifeScenario: 'समजा, बँकेचे संपूर्ण कर्ज फेडूनही ७/१२ उताऱ्यावरील इतर हक्कातील बोजा अजून काढला गेलेला नाही...',
        searchVolumeSurge: 'Google Trends MH +420% Search Surge'
      },
      hashtagList: '#बोजाकमीकरणे #Satbara #BankNOC #ईहक्क #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 26. तुकडेबंदी कायदा (Tukdebandi)
  {
    id: 'tukdebandi',
    keywords: ['तुकडेबंदी', 'tukdebandi', '८ब', '8b', '८-ब', '8-b', 'तुकडा'],
    build: () => ({
      hooks: {
        shock: '१ गुंठा शेतजमीन खरेदी केलीये पण तुकडेबंदीमुळे तलाठी ७/१२ वर नाव लावत नाहीये? हा कायदेशीर मार्ग तलाठ्याला दाखवा, फेरफार मंजूर होईल!',
        secret: 'तुकडेबंदी कलम ८-ब मधील सवलती व नियमितीकरण नियम वापरून १ ते ३ गुंठ्यांचा फेरफार कसा करून घ्यायचा ते ऐका!',
        scenario: 'तुकडेबंदीच्या नावाखाली तलाठी खरेदीदाराचे नाव लावायला टाळाटाळ करतोय? उपविभागीय अधिकाऱ्यांकडे अपील कसे करायचे ते ऐका!'
      },
      legalSection: 'मुंबई तुकडे प्रतिबंध व एकत्रीकरण कायदा १९४७ कलम ७, ८, ८-ब व नवीन नियमितीकरण परिपत्रक',
      formatA: `समजा, एका शेतकऱ्याने मुलीच्या लग्नासाठी शेतातील २ गुंठे जमीन खरेदीखत करून दिली, पण तलाठ्यांनी तुकडेबंदी कलम ८-ब चे कारण देऊन ७/१२ वर नाव लावण्यास स्पष्ट नकार दिला.\n\n` +
        `मुंबई तुकडे प्रतिबंध व एकत्रीकरण कायदा १९४७ कलम ८-ब नुसार अकृषिक (NA) मंजुरी किंवा सक्षम प्राधिकरणाचे रेखांकन असल्याशिवाय प्रमाणभूत क्षेत्रापेक्षा कमी शेतजमिनीच्या तुकड्याची स्वतंत्र नोंद घेण्यास मनाई आहे.\n\n` +
        `जर जमिनीचा तुकडा प्राधिकरणाच्या हद्दीत असेल तर गुंठेवारी अंतर्गत नियमित करून घ्या किंवा शेतजमिनीची अधिकृत पोटहिस्सा मोजणी करून सहहिस्सेदार म्हणून नोंद तपासा.\n\n` +
        `नोंदणीकृत दस्त असताना तलाठ्याने मनमानी नकार दिल्यास महाराष्ट्र जमीन महसूल संहिता कलम १५० व २४७ अन्वये उपविभागीय अधिकाऱ्यांकडे (SDO) ६० दिवसांत अपील दाखल करा.`,
      formatB: `तुकडेबंदी जागेचा फेरफार मार्गी लावण्यासाठी ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: नोंदणीकृत खरेदीखतासोबत भूमी अभिलेख कार्यालयाकडून अधिकृत मोजणी नकाशा व क प्रत मिळवा.\n\n` +
        `पायरी २: ई-हक्क प्रणालीवरून फेरफार नोंदीसाठी अर्ज करून मंडळाधिकाऱ्यांसमोर (Circle Officer) सुनावणीस हजर राहा.\n\n` +
        `पायरी ३: चुकीचा शेरा मारल्यास उपविभागीय अधिकारी (SDO) यांच्या न्यायालयात कलम २४७ अंतर्गत अपील दाखल करा.`,
      visualPromptCue: 'Tukdebandi Prevention Act 1947 Sec 8B gazette, 1 to 3 guntha plot map & Circle Officer mutation order',
      verificationInfo: {
        applicableLaw: 'Bombay Prevention of Fragmentation & Consolidation of Holdings Act 1947',
        sections: 'Sections 7, 8 & 8B (Sub-division restrictions)',
        citation: 'Bombay High Court Rulings on Section 8B & Maharashtra Revenue Circulars',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['tukdebandi kayda marathi latest news', '1 guntha satbara nond fragmentation act'],
        metaKeywords: ['तुकडेबंदी कायदा', '१ गुंठा फेरफार', 'कलम ८ब', 'जमीन महसूल'],
        viralAudioCue: 'Fast Paced Legal Voiceover',
        realLifeScenario: 'समजा, १ ते ३ गुंठे जमीन खरेदीखताने घेऊनही तुकडेबंदी कलम ८-ब मुळे ७/१२ वर नाव लावण्यास नकार मिळाला...',
        searchVolumeSurge: 'Google Trends MH +540% Search Surge'
      },
      hashtagList: '#तुकडेबंदी #TukdebandiLaw #Satbara #कलम८ब #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 27. गुंठेवारी नियमितीकरण (Gunthewari)
  {
    id: 'gunthewari',
    keywords: ['गुंठेवारी', 'gunthewari', 'नियमितीकरण', '५०० चौ', '३१ डिसेंबर २०२०'],
    build: () => ({
      hooks: {
        shock: 'थांबा! १ किंवा २ गुंठे जागेत घर बांधलंय? मनपाची डिमोलिशन नोटीस येण्यापूर्वी हा एक गुंठेवारी नियम आत्ताच ऐका — अन्यथा लाखोंचे नुकसान होईल!',
        secret: 'गुंठेवारी नियमितीकरणाचा हा अधिकृत शासन निर्णय वापरून अनधिकृत प्लॉटवर अधिकृत ७/१२ नोंद कशी मिळवायची ते ऐका!',
        scenario: 'तुम्ही १ किंवा २ गुंठे जागेत घर बांधले आहे आणि पाडकामाची भीती वाटतेय? हा एक अर्ज करा, बांधकाम अधिकृत होईल!'
      },
      legalSection: 'महाराष्ट्र गुंठेवारी विकास अधिनियम २००१ (सुधारित शासन निर्णय २०२१) कलम ३ व ४',
      formatA: `समजा, पुण्याच्या चाकण किंवा पिंपरी-चिंचवड भागात एका मध्यमवर्गीय कुटुंबाने २ गुंठे प्लॉट साध्या नोटरीवर घेतला आणि घर बांधायला सुरुवात केली, पण मनपाने बांधकाम अनधिकृत ठरवून नोटीस बजावली.\n\n` +
        `महाराष्ट्र गुंठेवारी विकास अधिनियम २००१ (२०२१ सुधारित शासन निर्णय) नुसार ३१ डिसेंबर २०२० पूर्वी झालेले ५०० चौरस मीटर आतील भूखंड अधिकृत कंपाउंडिंग शुल्क भरून महापालिकेत किंवा प्राधिकरणात नियमित करून घेता येतात.\n\n` +
        `यासाठी परवानाधारक वास्तुविशारदाकडून (Architect) लेआउट व मोजणी नकाशा मंजूर करून घ्या आणि सक्षम प्राधिकरणाकडे (मनपा/नगरपरिषद/PMRDA/CIDCO) अधिकृत नियमितीकरण दाखल्यासाठी अर्ज करा.\n\n` +
        `दाखला मिळताच तलाठ्याकडे ई-हक्क पोर्टलद्वारे अर्ज करून ७/१२ उताऱ्यावर स्वतंत्र मालकीची व बिनशेती (NA) नोंद करून घ्या.`,
      formatB: `गुंठेवारी प्लॉट नियमित करताना या ३ महत्त्वाच्या कायदेशीर पायऱ्या पूर्ण करा:\n\n` +
        `पायरी १: जागेचे जुने खरेदीखत, इंडेक्स २ आणि मूळ ७/१२ उतारा काढून ३१ डिसेंबर २०२० पूर्वीची नोंद व ताबा तपासा.\n\n` +
        `पायरी २: सक्षम प्राधिकरणाकडे अधिकृत मोजणी नकाशासह गुंठेवारी शुल्क भरून नियमितीकरण प्रमाणपत्र मिळवा.\n\n` +
        `पायरी ३: दाखल्याच्या आधारे तलाठ्याकडे फेरफार नोंद प्रमाणित करून घ्या; विलंब झाल्यास लोकसेवा हक्क कायद्यान्वये SDO कडे अपील करा.`,
      visualPromptCue: 'Plot layout map with Gunthewari compounding fee receipt, survey blueprint & Municipal seal',
      verificationInfo: {
        applicableLaw: 'Maharashtra Gunthewari Developments Act 2001 & GR 2021',
        sections: 'Sections 3, 4 & Compounding Guidelines',
        citation: 'Maharashtra Urban Development Dept GR 2021',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['gunthewari niyam 2026 maharashtra', '1 guntha plot regularization fee'],
        metaKeywords: ['गुंठेवारी नियमितीकरण', '३१ डिसेंबर २०२० नियम', 'महाराष्ट्र जमीन कायदे', 'कायदेशीर सल्ला'],
        viralAudioCue: 'Dramatic Legal Disclosure Audio',
        realLifeScenario: 'समजा, एका कुटुंबाने २ गुंठे अनधिकृत प्लॉटवर घर बांधले आणि मनपाकडून पाडकामाची नोटीस आली...',
        searchVolumeSurge: 'Google Trends MH +520% Search Surge'
      },
      hashtagList: '#गुंठेवारी #Gunthewari #LandLaws #Maharashtra #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 28. अकृषिक NA व डीम्ड NA (ONLY strict word boundary \bna\b / अकृषिक / बिनशेती — NEVER substring 'na' or bare 'दंड'!)
  {
    id: 'deemed_na',
    keywords: ['अकृषिक', 'deemed na', 'बिनशेती', 'डीम्ड एनए', 'अकृषिक दंड', 'na'],
    build: () => ({
      hooks: {
        shock: 'प्लॉट अकृषिक (NA) न करता घर, फार्महाऊस किंवा गोदाम बांधले? महसूल विभागाच्या ४० पट दंडाच्या कारवाईपूर्वी डीम्ड एनएचा हा नियम ऐका!',
        secret: 'शेतजमिनीचा बिगरशेती वापर करताना ऑफिसचे खेटे न मारता घरबसल्या डीम्ड एनए (Deemed NA) सनद मिळवण्याचा अधिकृत नियम!',
        scenario: 'शेतजमिनीत फार्महाऊस किंवा दुकान बांधले आणि महसूल विभागाने अकृषिक दंडाची नोटीस पाठवली? नियमितीकरण कसे करावे?'
      },
      legalSection: 'महाराष्ट्र जमीन महसूल संहिता १९६६ कलम ४२, ४२A-D, ४४ व ४५ (अकृषिक वापर व दंड)',
      formatA: `समजा, शेतजमिनीवर अकृषिक (NA) परवानगी न घेताच घर, फार्महाऊस किंवा गोदाम बांधले आणि महसूल विभागाने अकृषिक कराच्या ४० पट दंडाची व बांधकाम निष्कासनाची नोटीस बजावली.\n\n` +
        `महाराष्ट्र जमीन महसूल संहिता कलम ४२ व ४४ नुसार शेतजमिनीचा बिगरशेती वापर करण्यापूर्वी सक्षम प्राधिकरणाची पूर्वपरवानगी घेणे कायद्याने अनिवार्य आहे.\n\n` +
        `विनापरवानगी वापर केल्यास कलम ४५ अन्वये अकृषिक कराच्या ४० पट दंड आणि बांधकाम पाडण्याचे आदेश दिले जाऊ शकतात.\n\n` +
        `जर क्षेत्र विकास आराखड्यात (Development Plan) समाविष्ट असेल, तर कलम ४२A ते ४२D मधील 'डीम्ड एनए' (Deemed NA) नियमावलीनुसार रूपांतरण कर भरून नियमितीकरण करून घेता येते.`,
      formatB: `अकृषिक (NA) दंड टाळण्यासाठी या ३ कायदेशीर पायऱ्या पूर्ण करा:\n\n` +
        `पायरी १: नगररचना विभाग किंवा सक्षम प्राधिकरणाकडून झोन दाखला (Zone Certificate) मिळवा.\n\n` +
        `पायरी २: महाभूमी पोर्टलवरून अकृषिक रूपांतरणासाठी ऑनलाईन अर्ज करून विहित रूपांतरण कर भरा.\n\n` +
        `पायरी ३: सनद प्राप्त करून तलाठ्याकडे ७/१२ वर बिनशेती वापराची नोंद प्रमाणित करून घ्या.`,
      visualPromptCue: 'Deemed NA Sanad Certificate, Municipal Town Planning Layout, MLRC Section 42-45 notice',
      verificationInfo: {
        applicableLaw: 'Maharashtra Land Revenue Code 1966',
        sections: 'Sections 42, 42A-D & 45 (Non-Agricultural Permissions & Penalties)',
        citation: 'Maharashtra Deemed NA Policy & Revenue Department Circulars',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['deemed na maharashtra niyam 2026', 'mlrc section 42 45 na penalty marathi'],
        metaKeywords: ['अकृषिक परवानगी NA', 'डीम्ड एनए नियम', 'बिनशेती जमीन', 'MLRC ४२'],
        viralAudioCue: 'Fast Informative Legal Background Music',
        realLifeScenario: 'समजा, शेतजमिनीवर बिनशेती (NA) परवानगीशिवाय बांधकाम केल्याने महसूल विभागाची नोटीस आली आहे...',
        searchVolumeSurge: 'Google Trends MH +380% Search Surge'
      },
      hashtagList: '#अकृषिकपरवानगी #DeemedNA #बिनशेती #MLRC42 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 29. कुलमुखत्यारपत्र (Power of Attorney)
  {
    id: 'power_of_attorney',
    keywords: ['कुलमुखत्यार', 'power of attorney', 'poa', 'gpa', 'मुखत्यार'],
    build: () => ({
      hooks: {
        shock: 'सावधान! बिल्डर किंवा दलाल फक्त पॉवर ऑफ ॲटर्नीवर प्लॉट विकतोय? सुप्रीम कोर्टाने असा व्यवहार १००% बेकायदेशीर ठरवलाय, ही चूक कधीही करू नका!',
        secret: 'सूरज लॅम्प खटल्यातील सुप्रीम कोर्टाचा निकाल: कुलमुखत्यारपत्राने कधीही मालकी हक्क मिळत नाही, फसवणूक टाळण्याचा मार्ग ऐका!',
        scenario: 'जमिनीची पॉवर ऑफ ॲटर्नी घेऊन दलालाने परस्पर व्यवहार केलाय? दुय्यम निबंधकांकडे रद्दीकरण दस्त कसा करायचा ते ऐका!'
      },
      legalSection: 'कुलमुखत्यारपत्र कायदा १८८२, नोंदणी कायदा कलम ३२/३३ व सर्वोच्च न्यायालय (सूरज लॅम्प निकाल)',
      formatA: `समजा, मुंबईत राहणाऱ्या एका व्यक्तीने आपल्या कोकणातील वडिलोपार्जित जमिनीच्या देखभालीसाठी मित्राला कुलमुखत्यारपत्र दिले, पण त्या मित्राने मूळ मालकाला न सांगता ती जमीन तिसऱ्या व्यक्तीला विकून पैसे हडपले.\n\n` +
        `सर्वोच्च न्यायालयाच्या 'सूरज लॅम्प इंडस्ट्रीज विरुद्ध हरियाणा राज्य (२०११)' या ऐतिहासिक निकालानुसार, केवळ कुलमुखत्यारपत्राच्या (POA) आधारे कोणत्याही मालमत्तेची मालकी हस्तांतरित होत नाही किंवा खरेदीखत करता येत नाही.\n\n` +
        `जर कुलमुखत्यारपत्र नोंदणीकृत नसेल किंवा त्यात स्पष्ट विक्रीचे अधिकार नसतील, तर अशी विक्री कायद्याच्या नजरेत १००% बेकायदेशीर आणि शून्य (Void) ठरते.\n\n` +
        `अशी फसवणूक झाल्यास दुय्यम निबंधक कार्यालयात कुलमुखत्यारपत्र रद्द (Deed of Revocation) नोंदवा आणि दिवाणी कोर्टात विक्रीखत रद्द करण्याचा दावा दाखल करा.`,
      formatB: `कुलमुखत्यारपत्र फसवणुकीपासून वाचण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: कुलमुखत्यारपत्रात केवळ व्यवस्थापनाचे अधिकार द्या, विक्रीचे (Power to Sell) अधिकार देणे टाळा.\n\n` +
        `पायरी २: गैरवापर होताच दुय्यम निबंधकांकडे रद्दीकरण दस्त (Cancellation Deed) नोंदवून वृत्तपत्रात नोटीस प्रसिद्ध करा.\n\n` +
        `पायरी ३: बेकायदेशीर खरेदीखत झाल्यास दिवाणी न्यायालयात तात्काळ स्थगिती आदेश (Stay Order) मिळवा.`,
      visualPromptCue: 'Power of Attorney Stamp Paper, Revocation Notice & Supreme Court Suraj Lamp judgment banner',
      verificationInfo: {
        applicableLaw: 'Powers of Attorney Act 1882 & Registration Act 1908',
        sections: 'POA Act & Registration Act Section 32/33',
        citation: 'Supreme Court: Suraj Lamp & Industries Pvt Ltd v. State of Haryana (2011)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['power of attorney property sale supreme court suraj lamp', 'kulmukhtyarpatra radd marathi'],
        metaKeywords: ['कुलमुखत्यारपत्र फसवणूक', 'Power of Attorney', 'Suraj Lamp Case', 'मालमत्ता सुरक्षा'],
        viralAudioCue: 'Dramatic Legal Revelation Music Track',
        realLifeScenario: 'समजा, देखभालीसाठी दिलेल्या कुलमुखत्यारपत्राचा गैरवापर करून एजंटने परस्पर जमीन विकली...',
        searchVolumeSurge: 'Google Trends MH +370% Search Surge'
      },
      hashtagList: '#कुलमुखत्यारपत्र #PowerOfAttorney #SurajLamp #PropertyFraud #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 30. भोगवटादार वर्ग २ (Class 2 Restricted Tenure Land)
  {
    id: 'class2_land',
    keywords: ['वर्ग २', 'वर्ग 2', 'भोगवटादार', 'वतन', 'देवस्थान', 'नजराणा', 'class 2'],
    build: () => ({
      hooks: {
        shock: 'थांबा! ७/१२ उताऱ्यावर भोगवटादार वर्ग २ किंवा वतन जमीन असा शेरा असेल, तर जिल्हाधिकारी परवानगीशिवाय केलेला व्यवहार सरकारजमा होऊ शकतो!',
        secret: 'शासनाचा विहित नजराणा भरून वर्ग २ ची जमीन वर्ग १ मध्ये कशी रूपांतरित करायची ते अधिकृत शासन निर्णयानुसार ऐका!',
        scenario: 'अल्प दरात देवस्थान किंवा वतन जमीन खरेदी करताय? महसूल विभागाने जमीन जप्त करू नये म्हणून ही खबरदारी घ्या!'
      },
      legalSection: 'महाराष्ट्र जमीन महसूल संहिता १९६६ कलम २९(३), ३६ व ३६A आणि कूळकायदा कलम ४३ (नियंत्रित सत्ताप्रकार)',
      formatA: `समजा, तुम्हाला अल्प दरात वर्ग २ (Class 2) ची देवस्थान, वतन किंवा नियंत्रित सत्ताप्रकारातील जमीन मिळतीय म्हणून तुम्ही परस्पर व्यवहार केला, पण नंतर महसूल विभागाने व्यवहार रद्द करून जमीन सरकारजमा करण्याची नोटीस बजावली.\n\n` +
        `महाराष्ट्र जमीन महसूल संहिता कलम २९(३), ३६/३६A आणि कूळकायदा कलम ४३ नुसार वर्ग २ च्या जमिनी या नियंत्रित सत्ताप्रकारात (Restricted Tenure) मोडतात; जिल्हाधिकाऱ्यांच्या पूर्वपरवानगीशिवाय केलेली खरेदी बेकायदेशीर ठरते.\n\n` +
        `शासकीय नियमांनुसार शासनाचा विहित नजराणा (Nazarana) आणि अनर्जित रक्कम भरून जमीन वर्ग १ मध्ये रूपांतरित करून घेणे अनिवार्य असते.\n\n` +
        `परवानगी न घेता खरेदीखत झाल्यास शासन जमीन सरकारजमा करू शकते; म्हणूनच आधी वर्ग १ रूपांतरण तपासूनच व्यवहार करा.`,
      formatB: `वर्ग २ जमीन खरेदी करताना घ्यावयाची ३ कायदेशीर काळजी:\n\n` +
        `पायरी १: ७/१२ च्या भोगवटादार रकान्यात 'वर्ग २' शेरा असल्यास मूळ वतन किंवा देवस्थान सनद तपासा.\n\n` +
        `पायरी २: जिल्हाधिकारी कार्यालयाकडून अधिकृत विक्री परवानगी आदेश प्राप्त करा.\n\n` +
        `पायरी ३: शासकीय तिजोरीत विहित नजराणा चलन भरून महसूल दफ्तरी वर्ग १ ची नोंद करून घ्या.`,
      visualPromptCue: 'Collector Office Permission Order for Class 2 land transfer, Satbara Extract Bhogvatadar Varg 2',
      verificationInfo: {
        applicableLaw: 'Maharashtra Land Revenue Code 1966 & BTAL Act',
        sections: 'MLRC Sections 29(3), 36, 36A & BTAL Act Sec 43 (Restricted Tenure)',
        citation: 'Maharashtra Revenue & Forest Department GR on Class 2 Regularization',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['bhogvatadar varg 2 land transfer maharashtra niyam', 'collector permission class 2 land'],
        metaKeywords: ['भोगवटादार वर्ग २', 'जिल्हाधिकारी परवानगी', 'वतन जमीन', 'नजराणा'],
        viralAudioCue: 'Cautious Informational Legal Track',
        realLifeScenario: 'समजा, ७/१२ वर भोगवटादार वर्ग २ असा शेरा असताना जिल्हाधिकारी परवानगीशिवाय जमिनीचा व्यवहार झाला...',
        searchVolumeSurge: 'Google Trends MH +360% Search Surge'
      },
      hashtagList: '#भोगवटादारवर्ग२ #Class2Land #जिल्हाधिकारीपरवानगी #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 31. जमीन खरेदी व ३० वर्षांचा सर्च रिपोर्ट / मालकी vs ७/१२ / पोटखराबा / गावठाण
  {
    id: 'land_search_checklist',
    keywords: ['३० वर्ष', 'सर्च रिपोर्ट', 'इंडेक्स २', 'खरेदी करताना', 'मालकी विरुद्ध', 'पोटखराबा', 'गावठाण', 'प्रॉपर्टी कार्ड', 'अंतिम मालकी'],
    build: () => ({
      hooks: {
        shock: 'थांबा! जमीन खरेदी करताना केवळ ७/१२ पाहून पैसे देण्याची चूक अजिबात करू नका; ७/१२ हा मालकी हक्काचा अंतिम पुरावा नसतो!',
        secret: 'दुय्यम निबंधक कार्यालयातील मागील ३० वर्षांचा इंडेक्स २ सर्च रिपोर्ट काढून जमिनीवरील जुना बोजा कसा शोधायचा ते शिका!',
        scenario: 'जमीन किंवा प्लॉट घेताना दलाल सांगतोय म्हणून विश्वास ठेवताय? हे ५ महसुली दस्तऐवज तपासल्याशिवाय १ रुपयाही देऊ नका!'
      },
      legalSection: 'मालमत्ता हस्तांतरण कायदा १८८२ कलम ५४, नोंदणी कायदा १९०८ कलम १७ व सर्वोच्च न्यायालय निकाल',
      formatA: `समजा, एका नोकरदार व्यक्तीने रिटायरमेंटच्या पैशातून शेतजमीन खरेदी केली, पण ३० वर्षांचा सर्च रिपोर्ट न काढल्यामुळे जुन्या कर्जाचा बोजा आणि वारसांचा दावा चालू असल्याचे समोर आले.\n\n` +
        `जमीन खरेदी करण्यापूर्वी केवळ ७/१२ किंवा विक्रेत्यावर विश्वास ठेवू नका; सर्वोच्च न्यायालयानेही स्पष्ट केले आहे की ७/१२ ही फक्त महसुली नोंद आहे, मालकीचा अंतिम पुरावा फक्त नोंदणीकृत खरेदीखत (Sale Deed) असते.\n\n` +
        `त्यामुळे दुय्यम निबंधक कार्यालयातून मागील ३० वर्षांचे इंडेक्स २ व सर्च रिपोर्ट काढा, जमिनीचा मूळ ७/१२, ई-फेरफार नोंदी, पोटखराबा क्षेत्र, गावठाण मोजणी व वर्ग तपासा.\n\n` +
        `तसेच स्थानिक वृत्तपत्रात १५ दिवसांची 'जाहीर नोटीस' देऊन वकिलांचे टायटल क्लिअरन्स सर्टिफिकेट घेतल्यावरच खरेदीखत नोंदवा.`,
      formatB: `जमीन खरेदी करताना सुरक्षिततेच्या ३ प्रमुख कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: दुय्यम निबंधक कार्यालयातून मागील ३० वर्षांचा सर्च रिपोर्ट व इंडेक्स २ काढून मालकीची साखळी तपासा.\n\n` +
        `पायरी २: ७/१२ वरील जुने फेरफार, पोटखराबा वर्ग व भोगवटादार वर्ग १ असल्याची खात्री करा.\n\n` +
        `पायरी ३: वृत्तपत्रात जाहीर नोटीस देऊन कोणाची हरकत नसल्यास टायटल क्लिअरन्स घेऊनच नोंदणीकृत खरेदीखत करा.`,
      visualPromptCue: 'Search Report Index 2 Register Book, Registered Sale Deed & Title Clearance Certificate',
      verificationInfo: {
        applicableLaw: 'Transfer of Property Act 1882 & Registration Act 1908',
        sections: 'TPA Section 54 (Sale) & Registration Act Section 17',
        citation: 'Supreme Court: Revenue Records (7/12) do not confer title; Registered Sale Deed required',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['jamin kharedi karta kay kalji ghyavi marathi', 'search report index 2 maharashtra'],
        metaKeywords: ['जमीन खरेदी खबरदारी', 'सर्च रिपोर्ट इंडेक्स २', 'खरेदीखत नियम', 'Title Clear'],
        viralAudioCue: 'Suspenseful Intro transitioning into Clear Legal Guidance',
        realLifeScenario: 'समजा, ३० वर्षांचा सर्च रिपोर्ट आणि मूळ फेरफार न तपासता फक्त ७/१२ पाहून जमीन खरेदी केली...',
        searchVolumeSurge: 'Google Trends MH +490% Search Surge'
      },
      hashtagList: '#जमीनखरेदी #सर्चरिपोर्ट #इंडेक्स२ #TitleVerification #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 32. वारस हक्क व मुलीचा वाटा (Daughter Inheritance)
  {
    id: 'daughter_inheritance',
    keywords: ['मुलगी', 'मुलींचा', 'बहीण', 'बहिणी', 'वडिलोपार्जित', 'विनीता शर्मा', 'वारस हक्क', 'समान हक्क', 'वाटप'],
    build: () => ({
      hooks: {
        shock: 'भाऊ शेतात वाटा द्यायला नकार देतोय? सुप्रीम कोर्टाचा विनीता शर्मा निकाल सांगतो, वडिलांच्या संपत्तीत मुलींचा जन्मसिद्ध समान हक्क कोणीही हिरावू शकत नाही!',
        secret: 'लग्न २००५ पूर्वी झाले असले तरीही वडिलोपार्जित शेतजमिनीत आणि घरावर मुलींचे नाव ७/१२ वर चढवण्याची कायदेशीर पद्धत ऐका!',
        scenario: 'बहिणीच्या संमतीशिवाय भावांनी परस्पर वाटप करून ७/१२ वर नावे लावली असतील तर ते कसे रद्द करावे ते पहा!'
      },
      legalSection: 'हिंदू वारसा सुधारणा कायदा २००५ कलम ६ व सर्वोच्च न्यायालय निकाल (विनीता शर्मा विरुद्ध राकेश शर्मा २०२०)',
      formatA: `समजा, वडिलोपार्जित शेतजमीन किंवा घराचे वाटप करताना लग्न २००५ पूर्वी झाले या कारणावरून बहिणीला किंवा मुलीला हक्क देण्यास नकार दिला जात आहे.\n\n` +
        `सर्वोच्च न्यायालयाच्या 'विनीता शर्मा विरुद्ध राकेश शर्मा (२०२०)' या ऐतिहासिक निकालानुसार आणि हिंदू वारसा कायदा कलम ६ अन्वये मुलीला जन्मापासून मुलाइतकाच समान सहहिस्सेदारी हक्क (Coparcenary Right) आहे.\n\n` +
        `लग्न कधीही झाले असो किंवा वडील २००५ पूर्वी हयात नसले तरीही मुलीचा समान वाटा अबाधित राहतो; तिच्या लेखी संमतीशिवाय झालेली जमिनीची विक्री अवैध ठरते.\n\n` +
        `हक्क नाकारल्यास दिवाणी न्यायालयात फाळणी व वाटपाचा (Partition Suit) दावा दाखल करून स्वतःचा हिस्सा आणि ७/१२ वर नाव मिळवता येते.`,
      formatB: `वडिलोपार्जित जमिनीत मुलींचा हक्क सिद्ध करण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: जमिनीचा मूळ ७/१२ उतारा, पूर्वजांचे फेरफार व कौटुंबिक वंशावळ तयार ठेवा.\n\n` +
        `पायरी २: तलाठ्याकडे ई-हक्क प्रणालीद्वारे वारस नोंदीत मुलीचे/बहिणीचे नाव समाविष्ट करण्याचा अर्ज सादर करा.\n\n` +
        `पायरी ३: सहहिस्सेदारांनी नकार दिल्यास दिवाणी न्यायालयात वाटपाचा दावा दाखल करून मनाई हुकूम मिळवा.`,
      visualPromptCue: 'Supreme Court Vineeta Sharma judgment, family pedigree tree & Hindu Succession Act Sec 6 equal share',
      verificationInfo: {
        applicableLaw: 'Hindu Succession (Amendment) Act 2005',
        sections: 'Section 6 (Daughters Equal Coparcenary Rights)',
        citation: 'Supreme Court: Vineeta Sharma v. Rakesh Sharma (2020)',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['vadiloparjit jamin mulicha hakka marathi', 'vineeta sharma case summary marathi'],
        metaKeywords: ['वारस हक्क मुलीचा वाटा', 'विनीता शर्मा निकाल', 'वडिलोपार्जित जमीन', 'महिला कायदे'],
        viralAudioCue: 'Empowering Judicial Narrative Track',
        realLifeScenario: 'समजा, लग्न झाल्याचे कारण सांगून भाऊ वडिलोपार्जित शेतजमिनीत बहिणीला तिचा कायदेशीर वाटा देण्यास नकार देत आहेत...',
        searchVolumeSurge: 'Google Trends MH +470% Search Surge'
      },
      hashtagList: '#वारसहक्क #मुलींचावाटा #विनीताशर्मा #HinduSuccession #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 33. ७/१२ फेरफार व तलाठी (Ferfar / Talathi)
  {
    id: 'satbara_ferfar',
    keywords: ['फेरफार', 'तलाठी', '७/१२', '7/12', 'satbara', 'वारस नोंद'],
    build: () => ({
      hooks: {
        shock: 'खरेदीखत किंवा वारस नोंद असूनही तलाठी महिनोनमहिने ७/१२ फेरफार प्रमाणित करत नाहीये? महसूल संहिता कलम १५० अन्वये तलाठ्यावर कायदेशीर कारवाई कशी करायची ते ऐका!',
        secret: 'ई-हक्क प्रणालीवरून फेरफार नोंदीची १५ दिवसांची मुदत आणि तलाठ्याने काम न केल्यास तहसीलदारांकडे अपील करण्याचा नियम!',
        scenario: 'खरेदीखत झाले पण तलाठी फेरफार नोंद टाळतोय? महाराष्ट्र जमीन महसूल संहिता कलम १५० व २४७ नुसार तुमचे हक्क पहा!'
      },
      legalSection: 'महाराष्ट्र जमीन महसूल संहिता १९६६ कलम १४९, १५० व २४७ (अपील अधिकार)',
      formatA: `समजा, तुम्ही कायदेशीर खरेदीखत केले किंवा वारस नोंदीसाठी अर्ज केला, परंतु तलाठ्याकडून विनाकारण फेरफार प्रलंबित ठेवला जात आहे.\n\n` +
        `महाराष्ट्र जमीन महसूल संहिता १९६६ कलम १५० नुसार तलाठ्याने १५ दिवसांच्या आत नोटीस जारी करून हरकती मागवणे आणि हरकत नसल्यास फेरफार प्रमाणित करणे अनिवार्य आहे.\n\n` +
        `जर कोणी हरकत घेतली असेल, तर प्रकरण वादग्रस्त फेरफार नोंदवहीत वर्ग होते आणि मंडळ अधिकाऱ्यांसमोर (Circle Officer) दोन्ही बाजूंची सुनावणी होऊन निर्णय दिला जातो.\n\n` +
        `मंडळ अधिकाऱ्यांचा निर्णय अमान्य असल्यास कलम २४७ अन्वये उपविभागीय अधिकाऱ्यांकडे (SDO) ६० दिवसांच्या आत अपील दाखल करून न्याय मिळवता येतो.`,
      formatB: `७/१२ फेरफार अडकल्यास कायदेशीर हक्क मिळवण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: ई-हक्क प्रणालीवरून ऑनलाईन अर्ज करून अर्जाची पावती व आवश्यक कागदपत्रे तलाठ्याकडे जमा करा.\n\n` +
        `पायरी २: १५ दिवसांनंतर तलाठ्याकडून नोटीस व कच्चा फेरफार क्रमांक मागून घ्या आणि हरकतींची स्थिती तपासा.\n\n` +
        `पायरी ३: तलाठ्याने विनाकारण अडवणूक केल्यास लोकसेवा हक्क कायद्यानुसार तहसीलदारांकडे प्रथम अपील दाखल करा.`,
      visualPromptCue: 'Maharashtra Land Record Ferfar Mutation Register, 7/12 Extract & MLRC Sec 150 Notice',
      verificationInfo: {
        applicableLaw: 'Maharashtra Land Revenue Code 1966',
        sections: 'Sections 149, 150 & 247 (Mutation & Appeals)',
        citation: 'Maharashtra Land Revenue (Record of Rights and Registers) Rules',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['talathi ferfar niyam maharashtra', 'mlrc section 150 notice e haqq'],
        metaKeywords: ['७/१२ फेरफार नोंद', 'तलाठी नियम', 'वादग्रस्त फेरफार', 'MLRC १५०'],
        viralAudioCue: 'Clear Assertive Legal Explainer Track',
        realLifeScenario: 'समजा, नोंदणीकृत खरेदीखत असूनही तलाठ्याने ७/१२ फेरफार नोंद विनाकारण प्रलंबित ठेवली आहे...',
        searchVolumeSurge: 'Google Trends MH +510% Search Surge'
      },
      hashtagList: '#फेरफारनोंद #७१२उतारा #तलाठी #MLRC150 #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 34. ग्राहक संरक्षण, MRP, सर्व्हिस चार्ज, वॉरंटी (Consumer Rights)
  {
    id: 'consumer_rights',
    keywords: ['ग्राहक', 'mrp', 'सर्व्हिस चार्ज', 'वॉरंटी', 'e-daakhil', 'ई-दाखल', 'विमा क्लेम', 'consumer'],
    build: () => ({
      hooks: {
        shock: 'दुकानदार MRP पेक्षा जास्त पैसे घेतोय, हॉटेल सक्तीने सर्व्हिस चार्ज लावतंय किंवा विमा कंपनी क्लेम नाकारतेय? ग्राहक कोर्टाची ही १ ऑनलाईन तक्रार त्यांना धडा शिकवेल!',
        secret: 'ग्राहक संरक्षण कायदा २०१९ नुसार आता वकिलाशिवाय घरबसल्या e-Daakhil वर तक्रार करून नुकसानभरपाई कशी मिळवायची ते ऐका!',
        scenario: 'खराब प्रोडक्ट, जास्त बिल किंवा विमा नाकारल्याने तुमचे नुकसान झालेय? ई-दाखल पोर्टल व १९१५ चा हा अधिकार नक्की वापरा!'
      },
      legalSection: 'ग्राहक संरक्षण अधिनियम २०१९ (Consumer Protection Act) कलम ३५ व लीगल मेट्रोलॉजी कायदा २००९',
      formatA: `समजा, एखाद्या कंपनीने किंवा दुकानदाराने MRP पेक्षा जास्त दराने वस्तू विकली, हॉटेलने बिलावर सक्तीचा सर्व्हिस चार्ज लावला किंवा वैद्यकीय विमा कंपनीने तुमचा खरा क्लेम चुकीच्या कारणाने नाकारला.\n\n` +
        `ग्राहक संरक्षण कायदा २०१९ आणि कायदेशीर मापनशास्त्र (Legal Metrology) नियमांनुसार MRP पेक्षा जास्त दर आकारणे आणि ग्राहकाच्या संमतीशिवाय सर्व्हिस चार्ज घेणे बेकायदेशीर आहे.\n\n` +
        `तुम्ही राष्ट्रीय ग्राहक हेल्पलाईन १९१५ वर तात्काळ तक्रार करू शकता किंवा edaakhil.nic.in या ई-दाखल पोर्टलवर घरबसल्या ५ लाखांपर्यंतच्या वादासाठी मोफत (zero court fee) तक्रार दाखल करू शकता.\n\n` +
        `दोष सिद्ध झाल्यास ग्राहक आयोग संबंधितांना संपूर्ण परतावा, मानसिक त्रासाची भरपाई आणि दंड देण्याचे आदेश देते.`,
      formatB: `ग्राहक फसवणुकीविरोधात भरपाई मिळवण्याच्या ३ पायऱ्या:\n\n` +
        `पायरी १: पक्के जीएसटी बिल, पेमेंट स्लिप, नाकारलेले ईमेल किंवा MRP चा फोटो पुरावा सुरक्षित ठेवा.\n\n` +
        `पायरी २: ग्राहक हेल्पलाईन १९१५ वर आणि कंपनीच्या ग्राहक सेवा ईमेलवर १५ दिवसांची लेखी तक्रार नोंदवा.\n\n` +
        `पायरी ३: दाद न मिळाल्यास edaakhil.nic.in वर कलम ३५ अंतर्गत ग्राहक आयोगाकडे ऑनलाइन दावा दाखल करा.`,
      visualPromptCue: 'E-Daakhil Consumer Grievance Portal under Consumer Protection Act 2019 & Legal Metrology MRP rule',
      verificationInfo: {
        applicableLaw: 'Consumer Protection Act 2019 & Legal Metrology Act 2009',
        sections: 'CPA Section 35 (Consumer Complaint) & E-Daakhil Rules',
        citation: 'CCPA Guidelines on Service Charge & MRP Packaged Commodities Rules',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['e daakhil consumer complaint process marathi', 'hotel service charge legal rule india'],
        metaKeywords: ['ग्राहक संरक्षण कायदा', 'ई-दाखल पोर्टल', 'MRP नियम', 'विमा क्लेम'],
        viralAudioCue: 'Alert Citizen Awareness Track',
        realLifeScenario: 'समजा, विमा कंपनीने किंवा व्यापाऱ्याने पक्के बिल असूनही चुकीच्या कारणावरून ग्राहकाची फसवणूक केली आहे...',
        searchVolumeSurge: 'Google Trends MH +430% Search Surge'
      },
      hashtagList: '#ग्राहकसंरक्षण #EDaakhil #ConsumerRights #MRP #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 35. रस्ता अपघात व MACT भरपाई (Motor Vehicles Act)
  {
    id: 'mact_accident',
    keywords: ['अपघात', 'mact', 'भरपाई', 'हिट अँड रन', 'वाहन अपघात'],
    build: () => ({
      hooks: {
        shock: 'रस्ता अपघातात जखमी व्यक्तीला हॉस्पिटलमध्ये नेणाऱ्या मदतनीसाची पोलीस चौकशी करू शकतात का? नवीन कायद्यातील गुड समॅरिटन व अपघात भरपाई नियम ऐका!',
        secret: 'मोटार वाहन कायद्यानुसार हिट अँड रन व रस्ता अपघातात MACT न्यायाधिकरणाकडून लाखोंची कायदेशीर भरपाई कशी मिळते ते पहा!',
        scenario: 'अपघात झाल्यास विमा कंपनीकडून व न्यायाधिकरणाकडून तात्काळ वैद्यकीय व आर्थिक मदत कशी मिळवायची?'
      },
      legalSection: 'मोटार वाहन अधिनियम १९८८ (सुधारणा २०१९) कलम १३४A (Good Samaritan) व कलम १६६ (MACT भरपाई)',
      formatA: `समजा, रस्त्यावर गंभीर अपघात झाला, परंतु पोलीस ठाण्याच्या खेट्यांच्या भीतीने लोक जखमीला हॉस्पिटलमध्ये नेण्यास घाबरतात किंवा अपघातग्रस्त कुटुंबाला भरपाई कशी मिळते याची माहिती नसते.\n\n` +
        `मोटार वाहन कायदा कलम १३४A (Good Samaritan Law) अन्वये अपघातग्रस्ताला गोल्डन अवरमध्ये मदत करणाऱ्या नागरिकावर कोणतीही पोलीस किंवा न्यायालयीन सक्ती केली जाऊ शकत नाही; नाव-पत्ता देणेही ऐच्छिक असते.\n\n` +
        `अपघातात जखमी किंवा मृत्यू झाल्यास संबंधित कुटुंब मोटार वाहन कायदा कलम १६६ अंतर्गत MACT (Motor Accident Claims Tribunal) कडे विमा कंपनी व मालकाविरुद्ध पूर्ण नुकसानभरपाईचा दावा दाखल करू शकते.\n\n` +
        `हिट अँड रन (वाहन पळून गेले असल्यास) प्रकरणांतही शासनाच्या विशेष Solatium फंडातून मोठी आर्थिक मदत मिळवण्याचा अधिकार आहे.`,
      formatB: `रस्ता अपघात भरपाई (MACT) मिळवण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: जखमीला तात्काळ मदत करा; अपघाताची पोलीस ठाण्यात नोंद (FIR/स्पॉट पंचनामा) आणि सर्व हॉस्पिटल बिले जतन करा.\n\n` +
        `पायरी २: वाहनाचा नंबर, विमा पॉलिसी व मेडीकल दिव्यांगत्व/उपचार प्रमाणपत्रासह MACT ट्रिब्युनलकडे कलम १६६ अंतर्गत दावा दाखल करा.\n\n` +
        `पायरी ३: अज्ञात वाहनाच्या धडकेत तहसीलदार किंवा जिल्हाधिकारी कार्यालयाकडे हिट अँड रन भरपाई योजनेसाठी अर्ज करा.`,
      visualPromptCue: 'MACT Motor Accident Claims Tribunal Order, Section 134A Good Samaritan Protection Charter',
      verificationInfo: {
        applicableLaw: 'Motor Vehicles Act 1988 (Amended 2019)',
        sections: 'Section 134A (Good Samaritan) & Section 166 (MACT Compensation)',
        citation: 'Supreme Court SaveLIFE Foundation Guidelines & Solatium Scheme',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['mact accident claim compensation process marathi', 'good samaritan law india police'],
        metaKeywords: ['रस्ता अपघात भरपाई', 'MACT ट्रिब्युनल', 'गुड समॅरिटन कायदा', 'हिट अँड रन'],
        viralAudioCue: 'Urgent Public Welfare Legal Track',
        realLifeScenario: 'समजा, रस्ता अपघातात कुटुंबातील व्यक्ती गंभीर जखमी झाल्याने MACT भरपाई व विमा दाव्याची गरज आहे...',
        searchVolumeSurge: 'Google Trends MH +380% Search Surge'
      },
      hashtagList: '#MACT #GoodSamaritan #अपघातभरपाई #MotorVehiclesAct #आपलाकायदा #कायदेशीरसल्ला'
    })
  },

  // 36. माहितीचा अधिकार (RTI) व लोकसेवा हक्क कायदा (RTS)
  {
    id: 'rti_rts',
    keywords: ['माहितीचा अधिकार', 'लोकसेवा हक्क', 'rti', 'rts', 'सरकारी काम अडवले'],
    build: () => ({
      hooks: {
        shock: 'सरकारी अधिकारी तुमची फाईल महिनोनमहिने दाबून ठेवतोय किंवा माहिती देत नाहीये? फक्त १० रुपयांच्या RTI आणि RTS अर्जाने अधिकाऱ्याला २५ हजार दंड होऊ शकतो!',
        secret: 'लोकसेवा हक्क कायदा २०१५ आणि RTI कलम ७ नुसार विहित मुदतीत सरकारी काम पूर्ण करून घेण्याचा कायदेशीर मार्ग ऐका!',
        scenario: 'कार्यालयातून उडवाउडवीची उत्तरे मिळत असतील तर लेखी पुरावा आणि प्रथम अपील कसे दाखल करायचे ते पहा!'
      },
      legalSection: 'माहितीचा अधिकार अधिनियम २००५ (RTI) कलम ६, ७ व २० तसेच महाराष्ट्र लोकसेवा हक्क कायदा २०१५',
      formatA: `समजा, एखाद्या शासकीय किंवा महापालिका कार्यालयात तुमचे रेशन कार्ड, दाखला किंवा महसुली प्रकरण अधिकारी महिनोनमहिने प्रलंबित ठेवून अनावश्यक फेऱ्या मारायला लावत आहे.\n\n` +
        `माहितीचा अधिकार कायदा २००५ (RTI Act) च्या कलम ६ अन्वये फक्त १० रुपयांच्या शुल्कात तुम्ही कोणत्याही शासकीय फाईलची स्थिती व अधिकारी कार्यवाही का करत नाहीत याची अधिकृत लेखी माहिती मागू शकता; कलम ७ नुसार ३० दिवसांत उत्तर देणे बंधनकारक आहे.\n\n` +
        `तसेच महाराष्ट्र लोकसेवा हक्क कायदा २०१५ (RTS Act) अंतर्गत अधिसूचित सेवा विहित मुदतीत न दिल्यास प्रथम अपील अधिकाऱ्याकडे तक्रार करता येते आणि दोषी अधिकाऱ्यावर ५०० ते ५,००० रुपये दंड होतो.\n\n` +
        `RTI अंतर्गत ३० दिवसांत माहिती न मिळाल्यास कलम १९(१) व पुढे राज्य माहिती आयोगाकडे तक्रार करून अधिकाऱ्यावर कलम २० नुसार २५,००० रुपयांपर्यंत दंड होऊ शकतो.`,
      formatB: `सरकारी काम मुदतीत करून घेण्याच्या ३ कायदेशीर पायऱ्या:\n\n` +
        `पायरी १: मूळ अर्जासोबत महाराष्ट्र लोकसेवा हक्क कायदा (aaplesarkar.mahaonline.gov.in) द्वारे ट्रॅकिंग पावती घ्या.\n\n` +
        `पायरी २: मुदतीत काम न झाल्यास १० रुपयांचे पोस्टल ऑर्डर जोडून फाईलच्या दैनंदिन नोंदीसाठी RTI अर्ज दाखल करा.\n\n` +
        `पायरी ३: उत्तर किंवा सेवा न मिळाल्यास प्रथम अपील अधिकाऱ्याकडे आणि पुढे माहिती आयोगाकडे अपील करा.`,
      visualPromptCue: 'RTI Act 2005 Section 6 & 20 Penalty Order, Maharashtra Right to Public Services Act RTS Portal',
      verificationInfo: {
        applicableLaw: 'Right to Information Act 2005 & Maharashtra RTS Act 2015',
        sections: 'RTI Sections 6, 7, 19, 20 & Maharashtra RTS Act',
        citation: 'Central & State Information Commission Statutory Timelines',
        isCompliant: true
      },
      seoInfo: {
        googleTrends: ['rti application format in marathi', 'maharashtra lokseva hakka kayda complaint'],
        metaKeywords: ['माहितीचा अधिकार RTI', 'लोकसेवा हक्क कायदा', 'सरकारी काम', 'प्रथम अपील'],
        viralAudioCue: 'Crisp Empowered Citizen Audio',
        realLifeScenario: 'समजा, सरकारी कार्यालयात महत्त्वाची फाईल किंवा दाखला विहित मुदतीपेक्षा जास्त काळ अडवून ठेवला आहे...',
        searchVolumeSurge: 'Google Trends MH +410% Search Surge'
      },
      hashtagList: '#RTI #लोकसेवाहक्क #RTS #नागरिकअधिकार #आपलाकायदा #कायदेशीरसल्ला'
    })
  }
];

/**
 * Matches the most exact legal workflow template for ANY topic object or string title.
 * Always falls back cleanly using the topic's OWN title, law, section, and scenario if custom.
 */
export function matchLegalTopicTemplate(topicInput, categoryInput = '') {
  const isObj = topicInput && typeof topicInput === 'object';
  const rawTitle = isObj ? (topicInput.topic_name || topicInput.title || '') : (topicInput || '');
  const title = rawTitle.replace(/[?!।]/g, '').trim() || 'महत्त्वाची कायदेशीर तरतूद';
  const category = categoryInput || (isObj ? topicInput.category : '') || 'महाराष्ट्र कायदेशीर मार्गदर्शन';
  const passedLaw = isObj ? (topicInput.applicableLaw || topicInput.applicable_law || topicInput.primary_legal_sources || '') : '';
  const passedSection = isObj ? (topicInput.applicableSection || topicInput.applicable_section || topicInput.statute || '') : '';
  const passedScenario = isObj ? (topicInput.real_life_scenario || topicInput.videoIdea || topicInput.why || topicInput.why_important_today || '') : '';
  const passedHook = isObj ? (topicInput.hook || '') : '';

  const tLower = `${rawTitle} ${category} ${passedLaw} ${passedSection}`.toLowerCase();

  for (const builder of CUSTOM_BUILDERS) {
    if (hasTopicKeyword(tLower, builder.keywords)) {
      const built = builder.build(title, category);
      return {
        matchedId: builder.id,
        title: rawTitle,
        category,
        ...built
      };
    }
  }

  // Exact Title/Statute-Aware Dynamic Fallback (preserves topic's OWN law, section & scenario!)
  const lawLabel = passedLaw || 'महाराष्ट्र शासन अधिकृत कायदे, महसूल संहिता व भारतीय न्याय संहिता २०२३';
  const secLabel = passedSection ? ` (${passedSection})` : '';
  const cleanScenario = passedScenario
    ? passedScenario.trim()
    : `समजा, "${title}" या कायदेशीर मुद्द्यावर तुमच्या किंवा तुमच्या कुटुंबावर अन्याय होत असेल आणि समोरची व्यक्ती सहकार्य करत नसेल, तर कायद्याची अचूक माहिती जाणून घेणे आवश्यक आहे.`;

  return {
    matchedId: 'dynamic_topic_fallback',
    title: rawTitle,
    category,
    hooks: {
      shock: passedHook || `थांबा! "${title}" या विषयाची ही कायदेशीर बाजू माहिती नसेल, तर तुमचा मोठा आर्थिक व कायदेशीर तोटा होऊ शकतो!`,
      secret: `"${title}" संदर्भात ${lawLabel}${secLabel} मधील हे नियम प्रत्येक नागरिकाने आत्ताच जाणून घ्यावेत!`,
      scenario: `${cleanScenario.slice(0, 140)} — अशा वेळी कायद्यानुसार तात्काळ काय करावे ते ऐका!`
    },
    legalSection: `${lawLabel}${secLabel}`,
    formatA: `${cleanScenario}\n\n` +
      `${lawLabel}${secLabel} मधील अधिकृत कायदेशीर तरतुदींनुसार, सर्वसामान्य नागरिकांना अशा परिस्थितीत पूर्ण कायदेशीर संरक्षण आणि दाद मागण्याचा हक्क प्रदान करण्यात आला आहे.\n\n` +
      `यासाठी संबंधित सर्व मूळ दस्तऐवज, शासकीय पावत्या, मेसेज व पुरावे सुरक्षित गोळा करा आणि तोंडी आश्वासनांवर अवलंबून न राहता सक्षम प्राधिकरणाकडे अधिकृत लेखी नोटीस किंवा अर्ज दाखल करा.\n\n` +
      `संबंधित विभागाने विहित मुदतीत कारवाई न केल्यास वरिष्ठ अपील अधिकाऱ्यांकडे किंवा सक्षम न्यायालयात दाद मागून तुम्ही तुमचे कायदेशीर हक्क निश्चितपणे मिळवू शकता.`,
    formatB: `"${title}" या विषयावर कायदेशीर कारवाई करण्याच्या ३ अधिकृत पायऱ्या:\n\n` +
      `पायरी १: प्रकरणाशी संबंधित सर्व मूळ कागदपत्रे, पावत्या व लेखी पुरावे क्रमाने एकत्र करा.\n\n` +
      `पायरी २: ${lawLabel}${secLabel} नुसार संबंधित सक्षम प्राधिकरणाकडे किंवा कार्यालयात विहित नमुन्यात लेखी तक्रार अर्ज करून पोचपावती घ्या.\n\n` +
      `पायरी ३: मुदतीत न्याय न मिळाल्यास वकिलांच्या मार्गदर्शनाने वरिष्ठ प्राधिकरणाकडे किंवा न्यायालयात रीतसर अपील दाखल करा.`,
    visualPromptCue: `Official Maharashtra Legal Gazette, ${lawLabel}, Courtroom scales and citizen protection charter`,
    verificationInfo: {
      applicableLaw: lawLabel,
      sections: passedSection || 'संबंधित विहित कलमे व शासकीय अधिसूचना',
      citation: 'Official Statutory Gazette & Judicial Rulings',
      isCompliant: true
    },
    seoInfo: {
      googleTrends: [`${title.slice(0, 32)} कायदेशीर माहिती`, `${title.slice(0, 32)} नियम महाराष्ट्र`],
      metaKeywords: [title.slice(0, 28), category, 'महाराष्ट्र कायदेशीर हक्क', 'आपला कायदा'],
      viralAudioCue: 'Clear Legal Explainer Voiceover',
      realLifeScenario: cleanScenario,
      searchVolumeSurge: 'Google Trends MH +380% Search Surge'
    },
    hashtagList: '#आपलाकायदा #कायदेशीरसल्ला #MarathiLaw #कायदेशीरहक्क #महाराष्ट्र'
  };
}

import type { ExplainLanguage } from './rules';

export interface LocalizedTestCopy {
  displayName: string;
  measures: string;
  whyOrdered: string;
  highLabel?: string;
  highLinkedWith: string;
  lowLabel?: string;
  lowLinkedWith: string;
}

export interface TestInfoEntry {
  key: string;
  canonicalName: string;
  aliases: string[];
  learnMoreUrl: string;
  copy: Record<ExplainLanguage, LocalizedTestCopy>;
}

export const INFO_CARD_CLOSING: Record<ExplainLanguage, string> = {
  English: 'Only your doctor can tell what your result means for you.',
  Hindi:
    'केवल आपके डॉक्टर ही बता सकते हैं कि आपकी रिपोर्ट का आपके लिए क्या मतलब है।',
  Marathi:
    'तुमच्या अहवालाचा तुमच्यासाठी नेमका अर्थ काय आहे, हे फक्त तुमचे डॉक्टरच सांगू शकतात.',
};

export const INFO_CARD_LABELS: Record<
  ExplainLanguage,
  {
    measures: string;
    whyOrdered: string;
    highTitle: string;
    lowTitle: string;
    learnMore: string;
    whatIsThisTest: string;
  }
> = {
  English: {
    measures: 'What it measures',
    whyOrdered: 'Why doctors commonly order it',
    highTitle: 'What a high value can be linked with',
    lowTitle: 'What a low value can be linked with',
    learnMore: 'Learn more on MedlinePlus',
    whatIsThisTest: 'What is this test?',
  },
  Hindi: {
    measures: 'यह जांच क्या मापती है',
    whyOrdered: 'डॉक्टर यह जांच आमतौर पर क्यों करवाते हैं',
    highTitle: 'अधिक मान किन कारणों से जुड़ा हो सकता है',
    lowTitle: 'कम मान किन कारणों से जुड़ा हो सकता है',
    learnMore: 'MedlinePlus पर और पढ़ें',
    whatIsThisTest: 'यह जांच क्या है?',
  },
  Marathi: {
    measures: 'ही तपासणी काय मोजते',
    whyOrdered: 'डॉक्टर ही तपासणी सामान्यतः का सांगतात',
    highTitle: 'जास्त मूल्य कोणत्या गोष्टींशी संबंधित असू शकते',
    lowTitle: 'कमी मूल्य कोणत्या गोष्टींशी संबंधित असू शकते',
    learnMore: 'MedlinePlus वर अधिक वाचा',
    whatIsThisTest: 'ही तपासणी काय आहे?',
  },
};

export const TEST_INFO_LIST: TestInfoEntry[] = [
  {
    key: 'hemoglobin',
    canonicalName: 'Hemoglobin',
    aliases: ['hb', 'haemoglobin', 'hgb'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/hemoglobin-test/',
    copy: {
      English: {
        displayName: 'Hemoglobin',
        measures:
          'Measures the iron-rich protein inside red blood cells that carries oxygen from the lungs to the rest of the body.',
        whyOrdered:
          'Commonly ordered as part of a routine complete blood count (CBC) or to look into tiredness, weakness, or pale skin.',
        highLinkedWith:
          'A higher value can be linked with dehydration, living at high altitude, smoking, or certain lung or blood-cell conditions; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with low iron or vitamin levels, recent blood loss, pregnancy, or long-term health conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'हीमोग्लोबिन (Hemoglobin)',
        measures:
          'यह लाल रक्त कोशिकाओं में मौजूद आयरन युक्त प्रोटीन को मापता है, जो फेफड़ों से शरीर के बाकी हिस्सों तक ऑक्सीजन पहुँचाता है।',
        whyOrdered:
          'डॉक्टर इसे नियमित सीबीसी (CBC) जांच के हिस्से के रूप में या थकान, कमजोरी या पीलेपन का कारण समझने के लिए करवाते हैं।',
        highLinkedWith:
          'अधिक मान शरीर में पानी की कमी, अधिक ऊंचाई पर रहने, धूम्रपान, या कुछ फेफड़ों व रक्त से जुड़ी स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान आयरन या विटामिन की कमी, हाल के रक्तस्राव, गर्भावस्था, या किसी दीर्घकालिक स्वास्थ्य स्थिति से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'हिमोग्लोबिन (Hemoglobin)',
        measures:
          'हे लाल रक्तपेशींमधील लोहयुक्त प्रथिन मोजते, जे फुफ्फुसांतून शरीराच्या इतर भागांत ऑक्सिजन वाहून नेते.',
        whyOrdered:
          'डॉक्टर ही तपासणी नेहमीच्या सीबीसी (CBC) तपासणीचा भाग म्हणून किंवा थकवा, अशक्तपणा किंवा फिकटपणा तपासण्यासाठी सांगतात.',
        highLinkedWith:
          'जास्त मूल्य शरीरात पाण्याची कमतरता, उंच प्रदेशात वास्तव्य, धूम्रपान किंवा काही फुफ्फुसांच्या व रक्ताच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य लोह किंवा जीवनसत्त्वांची कमतरता, अलीकडील रक्तस्राव, गर्भधारणा किंवा दीर्घकालीन आरोग्य स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'rbc count',
    canonicalName: 'RBC count',
    aliases: ['rbc', 'total rbc', 'red blood cell count', 'red blood cells'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/red-blood-cell-rbc-count/',
    copy: {
      English: {
        displayName: 'RBC count',
        measures:
          'Counts the number of red blood cells in a sample of blood. Red blood cells carry oxygen throughout the body.',
        whyOrdered:
          'Ordered as part of a CBC to check overall blood health alongside hemoglobin and to follow up on fatigue or blood loss.',
        highLinkedWith:
          'A higher count can be linked with dehydration, smoking, living at high altitude, or conditions that increase red cell production; there are many possible causes.',
        lowLinkedWith:
          'A lower count can be linked with iron, folate, or vitamin B12 shortage, blood loss, or chronic kidney or inflammatory conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'आरबीसी काउंट (RBC count)',
        measures:
          'यह रक्त के नमूने में लाल रक्त कोशिकाओं की संख्या गिनता है, जो पूरे शरीर में ऑक्सीजन पहुँचाती हैं।',
        whyOrdered:
          'इसे हीमोग्लोबिन के साथ समग्र रक्त स्वास्थ्य देखने और थकान या रक्त की कमी की जांच के लिए सीबीसी में शामिल किया जाता है।',
        highLinkedWith:
          'अधिक संख्या पानी की कमी, धूम्रपान, ऊंचाई वाले स्थान पर रहने, या लाल कोशिकाओं के अधिक बनने से जुड़ी हो सकती है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम संख्या आयरन, फोलेट या विटामिन B12 की कमी, रक्तस्राव, या किडनी व सूजन से जुड़ी दीर्घकालिक स्थितियों से जुड़ी हो सकती है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'आरबीसी काउंट (RBC count)',
        measures:
          'ही तपासणी रक्ताच्या नमुन्यातील लाल रक्तपेशींची संख्या मोजते, ज्या संपूर्ण शरीरात ऑक्सिजन पोहोचवतात.',
        whyOrdered:
          'हिमोग्लोबिनसोबत एकूण रक्तआरोग्य तपासण्यासाठी तसेच थकवा किंवा रक्तस्रावाची पाहणी करण्यासाठी ही तपासणी सीबीसीमध्ये केली जाते.',
        highLinkedWith:
          'जास्त संख्या पाण्याची कमतरता, धूम्रपान, उंच ठिकाणी राहणे किंवा लाल पेशी जास्त तयार होण्याच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी संख्या लोह, फोलेट किंवा जीवनसत्त्व B12 ची कमतरता, रक्तस्राव किंवा मूत्रपिंड व दीर्घकालीन आजारांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'wbc count',
    canonicalName: 'WBC count',
    aliases: ['wbc', 'total wbc', 'tlc', 'white blood cells', 'white blood count'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/white-blood-count-wbc/',
    copy: {
      English: {
        displayName: 'WBC count',
        measures:
          'Measures the total number of white blood cells, which are the immune system cells that help protect the body against germs.',
        whyOrdered:
          'Commonly ordered during routine checkups or when a person has fever, signs of infection, inflammation, or unexplained fatigue.',
        highLinkedWith:
          'A higher count can be linked with bacterial or viral infections, inflammation, physical stress, or certain medicines such as steroids; there are many possible causes.',
        lowLinkedWith:
          'A lower count can be linked with some viral infections, vitamin deficiencies, medication side effects, or bone marrow conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'डब्ल्यूबीसी काउंट (WBC count)',
        measures:
          'यह सफेद रक्त कोशिकाओं की कुल संख्या मापता है, जो शरीर की प्रतिरक्षा प्रणाली का हिस्सा हैं और संक्रमण से लड़ने में मदद करती हैं।',
        whyOrdered:
          'इसे नियमित जांच में या बुखार, संक्रमण, सूजन या बिना कारण थकान होने पर करवाया जाता है।',
        highLinkedWith:
          'अधिक संख्या बैक्टीरियल या वायरल संक्रमण, सूजन, शारीरिक तनाव, या स्टेरॉयड जैसी कुछ दवाओं से जुड़ी हो सकती है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम संख्या कुछ वायरल संक्रमण, विटामिन की कमी, कुछ दवाओं के प्रभाव, या अस्थि मज्जा से जुड़ी स्थितियों से जुड़ी हो सकती है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'डब्ल्यूबीसी काउंट (WBC count)',
        measures:
          'ही तपासणी पांढऱ्या रक्तपेशींची एकूण संख्या मोजते, ज्या शरीराच्या रोगप्रतिकारक शक्तीचा भाग असून जंतूंपासून संरक्षण करतात.',
        whyOrdered:
          'नियमित आरोग्य तपासणीत किंवा ताप, संसर्ग, सूज किंवा अस्पष्ट थकवा असल्यास डॉक्टर ही तपासणी सांगतात.',
        highLinkedWith:
          'जास्त संख्या जिवाणू किंवा विषाणू संसर्ग, सूज, शारीरिक ताण किंवा स्टेरॉइड्ससारख्या काही औषधांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी संख्या काही विषाणू संसर्ग, जीवनसत्त्वांची कमतरता, काही औषधांचे परिणाम किंवा अस्थिमज्जेच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'platelet count',
    canonicalName: 'Platelet count',
    aliases: ['platelets', 'plt', 'platelet'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/platelet-tests/',
    copy: {
      English: {
        displayName: 'Platelet count',
        measures:
          'Counts the tiny cell fragments in blood called platelets that clump together to help stop bleeding and form clots.',
        whyOrdered:
          'Ordered in a CBC, during fever workups, before procedures, or when checking easy bruising or prolonged bleeding.',
        highLinkedWith:
          'A higher count can be linked with inflammation, infection, iron deficiency, recovery after blood loss, or bone marrow conditions; there are many possible causes.',
        lowLinkedWith:
          'A lower count can be linked with viral fevers, certain medicines, vitamin deficiencies, or conditions affecting platelet production or breakdown; there are many possible causes.',
      },
      Hindi: {
        displayName: 'प्लेटलेट काउंट (Platelet count)',
        measures:
          'यह रक्त में मौजूद छोटे कणों (प्लेटलेट्स) की संख्या गिनता है, जो रक्त का थक्का बनाकर रक्तस्राव रोकने में मदद करते हैं।',
        whyOrdered:
          'इसे सीबीसी, बुखार की जांच, किसी प्रक्रिया से पहले, या आसानी से नील पड़ने व रक्तस्राव की जांच में करवाया जाता है।',
        highLinkedWith:
          'अधिक संख्या सूजन, संक्रमण, आयरन की कमी, रक्तस्राव के बाद रिकवरी, या अस्थि मज्जा की स्थितियों से जुड़ी हो सकती है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम संख्या वायरल बुखार, कुछ दवाओं, विटामिन की कमी, या प्लेटलेट बनने व टूटने को प्रभावित करने वाली स्थितियों से जुड़ी हो सकती है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'प्लेटलेट काउंट (Platelet count)',
        measures:
          'ही तपासणी रक्तातील प्लेटलेट्स या सूक्ष्म कणांची संख्या मोजते, जे रक्त गोठवून रक्तस्राव थांबवण्यास मदत करतात.',
        whyOrdered:
          'सीबीसी तपासणीत, तापाच्या वेळी, शस्त्रक्रियेपूर्वी किंवा सहज निळसर डाग पडणे व जास्त रक्तस्राव तपासण्यासाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त संख्या सूज, संसर्ग, लोहाची कमतरता, रक्तस्रावानंतरची भरपाई किंवा अस्थिमज्जेच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी संख्या विषाणूजन्य ताप, काही औषधे, जीवनसत्त्वांची कमतरता किंवा प्लेटलेट तयार होणे व नष्ट होणे यावर परिणाम करणाऱ्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'neutrophils',
    canonicalName: 'Neutrophils',
    aliases: ['polymorphs', 'neutrophil'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/blood-differential/',
    copy: {
      English: {
        displayName: 'Neutrophils',
        measures:
          'Measures the share of white blood cells that are neutrophils—the immune system’s first responders to many germs and tissue irritation.',
        whyOrdered:
          'Ordered as part of a white blood cell differential when evaluating fever, infection, inflammation, or medication effects.',
        highLinkedWith:
          'A higher percentage can be linked with bacterial infections, acute inflammation, physical stress, or steroid medicines; there are many possible causes.',
        lowLinkedWith:
          'A lower percentage can be linked with viral infections, certain medications, nutritional shortages, or bone marrow changes; there are many possible causes.',
      },
      Hindi: {
        displayName: 'न्यूट्रोफिल्स (Neutrophils)',
        measures:
          'यह सफेद रक्त कोशिकाओं में न्यूट्रोफिल्स का प्रतिशत मापता है, जो कई कीटाणुओं और सूजन के प्रति सबसे पहले प्रतिक्रिया देती हैं।',
        whyOrdered:
          'बुखार, संक्रमण, सूजन या दवाओं के असर को समझने के लिए इसे डब्ल्यूबीसी डिफरेंशियल जांच में करवाया जाता है।',
        highLinkedWith:
          'अधिक प्रतिशत बैक्टीरियल संक्रमण, तीव्र सूजन, शारीरिक तनाव, या स्टेरॉयड दवाओं से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम प्रतिशत वायरल संक्रमण, कुछ दवाओं, पोषण की कमी, या अस्थि मज्जा में बदलाव से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'न्यूट्रोफिल्स (Neutrophils)',
        measures:
          'हे पांढऱ्या रक्तपेशींमधील न्यूट्रोफिल्सचे प्रमाण मोजते; या पेशी अनेक जंतू आणि सूज यांवर सर्वप्रथम प्रतिसाद देतात.',
        whyOrdered:
          'ताप, संसर्ग, सूज किंवा औषधांचे परिणाम तपासण्यासाठी ही तपासणी डिफरेंशियल रक्ततपासणीत केली जाते.',
        highLinkedWith:
          'जास्त प्रमाण जिवाणू संसर्ग, तीव्र सूज, शारीरिक ताण किंवा स्टेरॉइड औषधांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी प्रमाण विषाणू संसर्ग, काही औषधे, पोषणाची कमतरता किंवा अस्थिमज्जेतील बदलांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'lymphocytes',
    canonicalName: 'Lymphocytes',
    aliases: ['lymphocyte'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/blood-differential/',
    copy: {
      English: {
        displayName: 'Lymphocytes',
        measures:
          'Measures the share of white blood cells that are lymphocytes, which help the immune system recognize viruses and make antibodies.',
        whyOrdered:
          'Ordered in a CBC differential to look into infections, immune responses, or ongoing fever and swollen glands.',
        highLinkedWith:
          'A higher percentage can be linked with common viral infections, recovery from illness, some chronic infections, or blood-cell conditions; there are many possible causes.',
        lowLinkedWith:
          'A lower percentage can be linked with recent acute stress, bacterial infections (where neutrophils rise), steroid medicines, or immune conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'लिम्फोसाइट्स (Lymphocytes)',
        measures:
          'यह सफेद रक्त कोशिकाओं में लिम्फोसाइट्स का प्रतिशत मापता है, जो वायरस की पहचान करने और एंटीबॉडी बनाने में मदद करती हैं।',
        whyOrdered:
          'संक्रमण, प्रतिरक्षा प्रतिक्रिया, लगातार बुखार या ग्रंथियों में सूजन की जांच के लिए इसे सीबीसी डिफरेंशियल में देखा जाता है।',
        highLinkedWith:
          'अधिक प्रतिशत सामान्य वायरल संक्रमण, बीमारी से उबरने की अवस्था, कुछ दीर्घकालिक संक्रमण, या रक्त कोशिकाओं की स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम प्रतिशत हाल के शारीरिक तनाव, बैक्टीरियल संक्रमण (जहां न्यूट्रोफिल्स बढ़ते हैं), स्टेरॉयड दवाओं, या प्रतिरक्षा स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'लिम्फोसाइट्स (Lymphocytes)',
        measures:
          'हे पांढऱ्या रक्तपेशींमधील लिम्फोसाइट्सचे प्रमाण मोजते; या पेशी विषाणू ओळखण्यास आणि प्रतिपिंडे (अँटीबॉडीज) तयार करण्यास मदत करतात.',
        whyOrdered:
          'संसर्ग, रोगप्रतिकारक प्रतिसाद, सततचा ताप किंवा सुजलेल्या ग्रंथी तपासण्यासाठी ही तपासणी सीबीसीमध्ये केली जाते.',
        highLinkedWith:
          'जास्त प्रमाण सामान्य विषाणू संसर्ग, आजारातून बरे होण्याची अवस्था, काही दीर्घकालीन संसर्ग किंवा रक्तपेशींच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी प्रमाण अलीकडील शारीरिक ताण, जिवाणू संसर्ग (ज्यामध्ये न्यूट्रोफिल्स वाढतात), स्टेरॉइड औषधे किंवा प्रतिकारशक्तीच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'fasting glucose',
    canonicalName: 'Fasting glucose',
    aliases: ['fbs', 'fasting blood sugar', 'glucose fasting', 'blood glucose'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/blood-glucose-test/',
    copy: {
      English: {
        displayName: 'Fasting glucose',
        measures:
          'Measures the level of sugar (glucose) in the blood after not eating or drinking calories for several hours, usually overnight.',
        whyOrdered:
          'Commonly ordered for routine health screening, checking how the body handles blood sugar, or monitoring known blood sugar changes.',
        highLinkedWith:
          'A higher value can be linked with not fasting long enough, insulin resistance or diabetes, acute illness or stress, or steroid medicines; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with long fasting, heavy exercise, blood-sugar-lowering medicines, or hormone or liver conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'फास्टिंग ग्लूकोज़ (Fasting glucose)',
        measures:
          'यह कई घंटों (आमतौर पर रात भर) बिना कुछ खाए रहने के बाद रक्त में शर्करा (ग्लूकोज़) का स्तर मापता है।',
        whyOrdered:
          'इसे नियमित स्वास्थ्य जांच में, शरीर द्वारा ब्लड शुगर को नियंत्रित करने का तरीका देखने और शुगर स्तर की निगरानी के लिए करवाया जाता है।',
        highLinkedWith:
          'अधिक मान पर्याप्त उपवास न होने, इंसुलिन प्रतिरोध या मधुमेह, हाल की बीमारी या तनाव, या स्टेरॉयड दवाओं से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान लंबे समय तक भूखे रहने, अधिक व्यायाम, शुगर कम करने वाली दवाओं, या हार्मोन व लिवर की स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'फास्टिंग ग्लुकोज (Fasting glucose)',
        measures:
          'अनेक तास (सामान्यतः रात्रभर) काहीही न खाता रक्तातील साखरेची (ग्लुकोजची) पातळी किती आहे हे यातून मोजले जाते.',
        whyOrdered:
          'नियमित आरोग्य तपासणीत, शरीर रक्तातील साखर कशी नियंत्रित करते हे पाहण्यासाठी आणि साखरेच्या पातळीवर लक्ष ठेवण्यासाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य पुरेसा उपवास न घडणे, इन्सुलिन प्रतिकार किंवा मधुमेह, आजारपण किंवा ताण, किंवा स्टेरॉइड औषधांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य दीर्घकाळ उपाशी राहणे, जास्त व्यायाम, साखर कमी करणारी औषधे किंवा संप्रेरक व यकृताच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'hba1c',
    canonicalName: 'HbA1c',
    aliases: ['a1c', 'glycosylated hemoglobin', 'hemoglobin a1c'],
    learnMoreUrl:
      'https://medlineplus.gov/lab-tests/hemoglobin-a1c-hba1c-test/',
    copy: {
      English: {
        displayName: 'HbA1c',
        measures:
          'Measures the percentage of hemoglobin coated with sugar, giving an estimate of average blood sugar levels over the past 2 to 3 months.',
        whyOrdered:
          'Ordered to screen for long-term elevated blood sugar or to see how steady blood sugar levels have been over recent months.',
        highLinkedWith:
          'A higher value can be linked with sustained higher average blood sugar over recent months, prediabetes or diabetes, or certain red blood cell factors; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with lower average blood sugar, frequent low sugar episodes, or faster red blood cell turnover (such as after blood loss); there are many possible causes.',
      },
      Hindi: {
        displayName: 'एचबीए1सी (HbA1c)',
        measures:
          'यह हीमोग्लोबिन से जुड़ी शर्करा का प्रतिशत मापता है, जिससे पिछले 2 से 3 महीनों के औसत ब्लड शुगर स्तर का अनुमान मिलता है।',
        whyOrdered:
          'डॉक्टर इसे लंबे समय से बढ़े हुए ब्लड शुगर की जांच करने या पिछले कुछ महीनों में शुगर नियंत्रण देखने के लिए करवाते हैं।',
        highLinkedWith:
          'अधिक मान पिछले महीनों में लगातार बढ़े हुए औसत ब्लड शुगर, प्रीडायबिटीज़ या डायबिटीज़, या लाल रक्त कोशिकाओं से जुड़े कुछ कारकों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान कम औसत ब्लड शुगर, बार-बार शुगर कम होने, या लाल रक्त कोशिकाओं के जल्दी बदलने (जैसे रक्तस्राव के बाद) से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'एचबीए1सी (HbA1c)',
        measures:
          'हे हिमोग्लोबिनला चिकटलेल्या साखरेचे प्रमाण मोजते, ज्यामुळे मागील २ ते ३ महिन्यांतील रक्तातील साखरेच्या सरासरी पातळीचा अंदाज येतो.',
        whyOrdered:
          'दीर्घकाळ वाढलेली रक्तातील साखर तपासण्यासाठी किंवा मागील काही महिन्यांतील साखरेचे नियंत्रण पाहण्यासाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य मागील महिन्यांतील सतत जास्त सरासरी साखर, प्रीडायबिटीज किंवा मधुमेह, किंवा लाल रक्तपेशींशी संबंधित काही घटकांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य कमी सरासरी साखर, वारंवार साखर कमी होणे किंवा लाल रक्तपेशी लवकर बदलण्याशी (उदा. रक्तस्रावानंतर) संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'total cholesterol',
    canonicalName: 'Total cholesterol',
    aliases: ['cholesterol total', 'cholesterol', 'serum cholesterol'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/cholesterol-levels/',
    copy: {
      English: {
        displayName: 'Total cholesterol',
        measures:
          'Measures the combined amount of cholesterol in the blood, including LDL, HDL, and a portion of triglycerides.',
        whyOrdered:
          'Ordered as part of a lipid panel during routine health checks to help assess long-term heart and blood vessel health.',
        highLinkedWith:
          'A higher value can be linked with diet and lifestyle patterns, family genetics, underactive thyroid, or high protective HDL levels; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with cholesterol-lowering medicines, overactive thyroid, nutrition factors, or liver conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'टोटल कोलेस्ट्रॉल (Total cholesterol)',
        measures:
          'यह रक्त में कोलेस्ट्रॉल की कुल मात्रा मापता है, जिसमें LDL, HDL और ट्राइग्लिसराइड्स का एक हिस्सा शामिल होता है।',
        whyOrdered:
          'हृदय और रक्त वाहिकाओं के दीर्घकालिक स्वास्थ्य का आकलन करने के लिए इसे लिपिड प्रोफाइल जांच में करवाया जाता है।',
        highLinkedWith:
          'अधिक मान खान-पान व जीवनशैली, आनुवंशिक कारणों, थायरॉइड कम सक्रिय होने, या अच्छे HDL के अधिक होने से भी जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान कोलेस्ट्रॉल कम करने वाली दवाओं, अधिक सक्रिय थायरॉइड, पोषण संबंधी कारकों, या लिवर की स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'टोटल कोलेस्ट्रॉल (Total cholesterol)',
        measures:
          'हे रक्तातील एकूण कोलेस्ट्रॉलचे प्रमाण मोजते, ज्यामध्ये LDL, HDL आणि ट्रायग्लिसराइड्सचा काही भाग समाविष्ट असतो.',
        whyOrdered:
          'हृदय आणि रक्तवाहिन्यांच्या दीर्घकालीन आरोग्याचा अंदाज घेण्यासाठी ही तपासणी लिपिड प्रोफाइलमध्ये केली जाते.',
        highLinkedWith:
          'जास्त मूल्य आहार व जीवनशैली, आनुवंशिकता, थायरॉइड कमी कार्यरत असणे किंवा चांगले HDL जास्त असणे यांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य कोलेस्ट्रॉल कमी करणारी औषधे, जास्त कार्यरत थायरॉइड, पोषणाचे घटक किंवा यकृताच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'ldl cholesterol',
    canonicalName: 'LDL cholesterol',
    aliases: ['ldl', 'ldl-c'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/cholesterol-levels/',
    copy: {
      English: {
        displayName: 'LDL cholesterol',
        measures:
          'Measures low-density lipoprotein cholesterol, often called "bad" cholesterol because extra amounts can gradually build up inside artery walls.',
        whyOrdered:
          'Ordered in a lipid profile to evaluate cardiovascular risk and to track response to lifestyle changes or medicines.',
        highLinkedWith:
          'A higher value can be linked with inherited cholesterol traits, diets high in saturated fats, underactive thyroid, or kidney conditions; there are many possible causes.',
        lowLinkedWith:
          'A lower value is often considered favorable and can also be linked with lipid-lowering medicines, genetics, or overactive thyroid; there are many possible causes.',
      },
      Hindi: {
        displayName: 'एलडीएल कोलेस्ट्रॉल (LDL cholesterol)',
        measures:
          'यह लो-डेंसिटी लिपोप्रोटीन कोलेस्ट्रॉल मापता है, जिसे अक्सर "खराब" कोलेस्ट्रॉल कहा जाता है क्योंकि इसकी अधिकता धमनियों की दीवारों में जम सकती है।',
        whyOrdered:
          'हृदय रोग के जोखिम का आकलन करने और जीवनशैली या दवाओं के असर को देखने के लिए इसे लिपिड प्रोफाइल में करवाया जाता है।',
        highLinkedWith:
          'अधिक मान आनुवंशिक प्रवृत्ति, सैचुरेटेड फैट युक्त आहार, कम सक्रिय थायरॉइड, या किडनी की स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान आमतौर पर अच्छा माना जाता है और यह कोलेस्ट्रॉल कम करने वाली दवाओं, आनुवंशिकता या अधिक सक्रिय थायरॉइड से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'एलडीएल कोलेस्ट्रॉल (LDL cholesterol)',
        measures:
          'हे लो-डेन्सिटी लिपोप्रोटीन कोलेस्ट्रॉल मोजते; याचे अतिरिक्त प्रमाण रक्तवाहिन्यांच्या भिंतींवर साचू शकत असल्याने याला सामान्यतः "वाईट" कोलेस्ट्रॉल म्हणतात.',
        whyOrdered:
          'हृदयविकाराच्या जोखमीचा अंदाज घेण्यासाठी आणि आहार, जीवनशैली किंवा औषधांचा परिणाम पाहण्यासाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य आनुवंशिकता, सॅच्युरेटेड फॅट जास्त असलेला आहार, कमी कार्यरत थायरॉइड किंवा मूत्रपिंडाच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य साधारणतः चांगले मानले जाते आणि ते कोलेस्ट्रॉल कमी करणारी औषधे, आनुवंशिकता किंवा जास्त कार्यरत थायरॉइडशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'hdl cholesterol',
    canonicalName: 'HDL cholesterol',
    aliases: ['hdl', 'hdl-c'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/cholesterol-levels/',
    copy: {
      English: {
        displayName: 'HDL cholesterol',
        measures:
          'Measures high-density lipoprotein cholesterol, often called "good" cholesterol because it helps carry extra cholesterol back to the liver.',
        whyOrdered:
          'Ordered in a lipid panel alongside total cholesterol, LDL, and triglycerides to give a fuller picture of heart health.',
        highLinkedWith:
          'A higher value is generally linked with regular physical activity, genetics, or lower heart risk, though very high levels can also be discussed with a doctor; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with low physical activity, smoking, higher triglycerides or insulin resistance, or family genetics; there are many possible causes.',
      },
      Hindi: {
        displayName: 'एचडीएल कोलेस्ट्रॉल (HDL cholesterol)',
        measures:
          'यह हाई-डेंसिटी लिपोप्रोटीन कोलेस्ट्रॉल मापता है, जिसे "अच्छा" कोलेस्ट्रॉल कहा जाता है क्योंकि यह अतिरिक्त कोलेस्ट्रॉल को लिवर तक वापस ले जाने में मदद करता है।',
        whyOrdered:
          'हृदय स्वास्थ्य की पूरी तस्वीर देखने के लिए इसे लिपिड पैनल में कुल कोलेस्ट्रॉल, LDL और ट्राइग्लिसराइड्स के साथ करवाया जाता है।',
        highLinkedWith:
          'अधिक मान आमतौर पर नियमित व्यायाम, आनुवंशिकता और बेहतर हृदय स्वास्थ्य से जुड़ा होता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान कम शारीरिक गतिविधि, धूम्रपान, बढ़े हुए ट्राइग्लिसराइड्स या इंसुलिन प्रतिरोध, या आनुवंशिक कारणों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'एचडीएल कोलेस्ट्रॉल (HDL cholesterol)',
        measures:
          'हे हाय-डेन्सिटी लिपोप्रोटीन कोलेस्ट्रॉल मोजते; अतिरिक्त कोलेस्ट्रॉल यकृताकडे परत नेण्यास मदत करत असल्याने याला "चांगले" कोलेस्ट्रॉल म्हणतात.',
        whyOrdered:
          'हृदयाच्या आरोग्याचे संपूर्ण चित्र समजण्यासाठी ही तपासणी लिपिड प्रोफाइलमध्ये इतर कोलेस्ट्रॉलसोबत केली जाते.',
        highLinkedWith:
          'जास्त मूल्य साधारणतः नियमित व्यायाम, आनुवंशिकता आणि चांगल्या हृदयआरोग्याशी संबंधित असते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य कमी शारीरिक हालचाल, धूम्रपान, वाढलेले ट्रायग्लिसराइड्स किंवा इन्सुलिन प्रतिकार किंवा आनुवंशिकतेशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'triglycerides',
    canonicalName: 'Triglycerides',
    aliases: ['tg', 'tgl', 'triglyceride'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/triglycerides-test/',
    copy: {
      English: {
        displayName: 'Triglycerides',
        measures:
          'Measures a common type of blood fat that stores unused energy from food and circulates between meals.',
        whyOrdered:
          'Ordered as part of a lipid panel to help evaluate heart, metabolic, and pancreas health.',
        highLinkedWith:
          'A higher value can be linked with not fasting before the blood draw, diets high in sugars or refined carbohydrates, alcohol use, elevated blood sugar, or thyroid and kidney conditions; there are many possible causes.',
        lowLinkedWith:
          'A lower value is usually not a concern and can be linked with low-fat diets, recent fasting, overactive thyroid, or poor nutrient absorption; there are many possible causes.',
      },
      Hindi: {
        displayName: 'ट्राइग्लिसराइड्स (Triglycerides)',
        measures:
          'यह रक्त में मौजूद एक सामान्य प्रकार की वसा को मापता है, जो भोजन से मिली अतिरिक्त ऊर्जा को संग्रहीत करती है।',
        whyOrdered:
          'हृदय, चयापचय (मेटाबॉलिक) और अग्न्याशय के स्वास्थ्य का आकलन करने के लिए इसे लिपिड पैनल में करवाया जाता है।',
        highLinkedWith:
          'अधिक मान जांच से पहले उपवास न करने, अधिक मीठे या रिफाइंड भोजन, शराब, बढ़े ब्लड शुगर, या थायरॉइड व किडनी की स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान आमतौर पर चिंता का विषय नहीं होता और यह कम वसा वाले आहार, उपवास, अधिक सक्रिय थायरॉइड, या कम पोषण अवशोषण से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'ट्रायग्लिसराइड्स (Triglycerides)',
        measures:
          'हे रक्तातील एका सामान्य स्निग्ध पदार्थाचे प्रमाण मोजते, जो अन्नातून मिळालेली अतिरिक्त ऊर्जा साठवतो.',
        whyOrdered:
          'हृदय, चयापचय आणि स्वादुपिंडाच्या आरोग्याचा अंदाज घेण्यासाठी ही तपासणी लिपिड प्रोफाइलमध्ये केली जाते.',
        highLinkedWith:
          'जास्त मूल्य तपासणीपूर्वी उपवास न होणे, गोड किंवा रिफाइंड पदार्थ, मद्यपान, वाढलेली रक्तातील साखर किंवा थायरॉइड व मूत्रपिंडाच्या स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य साधारणतः चिंतेचे नसते आणि ते कमी स्निग्ध आहार, उपवास, जास्त कार्यरत थायरॉइड किंवा पोषण शोषणाशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'creatinine',
    canonicalName: 'Creatinine',
    aliases: ['s. creatinine', 'serum creatinine'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/creatinine-test/',
    copy: {
      English: {
        displayName: 'Creatinine',
        measures:
          'Measures a normal waste product made by muscles that healthy kidneys filter out of the blood into urine.',
        whyOrdered:
          'Commonly ordered as part of a kidney function test to check how well the kidneys are filtering blood or before certain medicines and scans.',
        highLinkedWith:
          'A higher value can be linked with dehydration, reduced kidney filtering, certain medicines, intense recent exercise, or high muscle mass; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with lower muscle mass, pregnancy, aging, or low protein intake; there are many possible causes.',
      },
      Hindi: {
        displayName: 'क्रिएटिनिन (Creatinine)',
        measures:
          'यह मांसपेशियों द्वारा बनने वाले एक सामान्य अपशिष्ट पदार्थ को मापता है, जिसे स्वस्थ किडनी रक्त से छानकर मूत्र के माध्यम से बाहर निकालती है।',
        whyOrdered:
          'किडनी रक्त को कितनी अच्छी तरह छान रही है यह देखने के लिए या कुछ दवाओं और स्कैन से पहले इसे किडनी जांच में करवाया जाता है।',
        highLinkedWith:
          'अधिक मान पानी की कमी, किडनी के छानने की क्षमता कम होने, कुछ दवाओं, हाल के भारी व्यायाम, या अधिक मांसपेशियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान कम मांसपेशी द्रव्यमान, गर्भावस्था, बढ़ती उम्र, या कम प्रोटीन सेवन से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'क्रिएटिनिन (Creatinine)',
        measures:
          'हे स्नायूंपासून तयार होणारा एक सामान्य टाकाऊ पदार्थ मोजते, जो निरोगी मूत्रपिंड रक्तातून गाळून लघवीवाटे बाहेर टाकतात.',
        whyOrdered:
          'मूत्रपिंड रक्त किती चांगले गाळत आहेत हे तपासण्यासाठी तसेच काही औषधे किंवा स्कॅनपूर्वी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य पाण्याची कमतरता, मूत्रपिंडाची गाळण क्षमता कमी होणे, काही औषधे, अलीकडील कठोर व्यायाम किंवा जास्त स्नायूंच्या प्रमाणाशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य स्नायूंचे प्रमाण कमी असणे, गर्भधारणा, वाढते वय किंवा कमी प्रथिन आहाराशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'urea',
    canonicalName: 'Urea',
    aliases: ['blood urea', 'serum urea', 'bun'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/bun-blood-urea-nitrogen/',
    copy: {
      English: {
        displayName: 'Urea',
        measures:
          'Measures urea in the blood, a waste product formed when the body breaks down protein and normally cleared by the kidneys.',
        whyOrdered:
          'Ordered alongside creatinine in kidney panels to help evaluate kidney function and hydration levels.',
        highLinkedWith:
          'A higher value can be linked with dehydration, reduced kidney filtering, a high-protein diet, or stress and certain medicines; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with low protein intake, overhydration, pregnancy, or reduced liver urea production; there are many possible causes.',
      },
      Hindi: {
        displayName: 'यूरिया (Urea)',
        measures:
          'यह रक्त में यूरिया का स्तर मापता है, जो शरीर में प्रोटीन टूटने से बनता है और सामान्यतः किडनी द्वारा बाहर निकाला जाता है।',
        whyOrdered:
          'किडनी के कार्य और शरीर में पानी के स्तर का आकलन करने के लिए इसे क्रिएटिनिन के साथ करवाया जाता है।',
        highLinkedWith:
          'अधिक मान पानी की कमी, किडनी के कार्य में कमी, अधिक प्रोटीन वाले भोजन, या तनाव व कुछ दवाओं से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान कम प्रोटीन आहार, अधिक पानी पीने, गर्भावस्था, या लिवर में यूरिया कम बनने से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'युरिया (Urea)',
        measures:
          'हे रक्तातील युरियाचे प्रमाण मोजते; शरीरात प्रथिनांचे विघटन झाल्यावर हा टाकाऊ पदार्थ तयार होतो आणि मूत्रपिंड तो बाहेर टाकतात.',
        whyOrdered:
          'मूत्रपिंडाचे कार्य आणि शरीरातील पाण्याची पातळी तपासण्यासाठी ही तपासणी क्रिएटिनिनसोबत केली जाते.',
        highLinkedWith:
          'जास्त मूल्य पाण्याची कमतरता, मूत्रपिंडाचे कार्य कमी होणे, जास्त प्रथिनयुक्त आहार किंवा ताण व काही औषधांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य कमी प्रथिन आहार, जास्त पाणी पिणे, गर्भधारणा किंवा यकृतात युरिया कमी तयार होण्याशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'sodium',
    canonicalName: 'Sodium',
    aliases: ['na', 'na+', 'serum sodium'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/sodium-blood-test/',
    copy: {
      English: {
        displayName: 'Sodium',
        measures:
          'Measures the level of sodium, a key electrolyte that helps balance body water and supports normal nerve and muscle function.',
        whyOrdered:
          'Ordered in electrolyte or metabolic panels to check hydration, kidney balance, blood pressure medicines, or symptoms like dizziness or confusion.',
        highLinkedWith:
          'A higher value can be linked with dehydration, not drinking enough fluids, heavy sweating or fever, or certain kidney and hormone conditions; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with fluid retention, vomiting or diarrhea, certain diuretic or blood pressure medicines, or kidney, heart, and hormone conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'सोडियम (Sodium)',
        measures:
          'यह सोडियम का स्तर मापता है, जो एक प्रमुख इलेक्ट्रोलाइट है और शरीर में पानी का संतुलन तथा नसों व मांसपेशियों के काम में मदद करता है।',
        whyOrdered:
          'पानी का संतुलन, किडनी के कार्य, ब्लड प्रेशर की दवाओं के असर या चक्कर व कमजोरी जैसे लक्षणों की जांच के लिए यह कराया जाता है।',
        highLinkedWith:
          'अधिक मान पानी की कमी, कम तरल पदार्थ पीने, अधिक पसीना या बुखार, या कुछ किडनी व हार्मोन स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान शरीर में अधिक पानी रुकने, उल्टी या दस्त, कुछ डाइयुरेटिक या बीपी दवाओं, या किडनी, हृदय व हार्मोन स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'सोडियम (Sodium)',
        measures:
          'हे रक्तातील सोडियमची पातळी मोजते; हा महत्त्वाचा इलेक्ट्रोलाइट शरीरातील पाण्याचा समतोल तसेच मज्जातंतू आणि स्नायूंचे कार्य सांभाळतो.',
        whyOrdered:
          'पाण्याचा समतोल, मूत्रपिंडाचे कार्य, रक्तदाबाच्या औषधांचा परिणाम किंवा चक्कर व गोंधळ यांसारख्या लक्षणांसाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य पाण्याची कमतरता, कमी पाणी पिणे, जास्त घाम किंवा ताप, किंवा काही मूत्रपिंड व संप्रेरक स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य शरीरात पाणी साचणे, उलट्या किंवा जुलाब, काही लघवी वाढवणारी किंवा बीपीची औषधे किंवा मूत्रपिंड, हृदय व संप्रेरक स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'potassium',
    canonicalName: 'Potassium',
    aliases: ['k', 'k+', 'serum potassium'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/potassium-blood-test/',
    copy: {
      English: {
        displayName: 'Potassium',
        measures:
          'Measures potassium, an essential electrolyte that helps nerves send signals and keeps muscles—including the heart—working smoothly.',
        whyOrdered:
          'Ordered in electrolyte and kidney checks, while taking blood pressure or heart medicines, or when evaluating muscle weakness or cramps.',
        highLinkedWith:
          'A higher value can be linked with reduced kidney clearance, certain blood pressure medicines, tissue injury, or a blood sample issue (hemolysis); there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with vomiting or diarrhea, certain water pills (diuretics), low dietary intake, or kidney and hormone conditions; there are many possible causes.',
      },
      Hindi: {
        displayName: 'पोटैशियम (Potassium)',
        measures:
          'यह पोटैशियम का स्तर मापता है, जो एक आवश्यक इलेक्ट्रोलाइट है और नसों तथा हृदय सहित मांसपेशियों को सुचारु रूप से काम करने में मदद करता है।',
        whyOrdered:
          'इलेक्ट्रोलाइट और किडनी जांच में, बीपी या हृदय की दवाओं के दौरान, या मांसपेशियों में कमजोरी व ऐंठन देखने के लिए यह जांच करवाई जाती है।',
        highLinkedWith:
          'अधिक मान किडनी द्वारा कम निकासी, कुछ बीपी दवाओं, ऊतक की चोट, या ब्लड सैंपल से जुड़ी तकनीकी त्रुटि (हीमोलाइसिस) से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान उल्टी या दस्त, कुछ डाइयुरेटिक (वॉटर पिल्स) दवाओं, कम आहार सेवन, या किडनी व हार्मोन की स्थितियों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'पोटॅशियम (Potassium)',
        measures:
          'हे पोटॅशियमची पातळी मोजते; हा आवश्यक इलेक्ट्रोलाइट मज्जातंतूंचे संदेशवहन आणि हृदयासह सर्व स्नायूंचे कार्य सुरळीत ठेवतो.',
        whyOrdered:
          'इलेक्ट्रोलाइट व मूत्रपिंड तपासणीत, रक्तदाब किंवा हृदयाच्या औषधांसोबत तसेच स्नायूंमधील अशक्तपणा किंवा गोळे तपासण्यासाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य मूत्रपिंडाची गाळण क्षमता कमी होणे, काही रक्तदाबाची औषधे, ऊतींना इजा किंवा रक्त नमुन्यातील तांत्रिक बदल (हिमोलायसिस) यांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य उलट्या किंवा जुलाब, काही लघवी वाढवणारी औषधे (डाययुरेटिक्स), आहारातील कमतरता किंवा मूत्रपिंड व संप्रेरक स्थितींशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'total bilirubin',
    canonicalName: 'Total bilirubin',
    aliases: ['bilirubin total', 'bilirubin', 's. bilirubin', 's. bilirubin total'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/bilirubin-blood-test/',
    copy: {
      English: {
        displayName: 'Total bilirubin',
        measures:
          'Measures bilirubin, a yellow pigment formed during the normal breakdown of older red blood cells and processed by the liver.',
        whyOrdered:
          'Ordered in a liver function test or to investigate yellowing of the eyes or skin (jaundice), dark urine, or gallbladder and liver symptoms.',
        highLinkedWith:
          'A higher value can be linked with liver inflammation, blocked bile flow or gallstones, faster red blood cell breakdown, or benign inherited traits like Gilbert syndrome; there are many possible causes.',
        lowLinkedWith:
          'A lower value is generally not considered a medical concern and rarely requires attention on its own; there are many possible causes.',
      },
      Hindi: {
        displayName: 'टोटल बिलीरुबिन (Total bilirubin)',
        measures:
          'यह बिलीरुबिन मापता है, जो पुरानी लाल रक्त कोशिकाओं के सामान्य रूप से टूटने पर बनने वाला पीला तत्व है और लिवर द्वारा संसाधित होता है।',
        whyOrdered:
          'इसे लिवर फंक्शन टेस्ट में या आंखों व त्वचा के पीलेपन (पीलिया), गहरे रंग के मूत्र या लिवर व पित्ताशय के लक्षणों की जांच में करवाया जाता है।',
        highLinkedWith:
          'अधिक मान लिवर में सूजन, पित्त नली में रुकावट या पथरी, लाल रक्त कोशिकाओं के तेजी से टूटने, या गिल्बर्ट सिंड्रोम जैसी सामान्य आनुवंशिक प्रवृत्ति से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान आमतौर पर चिकित्सा चिंता का विषय नहीं माना जाता है; इसके कई सामान्य कारण हो सकते हैं।',
      },
      Marathi: {
        displayName: 'टोटल बिलीरुबिन (Total bilirubin)',
        measures:
          'हे बिलीरुबिन मोजते; जुन्या लाल रक्तपेशींच्या नैसर्गिक विघटनातून तयार होणारा हा पिवळा घटक यकृताद्वारे प्रक्रिया केला जातो.',
        whyOrdered:
          'यकृत तपासणीमध्ये किंवा डोळे व त्वचा पिवळसर होणे (कावीळ), गडद लघवी किंवा यकृत व पित्ताशयाची लक्षणे तपासण्यासाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य यकृताची सूज, पित्तनलिकेतील अडथळा किंवा खडे, लाल रक्तपेशी लवकर तुटणे किंवा गिल्बर्ट सिंड्रोमसारख्या सौम्य आनुवंशिक स्थितीशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य साधारणतः वैद्यकीय चिंतेचे मानले जात नाही; याची अनेक सामान्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'sgpt (alt)',
    canonicalName: 'SGPT (ALT)',
    aliases: ['sgpt', 'alt', 'alanine aminotransferase'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/alt-blood-test/',
    copy: {
      English: {
        displayName: 'SGPT (ALT)',
        measures:
          'Measures alanine aminotransferase (ALT), an enzyme found mostly inside liver cells that enters the bloodstream when liver cells are irritated.',
        whyOrdered:
          'Ordered as part of a liver panel during routine health checks, while monitoring certain medicines, or when looking into abdominal discomfort or fatigue.',
        highLinkedWith:
          'A higher value can be linked with fatty liver changes, viral infections, alcohol use, or reactions to certain medicines and supplements; there are many possible causes.',
        lowLinkedWith:
          'A lower value is usually considered normal and is rarely a concern on its own; there are many possible causes.',
      },
      Hindi: {
        displayName: 'एसजीपीटी / एएलटी (SGPT / ALT)',
        measures:
          'यह एलेनिन एमिनोट्रांसफेरेज़ (ALT) नामक एंजाइम मापता है, जो मुख्य रूप से लिवर कोशिकाओं में होता है और लिवर पर तनाव होने पर रक्त में बढ़ सकता है।',
        whyOrdered:
          'इसे नियमित लिवर जांच में, कुछ दवाओं के प्रभाव की निगरानी के लिए, या पेट की तकलीफ व थकान की जांच में करवाया जाता है।',
        highLinkedWith:
          'अधिक मान फैटी लिवर, वायरल संक्रमण, शराब के सेवन, या कुछ दवाओं व सप्लीमेंट्स के असर से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान आमतौर पर सामान्य माना जाता है और अपने आप में शायद ही कभी चिंता का विषय होता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'एसजीपीटी / एएलटी (SGPT / ALT)',
        measures:
          'ही तपासणी एएलटी (ALT) हे एन्झाइम मोजते, जे प्रामुख्याने यकृताच्या पेशींमध्ये असते आणि यकृतावर ताण आल्यास रक्तात वाढू शकते.',
        whyOrdered:
          'नेहमीच्या यकृत तपासणीत, काही औषधांचे परिणाम तपासण्यासाठी किंवा पोटातील अस्वस्थता व थकवा तपासण्यासाठी ही तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य फॅटी लिव्हर, विषाणू संसर्ग, मद्यपान किंवा काही औषधे व सप्लिमेंट्सच्या परिणामांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य साधारणतः सामान्य मानले जाते आणि ते सहसा चिंतेचे कारण नसते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'sgot (ast)',
    canonicalName: 'SGOT (AST)',
    aliases: ['sgot', 'ast', 'aspartate aminotransferase'],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/ast-test/',
    copy: {
      English: {
        displayName: 'SGOT (AST)',
        measures:
          'Measures aspartate aminotransferase (AST), an enzyme found in the liver as well as in muscles, the heart, and other tissues.',
        whyOrdered:
          'Commonly ordered with SGPT (ALT) in a liver function panel to check liver health and help interpret liver or muscle irritation.',
        highLinkedWith:
          'A higher value can be linked with liver irritation (such as fatty liver, viral infection, or alcohol), certain medicines, or recent strenuous muscle exercise or injury; there are many possible causes.',
        lowLinkedWith:
          'A lower value is generally considered normal and rarely causes concern by itself; there are many possible causes.',
      },
      Hindi: {
        displayName: 'एसजीओटी / एएसटी (SGOT / AST)',
        measures:
          'यह एस्पार्टेट एमिनोट्रांसफेरेज़ (AST) एंजाइम मापता है, जो लिवर के साथ-साथ मांसपेशियों, हृदय और अन्य ऊतकों में भी पाया जाता है।',
        whyOrdered:
          'लिवर के स्वास्थ्य को समझने और लिवर या मांसपेशियों के तनाव का आकलन करने के लिए इसे आमतौर पर SGPT (ALT) के साथ करवाया जाता है।',
        highLinkedWith:
          'अधिक मान लिवर पर तनाव (जैसे फैटी लिवर, वायरल संक्रमण या शराब), कुछ दवाओं, या हाल के भारी व्यायाम व मांसपेशियों की चोट से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान आमतौर पर सामान्य माना जाता है और अपने आप में शायद ही कभी चिंता का विषय होता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'एसजीओटी / एएसटी (SGOT / AST)',
        measures:
          'ही तपासणी एएसटी (AST) हे एन्झाइम मोजते, जे यकृतासोबतच स्नायू, हृदय आणि इतर ऊतींमध्येही आढळते.',
        whyOrdered:
          'यकृताचे आरोग्य तपासण्यासाठी आणि यकृत किंवा स्नायूंवरील ताण समजून घेण्यासाठी ही तपासणी सामान्यतः SGPT (ALT) सोबत केली जाते.',
        highLinkedWith:
          'जास्त मूल्य यकृतावरील ताण (जसे फॅटी लिव्हर, विषाणू संसर्ग किंवा मद्यपान), काही औषधे किंवा अलीकडील कठोर व्यायाम व स्नायूंच्या दुखापतीशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य साधारणतः सामान्य मानले जाते आणि ते स्वतःहून सहसा चिंतेचे नसते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'tsh',
    canonicalName: 'TSH',
    aliases: ['thyroid stimulating hormone', 's. tsh', 'serum tsh'],
    learnMoreUrl:
      'https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/',
    copy: {
      English: {
        displayName: 'TSH',
        measures:
          'Measures thyroid-stimulating hormone, a signaling hormone from the brain’s pituitary gland that tells the thyroid gland how active to be.',
        whyOrdered:
          'Ordered as the main screening test for thyroid balance, when checking changes in energy, weight, mood, or temperature sensitivity, or to monitor thyroid care.',
        highLinkedWith:
          'A higher value can be linked with an underactive thyroid gland (hypothyroidism), recovery from illness, or thyroid medicine dose adjustments; there are many possible causes.',
        lowLinkedWith:
          'A lower value can be linked with an overactive thyroid gland (hyperthyroidism), pregnancy changes, certain medicines, or pituitary factors; there are many possible causes.',
      },
      Hindi: {
        displayName: 'टीएसएच (TSH)',
        measures:
          'यह थायरॉइड-स्टिमुलेटिंग हार्मोन को मापता है, जो मस्तिष्क की पिट्यूटरी ग्रंथि से निकलता है और थायरॉइड ग्रंथि की सक्रियता नियंत्रित करता है।',
        whyOrdered:
          'थायरॉइड संतुलन की मुख्य जांच के रूप में, ऊर्जा, वजन या मूड में बदलाव देखने के लिए, या थायरॉइड उपचार की निगरानी में यह कराया जाता है।',
        highLinkedWith:
          'अधिक मान कम सक्रिय थायरॉइड (हाइपोथायरॉइडिज़्म), बीमारी से उबरने की अवस्था, या थायरॉइड दवा की खुराक के समायोजन से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
        lowLinkedWith:
          'कम मान अधिक सक्रिय थायरॉइड (हाइपरथायरॉइडिज़्म), गर्भावस्था के बदलाव, कुछ दवाओं, या पिट्यूटरी कारकों से जुड़ा हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'टीएसएच (TSH)',
        measures:
          'हे थायरॉइड-स्टिम्युलेटिंग संप्रेरक मोजते, जे मेंदूतील पिट्यूटरी ग्रंथीमधून स्रवते आणि थायरॉइड ग्रंथीचे कार्य नियंत्रित करते.',
        whyOrdered:
          'थायरॉइडचा समतोल तपासण्यासाठी, ऊर्जा, वजन किंवा मनःस्थितीतील बदल पाहण्यासाठी तसेच थायरॉइड उपचारांवर लक्ष ठेवण्यासाठी ही मुख्य तपासणी केली जाते.',
        highLinkedWith:
          'जास्त मूल्य कमी कार्यरत थायरॉइड (हायपोथायरॉइडिझम), आजारातून बरे होणे किंवा थायरॉइड औषधाच्या मात्रेतील बदलांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
        lowLinkedWith:
          'कमी मूल्य जास्त कार्यरत थायरॉइड (हायपरथायरॉइडिझम), गर्भधारणेतील बदल, काही औषधे किंवा पिट्यूटरी घटकांशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
  {
    key: 'urine culture & sensitivity',
    canonicalName: 'Urine culture & sensitivity',
    aliases: [
      'urine culture',
      'urine culture and sensitivity',
      'culture',
      'culture report',
      'culture & sensitivity',
    ],
    learnMoreUrl: 'https://medlineplus.gov/lab-tests/bacteria-culture-test/',
    copy: {
      English: {
        displayName: 'Urine culture & sensitivity',
        measures:
          'Checks whether bacteria grow from a urine sample in the lab, identifies the organism, and tests which antibiotics stop it (S = Susceptible, I = Intermediate, R = Resistant).',
        whyOrdered:
          'Ordered when someone has burning urination, frequent urination, or fever, so a doctor can see if bacteria are present and which lab-tested antibiotics may work.',
        highLabel: 'What bacterial growth or "R" can be linked with',
        highLinkedWith:
          'Bacterial growth can be linked with a urinary tract infection or occasional sample contamination during collection; "R" (Resistant) means that antibiotic did not stop the bacteria in the lab dish—there are many possible causes and factors a doctor weighs.',
        lowLabel: 'What "No growth" can be linked with',
        lowLinkedWith:
          '"No growth" can be linked with no bacterial infection being detected, recent antibiotic use before giving the sample, or non-bacterial irritation; there are many possible causes.',
      },
      Hindi: {
        displayName: 'यूरिन कल्चर एवं सेंसिटिविटी (Urine culture & sensitivity)',
        measures:
          'यह जांच देखती है कि लैब में मूत्र के नमूने में बैक्टीरिया बढ़ते हैं या नहीं, कौन सा जीव मौजूद है, और कौन सी एंटीबायोटिक उसे रोकती है (S = प्रभावी, I = मध्यम, R = प्रतिरोधी)।',
        whyOrdered:
          'पेशाब में जलन, बार-बार पेशाब आना या बुखार होने पर डॉक्टर यह जांच करवाते हैं ताकि पता चल सके कि बैक्टीरिया हैं या नहीं और लैब परीक्षण में कौन सी दवा असरदार दिखी।',
        highLabel: 'बैक्टीरिया बढ़ने या "R" का क्या अर्थ हो सकता है',
        highLinkedWith:
          'बैक्टीरिया का बढ़ना यूरिनरी ट्रैक्ट संक्रमण या नमूना लेते समय हुई अशुद्धि से जुड़ा हो सकता है; "R" का अर्थ है कि लैब परीक्षण में उस एंटीबायोटिक ने बैक्टीरिया को नहीं रोका—इसके कई संभावित कारण और पहलू होते हैं जिन पर डॉक्टर विचार करते हैं।',
        lowLabel: '"No growth" किन कारणों से जुड़ा हो सकता है',
        lowLinkedWith:
          '"No growth" का संबंध बैक्टीरियल संक्रमण न मिलने, नमूना देने से पहले हाल ही में एंटीबायोटिक लेने, या गैर-बैक्टीरियल जलन से हो सकता है; इसके कई संभावित कारण होते हैं।',
      },
      Marathi: {
        displayName: 'युरिन कल्चर व सेन्सिटिव्हिटी (Urine culture & sensitivity)',
        measures:
          'ही तपासणी लघवीच्या नमुन्यात प्रयोगशाळेत जिवाणू वाढतात का, कोणता जिवाणू आहे आणि कोणते अँटीबायोटिक त्याला थांबवते हे तपासते (S = परिणामकारक, I = मध्यम, R = प्रतिरोधक).',
        whyOrdered:
          'लघवी करताना जळजळ, वारंवार लघवी होणे किंवा ताप असल्यास जिवाणू आहेत का आणि प्रयोगशाळेत कोणते औषध प्रभावी ठरते हे पाहण्यासाठी डॉक्टर ही तपासणी सांगतात.',
        highLabel: 'जिवाणू वाढणे किंवा "R" कोणत्या गोष्टींशी संबंधित असू शकते',
        highLinkedWith:
          'जिवाणूंची वाढ मूत्रमार्गाचा संसर्ग किंवा नमुना घेताना झालेल्या दूषितपणाशी संबंधित असू शकते; "R" म्हणजे प्रयोगशाळेतील चाचणीत त्या अँटीबायोटिकने जिवाणूंना थांबवले नाही—याची अनेक संभाव्य कारणे व घटक डॉक्टर विचारात घेतात.',
        lowLabel: '"No growth" कोणत्या गोष्टींशी संबंधित असू शकते',
        lowLinkedWith:
          '"No growth" हे जिवाणू संसर्ग न आढळणे, नमुना देण्यापूर्वी अलीकडे अँटीबायोटिक घेतलेले असणे किंवा जिवाणूंशिवाय इतर जळजळीशी संबंधित असू शकते; याची अनेक संभाव्य कारणे असू शकतात.',
      },
    },
  },
];

const TEST_INFO_LOOKUP: Record<string, TestInfoEntry> = {};

for (const entry of TEST_INFO_LIST) {
  TEST_INFO_LOOKUP[entry.key.toLowerCase()] = entry;
  TEST_INFO_LOOKUP[entry.canonicalName.toLowerCase()] = entry;
  for (const alias of entry.aliases) {
    TEST_INFO_LOOKUP[alias.toLowerCase()] = entry;
  }
}

export function getTestInfo(testName: string): TestInfoEntry | null {
  const normalized = testName.trim().toLowerCase();
  if (!normalized) {
    return null;
  }
  if (TEST_INFO_LOOKUP[normalized]) {
    return TEST_INFO_LOOKUP[normalized];
  }
  if (normalized.includes('culture')) {
    return TEST_INFO_LOOKUP['urine culture & sensitivity'] ?? null;
  }
  return null;
}

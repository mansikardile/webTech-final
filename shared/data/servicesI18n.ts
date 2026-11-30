import { SiteLang } from '../LanguageContext';
import { ServiceCategory } from '../types';

export const CATEGORY_LABELS_I18N: Record<SiteLang, Record<ServiceCategory, string>> = {
  en: {
    all: 'All Legal Services',
    'property-law': 'Property Law & Due Diligence',
    'legal-drafting': 'Drafting & Documentation',
    'registration-tenancy': 'Rent Agreements & Registration',
    'civil-family': 'Civil & Family Matters',
    'consultation-advisory': 'Consultation & Advisory',
  },
  hi: {
    all: 'सभी कानूनी सेवाएँ',
    'property-law': 'संपत्ति कानून व जांच',
    'legal-drafting': 'ड्राफ्टिंग व दस्तावेज़ीकरण',
    'registration-tenancy': 'रेंट एग्रीमेंट व पंजीकरण',
    'civil-family': 'सिविल व पारिवारिक मामले',
    'consultation-advisory': 'परामर्श व सलाह',
  },
  mr: {
    all: 'सर्व कायदेशीर सेवा',
    'property-law': 'मालमत्ता कायदा व तपासणी',
    'legal-drafting': 'मसुदा लेखन व दस्तऐवज',
    'registration-tenancy': 'भाडेकरार व नोंदणी',
    'civil-family': 'दिवाणी व कौटुंबिक प्रकरणे',
    'consultation-advisory': 'सल्लामसलत व मार्गदर्शन',
  },
};

export const SERVICE_TEXT_I18N: Record<
  'hi' | 'mr',
  Record<string, { title: string; shortDescription: string }>
> = {
  hi: {
    'property-consultation-due-diligence': {
      title: 'संपत्ति विधिक परामर्श एवं ड्यू डिलिजेंस',
      shortDescription: 'खरीद या पट्टे से पहले रियल एस्टेट लेनदेन, स्थानीय भूमि नियमों और कानूनी जोखिमों की विस्तृत जांच।',
    },
    'property-title-verification': {
      title: 'संपत्ति टाइटल सत्यापन (Title Verification)',
      shortDescription: 'महाराष्ट्र में संपत्ति के स्वामित्व की निरंतरता, उत्तराधिकारियों, भार व स्पष्ट मार्केटबल टाइटल की गहन जांच।',
    },
    'title-search-reports': {
      title: 'टाइटल सर्च रिपोर्ट (30-वर्षीय जांच)',
      shortDescription: 'बैंकों, खरीदारों और डेवलपर्स के लिए आवश्यक औपचारिक लिखित विधिक टाइटल राय एवं सर्च रिपोर्ट।',
    },
    'legal-drafting-assistance': {
      title: 'विशेष विधिक दस्तावेज़ ड्राफ्टिंग एवं जांच',
      shortDescription: 'भविष्य के विवादों से बचने के लिए मुवक्किल की शर्तों के अनुरूप सटीक कानूनी दस्तावेज़ तैयार करना।',
    },
    'sale-deeds': {
      title: 'सेल डीड (विक्रय पत्र) ड्राफ्टिंग व पंजीकरण',
      shortDescription: 'फ्लैट, प्लॉट या वाणिज्यिक संपत्ति के विक्रय पत्र की ड्राफ्टिंग और सब-रजिस्ट्रार कार्यालय में पंजीकरण।',
    },
    'transfer-deeds': {
      title: 'ट्रांसफर डीड, गिफ्ट डीड व रिलीज़ डीड',
      shortDescription: 'परिवार या सह-स्वामियों के बीच संपत्ति हस्तांतरण हेतु गिफ्ट डीड, रिलीज़ डीड और कन्वेयंस डीड।',
    },
    'agreements-for-sale': {
      title: 'एग्रीमेंट फॉर सेल (विक्रय करार)',
      shortDescription: 'भुगतान शर्तों, समय-सीमा और सुरक्षा धाराओं के साथ पंजीकृत विक्रय करार का निर्माण।',
    },
    'power-of-attorney': {
      title: 'पावर ऑफ अटॉर्नी (मुख्तारनामा)',
      shortDescription: 'संपत्ति प्रबंधन, बिक्री या न्यायालयीन प्रतिनिधित्व के लिए जनरल एवं स्पेशल पावर ऑफ अटॉर्नी।',
    },
    'lease-deeds': {
      title: 'लीज़ डीड (पट्टा विलेख)',
      shortDescription: 'वाणिज्यिक व आवासीय दीर्घकालिक पट्टों के लिए विस्तृत लीज़ डीड ड्राफ्टिंग व पंजीकरण।',
    },
    wills: {
      title: 'वसीयत (Will) ड्राफ्टिंग व पंजीकरण',
      shortDescription: 'परिवार में संपत्ति के सुचारू उत्तराधिकार हेतु स्पष्ट एवं वैधानिक वसीयत तैयार करना।',
    },
    'partnership-agreements': {
      title: 'पार्टनरशिप डीड व व्यावसायिक अनुबंध',
      shortDescription: 'साझेदारी फर्म के लिए पार्टनरशिप डीड, MoU और व्यावसायिक सेवा अनुबंधों की ड्राफ्टिंग।',
    },
    'affidavits-undertakings': {
      title: 'शपथपत्र (Affidavits) व अंडरटेकिंग्स',
      shortDescription: 'नाम परिवर्तन, वारिस प्रमाणन, NOC और सरकारी प्रक्रियाओं हेतु नोटराइज्ड शपथपत्र।',
    },
    'online-rent-agreements': {
      title: 'ऑनलाइन रजिस्टर्ड रेंट एग्रीमेंट (E-Registration)',
      shortDescription: 'पुणे में बायोमेट्रिक आधार सत्यापन के साथ सरकारी ऑनलाइन लीव एंड लाइसेंस पंजीकरण।',
    },
    'registered-rent-agreements': {
      title: 'सब-रजिस्ट्रार कार्यालय में रेंट एग्रीमेंट',
      shortDescription: 'दीर्घकालिक आवासीय एवं वाणिज्यिक किराया करारों का प्रत्यक्ष सब-रजिस्ट्रार पंजीकरण।',
    },
    'notices-of-intimation': {
      title: 'नोटिस ऑफ इंटिमेशन (बैंक मॉर्टगेज सूचना)',
      shortDescription: 'होम लोन मॉर्टगेज के लिए सब-रजिस्ट्रार कार्यालय में ऑनलाइन नोटिस ऑफ इंटिमेशन दाखिल करना।',
    },
    'civil-court-matters': {
      title: 'सिविल कोर्ट मामले एवं कानूनी नोटिस',
      shortDescription: 'संपत्ति विवाद, वसूली, निषेधाज्ञा (Injunction) और कानूनी नोटिस ड्राफ्टिंग व पैरवी।',
    },
    'family-court-matters': {
      title: 'फैमिली कोर्ट व वैवाहिक मामले',
      shortDescription: 'पारिवारिक विवाद, भरण-पोषण, कस्टडी और आपसी सहमति से तलाक मामलों में संवेदनशील सलाह।',
    },
    'succession-certificates': {
      title: 'उत्तराधिकार प्रमाणपत्र व वारिस प्रमाणपत्र',
      shortDescription: 'दिवंगत परिजनों की संपत्ति व बैंक खातों के हस्तांतरण हेतु लीगल हेयरशिप व सक्सेशन सर्टिफिकेट।',
    },
    'marriage-registration-certificates': {
      title: 'विवाह पंजीकरण एवं प्रमाणपत्र सहायता',
      shortDescription: 'पुणे में हिंदू विवाह अधिनियम व विशेष विवाह अधिनियम के तहत विवाह पंजीकरण प्रक्रिया।',
    },
    'legal-documentation-review': {
      title: 'कानूनी दस्तावेज़ व अनुबंध समीक्षा',
      shortDescription: 'हस्ताक्षर करने से पहले किसी भी करार, नोटिस या बिल्डर एग्रीमेंट की बारीकी से जांच।',
    },
    'general-legal-consultation': {
      title: 'सामान्य विधिक परामर्श',
      shortDescription: 'नागरिक, संपत्ति या पारिवारिक कानूनी सवालों पर प्रत्यक्ष व स्पष्ट विधिक मार्गदर्शन।',
    },
    'advisory-services': {
      title: 'हाउसिंग सोसाइटी व नियमित विधिक सलाह',
      shortDescription: 'को-ऑपरेटिव हाउसिंग सोसाइटी, कन्वेयंस और छोटे व्यवसायों के लिए निरंतर कानूनी सलाह।',
    },
  },
  mr: {
    'property-consultation-due-diligence': {
      title: 'मालमत्ता कायदेशीर सल्ला व ड्यू डिलिजन्स',
      shortDescription: 'खरेदी किंवा भाडेकरारापूर्वी स्थावर मालमत्ता व्यवहार, स्थानिक जमीन कायदे व जोखमींची सखोल तपासणी.',
    },
    'property-title-verification': {
      title: 'मालमत्ता टायटल पडताळणी (Title Verification)',
      shortDescription: 'महाराष्ट्रात मालमत्तेच्या मालकीची साखळी, वारसदार, बोजा व स्पष्ट मार्केटबल टायटलची सखोल तपासणी.',
    },
    'title-search-reports': {
      title: 'टायटल सर्च रिपोर्ट (३०-वर्षांचा तपासणी अहवाल)',
      shortDescription: 'बँका, खरेदीदार आणि विकासकांसाठी आवश्यक अधिकृत लिखित कायदेशीर टायटल अभिप्राय व सर्च रिपोर्ट.',
    },
    'legal-drafting-assistance': {
      title: 'विशेष कायदेशीर दस्तऐवज मसुदा व तपासणी',
      shortDescription: 'भविष्यातील वाद टाळण्यासाठी पक्षकारांच्या अटींनुसार अचूक कायदेशीर दस्तऐवज तयार करणे.',
    },
    'sale-deeds': {
      title: 'सेल डीड (खरेदीखत) मसुदा व नोंदणी',
      shortDescription: 'फ्लॅट, प्लॉट किंवा व्यावसायिक मालमत्तेचे खरेदीखत तयार करणे व दुय्यम निबंधक कार्यालयात नोंदणी.',
    },
    'transfer-deeds': {
      title: 'ट्रान्सफर डीड, गिफ्ट डीड व रिलीझ डीड',
      shortDescription: 'कुटुंबातील किंवा सह-मालकांमधील मालमत्ता हस्तांतरणासाठी बक्षीसपत्र, हक्कसोडपत्र व कन्व्हेयन्स डीड.',
    },
    'agreements-for-sale': {
      title: 'अ‍ॅग्रीमेंट फॉर सेल (साठेखत / विक्री करार)',
      shortDescription: 'पेमेंट अटी, मुदत आणि कायदेशीर संरक्षण कलमांसह नोंदणीकृत विक्री करार तयार करणे.',
    },
    'power-of-attorney': {
      title: 'पॉवर ऑफ अ‍ॅटर्नी (कुलमुखत्यारपत्र)',
      shortDescription: 'मालमत्ता व्यवस्थापन, विक्री किंवा न्यायालयीन कामकाजासाठी जनरल व स्पेशल कुलमुखत्यारपत्र.',
    },
    'lease-deeds': {
      title: 'लीज डीड (दीर्घकालीन भाडेपट्टा दस्त)',
      shortDescription: 'व्यावसायिक व निवासी दीर्घकालीन भाडेपट्ट्यासाठी सविस्तर लीज डीड मसुदा व नोंदणी.',
    },
    wills: {
      title: 'मृत्युपत्र (Will) मसुदा व नोंदणी',
      shortDescription: 'कुटुंबातील मालमत्तेच्या सुरळीत वाटपासाठी स्पष्ट व कायदेशीरदृष्ट्या वैध मृत्युपत्र तयार करणे.',
    },
    'partnership-agreements': {
      title: 'पार्टनरशिप डीड व व्यावसायिक करार',
      shortDescription: 'भागीदारी संस्थेसाठी पार्टनरशिप डीड, MoU आणि व्यावसायिक सेवा करारांचा मसुदा.',
    },
    'affidavits-undertakings': {
      title: 'प्रतिज्ञापत्र (Affidavits) व हमीपत्र',
      shortDescription: 'नाव बदल, वारस नोंद, NOC आणि शासकीय प्रक्रियेसाठी नोटराइज्ड प्रतिज्ञापत्रे.',
    },
    'online-rent-agreements': {
      title: 'ऑनलाइन नोंदणीकृत भाडेकरार (E-Registration)',
      shortDescription: 'पुण्यात बायोमेट्रिक आधार पडताळणीसह शासकीय ऑनलाइन लिव्ह अँड लायसन्स नोंदणी.',
    },
    'registered-rent-agreements': {
      title: 'दुय्यम निबंधक कार्यालयात भाडेकरार नोंदणी',
      shortDescription: 'दीर्घकालीन निवासी व व्यावसायिक भाडेकरारांची प्रत्यक्ष दुय्यम निबंधक कार्यालयात नोंदणी.',
    },
    'notices-of-intimation': {
      title: 'नोटीस ऑफ इंटिमेशन (बँक गहाणखत सूचना)',
      shortDescription: 'गृहकर्ज मॉर्टगेजसाठी दुय्यम निबंधक कार्यालयात ऑनलाइन नोटीस ऑफ इंटिमेशन दाखल करणे.',
    },
    'civil-court-matters': {
      title: 'दिवाणी न्यायालय प्रकरणे व कायदेशीर नोटीस',
      shortDescription: 'मालमत्ता वाद, वसुली, मनाई हुकूम (Injunction) आणि कायदेशीर नोटीस मसुदा व मार्गदर्शन.',
    },
    'family-court-matters': {
      title: 'कौटुंबिक न्यायालय व वैवाहिक प्रकरणे',
      shortDescription: 'कौटुंबिक वाद, पोटगी, ताबा आणि परस्पर संमतीने घटस्फोट प्रकरणांत संवेदनशील मार्गदर्शन.',
    },
    'succession-certificates': {
      title: 'वारस प्रमाणपत्र व उत्तराधिकार प्रमाणपत्र',
      shortDescription: 'दिवंगत व्यक्तीच्या मालमत्ता व बँक खात्यांच्या हस्तांतरणासाठी वारस प्रमाणपत्र प्रक्रिया.',
    },
    'marriage-registration-certificates': {
      title: 'विवाह नोंदणी व प्रमाणपत्र सहाय्य',
      shortDescription: 'पुण्यात हिंदू विवाह कायदा व विशेष विवाह कायद्यांतर्गत विवाह नोंदणी प्रक्रिया.',
    },
    'legal-documentation-review': {
      title: 'कायदेशीर दस्तऐवज व करार तपासणी',
      shortDescription: 'स्वाक्षरी करण्यापूर्वी कोणताही करार, नोटीस किंवा बिल्डर अ‍ॅग्रीमेंटची काटेकोर तपासणी.',
    },
    'general-legal-consultation': {
      title: 'सामान्य कायदेशीर सल्लामसलत',
      shortDescription: 'नागरी, मालमत्ता किंवा कौटुंबिक कायदेशीर प्रश्नांवर थेट व स्पष्ट मार्गदर्शन.',
    },
    'advisory-services': {
      title: 'हाऊसिंग सोसायटी व नियमित कायदेशीर सल्ला',
      shortDescription: 'सहकारी गृहनिर्माण संस्था, कन्व्हेयन्स आणि लहान व्यवसायांसाठी सातत्यपूर्ण कायदेशीर सल्ला.',
    },
  },
};

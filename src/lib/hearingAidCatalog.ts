export type Lang = 'en' | 'pa' | 'hi';

export interface HearingAidItem {
  id: string;
  brand: string;
  model: string;
  style: 'RIC' | 'BTE' | 'CIC' | 'IIC' | 'ITE';
  rechargeable: boolean;
  bluetooth: boolean;
  /** Price in INR. Set to null to show "Ask Price on WhatsApp". */
  priceInr: number | null;
  mrpInr?: number;
  unitLabel: { en: string; pa: string; hi: string };
  isFeaturedOffer?: boolean;
  offerTag?: { en: string; pa: string; hi: string };
  bestFor: { en: string; pa: string; hi: string };
  highlights: { en: string[]; pa: string[]; hi: string[] };
  image: string;
  inStock: boolean;
}

/**
 * Single source of truth for the Offer Banner, Top Announcement Bar,
 * Offer Claim Modal, and /catalogue page.
 *
 * To update the featured offer brand/model/price, edit the first item below.
 */
export const hearingAidCatalog: HearingAidItem[] = [
  {
    id: 'auritron-rechargeable-ric',
    brand: 'Auritron',
    model: 'Rechargeable Digital Hearing Aid',
    style: 'RIC',
    rechargeable: true,
    bluetooth: false,
    priceInr: 40000,
    unitLabel: { en: 'Offer Price', pa: 'ਆਫਰ ਕੀਮਤ', hi: 'ऑफर मूल्य' },
    isFeaturedOffer: true,
    offerTag: {
      en: 'Limited-Time Clinic Offer',
      pa: 'ਸੀਮਤ ਸਮੇਂ ਦਾ ਕਲੀਨਿਕ ਆਫਰ',
      hi: 'सीमित समय का क्लिनिक ऑफर'
    },
    bestFor: {
      en: 'Seniors & adults seeking clear everyday hearing with zero battery hassles',
      pa: 'ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਬਾਲਗਾਂ ਲਈ ਆਸਾਨ ਰਿਚਾਰਜਯੋਗ ਹੀਅਰਿੰਗ ਹੱਲ',
      hi: 'बुज़ुर्गों और वयस्कों के लिए बिना बैटरी झंझट स्पष्ट सुनने का समाधान'
    },
    highlights: {
      en: [
        'All-day rechargeable battery with charging case',
        'Free clinical hearing check & live trial before buying',
        'Personalized fitting & follow-up tuning in Ludhiana',
        'No advance payment required to book your trial'
      ],
      pa: [
        'ਚਾਰਜਿੰਗ ਕੇਸ ਨਾਲ ਸਾਰਾ ਦਿਨ ਚੱਲਣ ਵਾਲੀ ਰਿਚਾਰਜਯੋਗ ਬੈਟਰੀ',
        'ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਮੁਫ਼ਤ ਸੁਣਨ ਜਾਂਚ ਅਤੇ ਲਾਈਵ ਟ੍ਰਾਇਲ',
        'ਲੁਧਿਆਣਾ ਵਿੱਚ ਨਿੱਜੀ ਫਿਟਿੰਗ ਅਤੇ ਫਾਲੋ-ਅੱਪ ਸਹਾਇਤਾ',
        'ਟ੍ਰਾਇਲ ਬੁੱਕ ਕਰਨ ਲਈ ਕੋਈ ਅਡਵਾਂਸ ਪੇਮੈਂਟ ਨਹੀਂ'
      ],
      hi: [
        'चार्जिंग केस के साथ पूरा दिन चलने वाली रिचार्जेबल बैटरी',
        'खरीदने से पहले मुफ्त श्रवण जांच और लाइव ट्रायल',
        'लुधियाना में व्यक्तिगत फिटिंग और फॉलो-अप सहायता',
        'ट्रायल बुक करने के लिए कोई अग्रिम भुगतान नहीं'
      ]
    },
    image: '/images/hearing_aid.png',
    inStock: true
  },
  {
    id: 'signia-pure-ric',
    brand: 'Signia',
    model: 'Pure Charge&Go Series',
    style: 'RIC',
    rechargeable: true,
    bluetooth: true,
    priceInr: null,
    unitLabel: { en: 'Ask for Price', pa: 'ਕੀਮਤ ਪੁੱਛੋ', hi: 'कीमत पूछें' },
    bestFor: {
      en: 'Active users wanting sleek German design & Bluetooth streaming',
      pa: 'ਬਲੂਟੁੱਥ ਅਤੇ ਸਲੀਕ ਜਰਮਨ ਡਿਜ਼ਾਈਨ ਚਾਹੁਣ ਵਾਲਿਆਂ ਲਈ',
      hi: 'ब्लूटूथ और आधुनिक जर्मन डिज़ाइन चाहने वालों के लिए'
    },
    highlights: {
      en: ['Li-ion rechargeable', 'Direct phone streaming', 'Natural own-voice processing'],
      pa: ['ਰਿਚਾਰਜਯੋਗ ਬੈਟਰੀ', 'ਫ਼ੋਨ ਕਨੈਕਟੀਵਿਟੀ', 'ਕੁਦਰਤੀ ਆਵਾਜ਼'],
      hi: ['रिचार्जेबल बैटरी', 'फ़ोन कनेक्टिविटी', 'प्राकृतिक ध्वनि']
    },
    image: '/images/hearing_aid.png',
    inStock: true
  },
  {
    id: 'oticon-more-ric',
    brand: 'Oticon',
    model: 'BrainHearing Rechargeable Series',
    style: 'RIC',
    rechargeable: true,
    bluetooth: true,
    priceInr: null,
    unitLabel: { en: 'Ask for Price', pa: 'ਕੀਮਤ ਪੁੱਛੋ', hi: 'कीमत पूछें' },
    bestFor: {
      en: 'Clear speech understanding in busy family gatherings & markets',
      pa: 'ਭੀੜ-ਭੜੱਕੇ ਵਾਲੇ ਮਾਹੌਲ ਵਿੱਚ ਸਾਫ਼ ਆਵਾਜ਼ ਲਈ',
      hi: 'शोरगुल और परिवारिक माहौल में स्पष्ट बातचीत के लिए'
    },
    highlights: {
      en: ['Danish BrainHearing tech', 'Fast overnight charging', 'Feedback shield'],
      pa: ['ਡੈਨਿਸ਼ ਤਕਨਾਲੋਜੀ', 'ਤੇਜ਼ ਚਾਰਜਿੰਗ', 'ਸਾਫ਼ ਗੱਲਬਾਤ'],
      hi: ['डेनिश तकनीक', 'तेज़ चार्जिंग', 'स्पष्ट बातचीत']
    },
    image: '/images/hearing_aid.png',
    inStock: true
  },
  {
    id: 'resound-one-ric',
    brand: 'ReSound',
    model: 'Organic Hearing Digital Series',
    style: 'RIC',
    rechargeable: true,
    bluetooth: true,
    priceInr: null,
    unitLabel: { en: 'Ask for Price', pa: 'ਕੀਮਤ ਪੁੱਛੋ', hi: 'कीमत पूछें' },
    bestFor: {
      en: 'Users who take frequent calls on Android or iPhone',
      pa: 'Android ਅਤੇ iPhone ਕਾਲਿੰਗ ਲਈ ਸ਼ਾਨਦਾਰ',
      hi: 'Android और iPhone कॉलिंग के लिए बेहतरीन'
    },
    highlights: {
      en: ['All-weather protection', 'Bluetooth streaming', 'App volume control'],
      pa: ['ਮੌਸਮ-ਸੁਰੱਖਿਅਤ ਡਿਜ਼ਾਈਨ', 'ਬਲੂਟੁੱਥ ਸਟ੍ਰੀਮਿੰਗ', 'ਐਪ ਕੰਟਰੋਲ'],
      hi: ['मौसम-सुरक्षित डिज़ाइन', 'ब्लूटूथ स्ट्रीमिंग', 'ऐप कंट्रोल']
    },
    image: '/images/hearing_aid.png',
    inStock: true
  },
  {
    id: 'interton-move-cic',
    brand: 'Interton',
    model: 'Custom Invisible CIC',
    style: 'CIC',
    rechargeable: false,
    bluetooth: false,
    priceInr: null,
    unitLabel: { en: 'Ask for Price', pa: 'ਕੀਮਤ ਪੁੱਛੋ', hi: 'कीमत पूछें' },
    bestFor: {
      en: 'Discreet inside-the-ear fit at a value-friendly budget',
      pa: 'ਕੰਨ ਦੇ ਅੰਦਰ ਛੋਟੇ ਅਤੇ ਕਿਫਾਇਤੀ ਹੱਲ ਲਈ',
      hi: 'कान के अंदर छोटे और किफायती समाधान के लिए'
    },
    highlights: {
      en: ['Nearly invisible fit', 'Easy everyday use', 'German engineering'],
      pa: ['ਲਗਭਗ ਅਦਿੱਖ ਫਿਟ', 'ਆਸਾਨ ਵਰਤੋਂ', 'ਭਰੋਸੇਮੰਦ ਆਵਾਜ਼'],
      hi: ['लगभग अदृश्य फिट', 'आसान उपयोग', 'भरोसेमंद ध्वनि']
    },
    image: '/images/hearing_aid.png',
    inStock: true
  },
  {
    id: 'hansaton-sound-bte',
    brand: 'Hansaton',
    model: 'Comfort Power BTE',
    style: 'BTE',
    rechargeable: true,
    bluetooth: true,
    priceInr: null,
    unitLabel: { en: 'Ask for Price', pa: 'ਕੀਮਤ ਪੁੱਛੋ', hi: 'कीमत पूछें' },
    bestFor: {
      en: 'Moderate to severe hearing loss with comfortable handling',
      pa: 'ਦਰਮਿਆਨੀ ਤੋਂ ਗੰਭੀਰ ਸੁਣਨ ਸ਼ਕਤੀ ਦੀ ਕਮੀ ਲਈ',
      hi: 'मध्यम से गंभीर सुनवाई हानि के लिए आरामदायक'
    },
    highlights: {
      en: ['Easy-grip controls', 'Strong amplification', 'Swiss-backed quality'],
      pa: ['ਵੱਡੇ ਕੰਟਰੋਲ ਬਟਨ', 'ਸ਼ਕਤੀਸ਼ਾਲੀ ਆਵਾਜ਼', 'ਸਵਿਸ ਗੁਣਵੱਤਾ'],
      hi: ['आसान कंट्रोल बटन', 'शक्तिशाली ध्वनि', 'स्विस गुणवत्ता']
    },
    image: '/images/hearing_aid.png',
    inStock: true
  },
  {
    id: 'rexton-rugged-bte',
    brand: 'Rexton',
    model: 'Durable Daily BTE',
    style: 'BTE',
    rechargeable: false,
    bluetooth: false,
    priceInr: null,
    unitLabel: { en: 'Ask for Price', pa: 'ਕੀਮਤ ਪੁੱਛੋ', hi: 'कीमत पूछें' },
    bestFor: {
      en: 'Long-lasting, dependable everyday performance',
      pa: 'ਮਜ਼ਬੂਤ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਤੱਕ ਚੱਲਣ ਵਾਲੀ ਹੀਅਰਿੰਗ ਏਡ',
      hi: 'मज़बूत और लंबे समय तक चलने वाली हियरिंग एड'
    },
    highlights: {
      en: ['Tough daily durability', 'Moisture-resistant', 'Budget-friendly options'],
      pa: ['ਮਜ਼ਬੂਤ ਡਿਜ਼ਾਈਨ', 'ਨਮੀ ਤੋਂ ਸੁਰੱਖਿਆ', 'ਕਿਫਾਇਤੀ ਵਿਕਲਪ'],
      hi: ['मज़बूत डिज़ाइन', 'नमी से सुरक्षा', 'किफायती विकल्प']
    },
    image: '/images/hearing_aid.png',
    inStock: true
  },
  {
    id: 'am-essential-bte',
    brand: 'A&M',
    model: 'Essential Digital BTE',
    style: 'BTE',
    rechargeable: false,
    bluetooth: false,
    priceInr: null,
    unitLabel: { en: 'Ask for Price', pa: 'ਕੀਮਤ ਪੁੱਛੋ', hi: 'कीमत पूछें' },
    bestFor: {
      en: 'First-time digital hearing aid users on an entry budget',
      pa: 'ਪਹਿਲੀ ਵਾਰ ਡਿਜੀਟਲ ਹੀਅਰਿੰਗ ਏਡ ਲੈਣ ਵਾਲਿਆਂ ਲਈ',
      hi: 'पहली बार डिजिटल हियरिंग एड लेने वालों के लिए'
    },
    highlights: {
      en: ['Simple controls', 'Clear speech focus', 'Affordable digital tier'],
      pa: ['ਸਧਾਰਨ ਕੰਟਰੋਲ', 'ਸਾਫ਼ ਆਵਾਜ਼', 'ਕਿਫਾਇਤੀ ਕੀਮਤ'],
      hi: ['सरल कंट्रोल', 'स्पष्ट आवाज़', 'किफायती कीमत']
    },
    image: '/images/hearing_aid.png',
    inStock: true
  }
];

export const featuredOffer = hearingAidCatalog.find((item) => item.isFeaturedOffer) ?? hearingAidCatalog[0];

export function formatInr(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

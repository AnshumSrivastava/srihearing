export type Lang = 'en' | 'pa' | 'hi';

export const siteConfig = {
  name: 'SRI Speech & Hearing Aid Centre',
  shortName: 'SRI Speech & Hearing',
  alternateName: ['SRI Hearing Clinic Ludhiana', 'SRI Speech & Hearing'],
  domain: 'https://www.srihearing.in',
  phoneDisplay: '+91 79860 29544',
  phoneHref: '+917986029544',
  secondaryPhoneDisplay: '+91 94177 80505',
  secondaryPhoneHref: '+919417780505',
  whatsappPrimary: '917986029544',
  whatsappForm: '919417780505',
  email: 'bvimlesh@gmail.com',
  formSubmitUrl: 'https://formsubmit.co/ajax/bvimlesh@gmail.com',
  mapsUrl: 'https://maps.google.com/?q=SRI+Speech+Hearing+Ludhiana',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.506959877165!2d75.8407722!3d30.900450799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a83d4f541dc67%3A0x97a616df873274d5!2sSri%20Speech%20%26%20Hearing%20Aid%20Centre%20%7C%20Speech%20Therapy%20%7C%20Rechargeable%20hearing%20aid%20%7C%20CIC%20digital%20hearing%20aid!5e0!3m2!1sen!2sin!4v1780353381215!5m2!1sen!2sin',
  address: {
    en: 'Office No. B-18/3697/3, Kochar Market Road, Jawahar Nagar, Near ESI Hospital, Model Gram, Ludhiana, Punjab 141001',
    pa: 'ਆਫਿਸ ਨੰ. B-18/3697/3, ਕੋਚਰ ਮਾਰਕੀਟ ਰੋਡ, ਜਵਾਹਰ ਨਗਰ, ਈ.ਐਸ.ਆਈ. ਹਸਪਤਾਲ ਦੇ ਨੇੜੇ, ਮਾਡਲ ਗ੍ਰਾਮ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ 141001',
    hi: 'ऑफिस नं. B-18/3697/3, कोचर मार्केट रोड, जवाहर नगर, ईएसआई अस्पताल के पास, मॉडल ग्राम, लुधियाना, पंजाब 141001'
  },
  addressShort: 'Near ESI Hospital, Kochar Market Rd, Jawahar Nagar, Ludhiana 141001',
  hours: {
    en: 'Mon–Sat: 10:00 AM – 7:00 PM | Sun: 11:00 AM – 2:00 PM',
    pa: 'ਸੋਮ–ਸ਼ਨੀ: 10:00 AM – 7:00 PM | ਐਤਵਾਰ: 11:00 AM – 2:00 PM',
    hi: 'सोम–शनि: 10:00 AM – 7:00 PM | रविवार: 11:00 AM – 2:00 PM'
  },
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61584752785452',
    instagram: 'https://www.instagram.com/srispeech_hearingcentre/',
    youtube: 'https://www.youtube.com/@vimlesh34'
  },
  stats: {
    patients: '2000+',
    years: '25+',
    care: '100%'
  },
  analytics: {
    // Replace with your real IDs when ready
    ga4MeasurementId: '',
    googleSiteVerification: ''
  }
} as const;

export const socialLinksList = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: siteConfig.social.facebook,
    color: '#1877F2'
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: siteConfig.social.instagram,
    color: '#E4405F'
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: siteConfig.social.youtube,
    color: '#FF0000'
  }
] as const;

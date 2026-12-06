/**
 * WEDDING INVITATION CONFIGURATION
 * -------------------------------------------------------------
 * Dr Amrutha & Dr Shibin Dev
 * Auspicious Wedding: Sunday, January 24, 2027
 * Chethalloor, Kerala
 */

const WEDDING_CONFIG = {
  // Couple Information
  couple: {
    bride: {
      title: "Dr",
      firstName: "Amrutha",
      lastName: "",
      fullName: "Dr Amrutha",
      malayalamName: "ഡോ. അമൃത",
      role: "The Bride",
      bio: "Doctor and the heart of this celebration.",
      parents: "D/o Mr. Prabhakaran & Mrs. Vidya (Muriyamthoni House, Palode, Mannarkkad)",
      phone: "6238153858",
      photo: "assets/couple-ivory.jpg",
      instagram: "#"
    },
    groom: {
      title: "Dr",
      firstName: "Shibin Dev",
      lastName: "Dev",
      fullName: "Dr Shibin Dev",
      malayalamName: "ഡോ. ഷിബിൻ ദേവ്",
      role: "The Groom",
      bio: "Doctor and companion for life.",
      parents: "S/o Mr Devadasan PM & Mrs Sheeba K (Punathil Meethal House, Velliparamba, Kozhikode)",
      photo: "assets/couple-ivory.jpg",
      instagram: "#"
    },
    togetherPhoto: "assets/couple-ivory.jpg",
    heritagePhoto: "assets/couple-heritage.jpg",
    mirrorPhoto: "assets/couple-mirror.jpg",
    monogram: "A & S",
    monogramHtml: '<span class="mono-a">A</span><span class="mono-amp">&amp;</span><span class="mono-s">S</span>',
    monogramMalayalam: "അ & ഷി",
    hashtag: "#AmruthaWedsShibin"
  },

  // 5-Milestone Love Story Timeline (2018 to 2027)
  loveStory: [
    {
      year: "2018",
      chapter: "01",
      titleEn: "Where We Met",
      tag: "SVHMC",
      dateFormatted: "2018",
      story: "Crossing paths in the library and lecture halls of Shree Vidyadhiraja Homoeopathic Medical College.",
      photo: "assets/couple-early-2018.jpg"
    },
    {
      year: "2020",
      chapter: "02",
      titleEn: "Growing Closer",
      tag: "Campus Years",
      dateFormatted: "2020",
      story: "Shared study hours and unhurried campus evenings turned an easy friendship into something lasting.",
      photo: "assets/couple-early-2020.jpg"
    },
    {
      year: "2025",
      chapter: "04",
      titleEn: "With Family Blessings",
      tag: "Nichayam",
      dateFormatted: "2025",
      story: "Both families met over warm conversations, blessing our future together.",
      photo: "assets/couple-outdoor-serenade.jpg"
    },
    {
      year: "2027",
      chapter: "05",
      titleEn: "The Wedding",
      tag: "Chethalloor & Kozhikode",
      dateFormatted: "2027",
      story: "Sunday, 24 January at Shifa Auditorium, Chethalloor; Monday, 25 January at Silver Palace, Kozhikode.",
      photo: "assets/couple-kerala-candid.jpg"
    }
  ],

  // Wedding Date & Time
  weddingDate: "2027-01-24T11:45:00+05:30", // Sunday, Jan 24, 2027 at 11:45 AM IST (Muhurtham: 11:45 AM – 12:30 PM)
  weddingDateFormatted: "Sunday, 24 January 2027",
  weddingDateMalayalam: "2027 ജനുവരി 24, ഞായറാഴ്ച",
  muhurthamTime: "11:45 AM – 12:30 PM",

  // Theme Styling
  defaultTheme: "kerala-kasavu", // 'kerala-kasavu' (Wine & Kasavu Gold), 'blush-rose', 'royal-gold', 'emerald-luxury'

  // Traditional Kerala Greetings (Tastefully balanced)
  greetings: {
    eyebrowEn: "Wedding Invitation",
    eyebrowMl: "സ്നേഹത്തിന്റെ മംഗള സുദിനം",
    subheading: "Together with our families",
    invitationQuote: "Your presence and blessings are our greatest gift.",
    malayalamBlessing: "ഞങ്ങളുടെ ജീവിതത്തിലെ ഈ ശുഭനിമിഷത്തിൽ പങ്കുചേരാനും അനുഗ്രഹിക്കാനും താങ്കളെയും കുടുംബത്തെയും ഹൃദയപൂർവ്വം ക്ഷണിക്കുന്നു.",
    signatureEn: "With love, Amrutha & Shibin"
  },

  // Events & Ceremonies (Crisp details without redundant slash-duplications)
  events: [
    {
      id: "muhurtham",
      titleEn: "The Wedding Ceremony & Muhurtham",
      titleMl: "ശുഭ മുഹൂർത്തം & താലികെട്ട്",
      subtitle: "The sacred traditional ceremony, exchanging garlands & mangalyasootram",
      date: "Sunday, January 24, 2027",
      dateMl: "ഞായർ, 24 ജനുവരി 2027",
      time: "11:45 AM – 12:30 PM",
      venueName: "Shifa Auditorium, Chethalloor",
      venueAddress: "Chethallur - Poovathani Road, Chethalloor, Kerala 678583",
      dressCode: "Traditional Kerala Kasavu (Set Sari / Mundu & Kurta / Silk)",
      icon: "ring"
    },
    {
      id: "sadya",
      titleEn: "Traditional Kerala Sadya",
      titleMl: "വിഭവസമൃദ്ധമായ പരമ്പരാഗത കല്യാണ സദ്യ",
      subtitle: "Grand traditional Kerala feast served on plantain banana leaf",
      date: "Sunday, January 24, 2027",
      dateMl: "ഞായർ, 24 ജനുവരി 2027",
      time: "12:30 PM Onwards",
      venueName: "Dining Hall, Shifa Auditorium",
      venueAddress: "Chethallur - Poovathani Road, Chethalloor, Kerala 678583",
      dressCode: "Festive Attire",
      icon: "feast"
    },
    {
      id: "reception",
      titleEn: "Grand Wedding Reception",
      titleMl: "വിവാഹ സൽക്കാരം & സ്നേഹസംഗമം",
      subtitle: "An intimate gathering with family, friends & celebration",
      date: "Monday, January 25, 2027",
      dateMl: "തിങ്കൾ, 25 ജനുവരി 2027",
      time: "04:00 PM Onwards",
      venueName: "Silver Palace Convention Centre",
      venueAddress: "7V94+Q3P, Velliparamba, Kozhikode, Kerala 673008",
      city: "Kozhikode",
      directionsUrl: "https://maps.google.com/?q=Silver+Palace+Convention+Centre+Velliparamba+Kozhikode",
      dressCode: "Festive / Elegant Indo-Western",
      icon: "sparkles"
    }
  ],

  // Wedding Reception Function Details (Kozhikode)
  reception: {
    titleEn: "Wedding Reception",
    titleMl: "വിവാഹ സൽക്കാരം",
    date: "2027-01-25T16:00:00+05:30",
    dateFormatted: "Monday, 25 January 2027",
    dateMalayalam: "2027 ജനുവരി 25, തിങ്കളാഴ്ച",
    time: "04:00 PM Onwards",
    timeMalayalam: "വൈകുന്നേരം 04:00 മണി മുതൽ",
    city: "Kozhikode",
    venueName: "Silver Palace Convention Centre",
    venueNameMalayalam: "സിൽവർ പാലസ് കൺവെൻഷൻ സെന്റർ",
    locality: "Velliparamba",
    localityMalayalam: "വെള്ളിപറമ്പ്, കോഴിക്കോട്",
    venueAddress: "7V94+Q3P, Velliparamba, Kozhikode, Kerala 673008",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=11.26977,75.85536&hl=en&z=16&output=embed",
    directionsUrl: "https://maps.google.com/?q=Silver+Palace+Convention+Centre+Velliparamba+Kozhikode",
    airportDistance: "~24 km from Calicut Airport (CCJ)",
    railwayDistance: "~12 km from Kozhikode Station (CLT)",
    helplinePhone: "+91 75106 67847",
    helplineName: "Helpdesk"
  },

  // Venue & Travel details
  venue: {
    name: "Shifa Auditorium",
    fullName: "Shifa Auditorium, Chethalloor",
    tagline: "ഷിഫ ഓഡിറ്റോറിയം · ചെത്തല്ലൂർ, പാലക്കാട്",
    address: "Chethallur - Poovathani Road, Chethalloor, Thachanattukara, Kerala 678583",
    district: "Palakkad District, Kerala",
    pincode: "678583",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=10.9373226,76.3317569&hl=en&z=16&output=embed",
    directionsUrl: "https://maps.app.goo.gl/bYayqTTpTpdBKMPD6",
    airportDistance: "~45 km from Calicut Airport (CCJ)",
    railwayDistance: "~22 km from Angadipuram / Ottapalam",
    helplinePhone: "+91 75106 67847",
    helplineName: "Helpdesk"
  },

  // Photo Gallery (Curated with the real couple photos, natural alternate captions)
  gallery: [
    {
      url: "assets/couple-ivory.jpg",
      caption: "Amrutha & Shibin",
      objectPosition: "center 20%"
    },
    {
      url: "assets/couple-heritage.jpg",
      caption: "പരമ്പരാഗത തനിമയിൽ ഒന്നായി",
      objectPosition: "center 30%"
    },
    {
      url: "assets/couple-kerala-traditional.jpg",
      caption: "തനത് പാരമ്പര്യം • Heritage Elegance",
      objectPosition: "center 25%"
    },
    {
      url: "assets/couple-outdoor-serenade.jpg",
      caption: "പ്രകൃതിയുടെ മടിത്തട്ടിൽ • Moments of Joy",
      objectPosition: "center 20%"
    },
    {
      url: "assets/couple-kerala-candid.jpg",
      caption: "സ്നേഹാർദ്രം • Candid Moments",
      objectPosition: "center 30%"
    },
    {
      url: "assets/couple-mirror.jpg",
      caption: "Reflections of Love",
      objectPosition: "center 35%"
    }
  ],

  // Traditional & Romantic Audio
  audio: {
    enabled: true,
    title: "Apna Bana Le",
    song: "Apna Bana Le",
    movie: "Bhediya",
    artist: "Arijit Singh & Sachin-Jigar",
    composer: "Sachin-Jigar",
    startTime: 0, // Starts from beginning (duration: 1:50)
    duration: "1:50",
    url: "assets/apna-bana-le.m4a",
    webmUrl: "assets/apna-bana-le.webm",
    mp3Url: "assets/apna-bana-le.mp3"
  },

  // Seed Blessings / Guestbook
  initialWishes: [
    {
      name: "അച്ഛനും അമ്മയും (Parents)",
      message: "പ്രിയപ്പെട്ട മക്കൾക്ക് ആയുരാരോഗ്യസൗഖ്യങ്ങളും സന്തോഷവും നിറഞ്ഞ ദാമ്പത്യജീവിതം ആശംസിക്കുന്നു. ദൈവാനുഗ്രഹം എപ്പോഴും കൂടെയുണ്ടാകട്ടെ.",
      time: "2 days ago"
    },
    {
      name: "Family & Relatives",
      message: "May your lives be blessed with eternal love, laughter, and joy. Cannot wait to celebrate with you at Chethalloor on Jan 24, 2027!",
      time: "1 day ago"
    },
    {
      name: "Colleagues & Friends",
      message: "Heartiest congratulations to Dr Amrutha and Dr Shibin Dev! Wishing you both a lifetime of happiness together!",
      time: "Today"
    }
  ]
};

if (typeof window !== "undefined") {
  window.WEDDING_CONFIG = WEDDING_CONFIG;
}

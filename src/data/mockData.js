export const mockData = {
  palaceInfo: {
    en: {
      timings: "10:00 AM to 5:30 PM (Everyday)",
      illumination: "7:00 PM to 8:00 PM (Sundays & Public Holidays)",
      pricing: {
        indianAdult: "₹100",
        indianChild: "₹50 (10 to 18 years)",
        foreignAdult: "₹1000",
        foreignChild: "₹1000",
        student: "₹30"
      },
      rules: [
        "Photography is allowed in the outside public areas.",
        "Footwear must be removed before entering the main palace.",
        "Do not touch the artifacts or paintings.",
        "Professional video cameras require special permission."
      ],
      bestTime: "Early morning to avoid crowds, or evening to witness the grand illumination."
    },
    kn: {
      timings: "ಬೆಳಗ್ಗೆ 10:00 ರಿಂದ ಸಂಜೆ 5:30 (ಪ್ರತಿದಿನ)",
      illumination: "ಸಂಜೆ 7:00 ರಿಂದ 8:00 (ಭಾನುವಾರ ಮತ್ತು ಸಾರ್ವಜನಿಕ ರಜಾದಿನಗಳು)",
      pricing: {
        indianAdult: "₹100",
        indianChild: "₹50 (10 ರಿಂದ 18 ವರ್ಷ)",
        foreignAdult: "₹1000",
        foreignChild: "₹1000",
        student: "₹30"
      },
      rules: [
        "ಹೊರಗಿನ ಸಾರ್ವಜನಿಕ ಪ್ರದೇಶಗಳಲ್ಲಿ ಛಾಯಾಗ್ರಹಣಕ್ಕೆ ಅನುಮತಿಸಲಾಗಿದೆ.",
        "ಮುಖ್ಯ ಅರಮನೆ ಪ್ರವೇಶಿಸುವ ಮುನ್ನ ಪಾದರಕ್ಷೆಗಳನ್ನು ತೆಗೆಯಬೇಕು.",
        "ಪುರಾತನ ವಸ್ತುಗಳು ಅಥವಾ ಚಿತ್ರಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ.",
        "ವೃತ್ತಿಪರ ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾಗಳಿಗೆ ವಿಶೇಷ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ."
      ],
      bestTime: "ರದ್ದಿಯನ್ನು ತಪ್ಪಿಸಲು ಮುಂಜಾನೆ, ಅಥವಾ ಭವ್ಯವಾದ ದೀಪಾಲಂಕಾರವನ್ನು ವೀಕ್ಷಿಸಲು ಸಂಜೆ."
    }
  },
  
  exploreSpots: [
    {
      id: "durbar-hall",
      title: { en: "Durbar Hall", kn: "ದರ್ಬಾರ್ ಹಾಲ್" },
      floor: 1,
      coords: { x: 50, y: 30 },
      description: { 
        en: "The grand assembly hall with an ornately decorated ceiling, sculpted pillars, and a majestic throne.",
        kn: "ಅಲಂಕಾರಿಕ ಚಾವಣಿ, ಕೆತ್ತಲಾದ ಕಂಬಗಳು ಮತ್ತು ಭವ್ಯವಾದ ಸಿಂಹಾಸನವನ್ನು ಹೊಂದಿರುವ ಭವ್ಯವಾದ ಸಭಾಂಗಣ."
      },
      detailedInfo: {
        en: "The Public Durbar Hall was used by the King for major ceremonial gatherings. It features a massive open space with colonnaded rows of pillars. The paintings on the walls depict the Dasara procession in all its glory.",
        kn: "ಮಹಾರಾಜರು ಸಾರ್ವಜನಿಕ ಸಮಾರಂಭಗಳಿಗಾಗಿ ಈ ದರ್ಬಾರ್ ಹಾಲ್ ಅನ್ನು ಬಳಸುತ್ತಿದ್ದರು. ಇದು ಸಾಲು ಸಾಲು ಕಂಬಗಳನ್ನು ಹೊಂದಿರುವ ಬೃಹತ್ ತೆರೆದ ಸ್ಥಳವಾಗಿದೆ. ಇಲ್ಲಿನ ಚಿತ್ರಕಲೆಗಳು ದಸರಾ ಮೆರವಣಿಗೆಯ ವೈಭವವನ್ನು ಸಾರುತ್ತವೆ."
      },
      facts: {
        en: ["Architecture: Indo-Saracenic", "Ceiling: Intricately painted with floral patterns", "Highlights: View of the courtyard"],
        kn: ["ವಾಸ್ತುಶೈಲಿ: ಇಂಡೋ-ಸಾರ್ಸೆನಿಕ್", "ಚಾವಣಿ: ಹೂವಿನ ಮಾದರಿಗಳಿಂದ ಅಲಂಕರಿಸಲಾಗಿದೆ", "ವಿಶೇಷತೆ: ಅರಮನೆಯ ಅಂಗಳದ ದೃಶ್ಯ"]
      },
      imageUrl: "/images/durbar_hall.png"
    },
    {
      id: "kalyana-mantapa",
      title: { en: "Kalyana Mantapa", kn: "ಕಲ್ಯಾಣ ಮಂಟಪ" },
      floor: 0,
      coords: { x: 70, y: 60 },
      description: { 
        en: "The stunning marriage pavilion featuring a central octagonal dome supported by cast-iron pillars.",
        kn: "ಎರಕಹೊಯ್ದ ಕಬ್ಬಿಣದ ಕಂಬಗಳಿಂದ ಬೆಂಬಲಿತವಾದ ಕೇಂದ್ರ ಅಷ್ಟಭುಜಾಕೃತಿಯ ಗುಮ್ಮಟವನ್ನು ಒಳಗೊಂಡಿರುವ ಬೆರಗುಗೊಳಿಸುವ ಮದುವೆ ಮಂಟಪ."
      },
      detailedInfo: {
        en: "Also known as the Marriage Pavilion, it is an octagonal hall with a spectacular stained-glass ceiling featuring peacock motifs and floral designs. The floor is made of mosaic tiles imported from England.",
        kn: "ಇದನ್ನು ಮದುವೆಯ ಮಂಟಪ ಎಂದೂ ಕರೆಯುತ್ತಾರೆ. ಇದು ಅಷ್ಟಭುಜಾಕೃತಿಯ ಸಭಾಂಗಣವಾಗಿದ್ದು, ನವಿಲು ಮತ್ತು ಹೂವಿನ ವಿನ್ಯಾಸಗಳಿರುವ ಬಣ್ಣದ ಲೇಪಿತ ಗಾಜಿನ ಚಾವಣಿಯನ್ನು ಹೊಂದಿದೆ. ನೆಲಹಾಸು ಇಂಗ್ಲೆಂಡ್‌ನಿಂದ ಆಮದು ಮಾಡಿಕೊಂಡ ಮೊಸಾಯಿಕ್ ಟೈಲ್ಸ್‌ಗಳಿಂದ ಕೂಡಿದೆ."
      },
      facts: {
        en: ["Dome: Stained glass from Scotland", "Floor: Mosaic with peacock motifs", "Use: Royal weddings"],
        kn: ["ಗುಮ್ಮಟ: ಸ್ಕಾಟ್ಲೆಂಡ್‌ನ ಬಣ್ಣದ ಗಾಜು", "ನೆಲಹಾಸು: ನವಿಲು ವಿನ್ಯಾಸದ ಮೊಸಾಯಿಕ್", "ಬಳಕೆ: ರಾಜಮನೆತನದ ವಿವಾಹಗಳು"]
      },
      imageUrl: "/images/kalyana_mantapa.png"
    },
    {
      id: "golden-howdah",
      title: { en: "Golden Howdah", kn: "ಚಿನ್ನದ ಅಂಬಾರಿ" },
      floor: 0,
      coords: { x: 30, y: 80 },
      description: { 
        en: "The historic elephant seat made of 84 kilograms of gold, displayed during the Dasara procession.",
        kn: "ದಸರಾ ಮೆರವಣಿಗೆಯ ಸಮಯದಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲಾಗುವ 84 ಕಿಲೋಗ್ರಾಂಗಳಷ್ಟು ಚಿನ್ನದಿಂದ ಮಾಡಲ್ಪಟ್ಟ ಐತಿಹಾಸಿಕ ಆನೆಯ ಅಂಬಾರಿ."
      },
      detailedInfo: {
        en: "The Chinnada Ambari is the highlight of the Dasara festival. It is carved out of wood and covered with 80 kilograms of gold plates. It is used to carry the idol of Goddess Chamundeshwari during the procession.",
        kn: "ಚಿನ್ನದ ಅಂಬಾರಿಯು ದಸರಾ ಹಬ್ಬದ ಪ್ರಮುಖ ಆಕರ್ಷಣೆಯಾಗಿದೆ. ಇದನ್ನು ಮರದಿಂದ ಕೆತ್ತಲಾಗಿದ್ದು, 80 ಕಿಲೋಗ್ರಾಂಗಳಷ್ಟು ಚಿನ್ನದ ಪತ್ರಗಳಿಂದ ಮುಚ್ಚಲಾಗಿದೆ. ಮೆರವಣಿಗೆಯ ಸಮಯದಲ್ಲಿ ಚಾಮುಂಡೇಶ್ವರಿ ದೇವಿಯ ವಿಗ್ರಹವನ್ನು ಹೊತ್ತೊಯ್ಯಲು ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ."
      },
      facts: {
        en: ["Weight: 80kg of pure gold", "Material: Wood base with gold plating", "Legend: Symbol of Mysore's royalty"],
        kn: ["ತೂಕ: 80 ಕೆಜಿ ಶುದ್ಧ ಚಿನ್ನ", "ವಸ್ತು: ಚಿನ್ನದ ಲೇಪಿತ ಮರದ ಅಡಿಪಾಯ", "ಪರಂಪರೆ: ಮೈಸೂರು ರಾಜಮನೆತನದ ಸಂಕೇತ"]
      },
      imageUrl: "/images/golden_howdah.png"
    }
  ],

  nearbyPlaces: {
    restaurants: [
      { name: "Mylari Hotel", desc: "Famous for Mysore Masala Dosa", distance: "1.2 km" },
      { name: "RRR Biryani", desc: "Authentic Andhra style food", distance: "1.5 km" }
    ],
    shops: [
      { name: "Cauvery Emporium", desc: "Sandalwood & silk souvenirs", distance: "0.8 km" },
      { name: "Devaraja Market", desc: "Spices, flowers, and local goods", distance: "1.0 km" }
    ],
    parking: [
      { name: "Palace South Gate Parking", desc: "Two and Four Wheeler", distance: "0.2 km" },
      { name: "Town Hall Parking", desc: "Multi-level parking facility", distance: "0.5 km" }
    ]
  },

  emergencyContacts: [
    { type: "Police", number: "100", label: "Devaraja Police Station" },
    { type: "Medical", number: "108", label: "K.R. Hospital Ambulance" },
    { type: "Tourist Helpline", number: "1364", label: "Karnataka Tourism Board" }
  ],

  liveStatus: {
    en: {
      label: "Live Crowd Status",
      status: "Moderate Flow",
      wait: "15 min wait",
      color: "text-yellow-500"
    },
    kn: {
      label: "ಪ್ರಸ್ತುತ ರದ್ದಿ ಮಾಹಿತಿ",
      status: "ಮಧ್ಯಮ ದಟ್ಟಣೆ",
      wait: "15 ನಿಮಿಷ ಕಾಯುವಿಕೆ",
      color: "text-yellow-500"
    }
  },

  translations: {
    en: {
      appName: "Mysore Palace Tourist Guide",
      heroSubtitle: "Explore the architectural marvel and rich heritage of the Wodeyar dynasty.",
      planVisit: "Plan Your Visit",
      explore: "Explore spots",
      map: "Map & Navigation",
      nearby: "Nearby Places",
      feedback: "Feedback",
      emergency: "Emergency Help",
      getDirections: "Get Directions",
      languageToggle: "ಕನ್ನಡ",
      playAudioGuide: "Play Audio Guide (Demo)",
      pauseAudio: "Pause Audio",
      submitFeedback: "Submit",
      feedbackPlaceholder: "Share your experience...",
      namePlaceholder: "Your Name",
      internalDirections: "Internal Map",
      readMore: "Read More",
      keyFacts: "Key Facts",
      visitorTips: "Visitor Tips",
      floor: "Floor",
      searchPlaceholder: "Search spots...",
      noResults: "No spots found matching your search",
      openInMaps: "Open in Google Maps",
      essentialInfo: "Essential Information",
      timings: "Timings",
      illumination: "Illumination",
      ticketPricing: "Ticket Pricing",
      entryRules: "Entry Rules",
      bestVisitTime: "Best Time to Visit",
      address: "Address",
      locationMap: "Location & Map"
    },
    kn: {
      appName: "ಮೈಸೂರು ಅರಮನೆ ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ",
      heroSubtitle: "ಒಡೆಯರ್ ರಾಜವಂಶದ ವಾಸ್ತುಶಿಲ್ಪದ ಅದ್ಭುತ ಮತ್ತು ಶ್ರೀಮಂತ ಪರಂಪರೆಯನ್ನು ಅನ್ವೇಷಿಸಿ.",
      planVisit: "ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ",
      explore: "ಸ್ಥಳಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      map: "ನಕ್ಷೆ ಮತ್ತು ನ್ಯಾವಿಗೇಷನ್",
      nearby: "ಹತ್ತಿರದ ಸ್ಥಳಗಳು",
      feedback: "ಪ್ರತಿಕ್ರಿಯೆ",
      emergency: "ತುರ್ತು ಸಹಾಯ",
      getDirections: "ನಿರ್ದೇಶನಗಳನ್ನು ಪಡೆಯಿರಿ",
      languageToggle: "English",
      playAudioGuide: "ಆಡಿಯೋ ಗೈಡ್ ಪ್ಲೇ ಮಾಡಿ (ಡೆಮೊ)",
      pauseAudio: "ಆಡಿಯೋ ವಿರಾಮಗೊಳಿಸಿ",
      submitFeedback: "ಸಲ್ಲಿಸಿ",
      feedbackPlaceholder: "ನಿಮ್ಮ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ...",
      namePlaceholder: "ನಿಮ್ಮ ಹೆಸರು",
      internalDirections: "ಒಳಾಂಗಣ ನಕ್ಷೆ",
      readMore: "ಹೆಚ್ಚು ಓದಿ",
      keyFacts: "ಪ್ರಮುಖ ಮಾಹಿತಿ",
      visitorTips: "ಭೇಟಿ ನೀಡುವವರ ಗಮನಕ್ಕೆ",
      floor: "ಮಡಿ",
      searchPlaceholder: "ಸ್ಥಳಗಳನ್ನು ಹುಡುಕಿ...",
      noResults: "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಸ್ಥಳಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
      openInMaps: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ನೋಡಿ",
      essentialInfo: "ಅಗತ್ಯ ಮಾಹಿತಿ",
      timings: "ಸಮಯ",
      illumination: "ದೀಪಾಲಂಕಾರ",
      ticketPricing: "ಟಿಕೆಟ್ ದರ",
      entryRules: "ಪ್ರವೇಶ ನಿಯಮಗಳು",
      bestVisitTime: "ಭೇಟಿ ನೀಡಲು ಉತ್ತಮ ಸಮಯ",
      address: "ವಿಳಾಸ",
      locationMap: "ಸ್ಥಳ ಮತ್ತು ನಕ್ಷೆ"
    }
  }
};

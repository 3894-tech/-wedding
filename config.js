/**
 * ============================================================================
 *  AYESHA & SHAKIB — ROYAL ISLAMIC DIGITAL WEDDING INVITATION
 *  Central Editable Configuration File
 *  Brand: LUMINOSOFT
 * ============================================================================
 *  CRITICAL ACCURACY & PRIVACY RULES:
 *  1. Groom's name is ONLY "SHAKIB" (शाकिब).
 *  2. The wedding date & time are revealed ONLY after the visitor scratches
 *     at least 65% of the interactive scratch card.
 *  3. Note on static hosting: Client-side JS on GitHub Pages cannot provide
 *     cryptographic secrecy against someone inspecting downloaded JS files.
 * ============================================================================
 */

window.WEDDING_CONFIG = {
  brand: "luminosoft.in",
  brandUrl: "https://luminosoft.in",
  siteUrl: "", // Auto-detects deployed URL dynamically (window.location.href)

  // Bride & Groom Details
  bride: {
    displayName: "AYESHA",
    titleCase: "Ayesha",
    hindiName: "आयशा",
    fatherName: "Afsar Noor Sheikh",
    fatherNameHindi: "अफसर नूर शेख",
    residence: "Manjargaon, Taluka Badnapur, District Jalna, Maharashtra."
  },

  groom: {
    // STRICT: Only "SHAKIB" — never add any middle/last name here
    displayName: "SHAKIB",
    titleCase: "Shakib",
    hindiName: "शाकिब",
    fatherName: "Afsar Razzaq Beg",
    fatherNameHindi: "अफसर रज्जाक बेग",
    // Pending confirmation from original uploaded invitation card
    residence: "[Please add exact groom residence from original invitation card]",
    residencePending: true
  },

  // Opening Screen Copy (STRICT: No date or time)
  opening: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    tagline: "You're Cordially Invited",
    buttonLabel: "Open Invitation"
  },

  // Scratch Card Copy & Secret Event Details (Injected ONLY after >= 65% scratch)
  scratchCard: {
    thresholdPercent: 65,
    preRevealUrdu: "ایک خاص پیغام آپ کے انتظار میں ہے",
    preRevealTitle: "A Special Surprise Awaits You",
    preRevealSubtitle: "Scratch Here to Reveal the Wedding Details",
    revealedHeading: "You're Invited to Celebrate With Us",
    countdownHeading: "Counting Down to the Blessed Moment",
    event: {
      headingHindi: "तारीखे अकद व मुकाम",
      englishDate: "27 December 2026",
      islamicDate: "18 Rajab 1448 Hijri",
      dayEnglish: "Sunday",
      dayHindi: "इतवार",
      time: "10:30 AM",
      isoDateTime: "2026-12-27T10:30:00+05:30"
    }
  },

  // Venue & Google Maps (STRICT: No date or time here)
  venue: {
    name: "Manjargaon",
    taluka: "Badnapur",
    district: "Jalna",
    state: "Maharashtra, India.",
    fullAddress: "Manjargaon, Taluka Badnapur, District Jalna, Maharashtra.",
    plusCode: "QPXX+H8G Manjargaon, Maharashtra.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=QPXX%2BH8G%20Manjargaon%2C%20Maharashtra"
  },

  // Original Invitation Card Image
  originalCard: {
    imagePath: "assets/original-card.jpg",
    fallbackPath: "assets/original-card-placeholder.svg",
    altText: "Original Wedding Invitation Card — Ayesha & Shakib",
    caption: "Original Printed Invitation Card (मूल निमंत्रण पत्र)"
  },

  // Family Invitation Details (Edit strictly from original invitation card)
  family: {
    invitationIntroArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    invitationIntroHindi:
      "अल्लाह तआला के फज्लो-करम से हमारी लाडली बेटी आयशा का निकाह जनाब अफसर रज्जाक बेग के फरजन्द शाकिब के साथ तय पाया है। आप सभी हज़रात से गुज़ारिश है कि इस मुबारक मौके पर तशरीफ लाकर दुआओं से नवाज़ें।",
    invitationIntroEnglish:
      "With the blessings of Almighty Allah, we warmly invite you and your family to grace the auspicious Nikah celebration of our beloved daughter Ayesha with Shakib. Your presence and heartfelt prayers will make this occasion truly blessed.",

    tanaawul: {
      titleUrdu: "تناولِ طعام",
      titleEnglish: "Tanaawul-e-Ta'am",
      details: "[Please add exact Tanaawul-e-Ta'am details from the original invitation card]",
      note: "Update in config.js once verified against the printed card.",
      pending: true
    },

    alMuntazireen: {
      titleHindi: "अल-मुन्तज़िरीन",
      titleEnglish: "Al-Muntazireen",
      note: "Add exact family members' names from the original printed invitation card in config.js.",
      members: [
        // Replace with exact names from the original card:
        // { name: "Exact Family Name", relation: "Optional" }
      ],
      pending: true
    }
  },

  // Interactive Photo Gallery (Optional keepsake photos — add files in assets/gallery/)
  gallery: [
    {
      title: "Royal Nikah Decor",
      caption: "Emerald & champagne gold celebration",
      imagePath: "assets/gallery/photo-1.jpg",
      placeholderTag: "Keepsake I"
    },
    {
      title: "A Blessed Union",
      caption: "Ayesha & Shakib",
      imagePath: "assets/gallery/photo-2.jpg",
      placeholderTag: "Keepsake II"
    },
    {
      title: "Floral Elegance",
      caption: "White roses & golden lanterns",
      imagePath: "assets/gallery/photo-3.jpg",
      placeholderTag: "Keepsake III"
    },
    {
      title: "With Family & Duas",
      caption: "Manjargaon, Jalna",
      imagePath: "assets/gallery/photo-4.jpg",
      placeholderTag: "Keepsake IV"
    }
  ],

  // Contact Numbers (clickable tel: links)
  contacts: [
    {
      label: "Primary Contact",
      display: "9960326608",
      tel: "+919960326608"
    },
    {
      label: "Secondary Contact",
      display: "9370663202",
      tel: "+919370663202"
    }
  ],

  // Background Music (STRICT: Never autoplay without user interaction)
  audio: {
    src: "assets/music.mp3",
    title: "Royal Ambient Instrumental"
  },

  // WhatsApp Sharing (STRICT: NEVER include wedding date or time)
  whatsapp: {
    buildMessage: function (pageUrl) {
      return `You're invited to the wedding celebration of Ayesha & Shakib. Open this special invitation: ${pageUrl}`;
    }
  },

  // Closing Thank-You Section (STRICT: No date or time)
  closing: {
    arabic: "جَزَاكُمُ اللّٰهُ خَيْرًا",
    title: "Thank You & See You Soon",
    message:
      "Your presence and prayers mean the world to our families. May Almighty Allah bless Ayesha & Shakib with love, harmony, and barakah."
  }
};

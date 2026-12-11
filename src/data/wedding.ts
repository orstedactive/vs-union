export type Language = "en" | "te";

export interface BilingualText {
  en: string;
  te: string;
}

/**
 * Central wedding configuration file.
 *
 * IMPORTANT DATE VALIDATION NOTICE (for pre-publication confirmation):
 * The supplied invitation card describes the Muhurtham as:
 * "Friday, 18th December 2026, at 3:44 AM" AND "(early hours of Saturday)".
 * Per instructions, the conflicting "early hours of Saturday" wording is NOT reproduced,
 * and the date/time is kept configurable here for confirmation before publication.
 */
export const WEDDING_EVENT_CONFIG = {
  /** ISO 8601 timestamp in IST (+05:30) used by the live countdown timer */
  muhurthamIso: "2026-12-19T03:44:00+05:30",
  dateValidationPendingConfirmation: true,
  /** Optional local audio track path (set to null if no local file is provided) */
  audioSrc: null as string | null,
} as const;

export const WEDDING_DATA = {
  projectTitle: {
    en: "Kotyada's Wedding Invitation — Sai Vikash & Pavitra (Sherly)",
    te: "కోట్యాడ వారి వివాహ ఆహ్వానం — సాయి వికాష్ & పవిత్ర (షెర్లీ)",
  },
  greetings: {
    ganesha: {
      en: "Sri Ganeshaya Namaha",
      te: "శ్రీ గణేశాయ నమః",
    },
    auspiciousRow: {
      en: ["Srirasthu", "Subhamasthu", "Avighnamasthu"] as const,
      te: ["శ్రీరస్తు", "శుభమస్తు", "అవిఘ్నమస్తు"] as const,
    },
    closingBlessing: {
      en: "Subhamasthu",
      te: "శుభమస్తు",
    },
  },
  controls: {
    skipIntro: { en: "Skip Intro", te: "పరిచయం దాటవేయండి" },
    enterTemple: { en: "Enter the Mandapam", te: "మండపంలోకి ప్రవేశించండి" },
    openEnvelope: { en: "Tap to Open Invitation", te: "ఆహ్వాన పత్రికను తెరవండి" },
    musicOn: { en: "Music On", te: "సంగీతం ఆన్" },
    musicOff: { en: "Temple Music", te: "సంగీతం" },
    musicUnavailable: { en: "Temple Music", te: "సంగీతం" },
    languageLabel: { en: "తెలుగు", te: "English" },
  },
  opening: {
    subtitle: {
      en: "Kotyada's Wedding Invitation",
      te: "కోట్యాడ వారి శుభ వివాహ ఆహ్వాన పత్రిక",
    },
    prompt: {
      en: "With the divine blessings of Lord Ganesha, we welcome you to an auspicious union.",
      te: "శ్రీ గణేశుని దివ్య ఆశీస్సులతో శుభ వివాహ వేడుకకు స్వాగతం.",
    },
    scrollCue: {
      en: "Scroll gently to open the temple doors",
      te: "దేవాలయ ద్వారాలు తెరవడానికి క్రిందికి స్క్రోల్ చేయండి",
    },
  },
  temple: {
    sanctuaryEyebrow: {
      en: "Srirasthu  •  Subhamasthu  •  Avighnamasthu",
      te: "శ్రీరస్తు  •  శుభమస్తు  •  అవిఘ్నమస్తు",
    },
    sanctuaryTitle: {
      en: "Kotyada's Wedding Invitation",
      te: "కోట్యాడ వారి వివాహ ఆహ్వానం",
    },
    sanctuaryDate: {
      en: "Friday, 18th December 2026",
      te: "శుక్రవారం, 18 డిసెంబర్ 2026",
    },
  },
  scratchCard: {
    heading: {
      en: "Reveal the Auspicious Muhurtham",
      te: "శుభ ముహూర్తాన్ని ఆవిష్కరించండి",
    },
    eyebrow: {
      en: "An Auspicious Beginning",
      te: "శుభారంభం",
    },
    instruction: {
      en: "Rub or drag across the gold foil below to uncover the wedding Muhurtham.",
      te: "శుభ ముహూర్తాన్ని తెలుసుకోవడానికి క్రింది బంగారు కార్డుపై సున్నితంగా గీకండి.",
    },
    revealedBadge: {
      en: "Muhurtham Revealed",
      te: "శుభ ముహూర్తం ఆవిష్కరించబడింది",
    },
    resetLabel: {
      en: "Scratch Again",
      te: "మళ్ళీ గీకండి",
    },
    foilLabel: {
      en: "SCRATCH GOLD FOIL",
      te: "ఇక్కడ గీకండి",
    },
  },
  couple: {
    sectionHeading: {
      en: "Kotyada's Wedding Invitation",
      te: "కోట్యాడ వారి వివాహ ఆహ్వానం",
    },
    grandparentsBlessingsLead: {
      en: "With the blessings of",
      te: "ఆశీస్సులతో",
    },
    grandparentsNames: "Sri Kotyada Apparao (Late) & Smt. Venkayamma",
    parentsHostNames: "Sri Kotyada Venkata Surya Satyanarayana & Smt. Padma",
    invitationLead: {
      en: "we cordially invite you and your family to grace the auspicious occasion of our beloved son's wedding",
      te: "మా ప్రియమైన కుమారుని వివాహ శుభకార్యానికి మిమ్మల్ని మరియు మీ కుటుంబ సభ్యులను సాదరంగా ఆహ్వానిస్తున్నాము",
    },
    groomLabel: { en: "Groom", te: "వరుడు" },
    groomHonorific: "Chi.",
    groomName: "Sai Vikash",
    groomFamilyNote: {
      en: "Son of Sri Kotyada Venkata Surya Satyanarayana & Smt. Padma",
      te: "శ్రీ కోట్యాడ వెంకట సూర్య సత్యనారాయణ & శ్రీమతి పద్మ గార్ల కుమారుడు",
    },
    withWord: { en: "with", te: "మరియు" },
    brideLabel: { en: "Bride", te: "వధువు" },
    brideHonorific: "Chi.La.Sow",
    brideName: "Pavitra (Sherly)",
    brideScrollName: "Pavitra (Sherly)",
    brideParentsLead: { en: "Daughter of", te: "కుమార్తె" },
    brideParentsNames: "Sri Denzil Lazaro & Smt. Jaya Lazaro",
    brideHometown: "of Kotanarava, Visakhapatnam.",
  },
  ceremony: {
    sectionHeading: {
      en: "Ceremony & Celebrations",
      te: "వివాహ వేడుకల వివరాలు",
    },
    muhurtham: {
      label: { en: "Sumuhurtham", te: "సుముహూర్తం" },
      date: { en: "Saturday, 19th December 2026", te: "శనివారం, 19 డిసెంబర్ 2026" },
      time: { en: "At 3:44 AM", te: "తెల్లవారుజామున 3:44 గంటలకు" },
      earlyHoursNote: {
        en: "Early hours of Saturday",
        te: "శనివారం తెల్లవారుజామున",
      },
      nakshatram: { en: "Revathi Nakshatram", te: "రేవతి నక్షత్రం" },
      lagnam: { en: "Tula Lagnam", te: "తుల లగ్నం" },
    },
    venue: {
      label: { en: "Venue", te: "వివాహ వేదిక" },
      name: "Akshaya Convention",
      addressLines: ["Prahaladapuram,", "Simhachalam,", "Visakhapatnam."],
      directionsLabel: {
        en: "Open in Google Maps",
        te: "గూగుల్ మ్యాప్స్‌లో చూడండి",
      },
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Akshaya+Convention+Prahaladapuram+Simhachalam+Visakhapatnam",
    },
    dinner: {
      label: { en: "Wedding Dinner", te: "వివాహ విందు" },
      date: { en: "Friday, 18 December 2026", te: "శుక్రవారం, 18 డిసెంబర్ 2026" },
      time: { en: "From 7:00 PM onwards", te: "రాత్రి 7:00 గంటల నుండి" },
      location: { en: "At the wedding venue.", te: "వివాహ వేదిక వద్ద." },
    },
    countdown: {
      heading: { en: "Counting Down to the Sumuhurtham", te: "శుభ ముహూర్తానికి ఇంకా" },
      days: { en: "Days", te: "రోజులు" },
      hours: { en: "Hours", te: "గంటలు" },
      minutes: { en: "Minutes", te: "నిమిషాలు" },
      seconds: { en: "Seconds", te: "సెకన్లు" },
      arrived: {
        en: "The auspicious Sumuhurtham has arrived.",
        te: "శుభ ముహూర్తం సమయం ఆసన్నమైంది.",
      },
    },
  },
  closing: {
    message: {
      en: "We eagerly look forward to celebrating this beautiful union with you and your family.",
      te: "ఈ శుభ వివాహ వేడుకలో మీతో మరియు మీ కుటుంబ సభ్యులతో కలిసి ఆనందించడానికి మేము ఎంతో ఆసక్తిగా ఎదురుచూస్తున్నాము.",
    },
    complimentsLabel: {
      en: "With Best Compliments from:",
      te: "శుభాకాంక్షలతో:",
    },
    complimentsFrom: "Near & Dear",
  },
} as const;

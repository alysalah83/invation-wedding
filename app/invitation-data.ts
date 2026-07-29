/**
 * All wording, names, dates and venue for the invitation live here.
 * Edit this file to change the card — no component changes needed.
 */

export const invitation = {
  groom: { ar: "أحمد", en: "Ahmed" },
  bride: { ar: "هايدي", en: "Haidy" },
  monogram: "A & H",

  /** Local time of the party, with the UTC offset spelled out (Egypt = +03:00). */
  startsAt: "2026-07-31T20:00:00+03:00",

  date: {
    ar: "الجمعة ٣١ يوليو ٢٠٢٦",
    en: "31 . 07 . 2026",
  },
  time: {
    ar: "الثامنة مساءً",
    en: "8:00 PM",
  },
  // TODO: replace with the real hall and address before sharing the link.
  // venue: {
  //   ar: "قاعة النخيل",
  //   address: "مدينة نصر، القاهرة",
  // },
  /** Set to a Google Maps URL to show the "الموقع على الخريطة" link, or null to hide it. */
  mapUrl: null as string | null,

  envelope: {
    eyebrow: "دعوة خطوبة",
    hint: "اضغط لفتح الدعوة",
  },

  verse:
    "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",

  letter: [
    "بقلوبٍ مفعمةٍ بالفرح، وبخالص المحبة والتقدير،",
    "يسعدنا أن ندعوكم لمشاركتنا فرحة خطوبتنا،",
    "فوجودكم بيننا هو أجمل ما في هذا اليوم.",
  ],

  closing: {
    script: "Thank You",
    ar: "شكراً لمشاركتنا أجمل أيام حياتنا",
  },
} as const;

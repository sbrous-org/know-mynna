/* Curated trips shown on the landing page. SAMPLE CONTENT: edit freely, nothing else depends on this file.
   art: scene style for the generated card illustration. pal: [sky-top, sky-bottom, far hills, mid hills, near hills].
   notes: set a string to show an amber "check before you go" pill (permits, seasons).
   picks: the mood picker answers the app fills in for this trip. The app owns the real values (backend/app/packages.py, same ids); this text only tells the visitor what to expect. */
window.MYNNA_PACKAGES = [
  { id: "meghalaya-7", picks: "Wildlife and Thrill · with friends · 7 days · November", days: 7, title: "Meghalaya Wanderer", route: "Guwahati → Shillong → Cherrapunji → Dawki → Guwahati",
    tag: "Waterfalls, living root bridges and the clearest river in India.",
    highlights: ["Double-decker root bridge trek, Nongriat", "Dawki boat ride & Mawlynnong village", "Cafés and viewpoints around Shillong"],
    season: "Oct – May", level: "Moderate", art: "falls", pal: ["#bfe6f2", "#e6f6e9", "#7fbf9a", "#3f9a73", "#1a6b4d"] },
  { id: "assam-3", picks: "Wildlife and Culture · relaxed · 3 days · November", days: 3, title: "Assam Quick Escape", route: "Guwahati → Kaziranga → Guwahati",
    tag: "A long weekend: Brahmaputra sunsets and one-horned rhinos.",
    highlights: ["Jeep safari in Kaziranga", "Kamakhya temple & Guwahati riverfront", "Fresh Assam tea & local thali"],
    season: "Nov – Apr", level: "Easy", art: "tea", pal: ["#fde7b0", "#fff4d6", "#b9d88a", "#7fb85a", "#3f8f3a"] },
  { id: "sikkim-6", picks: "Peace and Spiritual · 6 days · April", days: 6, title: "Sikkim Himalayan Loop", route: "Bagdogra → Gangtok → Pelling → Yuksom",
    tag: "Monasteries, mountain passes and Kanchenjunga at sunrise.",
    highlights: ["Rumtek & Pelling monasteries", "Tsomgo Lake day trip", "Kanchenjunga viewpoints"],
    season: "Mar – May, Oct – Dec", level: "Easy–Moderate", note: "Some areas need permits", art: "peaks", pal: ["#c9d9f5", "#eef3fb", "#9db4d9", "#6a8ec2", "#3d5f94"] },
  { id: "tawang-7", picks: "Spiritual and Thrill · 7 days · April", days: 7, title: "Tawang Monastery Trail", route: "Guwahati → Bomdila → Tawang → Guwahati",
    tag: "High passes, frozen lakes and the largest monastery in India.",
    highlights: ["Tawang Monastery at dawn", "Sela Pass & Madhuri (Sangestar) Lake", "Bomdila & Dirang valley stops"],
    season: "Mar – Oct", level: "Challenging", note: "Inner Line Permit required", art: "peaks", pal: ["#d9d2f2", "#f3effb", "#a79ad0", "#7867b0", "#4a3a85"] },
  { id: "nagaland-4", picks: "Culture and Food · 4 days · November", days: 4, title: "Nagaland Culture Trail", route: "Dimapur → Kohima → Khonoma → Dimapur",
    tag: "Naga villages, war history and the Hornbill Festival buzz.",
    highlights: ["Khonoma, Asia's first green village", "Kohima War Cemetery", "Festival edition in early December"],
    season: "Oct – Apr", level: "Easy", note: "Inner Line Permit required", art: "village", pal: ["#fbd3c2", "#fff0e8", "#e6a07f", "#c8704a", "#8f3f26"] },
  { id: "sisters-10", picks: "Surprise me · 10 days · November", days: 10, title: "Seven Sisters Sampler", route: "Guwahati → Shillong → Kohima → Kaziranga → Guwahati",
    tag: "Three states in ten days: hills, culture and wildlife.",
    highlights: ["Best of Meghalaya, Nagaland & Assam", "Mix of nature, villages and food", "Built to flex: Mynna reshuffles for your pace"],
    season: "Nov – Mar", level: "Moderate", note: "Check permits for Nagaland", art: "lake", pal: ["#bfe9e4", "#e6f7f4", "#7dc7bd", "#3fa196", "#1d6f68"] }
];

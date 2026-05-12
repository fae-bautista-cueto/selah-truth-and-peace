export type Struggle = "anxiety" | "fear" | "grief" | "anger" | "lust";

export const struggles: { key: Struggle; label: string; keywords: string[] }[] = [
  { key: "anxiety", label: "Anxiety", keywords: ["anxious", "anxiety", "worry", "worried", "overwhelmed", "future"] },
  { key: "fear", label: "Fear", keywords: ["afraid", "fear", "scared", "unknown"] },
  { key: "grief", label: "Grief", keywords: ["grief", "grieving", "loss", "broken", "lost"] },
  { key: "anger", label: "Anger", keywords: ["angry", "anger", "frustrated", "rage"] },
  { key: "lust", label: "Temptation", keywords: ["lust", "tempt", "temptation"] },
];

export const truthEntries: Record<
  Struggle,
  { verse: string; reference: string; context: string; prayer: string }
> = {
  lust: {
    reference: "1 Corinthians 10:13",
    verse:
      "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear.",
    context:
      "Paul writes to a church surrounded by sexual culture. He reminds them temptation isn't unique, and God always provides a way through.",
    prayer:
      "Father, give me the way of escape you've already prepared. Replace what tempts me with what truly satisfies.",
  },
  fear: {
    reference: "Isaiah 41:10",
    verse:
      "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.",
    context:
      "Spoken to Israel in exile — fear of the unknown. Read as God's nearness, not a promise that nothing hard will happen.",
    prayer:
      "Lord, when fear rises, remind me you are already standing where I'm afraid to go.",
  },
  anger: {
    reference: "James 1:19-20",
    verse:
      "Everyone should be quick to listen, slow to speak and slow to become angry, because human anger does not produce the righteousness that God desires.",
    context:
      "James writes practical wisdom to scattered believers. Anger isn't forbidden — it's redirected toward listening first.",
    prayer:
      "Help me pause before I react. Let my anger be slow, and my listening be honest.",
  },
  anxiety: {
    reference: "Philippians 4:6-7",
    verse:
      "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
    context:
      "Written from prison. Paul isn't dismissing anxiety — he's offering a rhythm: name it, give thanks, hand it over.",
    prayer:
      "I bring you what I'm carrying. Trade my spinning thoughts for your peace.",
  },
  grief: {
    reference: "Psalm 34:18",
    verse:
      "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
    context:
      "David, hunted and afraid, learns God draws nearer in pain — not further. Grief is not a sign of distance.",
    prayer:
      "Sit with me here. I don't need answers tonight — I need to know I'm not alone.",
  },
};

export const contextCards = [
  {
    title: "Who wrote it",
    body: "Author, audience, and the moment in their life that shaped these words.",
  },
  {
    title: "Who it was written to",
    body: "The original community — their fears, their culture, what they actually needed to hear.",
  },
  {
    title: "What it means",
    body: "The verse in its setting, before applied to yours. Truth held in context.",
  },
];

export const prayerMarkers = [
  { id: "us", x: 22, y: 38, count: 412, country: "United States", category: "Anxiety" },
  { id: "br", x: 32, y: 62, count: 187, country: "Brazil", category: "Family" },
  { id: "uk", x: 47, y: 30, count: 226, country: "United Kingdom", category: "Grief" },
  { id: "ng", x: 51, y: 56, count: 304, country: "Nigeria", category: "Provision" },
  { id: "in", x: 67, y: 48, count: 358, country: "India", category: "Health" },
  { id: "ph", x: 78, y: 54, count: 142, country: "Philippines", category: "Faith" },
  { id: "kr", x: 80, y: 38, count: 198, country: "South Korea", category: "Healing" },
  { id: "au", x: 82, y: 72, count: 96, country: "Australia", category: "Direction" },
];

export const samplePrayers = [
  {
    category: "Anxiety",
    country: "United States",
    body: "Praying for peace before a hospital visit tomorrow. I keep imagining the worst.",
    praying: 41,
  },
  {
    category: "Family",
    country: "Brazil",
    body: "My son hasn't spoken to me in months. Asking for softening on both sides.",
    praying: 67,
  },
  {
    category: "Faith",
    country: "United Kingdom",
    body: "Walking through a season of doubt. Pray I'd be honest with God instead of hiding.",
    praying: 124,
  },
  {
    category: "Healing",
    country: "Nigeria",
    body: "My mother's surgery is in 6 days. Trusting, but please pray with us.",
    praying: 88,
  },
  {
    category: "Provision",
    country: "India",
    body: "Job ended last week. Praying for the next door to open.",
    praying: 53,
  },
];

export const circles = [
  { name: "Family", members: 6, active: 3, hue: "primary" as const },
  { name: "Church", members: 142, active: 18, hue: "prayer" as const },
  { name: "Bible Study", members: 12, active: 5, hue: "truth" as const },
  { name: "Friends", members: 8, active: 2, hue: "journal" as const },
];

export const journalTimeline = [
  { kind: "verse" as const, label: "Saved verse", text: "Psalm 23:4 — Even though I walk…" },
  { kind: "prayer" as const, label: "Prayer", text: "For Mom's biopsy results this week." },
  { kind: "answered" as const, label: "Answered", text: "Job interview went better than I feared." },
  { kind: "reflection" as const, label: "Reflection", text: "I noticed gratitude before fear today." },
];

export const stats = [
  { value: 10000, suffix: "+", label: "prayers shared" },
  { value: 120, suffix: "+", label: "countries represented" },
  { value: 5000, suffix: "+", label: "prayers answered" },
];

export const circleMessages: Record<string, { author: string; text: string; ring: string }[]> = {
  Family: [
    { author: "Mom", text: "Praying for your interview tomorrow, sweetheart.", ring: "from-primary to-prayer" },
    { author: "Daniel", text: "Just read Psalm 23 with the kids — thinking of you.", ring: "from-primary to-truth" },
    { author: "You", text: "Thank you. Feeling held tonight.", ring: "from-truth to-prayer" },
  ],
  Church: [
    { author: "Pastor James", text: "This morning's verse — 'Be still and know.' Psalm 46:10", ring: "from-prayer to-primary" },
    { author: "Rachel", text: "Lifting up the Martinez family this week — they need it.", ring: "from-prayer to-journal" },
  ],
  "Bible Study": [
    { author: "Sam", text: "Anyone else struck by Romans 8:28 tonight?", ring: "from-truth to-primary" },
    { author: "Priya", text: "Yes — especially the 'all things' part. Hard but true.", ring: "from-truth to-prayer" },
    { author: "Marcus", text: "Adding this to my journal. Thanks team.", ring: "from-primary to-truth" },
  ],
  Friends: [
    { author: "Jess", text: "Coffee Saturday? Want to hear how you're really doing.", ring: "from-journal to-primary" },
    { author: "You", text: "Yes please. I have a lot to share.", ring: "from-journal to-prayer" },
  ],
};

export const circleTyping: Record<string, string> = {
  Family: "Dad is typing…",
  Church: "Rachel is typing…",
  "Bible Study": "Priya is typing…",
  Friends: "Jess is typing…",
};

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
  {
    verse: string;
    reference: string;
    context: string;
    prayer: string;
    book: string;
    audience: string;
    plain: string;
  }
> = {
  lust: {
    reference: "1 Corinthians 10:13",
    verse:
      "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear.",
    context:
      "Paul writes to a church surrounded by sexual culture. He reminds them temptation isn't unique, and God always provides a way through.",
    prayer:
      "Father, give me the way of escape you've already prepared. Replace what tempts me with what truly satisfies.",
    book: "A letter from Paul to the church in Corinth, written around AD 55 from Ephesus.",
    audience: "Believers in a port city famous for its temples, markets, and sexual immorality.",
    plain: "What you're feeling isn't rare or shameful — it's human. God promises a real exit, not a quick fix.",
  },
  fear: {
    reference: "Isaiah 41:10",
    verse:
      "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.",
    context:
      "Spoken to Israel in exile — fear of the unknown. Read as God's nearness, not a promise that nothing hard will happen.",
    prayer: "Lord, when fear rises, remind me you are already standing where I'm afraid to go.",
    book: "The book of Isaiah — a prophet speaking comfort to a nation living in captivity.",
    audience: "Israelites in Babylonian exile, far from home and unsure of their future.",
    plain: "God isn't promising you'll skip the hard thing. He's promising he'll be in it with you.",
  },
  anger: {
    reference: "James 1:19-20",
    verse:
      "Everyone should be quick to listen, slow to speak and slow to become angry, because human anger does not produce the righteousness that God desires.",
    context:
      "James writes practical wisdom to scattered believers. Anger isn't forbidden — it's redirected toward listening first.",
    prayer: "Help me pause before I react. Let my anger be slow, and my listening be honest.",
    book: "A short, practical letter from James, the brother of Jesus, in early Jerusalem.",
    audience: "Jewish Christians scattered by persecution, learning how to live their faith daily.",
    plain: "Anger isn't the sin. Reacting from it before you've actually listened usually is.",
  },
  anxiety: {
    reference: "Philippians 4:6-7",
    verse:
      "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
    context:
      "Written from prison. Paul isn't dismissing anxiety — he's offering a rhythm: name it, give thanks, hand it over.",
    prayer: "I bring you what I'm carrying. Trade my spinning thoughts for your peace.",
    book: "Paul's most joyful letter — written from a Roman prison cell to a church he loved deeply.",
    audience: "The Philippian church, anxious about Paul's chains and their own future.",
    plain: "Don't push anxiety down. Pray it out, name what you're thankful for, and let God hold what you can't.",
  },
  grief: {
    reference: "Psalm 34:18",
    verse: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
    context:
      "David, hunted and afraid, learns God draws nearer in pain — not further. Grief is not a sign of distance.",
    prayer: "Sit with me here. I don't need answers tonight — I need to know I'm not alone.",
    book: "A psalm of David, written while on the run from King Saul, hiding for his life.",
    audience: "Anyone who's ever felt forgotten, hunted, or hollowed out by loss.",
    plain: "God doesn't pull back when you're broken. He moves closer. Grief is not distance from him.",
  },
};

export const contextCards = [
  { title: "Who wrote it", body: "Author, audience, and the moment in their life that shaped these words." },
  { title: "Who it was written to", body: "The original community — their fears, their culture, what they actually needed to hear." },
  { title: "What it means", body: "The verse in its setting, before applied to yours. Truth held in context." },
];

export type PrayerCategory =
  | "Anxiety"
  | "Family"
  | "Faith"
  | "Healing"
  | "Provision"
  | "Direction"
  | "Grief"
  | "Health";

export const categoryTone: Record<PrayerCategory, { hex: string; token: string; label: string }> = {
  Anxiety: { hex: "oklch(0.62 0.19 268)", token: "primary", label: "Anxiety" },
  Family: { hex: "oklch(0.78 0.15 70)", token: "journal", label: "Family" },
  Faith: { hex: "oklch(0.55 0.21 263)", token: "truth", label: "Faith" },
  Healing: { hex: "oklch(0.7 0.15 160)", token: "success", label: "Healing" },
  Provision: { hex: "oklch(0.55 0.24 295)", token: "prayer", label: "Provision" },
  Direction: { hex: "oklch(0.65 0.14 200)", token: "muted", label: "Direction" },
  Grief: { hex: "oklch(0.55 0.18 320)", token: "muted", label: "Grief" },
  Health: { hex: "oklch(0.7 0.15 160)", token: "success", label: "Health" },
};

export const prayerMarkers: { id: string; x: number; y: number; count: number; country: string; category: PrayerCategory }[] = [
  { id: "us", x: 22, y: 40, count: 412, country: "United States", category: "Anxiety" },
  { id: "br", x: 33, y: 68, count: 187, country: "Brazil", category: "Family" },
  { id: "uk", x: 47, y: 32, count: 226, country: "United Kingdom", category: "Grief" },
  { id: "ng", x: 51, y: 58, count: 304, country: "Nigeria", category: "Provision" },
  { id: "in", x: 67, y: 50, count: 358, country: "India", category: "Health" },
  { id: "ph", x: 78, y: 56, count: 142, country: "Philippines", category: "Faith" },
  { id: "kr", x: 80, y: 42, count: 198, country: "South Korea", category: "Healing" },
  { id: "au", x: 84, y: 76, count: 96, country: "Australia", category: "Direction" },
];

export const samplePrayers = [
  { category: "Anxiety", country: "United States", body: "Praying for peace before a hospital visit tomorrow. I keep imagining the worst.", praying: 41 },
  { category: "Family", country: "Brazil", body: "My son hasn't spoken to me in months. Asking for softening on both sides.", praying: 67 },
  { category: "Faith", country: "United Kingdom", body: "Walking through a season of doubt. Pray I'd be honest with God instead of hiding.", praying: 124 },
  { category: "Healing", country: "Nigeria", body: "My mother's surgery is in 6 days. Trusting, but please pray with us.", praying: 88 },
  { category: "Provision", country: "India", body: "Job ended last week. Praying for the next door to open.", praying: 53 },
  { category: "Grief", country: "Philippines", body: "First Christmas without my dad. Asking for one moment of real peace.", praying: 96 },
  { category: "Direction", country: "South Korea", body: "Two job offers, one move. I don't want to choose with fear.", praying: 34 },
  { category: "Healing", country: "Australia", body: "Sober 41 days. Praying for day 42, and the next honest conversation.", praying: 112 },
];

export const livePrayerTicker: { who: string; action: string }[] = [
  { who: "Someone in São Paulo", action: "just prayed for a request from Nigeria" },
  { who: "A reader in Seoul", action: "added a prayer about direction" },
  { who: "Someone in Toronto", action: "committed to pray for 7 days" },
  { who: "A reader in Cape Town", action: "marked a prayer as answered" },
  { who: "Someone in Lagos", action: "encouraged a request from the UK" },
  { who: "A reader in Manila", action: "just prayed for someone grieving" },
];

export const prayerStats = {
  requested: 47,
  answered: 18,
  prayingForMe: 134,
  streak: 12,
};


export const circles = [
  { name: "Family", members: 6, active: 3, hue: "primary" as const },
  { name: "Church", members: 142, active: 18, hue: "prayer" as const },
  { name: "Bible Study", members: 12, active: 5, hue: "truth" as const },
  { name: "Friends", members: 8, active: 2, hue: "journal" as const },
];

export type Mood = "peaceful" | "anxious" | "grateful" | "hopeful" | "weary" | "joyful";

export const moodMeta: Record<Mood, { emoji: string; label: string; tint: string }> = {
  peaceful: { emoji: "🕊", label: "Peaceful", tint: "bg-truth/10 text-truth" },
  anxious: { emoji: "😟", label: "Anxious", tint: "bg-prayer/10 text-prayer" },
  grateful: { emoji: "🙏", label: "Grateful", tint: "bg-success/15 text-success" },
  hopeful: { emoji: "✨", label: "Hopeful", tint: "bg-primary/10 text-primary" },
  weary: { emoji: "😔", label: "Weary", tint: "bg-muted text-muted-foreground" },
  joyful: { emoji: "🌿", label: "Joyful", tint: "bg-journal/15 text-journal" },
};

export type JournalKind = "verse" | "prayer" | "answered" | "reflection";

export const journalTimeline: {
  kind: JournalKind;
  label: string;
  text: string;
  mood: Mood;
  tags: string[];
  body: string;
  meta: string;
}[] = [
  {
    kind: "verse",
    label: "Saved verse",
    text: "Psalm 23:4 — Even though I walk…",
    mood: "peaceful",
    tags: ["scripture", "courage"],
    body: "Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.",
    meta: "Psalm 23:4 · ESV",
  },
  {
    kind: "prayer",
    label: "Prayer",
    text: "For Mom's biopsy results this week.",
    mood: "anxious",
    tags: ["family", "health"],
    body: "For Mom's biopsy results this week. Asking for peace, no matter the news.",
    meta: "Today · 7:42pm",
  },
  {
    kind: "answered",
    label: "Answered",
    text: "Job interview went better than I feared.",
    mood: "grateful",
    tags: ["work", "answered"],
    body: "Job interview went better than I feared. They want to talk again Friday.",
    meta: "Yesterday",
  },
  {
    kind: "reflection",
    label: "Reflection",
    text: "I noticed gratitude before fear today.",
    mood: "hopeful",
    tags: ["growth", "gratitude"],
    body: "I noticed gratitude before fear today. That's new. I want to remember this.",
    meta: "This morning",
  },
];

export const stats: {
  value: number;
  suffix: string;
  label: string;
  literal?: boolean;
  text?: string;
}[] = [
  { value: 66, suffix: "", label: "books of the Bible, in context", literal: true },
  { value: 5, suffix: "", label: "struggles you can search today", literal: true },
  { value: 0, suffix: "", label: "ads, noise, or hidden agendas", literal: true, text: "Zero" },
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

export type TimelineItem = { kind: "share" | "commit" | "answered" | "join"; text: string; when: string };

export const circleTimeline: Record<string, TimelineItem[]> = {
  Family: [
    { kind: "share", text: "Mom shared Psalm 23", when: "2m ago" },
    { kind: "commit", text: "Daniel committed to pray for 7 days", when: "15m ago" },
    { kind: "answered", text: "Your prayer was marked Answered 🎉", when: "1h ago" },
    { kind: "join", text: "New member: Grandma joined", when: "2d ago" },
  ],
  Church: [
    { kind: "share", text: "Pastor James shared Psalm 46:10", when: "8m ago" },
    { kind: "commit", text: "12 members committed to pray for the Martinez family", when: "1h ago" },
    { kind: "answered", text: "Sarah's surgery prayer was answered 🎉", when: "3h ago" },
    { kind: "join", text: "New member: Andre joined", when: "1d ago" },
  ],
  "Bible Study": [
    { kind: "share", text: "Sam shared Romans 8:28", when: "5m ago" },
    { kind: "commit", text: "Priya committed to pray for 3 days", when: "30m ago" },
    { kind: "answered", text: "Marcus's job prayer was answered 🎉", when: "4h ago" },
    { kind: "join", text: "New member: Hannah joined", when: "3d ago" },
  ],
  Friends: [
    { kind: "share", text: "Jess shared a reflection", when: "12m ago" },
    { kind: "commit", text: "You committed to pray for 7 days", when: "2h ago" },
    { kind: "answered", text: "Jess's interview prayer was answered 🎉", when: "1d ago" },
    { kind: "join", text: "New member: Tomás joined", when: "5d ago" },
  ],
};

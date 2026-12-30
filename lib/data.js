// Dates: update to your confirmed schedule.
export const EVENT_START = "2027-01-22T09:00:00+05:30";
export const DATES = "22–24 January 2027";
const board=["Chairperson Name","Vice-Chair Name","Rapporteur Name"];

// level: who the committee is open to. Used on the committee card and detail view.
export const committees = [
  {
    id: "disec",
    abbr: "DISEC",
    icon: "shield",
    name: "Disarmament & International Security Committee",
    level: "School & College",
    agenda: "Deliberation on Preventing a Renewed Global Nuclear Arms Race Amidst the Erosion of Existing Arms Control Frameworks.",
    board: [
      { role: "Chairperson", name: "Aditya Kiran", photo: "/images/disecchair.jpeg" },
      { role: "Vice-Chairperson", name: "Shivahari Pradeepkumar", photo: "/images/disecvc.jpg" },
      { role: "Rapporteur", name: "Nandana Subha Vinukumar", photo: "/images/disecr.jpeg" },
    ],
    image: "/images/figure_1.png",
    navarasa: "Shringara",
  },
  {
    id: "unhrc",
    abbr: "UNHCR",
    icon: "scroll",
    name: "United Nations High Commissioner for Refugees",
    level: "School & College",
    agenda: "Revisiting the 1951 Refugee Convention: Addressing Gaps in Its Implementation and Strengthening the International Framework for Refugee Protection",
    board: [
      { role: "Chairperson", name: "Soheth A Robin", photo: "/images/unhcrchair.jpeg" },
      { role: "Vice-Chairperson", name: "Shyam S Pillai", photo: "/images/unhcrvc.jpg" },
      { role: "Rapporteur", name: "Vani", photo: "/images/unhcrr.jpeg" },
    ],
    image: "/images/figure_2.png",
    navarasa: "Karuna",
  },
  {
    id: "aippm",
    abbr: "AIPPM",
    icon: "vote",
    name: "All India Political Parties Meet",
    level: "School & College",
    agenda: "Discussing the Challenges in India's Existing Electoral System and Examining the Need for Electoral Reforms",
    board: [
      { role: "Moderator", name: "Hariharasudhan", photo: "/images/aippmchair.jpg" },
      { role: "Deputy Moderator", name: "Pramith C Menon", photo: "/images/aippmvc.jpg" },
      { role: "Rapporteur", name: "Elaina", photo: "/images/aippmr.jpeg" },
    ],
    image: "/images/figure_3.png",
    navarasa: "Adbutha",
  },
  {
    id: "unwomen",
    abbr: "UN Women",
    icon: "venus",
    name: "United Nations Entity for Gender Equality and the Empowerment of Women",
    level: "School & College",
    agenda: "Deliberating on the Balance Between Religious Values, State Sovereignty and Universal Women's Rights, with Special Emphasis on Gender Identity",
    board: [
      { role: "Chairperson", name: "Gautam Lakshman Arun", photo: "/images/unwchair.jpeg" },
      { role: "Co-Chairperson", name: "TCA Varshini", photo: "/images/unwvc.jpg" },
      { role: "Rapporteur", name: "Devkrish D", photo: "/images/unwr.jpeg" },
    ],
    image: "/images/figure_4.png",
    navarasa: "Bibhatsa",
  },
  {
    id: "unodc",
    abbr: "UNODC",
    icon: "scale",
    name: "United Nations Office on Drugs and Crime",
    level: "School Delegations",
    agenda: "Deliberating Global Responses to the Illicit Exploitation and Trade of Natural Resources in Developing Countries",
    board: [
      { role: "Chairperson", name: "Abhiram J", photo: "/images/unodcchair.jpeg" },
      { role: "Vice-Chairperson", name: "Jayany Nunna", photo: "/images/unodcvc.jpeg" },
      { role: "Rapporteur", name: "Farhaan Mohammed", photo: "/images/unodcr.jpeg" },
    ],
    image: "/images/figure_5.png",
    navarasa: "Veera",
  },
  {
    id: "flagcon",
    abbr: "DIES IRAE",
    icon: "satellite",
    name: "The Council of the Last Hour",
    level: "School and College - Advanced",
    agenda: "Classified",
    board: [
      { role: "Chairperson", name: "Adithya Krishna Menon", photo: "/images/flagshipchair.jpeg" },
      { role: "Co-Chairperson", name: "Anish G", photo: "/images/flagshipcochair.jpg" },
      { role: "Crisis Director", name: "Siddharth S", photo: "/images/flagshipdirector.jpg" },
    ],
    image: "/images/figure_6.png",
    navarasa: "Raudra",
  },
  {
    id: "ipjournalism",
    abbr: "IP Journalism",
    icon: "newspaper",
    name: "International Press - Journalism",
    level: "School & College",
    agenda: "Reporting voices, revealing truths.",
    board: [
      { role: "Chairperson", name: "Arun Prasath", photo: "/images/ipjchair.jpeg" },
      { role: "Editor-in-Chief", name: "Krishna K", photo: "/images/ipjeic.jpeg" },
    ],
    image: "/images/figure_7.png",
    navarasa: "Bhayanaka",
  },
  {
    id: "ipphoto",
    abbr: "IP Photojournalism",
    icon: "camera",
    name: "International Press - Photojournalism",
    level: "School & College",
    agenda: "Framing the truth in focus.",
    board: [
      { role: "Chairperson", name: "Sankrushi S", photo: "/images/ippchair.jpeg" },
    ],
    image: "/images/figure_8.png",
    navarasa: "Shanta",
  },
  {
    id: "bestofbest",
    abbr: "???",
    icon: "trophy",
    name: "???",
    level: "To be announced",
    teaser: "Details about this committee are coming soon.",
    agenda: "Coming soon",
    board,
    image: "/images/figure_9.png",
    navarasa: "Hasya",
  },
];

// Eligibility shown on the Home and Committees pages. 
export const eligibility=[
 ["School Delegations","Open to school teams across all committees"],
 ["College Delegations","Open to college and university teams across all other committees except UNODC"],
 ["Individual Delegates","No team required - register solo and we'll place you in a committee."],
];

export const days = [
  { 
    d: "Day 1", 
    t: "Opening & First Sessions", 
    items: [["TBA", "Detailed schedule coming soon!"]] 
  },
  { 
    d: "Day 2", 
    t: "Debate & Drafting", 
    items: [["TBA", "Detailed schedule coming soon!"]] 
  },
  { 
    d: "Day 3", 
    t: "Resolutions & Closing", 
    items: [["TBA", "Detailed schedule coming soon!"]] 
  }
];
export const faqs=[
 ["How does a debate begin?","The Chair opens with roll call, then the committee sets the agenda and the speakers' list. Delegates deliver opening statements in order."],
 ["What is a moderated caucus?","A structured debate on a sub-topic with a fixed total time and speaking time per delegate, managed by the Chair."],
 ["What is an unmoderated caucus?","A timed break where delegates move freely to negotiate, form blocs and draft working papers."],
 ["How are resolutions passed?","A draft resolution needs sponsors and signatories to be introduced. It passes by simple majority in most committees; the UNSC also uses the veto."],
];


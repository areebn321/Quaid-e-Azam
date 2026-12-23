import { address, eventSources, gazette, inn, leagueChronology, points, profile, schoolRegister } from "./timeline";

export const biography = [
  {
    id: "early-life", period: "1876–1892", title: "Karachi, family and school",
    paragraphs: [
      "Jinnahbhai Poonja and Mithibai’s son Muhammad Ali was born on 25 December 1876 in Karachi, then a port in British India. His father was a merchant. Wazir Mansion, now a house museum, is traditionally associated with the family’s years in the city.",
      "The register at Sindh Madrasatul Islam lists the boy as Muhamedally Jinnahbhoy. On 14 July 1887 he entered the English branch, having already studied in Gujarati. He later attended the Christian Mission High School before leaving for England in 1892.",
    ],
    sources: [["School register · SMIU", schoolRegister], ["Family history", eventSources[1876].url]],
    related: "/places#wazir-mansion", link: "Visit Wazir Mansion",
  },
  {
    id: "biography-the-law", period: "1893–1906", title: "From Lincoln’s Inn to the Bombay courts",
    paragraphs: [
      "In London, Jinnah applied for an exemption from the Latin paper in the entrance examination for Lincoln’s Inn. His petition survives in the Inn’s archives. He entered the Inn on 5 June 1893 and qualified to practise as a barrister on 29 April 1896.",
      "Back in British India, Jinnah enrolled at the Bombay High Court in August 1896. In 1900 he spent several months as an acting magistrate. He attended a Congress session in Bombay in 1904 and spoke as a delegate in 1906.",
    ],
    sources: [["Lincoln’s Inn · petition", "https://www.lincolnsinn.org.uk/library-archives/tales-from-the-archive/april-2016-jinnah/"], ["Call to the Bar", inn], ["Bombay High Court", "https://bombayhighcourt.gov.in/bhc/vmuseum/applications/Mahomed%20Alli%20Jinnah/MAJinnah.html"], ["Chronology", eventSources[1900].url]],
    related: "/gallery#photo-barrister-1910", link: "View the barrister’s portrait",
  },
  {
    id: "biography-constitutional-programme", period: "1913–1929", title: "An agreement, then a parting of ways",
    paragraphs: [
      "When Jinnah joined the Muslim League in 1913, he continued to work with Congress. He presided over the League’s 1916 session in Lucknow, where the two parties approved a shared plan for reform. By 1920, disagreement over Gandhi’s campaign of non-cooperation led him to leave Congress.",
      "These years also brought changes at home. Jinnah married Rattanbai Petit in 1918. Their daughter Dina was born in London the following year. Rattanbai died in Bombay in February 1929.",
      "The next month, in Delhi, Jinnah presented his Fourteen Points. One proposal reserved at least a third of seats in the central legislature for Muslims. Another left powers that the constitution did not assign to the centre with the provinces.",
    ],
    sources: [["National Assembly chronology", eventSources[1929].url], ["Fourteen Points", points]],
    related: "/movement#lucknow-pact-1916", link: "Read about the Lucknow Pact",
  },
  {
    id: "biography-movement", period: "1930–1946", title: "London, Delhi and the League",
    paragraphs: [
      "Jinnah took part in the Round Table Conferences in London on India’s political future. He stayed in England to practise law. In 1934, during a visit to Delhi, he became president of a reunited Muslim League and called for its provincial branches to be revived.",
      "In March 1940, Jinnah chaired the League’s Lahore session. The resolution it adopted proposed independent states in two regions with Muslim majorities. In April 1946 a convention of League legislators in Delhi called for one sovereign state.",
      "The issue remained open as Jinnah negotiated with the British Cabinet Mission. The League first accepted the mission’s plan and then withdrew support amid disagreements over the grouping of provinces.",
    ],
    sources: [["Muslim League chronology", leagueChronology], ["National Assembly chronology", gazette + "#page=8"]],
    related: "/movement#negotiations", link: "Follow the negotiations",
  },
  {
    id: "biography-independence", period: "1947", title: "Two offices in a new country",
    paragraphs: [
      "In June the League’s council endorsed the plan to partition British India. Pakistan’s Constituent Assembly met in Karachi on 10 August. On 11 August its members elected Jinnah president. His address that day set out their tasks as lawmakers and spoke of the rights of citizens of different faiths.",
      "The transfer ceremony took place on 14 August. On 15 August Jinnah took the oath as Governor-General and appointed a cabinet headed by Liaquat Ali Khan. The new government faced the immediate task of helping refugees displaced by partition.",
    ],
    sources: [["Assembly history", "https://na.gov.pk/en/content.php?id=75"], ["11 August address", address], ["Governor-General and cabinet", eventSources[1947].url], ["Government profile", profile]],
    related: "/speeches#constituent-assembly-1947", link: "Read the address",
  },
  {
    id: "final-years", period: "1948", title: "The last year in office",
    paragraphs: [
      "As his health declined, Jinnah spent time away from Karachi. He returned to the city shortly before his death on 11 September 1948. His term as Governor-General lasted little more than a year.",
      "Today his mausoleum stands in Karachi. A different record of his life survives in the Quaid-i-Azam Papers, where researchers can follow his work through his correspondence.",
    ],
    sources: [["Quaid-i-Azam Foundation", eventSources[1876].url], ["Term of office", profile], ["National Archives", "https://www.archives.gov.pk/MajorCollections.php"]],
    related: "/places#mazar-e-quaid", link: "See Mazar-e-Quaid",
  },
];

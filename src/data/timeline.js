export const gazette = "https://na.gov.pk/uploads/documents/1393237355_142.pdf";
export const leagueChronology = "https://nihcr.edu.pk/Downloads/Chronology.pdf";
export const schoolRegister = "https://www.smiu.edu.pk/pdf/Makers-of-Modern-Sindh-Feb-2020.pdf#page=21";
export const inn = "https://www.lincolnsinn.org.uk/wp-content/uploads/2020/05/Annual-Review-2017.pdf#page=120";
export const profile = "https://pid.gov.pk/site/profile/1";
export const address = "https://na.gov.pk/en/content.php?id=74";
export const points = "https://www.constitutionofindia.net/historical-constitution/jinnahs-fourteen-points/";

const assembly = (page) => ({ name: "National Assembly Gazette · life chronology", url: gazette + "#page=" + page });
const league = { name: "NIHCR · Muslim League chronology", url: leagueChronology };

export const eventSources = {
  1876: { name: "Quaid-i-Azam Foundation · family and early life", url: "https://www.quaidiazamfoundation.org/?page_id=5218" },
  1887: { name: "Sindh Madressatul Islam University · school register", url: schoolRegister },
  1892: assembly(6),
  1896: { name: "Lincoln’s Inn · admission and call to the Bar", url: inn },
  1900: assembly(6),
  1913: assembly(6),
  1916: { ...league, url: leagueChronology + "#page=17" },
  1929: assembly(6),
  1934: league,
  1940: league,
  1946: assembly(8),
  1947: assembly(9),
  1948: { name: "Government of Pakistan · biographical profile", url: profile },
};

export const timeline = [
  { year:"1876", date:"25 December 1876", title:"Birth in Karachi", category:"Life", description:"Muhammad Ali Jinnah was born in Karachi to Jinnahbhai Poonja and Mithibai. Karachi was then a cosmopolitan port city within British India.", detail:"His precise place of birth is traditionally associated with Wazir Mansion, now protected as a national monument." },
  { year:"1887", date:"14 July 1887", title:"School in Karachi", category:"Life", description:"Jinnah enrolled in the secondary school at Sindh Madrasatul Islam. He later attended Christian Missionary Society High School.", detail:"The school register records four years of primary education in Gujarati before he joined the English branch." },
  { year:"1892", date:"1892", title:"Journey to England", category:"Education", description:"Jinnah left Karachi for England. In London he chose a career in law.", detail:"In 1893 he entered Lincoln’s Inn, one of the institutions that train barristers." },
  { year:"1896", date:"29 April 1896", title:"Called to the Bar", category:"Career", description:"Jinnah was called to the English Bar at Lincoln's Inn and returned to British India to begin practice.", detail:"He established a legal career in Bombay and became noted for his command of constitutional argument." },
  { year:"1900", date:"1900", title:"Legal and Public Life", category:"Career", description:"Alongside his legal career in Bombay, Jinnah spent several months as an acting magistrate.", detail:"For a time, the young lawyer heard cases from the bench as well as arguing them in court." },
  { year:"1913", date:"1913", title:"Joined the Muslim League", category:"Politics", description:"Jinnah joined the All-India Muslim League while continuing his association with the Indian National Congress.", detail:"Working with both parties put him in a position to help negotiate a joint proposal for reform." },
  { year:"1916", date:"December 1916", title:"Lucknow Pact", category:"Politics", description:"Jinnah helped negotiate the Lucknow Pact between the Congress and the Muslim League.", detail:"Both parties sought greater self-government. They also agreed that Muslim voters would choose their own representatives in separate elections." },
  { year:"1929", date:"28 March 1929", title:"Fourteen Points", category:"Politics", description:"In Delhi, Jinnah presented the Fourteen Points in response to the Nehru Report on constitutional reform.", detail:"He called for provinces to control more of their own affairs and for guarantees that minorities would have a voice in government." },
  { year:"1934", date:"1934", title:"Return to Active Leadership", category:"Politics", description:"After several years in London, Jinnah visited Delhi. Two groups of the Muslim League reunited and elected him president.", detail:"The League set about reviving its provincial branches, giving it a base for future elections." },
  { year:"1940", date:"22–24 March 1940", title:"Lahore Resolution", category:"Pakistan Movement", description:"At its Lahore session, the Muslim League adopted a call for independent states in Muslim-majority areas of north-western and eastern India.", detail:"The resolution left the borders open. In 1946, League legislators called for a single independent state." },
  { year:"1946", date:"1946", title:"Constitutional Negotiations", category:"Pakistan Movement", description:"After the elections, Jinnah met the British Cabinet Mission to discuss how India would be governed after British rule.", detail:"The League accepted the plan in June and later withdrew its support. The parties could not agree on how provinces would be grouped." },
  { year:"1947", date:"11–15 August 1947", title:"Independence and Governor-General", category:"Independence", description:"On 11 August, the Constituent Assembly elected Jinnah president. The transfer of power ceremony took place on 14 August. He took the oath as Pakistan’s first Governor-General on 15 August.", detail:"The Assembly had to write a constitution and make laws. Jinnah asked its members to treat citizens equally." },
  { year:"1948", date:"11 September 1948", title:"Death in Karachi", category:"Legacy", description:"Jinnah died in Karachi after a period of illness. Mazar-e-Quaid now marks his burial place.", detail:"His public speeches and constitutional leadership remain central to Pakistan's historical and political memory." },
];

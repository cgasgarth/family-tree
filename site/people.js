// One record per person. The number is the ancestor number: the father of n is 2n, the mother is 2n+1.
const PEOPLE = {
1: {
  key: "connor",
  line: "gasgarth",
  given: "Connor",
  last: "Gasgarth",
  story: [
    "This chart holds 72 of your ancestors, across nine generations counting you. Among them are a mill girl who was spinning cotton at ten, a man whose doughnut machine stopped traffic, soldiers from both sides of the Civil War, and several preachers.",
    "Your mother’s Houston and Rich lines and your father’s Overman line are the best documented. The Gasgarth line still stops at one missing link: the father of Donald Sr. is likely, but not confirmed."
  ]
},
2: {
  key: "donald-jr",
  line: "gasgarth",
  given: "Donald",
  last: "Gasgarth Jr."
},
3: {
  key: "valarie",
  line: "datz",
  given: "Valarie",
  last: "Datz",
  full: "Valarie Datz Gasgarth"
},
4: {
  key: "donald-sr",
  line: "gasgarth",
  given: "Donald",
  last: "Gasgarth Sr.",
  conf: "high",
  story: [
    "Founder of Gasgarth Ford in Port Charlotte, Florida. The family thinks he came from Ontario, Canada."
  ],
  next: "His long-form birth certificate may name both parents.",
  src: [
    ["Daily Sun, 2020","https://www.yoursun.com/charlotte/long-time-gasgarth-ford-dealership-sold-employees-to-remain/article_c1fd9fa4-4952-11eb-814b-3fde952e20d4.html"]
  ]
},
5: {
  key: "berle",
  line: "overman",
  given: "Berle",
  last: "Overman",
  full: "Berle Overman Diefenderfer",
  story: [
    "Berle’s parents were Earl Overman and Addellyce Austin."
  ],
  src: [
    ["Ocala notice, 2004","https://www.ocala.com/story/news/2004/07/26/obituaries/31313857007/"]
  ]
},
6: {
  key: "richard",
  line: "datz",
  given: "Richard Ronald",
  last: "Datz Sr.",
  years: "1936–2017",
  face: "A6-1",
  conf: "high",
  story: [
    "Richard, known as Dick, was born in Brooklyn, New York. He served in the Marine Corps and later settled in Marietta, Georgia.",
    "They share a grave site in Georgia National Cemetery."
  ],
  events: [
    ["1936","Born October 29 in Brooklyn, New York."],
    ["2017","Died August 3 in Marietta, Georgia. Buried in Georgia National Cemetery."]
  ],
  next: "His parents are likely but rest on grave pages and an index. A birth record would confirm them.",
  photos: [
    ["A6-1","Headstone, Georgia National Cemetery"]
  ],
  src: [
    ["Obituary","https://www.collinsfuneralhome.org/obituaries/richard-datz-sr"],
    ["Find a Grave","https://www.findagrave.com/memorial/182074902"]
  ]
},
7: {
  key: "joyce",
  line: "houston",
  given: "Joyce Muriel",
  last: "Houston",
  full: "Joyce Muriel Houston Datz",
  years: "1939–2012",
  face: "A7-1",
  conf: "high",
  story: [
    "Joyce grew up in Cobb County as one of five children. In 1950, when she was 10, her father was a car mechanic and her mother kept house. She was the second oldest at home.",
    "She married Richard Datz, a Marine Corps veteran. They share a grave site in Georgia National Cemetery."
  ],
  events: [
    ["1939","Born May 9 in Georgia."],
    ["1950","Aged 10, living in Cobb County with her parents, Leo and Mary, a brother and three sisters."],
    ["2012","Died December 1 in Marietta. Buried with Richard in Georgia National Cemetery."]
  ],
  photos: [
    ["A7-1","Joyce Houston Datz"],
    ["A7-4","Headstone, Georgia National Cemetery"],
    ["A7-3","Headstone with flowers"],
    ["A7-1950","1950 census, Cobb County: Leo and Mary Houston with Joyce, age 10","strip"]
  ],
  src: [
    ["1950 census search","https://1950census.archives.gov/search/?county=Cobb&name=Leo%20Houston&page=1&state=GA"],
    ["Obituary","https://www.mayeswarddobbins.com/obituaries/Joyce-Houston-Datz?obId=47928860"],
    ["Find a Grave","https://www.findagrave.com/memorial/102215684"]
  ]
},
8: {
  key: "donald-gasgarth",
  line: "gasgarth",
  given: "Donald",
  last: "Gasgarth",
  full: "Donald Gasgarth (probably Donald John)",
  open: true,
  conf: "medium",
  story: [
    "Bette divorced a Donald Gasgarth in Broward County, Florida, in 1958. He is probably Donald John Gasgarth, who was born in Boston in 1917 and died there in 1994. That man’s father was an English-born fireman in Waltham, Massachusetts, and his mother came from Ireland.",
    "A Donald Gasgarth worked in the Toronto flower trade in the 1940s, rising from clerk to secretary-treasurer of Concord Floral. The surname is very rare, so he may be the same man. No record yet names him as Donald Sr.’s father."
  ],
  events: [
    ["1917","Donald John Gasgarth born March 3 in Boston."],
    ["1920","Aged 2, living in Waltham, Massachusetts, if this is Donald John."],
    ["1940","A Donald Gasgarth is a clerk at Concord Floral in Toronto."],
    ["1943","He is secretary-treasurer of the same company."],
    ["1951","He is a salesman, rooming in Toronto."],
    ["1958","Donald and Betty Gasgarth divorce in Broward County, Florida."],
    ["1994","Donald John Gasgarth dies April 15. Last residence Boston."]
  ],
  next: "The 1958 Broward divorce file, or an Ontario marriage record about 1940-45, would confirm him and give Bette’s birth name.",
  leads: [
    {"conf":"low","chain":["May Gasgarth (widow of Wm T)","Donald Gasgarth, Toronto florist"],"note":"Verified on directory images: May is a widow in 1928; Donald is a Concord Floral clerk in 1940, secretary-treasurer in 1943 (h C10, 56 Maitland), a salesman rooming at 78 Petman in 1951; Betty alone at 34-414 Jarvis in 1953-54. Nothing links them to Donald Sr.","src":[["Toronto directory, 1943","https://archive.org/details/torontocitydirectory1943"],["Toronto directory, 1953","https://archive.org/details/torontocitydirectory1953"]]},
    {"conf":"low","chain":["William R Gasgarth + Mary, Waltham 1921","May Gasgarth, Toronto widow 1928"],"note":"The Waltham annual listing (image read) puts William R (45, foreman) and Mary (29) at 85 Pond Street. The 1920 census image shows William and Clement Douglas as Mae’s stepsons - her sons by an earlier marriage - so the Ancestry stub that makes them William’s sons is wrong.","src":[["Waltham listing, 1921","https://archive.org/details/walthamannuallis1921walt/page/n36"]]},
    {"conf":"low","chain":["William Rood Gasgarth + Mae Lawler","Donald John Gasgarth (1917–1994)"],"note":"A Boston-born Gasgarth whose parents’ names match the Toronto couple. He is buried at St Joseph Cemetery, West Roxbury. This is a guess, not a link.","src":[["Find a Grave","https://www.findagrave.com/memorial/241297138/donald-gasgarth"]]},
    {"conf":"low","chain":["Jane Gasgarth (widow) + John Blackler","William Rood Blackler (b. 1876 Southampton)","William Rood Gasgarth"],"note":"FreeBMD shows Peter Gasgarth died in 1873, and Jane Gasgarth married in West Derby in 1875 on the same page as John Blackler. A Royal Navy record for William Rood Blackler (birth day 29 March) corroborates it. If it holds, the Gasgarth line is a surname descent only. The GRO birth certificate would decide.","src":[["TNA record","https://discovery.nationalarchives.gov.uk/details/r/D7086557"]]}
  ],
  src: [
    ["1920 census, Waltham","https://archive.org/details/14thcensusofpopu719unit/page/n583"],
    ["Toronto directory, 1943","https://archive.org/details/torontocitydirectory1943"]
  ]
},
9: {
  key: "bette",
  line: "unknown",
  given: "Bette L.",
  last: "Buckley",
  years: "1920–2010",
  conf: "medium",
  story: [
    "Bette was married twice. Her marriage to Donald Gasgarth ended in 1958 in Broward County, Florida. In 1971 she married William H. Buckley, and they were together for 35 years.",
    "She died in Punta Gorda, Florida, at 89. Her surname at birth is not known, so a whole branch of the family is still missing."
  ],
  events: [
    ["1920","Born August 23."],
    ["1958","Divorced Donald Gasgarth in Broward County, Florida."],
    ["1971","Married William H. Buckley in Broward County on May 29."],
    ["2006","William died. His obituary says they were married 35 years."],
    ["2010","Died March 25 in Punta Gorda, Florida."]
  ],
  next: "An Ontario marriage record about 1940-45, or her sons’ birth registrations, would give her birth name.",
  leads: [
    {"conf":"low","chain":["Betty Gasgarth, 34-414 Jarvis","Bette L. Gasgarth?"],"note":"The 1953-54 Toronto directories list Betty Gasgarth at the address Donald had left in 1951. She could be Bette, but no record says so.","src":[["Toronto directory, 1953","https://archive.org/details/torontocitydirectory1953"]]}
  ],
  src: [
    ["SSDI search","https://www.ancestry.com/search/collections/3693/?name=Bette_Buckley"],
    ["Florida marriage index","https://www.ancestry.com/search/collections/8784/?name=_Gasgarth&name_x=_1"]
  ]
},
10: {
  line: "overman",
  given: "Earl Berton",
  last: "Overman",
  years: "1913–1998",
  conf: "high",
  story: [
    "Earl was the youngest son of an Indianapolis streetcar man. In 1939 he was driving a bus for the same transit company, Indianapolis Railways, and living with his parents. That April he married Addellyce Austin.",
    "He held a science degree and became a teacher. The city directories place him at Beech Grove High School in 1949 and Lawrence Central High School in 1956. He died in Florida and is buried beside Addellyce in Avon Park."
  ],
  events: [
    ["1913","Born June 18 in Scottsburg, Indiana."],
    ["1934","Listed as a student in Indianapolis."],
    ["1939","Married Addellyce Austin in Indianapolis on April 10, Easter Monday. The notice gives him a B.Sc. degree. His brother stood up with him."],
    ["1939","Bus operator for Indianapolis Railways."],
    ["1940","Living in Thorntown, Indiana. His draft card names Addellyce."],
    ["1949","Teaching at Beech Grove High School."],
    ["1956","Teaching at Lawrence Central High School."],
    ["1998","Died in Highlands County, Florida. Buried in Avon Park."]
  ],
  next: "Berle’s birth record or the 1950 census would confirm that he is Berle’s father.",
  photos: [
    ["A10-1939","Wedding notice, Peterborough Examiner, 19 April 1939","doc"],
    ["A10-1","Shared marker, Lakeview Memorial Gardens, Avon Park"]
  ],
  src: [
    ["Indianapolis directory, 1939","https://archive.org/details/polksindianapoli1939unse"],
    ["Peterborough Examiner, 19 April 1939","https://archive.org/details/peterboroughexaminer1935110719351219"],
    ["Indianapolis directory, 1949","https://archive.org/details/polksindianapoli1949unse"],
    ["Find a Grave","https://www.findagrave.com/memorial/74784849/earl_berton-overman"]
  ]
},
11: {
  line: "austin",
  given: "Addellyce Flora",
  last: "Austin",
  years: "1916–2004",
  conf: "high",
  story: [
    "Addellyce was called Bessie. She was born in Brooklyn while her father was working in New York. By 1923 she was a schoolgirl in Peterborough, Ontario, where he ran a doughnut shop and tea room. She later went to school in Indianapolis and came home for the summers.",
    "In 1938 Earl Overman joined the family at their summer cottage. They married in Indianapolis the next spring. The bride wore dawn-blue crepe with gardenias and white iris. The “Mrs. Austin” named in the wedding notice was Bertha, who was probably her stepmother."
  ],
  events: [
    ["1916","Born in October in Brooklyn, New York."],
    ["1923","A pupil at school in Peterborough, Ontario."],
    ["1927","At school in Indianapolis, home in Peterborough for the summer."],
    ["1937","Listed as a student in the Indianapolis directory."],
    ["1938","Spent the summer at the family cottage with Earl Overman."],
    ["1939","Married Earl on April 10 in a dawn-blue crepe dress, with gardenias and white iris."],
    ["2004","Died in July in Ocala, Florida."]
  ],
  next: "Her 1916 Brooklyn birth certificate would document her parents.",
  photos: [
    ["A10-1939","Wedding notice, Peterborough Examiner, 19 April 1939","doc"],
    ["A10-1","Shared marker, Lakeview Memorial Gardens, Avon Park"]
  ],
  src: [
    ["Peterborough Examiner, 19 April 1939","https://archive.org/details/peterboroughexaminer1935110719351219"],
    ["Ocala notice, 2004","https://www.ocala.com/story/news/2004/07/26/obituaries/31313857007/"],
    ["Find a Grave","https://www.findagrave.com/memorial/74784953/addellyce-flora-overman"]
  ]
},
12: {
  line: "datz",
  given: "Vladimir",
  last: "Datz",
  years: "1910–1985",
  conf: "medium",
  story: [
    "Vladimir was born in New York and died in Brooklyn. In the early 1960s the telephone book listed him in Greenpoint, a Brooklyn neighborhood. His full name was Vladimir William Melko Datz.",
    "He shares a gravestone with George and Julia Basalyga. How they were related is not known."
  ],
  events: [
    ["1910","Born April 4 in New York."],
    ["1962","Listed in the Brooklyn telephone book about this year."],
    ["1985","Died January 11 in Brooklyn. Buried in Mount Olivet Cemetery, Maspeth, under a stone shared with George and Julia Basalyga."]
  ],
  next: "His birth certificate or Social Security application should name his parents. Julia Basalyga may be his mother, but that is only a guess.",
  src: [
    ["Brooklyn telephone book, 1962","https://archive.org/details/brooklynnewyorkc1962newy"],
    ["Find a Grave","https://www.findagrave.com/memorial/112479665"]
  ]
},
13: {
  line: "babul",
  given: "Mary Josephine",
  last: "Babul",
  years: "1916–1997",
  conf: "high",
  story: [
    "Mary grew up in a Polish-speaking home in the mill town of Central Falls, Rhode Island. In 1920 she was three, the second youngest of five children. Her father worked in an iron foundry and her mother was a weaver.",
    "She was 19 when her father drowned in New York. She later married Vincent Giglio and is buried in Pawtucket, in the same cemetery as her parents."
  ],
  events: [
    ["1916","Born January 5 in Rhode Island, probably in Central Falls."],
    ["1920","Aged 3, living in Central Falls with her parents, three sisters and a brother."],
    ["1935","Her father drowned in New York when she was 19."],
    ["1997","Died June 23. Buried in Notre Dame Cemetery, Pawtucket."]
  ],
  next: "Her 1916 Rhode Island birth record.",
  photos: [
    ["A26-1920","1920 census, Central Falls: Felix and Caroline Babul with their children","strip"]
  ],
  src: [
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Ancestry index","https://www.ancestry.com/genealogy/records/mary-babul-24-3v7z5n"]
  ]
},
14: {
  key: "leo",
  line: "houston",
  given: "Leo Raymond",
  last: "Houston",
  years: "1895–1975",
  conf: "high",
  story: [
    "Leo grew up in Coweta County, where his father oversaw road work. His father died when he was 14. The 1930 census marks him as a First World War veteran.",
    "By 1930 he owned a car repair shop in Cobb County. His mother lived with him, and his wife’s brother worked as a mechanic. His first wife, Jimmie Susie Crain, died in January 1934. He married Mary the next year and they raised five children. At 54 he was still working as a mechanic."
  ],
  events: [
    ["1895","Born February 26 in Georgia. The 1900 census also says February 1895."],
    ["1900","Aged 5, living in Coweta County with Rigdon and Jennie."],
    ["1909","His father died."],
    ["1923","Married Jimmie Susie Crain in Heard County on December 9."],
    ["1930","Owns an auto repair shop in Cobb County. His mother lives with him and his wife’s brother works as a mechanic. The census marks him as a World War veteran."],
    ["1934","Jimmie died on January 25, aged 36."],
    ["1935","Married Mary, then Mrs. Mary Davis, on October 7."],
    ["1950","Auto mechanic, 54, working 44 hours a week."],
    ["1975","Died March 17 in DeKalb County. Buried in Kennesaw Memorial Park."]
  ],
  next: "His military service record would confirm what he did in the First World War.",
  photos: [
    ["A14-1","Shared marker, Kennesaw Memorial Park"],
    ["A14-1900","1900 census, Coweta County: Rigdon and Jennie Houston with Leo, age 5","strip"],
    ["A14-1930","1930 census, Cobb County: Leo Houston, his first wife, children and mother Jennie","strip"],
    ["A7-1950","1950 census, Cobb County: Leo and Mary Houston with Joyce, age 10","strip"]
  ],
  src: [
    ["1900 census, Rigdon’s household","https://archive.org/details/12thcensusofpopu190unit/page/n295"],
    ["1930 census, Houston household","https://archive.org/details/georgiacensus00reel347/page/n569"],
    ["Find a Grave","https://www.findagrave.com/memorial/80259476"]
  ]
},
15: {
  key: "mary",
  line: "rich",
  given: "Mary Elizabeth",
  last: "Rich",
  full: "Mary Elizabeth Rich Houston",
  years: "1911–1987",
  conf: "high",
  story: [
    "Mary grew up in a working family in Cobb County. By 18 she was running a machine in a knitting mill while her father worked at a marble mill nearby. She married Harvey Davis that summer. What became of him is not known.",
    "In 1935 she married Leo Houston, a widowed garage owner from the same small town. In 1950 they had five children at home. When her mother died in 1976, Mary was the one who gave the family details for the death certificate."
  ],
  events: [
    ["1911","Born September 27 in Georgia."],
    ["1930","A Mary E. Rich, 18, runs a machine in a knitting mill in Cobb County and lives with Andrew and Betsy Rich."],
    ["1930","A Mary Rich married Harvey Davis on July 26."],
    ["1935","Married Leo Houston on October 7 as Mrs. Mary Davis."],
    ["1950","Raising five children in Cobb County. She had finished ninth grade."],
    ["1976","Gave the details for her mother’s death certificate."],
    ["1987","Died June 22 in Fulton County. Buried with Leo in Kennesaw Memorial Park."]
  ],
  next: "Harvey Davis’s record. What became of Mary’s first husband is not known.",
  photos: [
    ["A14-1","Shared marker, Kennesaw Memorial Park"],
    ["A15-1930","1930 census, Cobb County: Andrew and Betsy Rich with Mary E., age 18","strip"],
    ["A7-1950","1950 census, Cobb County: Leo and Mary Houston with Joyce, age 10","strip"],
    ["A31-1976","Dollie Rich’s death certificate, 1976. Mary Houston signs as “daughter”","doc"]
  ],
  src: [
    ["Dollie’s death certificate, 1976","https://ancestors.familysearch.org/en/KD12-LPK"],
    ["1930 census, Rich household","https://archive.org/details/georgiacensus00reel347/page/n564"],
    ["Find a Grave","https://www.findagrave.com/memorial/80259618"]
  ]
},
20: {
  given: "Charles H.",
  last: "Overman",
  years: "1877–1967",
  conf: "high",
  story: [
    "Charles spent about twenty years on the Indianapolis streetcars. The directories first call him a conductor and later a car operator. He was still working in 1945, when he was about 67.",
    "He and Leota raised ten children: Edna, Blanche, Freda, Delma, Noel, Thomas, Bernice, James, Earl and Daisy. What he did before the 1920s is not known."
  ],
  events: [
    ["1877","Born in Scottsburg, Indiana."],
    ["1899","Married Leota Mount on March 1."],
    ["1928","Streetcar conductor in Indianapolis."],
    ["1936","Listed as a car operator."],
    ["1939","Living in Indianapolis when his youngest son, Earl, married."],
    ["1945","Still an operator for Indianapolis Railways."],
    ["1967","Died in Indianapolis."]
  ],
  next: "The 1900 and 1910 census, to show his earlier work in Scott County.",
  src: [
    ["Indianapolis directory, 1930","https://archive.org/details/citydir1930cdap"],
    ["Indianapolis directory, 1945","https://archive.org/details/polksindianapoli1945unse"],
    ["Find a Grave","https://www.findagrave.com/memorial/61779206/charles_h-overman"]
  ]
},
21: {
  given: "Leota Mary",
  last: "Mount",
  years: "1879–1950",
  conf: "high",
  story: [
    "Leota was a one-year-old on her parents’ farm in Finley Township when the census taker called in 1880. He spelled her name “Leotie”.",
    "She married Charles Overman at 20 and raised ten children. By the late 1920s the family was in Indianapolis, where Charles worked on the streetcars."
  ],
  events: [
    ["1879","Born in Scott County, Indiana."],
    ["1880","Aged 1, on the farm with her parents and her sister Olive, 2."],
    ["1899","Married Charles Overman on March 1."],
    ["1930","Living in Indianapolis with Charles."],
    ["1950","Died in Indianapolis."]
  ],
  photos: [
    ["A21-1880","1880 census, Scott County: Thomas and Mary Mount with Olive and “Leotie”, age 1","strip"]
  ],
  src: [
    ["1880 census, Mount household","https://archive.org/details/10thcensus0309unit/page/n542"],
    ["Find a Grave","https://www.findagrave.com/memorial/61779133/leota_mary-overman"]
  ]
},
22: {
  given: "Edward M.",
  last: "Austin",
  conf: "medium",
  story: [
    "Edward knew how to draw a crowd. In August 1922 he opened a doughnut shop in Peterborough, Ontario, with the machine working in the window. So many people stopped to watch that the police ordered him to shut it down. He told the newspaper he had put on displays like that as New York manager of the Beechnut Packing Company, and that his lawyers now had the matter.",
    "The Downyflake grew into a tea room, then banquet rooms, and by 1929 it was Austin’s Dining Rooms, where local clubs held their dances. One winter he called off his weekly dance to make way for a relief benefit. By the late 1930s the restaurant was behind him and he was working at Outboard Marine."
  ],
  events: [
    ["1916","His daughter Addellyce was born in Brooklyn."],
    ["1922","Opened the Downyflake doughnut shop in Peterborough. Police stopped his window display because of the crowds."],
    ["1927","Opened new banquet and dining rooms in April."],
    ["1929","Renamed the business Austin’s Dining Rooms."],
    ["1930","Called to Indianapolis by the death of his mother."],
    ["1939","His daughter married in Indianapolis. He was working at Outboard Marine about this time."],
    ["1946","Last listed in the Peterborough directory."]
  ],
  next: "A 1900 or 1910 census that shows his parents and birthplace.",
  leads: [
    {"chain":["Amanda A. Austin of Indianapolis","Edward M. Austin"],"note":"Edward’s mother died in Indianapolis in spring 1930. An Amanda Austin was living there in 1929 with Pierce and Flora Landers, and Addellyce lived with Flora in 1937. So Amanda may be his mother and Flora his sister. One newspaper item calls Flora his wife’s sister instead, so this is not settled.","src":[["Indianapolis directory, 1929","https://archive.org/details/polksindianapoli1929unse"],["Indianapolis directory, 1937","https://archive.org/details/polksindianapoli1937unse"]]}
  ],
  src: [
    ["Peterborough Examiner, 1922","https://archive.org/details/peterboroughexaminer"],
    ["Peterborough Examiner, 1927–1941","https://archive.org/details/peterboroughexaminer1935110719351219"],
    ["Peterborough directory, 1925","https://archive.org/details/vernonscityofpet1925vern"],
    ["Find a Grave","https://www.findagrave.com/memorial/74784953/addellyce-flora-overman"]
  ]
},
23: {
  given: "Addellyce E.",
  last: "Gouy",
  conf: "medium",
  story: [
    "Only her name is known. It comes from her daughter’s Social Security entry.",
    "She was probably gone from Edward’s life by the 1920s. The Mrs. Austin who lived with him in Peterborough was Bertha Telford, a former New York nurse who had served in France in the First World War. Whether Addellyce died or the couple parted is not known."
  ],
  events: [
    ["1916","Her daughter Addellyce was born in Brooklyn in October."]
  ],
  next: "Her daughter’s 1916 Brooklyn birth certificate.",
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/74784953/addellyce-flora-overman"],
    ["Peterborough Examiner, 1927–1941","https://archive.org/details/peterboroughexaminer1935110719351219"]
  ]
},
26: {
  given: "Felix",
  last: "Babul",
  years: "1886–1935",
  conf: "high",
  story: [
    "Felix was a Polish speaker from the Vilnius area, which was then part of the Russian Empire. He came to America in 1907. In 1920 he was working in an iron foundry in Central Falls, Rhode Island, and renting a home for his wife, five children and a boarder from the same part of the world.",
    "In January 1935 he was found drowned in the East River in Manhattan, far from his home in Pawtucket. The medical examiner could not say how it happened. His last job was listed as kitchen man. He was brought back to Pawtucket for burial."
  ],
  events: [
    ["1886","Born September 26 in Vilna, by an index."],
    ["1907","Came to the United States, by the 1920 census."],
    ["1920","Working in an iron foundry in Central Falls, Rhode Island."],
    ["1935","Died about January 8, drowned in the East River at 22nd Street, Manhattan. Buried in Notre Dame Cemetery, Pawtucket."]
  ],
  next: "His Rhode Island naturalization papers should give his birthplace in full.",
  photos: [
    ["A26-1","Felix Babul’s death certificate, January 1935","doc"],
    ["A26-1920","1920 census, Central Falls: Felix and Caroline Babul with their children","strip"]
  ],
  src: [
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Death certificate, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6550806"],
    ["Ancestry index","https://www.ancestry.com/genealogy/records/felix-babul-24-6q3tk1"]
  ]
},
27: {
  given: "Karolina",
  last: "Herhel",
  years: "about 1887–1976",
  conf: "high",
  story: [
    "Karolina was born in Galicia, a Polish region then ruled by Austria. She came to America in 1906. In 1920 she was a weaver in a mill while raising five children, the youngest six months old.",
    "She was widowed in 1935 and lived until 1976. Two newspaper obituaries, as quoted on grave pages, give her maiden name as Herhel or Herchel. One index says Wojcik, which has less support."
  ],
  events: [
    ["1887","Born about this year in Galicia. The 1920 census suggests about 1890."],
    ["1906","Came to the United States."],
    ["1916","Her daughter Mary was born in Rhode Island."],
    ["1920","Weaving in a mill in Central Falls, Rhode Island, with five children at home."],
    ["1935","Widowed."],
    ["1976","Died. Buried in Notre Dame Cemetery, Pawtucket."]
  ],
  next: "Mary’s birth record, to settle her maiden name.",
  photos: [
    ["A26-1920","1920 census, Central Falls: Felix and Caroline Babul with their children","strip"]
  ],
  src: [
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Ancestry index","https://www.ancestry.com/genealogy/records/mary-babul-24-3v7z5n"]
  ]
},
28: {
  given: "Rigdon A.",
  last: "Houston",
  years: "1859–1909",
  conf: "high",
  story: [
    "Rigdon grew up on a farm in Coweta County, next door to his grandfather Appleton Melson. At 12 he was in school. By 22 he had a wife of 18 and a baby girl.",
    "In 1900 he was a road overseer, renting a house for Jennie and four children. He died in December 1909. The local correspondent for the Newnan paper called it a sad death and sent the family the neighborhood’s sympathy."
  ],
  events: [
    ["1859","Born August 31, by his gravestone. Census ages suggest a year or two earlier."],
    ["1870","Aged 12, at school, living with Leonidas and Penelope."],
    ["1879","Married Jennie about this year."],
    ["1880","Aged 22, with Jennie and a seven-month-old daughter."],
    ["1895","His son Leo was born."],
    ["1900","Road overseer in Coweta County."],
    ["1909","Died December 2. Buried in Corinth Cemetery, Heard County."]
  ],
  next: "His full obituary, and the 1880 census page itself.",
  photos: [
    ["A28-1","Headstone, Corinth Cemetery"],
    ["A14-1900","1900 census, Coweta County: Rigdon and Jennie Houston with Leo, age 5","strip"],
    ["A28-1870","1870 census, Coweta County: Leonidas and Penelope Houston with Rigdon, 12","strip"],
    ["A28-1880","1880 census index card: Rigdon, Jennie and their baby daughter","doc"]
  ],
  src: [
    ["1870 census, Houston and Melson households","https://archive.org/details/populationschedu0145unit/page/n614"],
    ["1880 census index card","https://archive.org/details/soundex1880ga033/page/n278"],
    ["Newnan Herald and Advertiser, December 1909 (typed copy)","http://files.usgwarchives.net/ga/coweta/newspapers/newspape2572nw.txt"],
    ["1900 census, Rigdon’s household","https://archive.org/details/12thcensusofpopu190unit/page/n295"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/L2NW-QS7/rigdon-a-houston-1859-1909"],
    ["Find a Grave","https://www.findagrave.com/memorial/112345947"]
  ]
},
29: {
  given: "Jennie I.",
  last: "Pitman",
  years: "1862–1934",
  conf: "high",
  story: [
    "Jennie was the youngest of seven children at home in 1870, when she was 8 and going to school. Her father kept a general store. She was married and a mother by 18.",
    "She had six children, but only four were living in 1900. After Rigdon died she moved in with her son Leo, and was still with him in Cobb County at 68."
  ],
  events: [
    ["1862","Born in September. The 1900 census page is overwritten and could read 1862 or 1863."],
    ["1870","Aged 8, at school in Heard County, living with Isaac and Mary Pitman."],
    ["1879","Married Rigdon about this year."],
    ["1880","Aged 18, with Rigdon and a baby daughter."],
    ["1900","Living in Coweta County with four children."],
    ["1909","Widowed."],
    ["1930","Living with Leo in Cobb County, aged 68."],
    ["1934","Died. Buried in Corinth."]
  ],
  next: "Her 1934 Georgia death certificate.",
  photos: [
    ["A14-1900","1900 census, Coweta County: Rigdon and Jennie Houston with Leo, age 5","strip"],
    ["A14-1930","1930 census, Cobb County: Leo Houston, his first wife, children and mother Jennie","strip"],
    ["A29-1870","1870 census, Heard County: Isaac and Mary Pitman with Jennie, 8","strip"],
    ["A28-1880","1880 census index card: Rigdon, Jennie and their baby daughter","doc"]
  ],
  src: [
    ["1870 census, Pitman household","https://archive.org/details/populationschedu0157unit/page/n330"],
    ["1880 census index card","https://archive.org/details/soundex1880ga033/page/n278"],
    ["1900 census, Rigdon’s household","https://archive.org/details/12thcensusofpopu190unit/page/n295"],
    ["1930 census, Houston household","https://archive.org/details/georgiacensus00reel347/page/n569"],
    ["Find a Grave","https://www.findagrave.com/memorial/113459408"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/21RP-2LG/jennie-i-pitman-1862-1934"]
  ]
},
30: {
  given: "Andrew Jackson",
  last: "Rich",
  years: "1886–1969",
  conf: "high",
  story: [
    "Andrew was a farm boy from the hills of north Georgia. At 13 he was already listed as a farm laborer for his father. At 19 he married Dollie Reece, a former mill child.",
    "In 1930 he was a laborer at a marble mill in Cobb County, with seven children at home and one son working beside him. He became known as Rev. Andrew Rich, the title on his widow’s death certificate. Which church he served is not yet known."
  ],
  events: [
    ["1886","Born in October in Pickens County, Georgia."],
    ["1900","Aged 13, working on his father’s farm."],
    ["1906","Married Dollie Reece on February 21, by a family tree."],
    ["1930","Laborer at a marble mill in Cobb County. His son James works there too."],
    ["1969","Died January 9. Buried at Noonday Baptist Church Cemetery."]
  ],
  next: "The name of his church, and his January 1969 obituary.",
  photos: [
    ["A15-1930","1930 census, Cobb County: Andrew and Betsy Rich with Mary E., age 18","strip"],
    ["A30-1900","1900 census, Pickens County: James R. and Martha Rich with Andrew J., age 13","strip"]
  ],
  src: [
    ["Dollie’s death certificate, 1976","https://ancestors.familysearch.org/en/KD12-LPK"],
    ["1930 census, Rich household","https://archive.org/details/georgiacensus00reel347/page/n564"],
    ["1900 census, Rich household","https://archive.org/details/12thcensusofpopu216unit/page/n7"],
    ["Find a Grave","https://www.findagrave.com/memorial/53509351"]
  ]
},
31: {
  given: "Bessie Melinda",
  last: "Reece",
  full: "Bessie Melinda “Dollie” Reece Rich",
  years: "1889–1976",
  conf: "high",
  story: [
    "At ten years old Dollie was a spinner in a cotton mill near Atlanta. Five of her brothers and sisters worked in a mill too. The census taker wrote that she could not read or write. Her father died that same summer.",
    "She married Andrew Rich at 16 and raised a large family in Cobb County. She died at 86. Her funeral notice counted 31 grandchildren and 63 great-grandchildren."
  ],
  events: [
    ["1889","Born September 14, by her death certificate. The 1900 census says December."],
    ["1900","Aged 10, spinning in a cotton mill in Fulton County. Her father died in July."],
    ["1906","Married Andrew Rich."],
    ["1930","Living in Cobb County with seven children and a daughter-in-law."],
    ["1969","Widowed."],
    ["1976","Died January 15 in Marietta. Her funeral was at Noonday Baptist Church, with her grandsons as pallbearers."]
  ],
  next: "Her 1906 marriage record from Pickens County.",
  photos: [
    ["A15-1930","1930 census, Cobb County: Andrew and Betsy Rich with Mary E., age 18","strip"],
    ["A31-1900","1900 census, Fulton County: Solomon and Catherine Reece with Dollie, age 10, a mill spinner","strip"],
    ["A31-1976","Death certificate, January 1976, naming her parents","doc"],
    ["A31-funeral","Funeral notice, January 1976","doc"]
  ],
  src: [
    ["Dollie’s death certificate, 1976","https://ancestors.familysearch.org/en/KD12-LPK"],
    ["1900 census, Reece household","https://archive.org/details/12thcensusofpopu198unit/page/n4"],
    ["1930 census, Rich household","https://archive.org/details/georgiacensus00reel347/page/n564"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/KD12-LPK/bessie-melinda-dollie-reece-1889-1976"]
  ]
},
40: {
  given: "Patrick Henry",
  last: "Overman",
  years: "1839–1913",
  conf: "high",
  story: [
    "Patrick lost his mother when he was about 8. At 11 he was living near Charlestown, Indiana, with his father and a young stepmother.",
    "He married Nancy Coker on the last day of 1861. Less than three years later he was drafted into the Union army. His regiment marched across Georgia to the sea and then through the Carolinas, though no record shows exactly when he joined it. He came home in May 1865 and worked as a wagon maker. He and Nancy had seven children."
  ],
  events: [
    ["1839","Born in Clark County, Indiana."],
    ["1850","Aged 11, living with his father Samuel and stepmother Hannah."],
    ["1861","Married Nancy Coker on December 31."],
    ["1864","Drafted on September 20 into Company E, 59th Indiana Infantry."],
    ["1865","Mustered out on May 8."],
    ["1865","Settled in Scott County."],
    ["1909","Congress raised his pension to $40 a month, in the 1909–1911 session."],
    ["1913","Died in Scottsburg."]
  ],
  next: "His Union pension file, which should describe his service and health.",
  photos: [
    ["A40-1850","1850 census, Clark County: Samuel Overman with Hannah, Patrick and the other children","strip"]
  ],
  src: [
    ["1850 census, Overman household","https://archive.org/details/7thcensus0138unit/page/n243"],
    ["History of the 59th Indiana","http://www.perseus.tufts.edu/hopper/text.jsp?doc=Perseus%3Atext%3A2001.05.0146%3Achapter%3D12%3Aregiment%3DIN59"],
    ["Find a Grave","https://www.findagrave.com/memorial/107751809/patrick_henry-overman"]
  ]
},
41: {
  given: "Nancy Jane",
  last: "Coker",
  years: "1838–1930",
  conf: "high",
  story: [
    "Nancy was a preacher’s daughter. Her family came north from Kentucky on the last day of 1854, when she was 16. She had already joined the Baptist church there.",
    "She married Patrick on another New Year’s Eve, in 1861, and saw him drafted in 1864. They had seven children. Her obituary remembered her for looking after the sick and people in distress. She lived to 92."
  ],
  events: [
    ["1838","Born in Calloway County, Kentucky."],
    ["1853","Joined Sinking Spring Baptist Church in Kentucky."],
    ["1854","Arrived in Clark County, Indiana, on December 31."],
    ["1861","Married Patrick Overman on December 31."],
    ["1864","Patrick was drafted, less than three years after the wedding."],
    ["1865","Moved to Scott County and joined Bethel Baptist Church."],
    ["1930","Died May 19, aged 92. Five of her seven children were still living."]
  ],
  src: [
    ["Nancy’s obituary, 1930 (typed copy)","https://www.findagrave.com/memorial/107752067"],
    ["Find a Grave","https://www.findagrave.com/memorial/107752067/nancy_jane-overman"]
  ]
},
42: {
  given: "Thomas J. M.",
  last: "Mount",
  years: "1850–1934",
  conf: "high",
  story: [
    "In 1880 Thomas was a 29-year-old farmer in Finley Township, with a young wife and two little girls. The next household was that of George Mount. He died in Indianapolis at about 84."
  ],
  events: [
    ["1850","Born in Scott County, Indiana."],
    ["1880","Farming in Finley Township, Scott County, with Mary, Olive and Leota."],
    ["1934","Died in Indianapolis."]
  ],
  next: "His marriage record, and what brought him to Indianapolis.",
  photos: [
    ["A21-1880","1880 census, Scott County: Thomas and Mary Mount with their daughters","strip"]
  ],
  src: [
    ["1880 census, Mount household","https://archive.org/details/10thcensus0309unit/page/n542"],
    ["Find a Grave","https://www.findagrave.com/memorial/58615146/thomas_jefferson_mcclellan-mount"]
  ]
},
43: {
  given: "Mary E. A.",
  last: "Stark",
  years: "1857–1942",
  conf: "high",
  story: [
    "At 22 Mary was keeping house on a farm in Finley Township with two daughters under three. She lived to about 85. Her parents are not known, though other Stark families lived close by."
  ],
  events: [
    ["1857","Born."],
    ["1880","Aged 22, on the farm with Thomas, Olive and Leota."],
    ["1942","Died."]
  ],
  next: "The 1860 or 1870 census, which should show her parents.",
  photos: [
    ["A21-1880","1880 census, Scott County: Thomas and Mary Mount with their daughters","strip"]
  ],
  src: [
    ["1880 census, Mount household","https://archive.org/details/10thcensus0309unit/page/n542"],
    ["Find a Grave","https://www.findagrave.com/memorial/58615124/mary_elizabeth_a-mount"]
  ]
},
52: {
  given: "Dominick",
  last: "Babul",
  conf: "medium",
  story: [
    "Felix’s 1935 death certificate names his father as Dominick, born in Poland. The 1920 census adds that Felix’s parents came from the Vilnius area and spoke Polish. Nothing else is known about him yet."
  ],
  events: [
    ["1886","His son Felix was born."]
  ],
  next: "Catholic church registers from the Vilnius area, about 1886.",
  photos: [
    ["A26-1","Felix Babul’s death certificate, January 1935","doc"]
  ],
  src: [
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Death certificate, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6550806"]
  ]
},
53: {
  given: "Josephine",
  last: "Babul",
  full: "Josephine, wife of Dominick Babul",
  conf: "medium",
  story: [
    "Felix’s 1935 death certificate names his mother as Josephine, born in Poland. The 1920 census says she was a Polish speaker from the Vilnius area. Her maiden name is not known."
  ],
  events: [
    ["1886","Her son Felix was born."]
  ],
  next: "Catholic church registers from the Vilnius area, about 1886.",
  photos: [
    ["A26-1","Felix Babul’s death certificate, January 1935","doc"]
  ],
  src: [
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Death certificate, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6550806"]
  ]
},
56: {
  given: "Leonidas A.",
  last: "Houston",
  years: "1834–1910",
  conf: "high",
  story: [
    "Leonidas was left an orphan at about 18. He became a teacher and a farmer, and married Penelope Melson at 21. In the Civil War he served in the 7th Georgia State Guards and then in Glenn’s Squadron, Georgia State Troops, until the surrender at Atlanta.",
    "He farmed next door to his father-in-law and sent his children to school. He was a longtime member of Corinth Baptist Church. When he died in 1910 the church called him a good citizen and neighbor and a useful member."
  ],
  events: [
    ["1834","Born May 14 in Elbert County, Georgia."],
    ["1852","Orphaned by this year. Asa Huggins was his guardian."],
    ["1855","Married Penelope Melson on June 26 in Coweta County."],
    ["1863","Enlisted in August in Company G, 7th Georgia State Guards."],
    ["1864","Joined Company B, Glenn’s Squadron, Georgia State Troops, in April."],
    ["1865","Surrendered at Atlanta in April."],
    ["1870","Farming in Coweta County with Penelope and five children."],
    ["1880","Aged 45, living there with Penelope and six children."],
    ["1897","Granted a soldier’s pension in Heard County."],
    ["1900","Farming rented land in Coweta County, with five grown or teenage children and a grandson at home."],
    ["1910","Died early in the year. His church said March, one gravestone says February 26, and his widow later swore it was June. The church had already mourned him by May 8, so June is wrong."]
  ],
  next: "The 1860 census of his household.",
  photos: [
    ["A56-1","Family headstone"],
    ["A56-2","Military marker"],
    ["A56-1900","1900 census, Coweta County: Leonidas and Penelope Houston and family","strip"],
    ["A28-1870","1870 census, Coweta County: Leonidas and Penelope Houston with Rigdon, 12","strip"]
  ],
  src: [
    ["1870 census, Houston and Melson households","https://archive.org/details/populationschedu0145unit/page/n614"],
    ["Corinth Baptist Church resolutions, May 1910 (typed copy)","http://files.usgwarchives.net/ga/coweta/newspapers/newspape2577nw.txt"],
    ["Find a Grave","https://www.findagrave.com/memorial/97777524"],
    ["Pension file, 1897","https://vault.georgiaarchives.org/digital/collection/TestApps/id/581494"],
    ["Pension file, 1902","https://vault.georgiaarchives.org/digital/collection/TestApps/id/581487"],
    ["1900 census, Leonidas’s household","https://archive.org/details/12thcensusofpopu190unit/page/n296"]
  ]
},
57: {
  given: "Penelope A.",
  last: "Melson",
  years: "1837–1921",
  conf: "high",
  story: [
    "Penelope’s mother died the year she was born. She married Leonidas at 18 and had twelve children, nine of them living in 1900. In 1870 her father, Appleton Melson, lived next door.",
    "She was widowed in 1910 and drew a Confederate widow’s pension. She died of bronchitis in 1921, at 83, while living with a son."
  ],
  events: [
    ["1837","Born in May in Coweta County."],
    ["1855","Married Leonidas Houston on June 26."],
    ["1870","Aged 33, keeping house next door to her father."],
    ["1900","Twelve children, nine living. One son at home is a teacher."],
    ["1910","Widowed. Applied for a widow’s pension in September and was granted $60."],
    ["1921","Died of bronchitis on March 27, while living with a son. Buried at Corinth the same day."]
  ],
  photos: [
    ["A57-1921","Penelope Houston’s death certificate, March 1921","doc"],
    ["A56-1900","1900 census, Coweta County: Leonidas and Penelope Houston and family","strip"],
    ["A28-1870","1870 census, Coweta County: Leonidas and Penelope Houston with Rigdon, 12","strip"]
  ],
  src: [
    ["1870 census, Houston and Melson households","https://archive.org/details/populationschedu0145unit/page/n614"],
    ["Death certificate, 1921","https://vault.georgiaarchives.org/digital/collection/gadeaths/id/77477"],
    ["Find a Grave","https://www.findagrave.com/memorial/97777548"],
    ["Widow’s pension","https://vault.georgiaarchives.org/digital/collection/TestApps/id/581522"],
    ["1900 census, Leonidas’s household","https://archive.org/details/12thcensusofpopu190unit/page/n296"]
  ]
},
58: {
  given: "Isaac Henry",
  last: "Pitman",
  years: "1821–1885",
  conf: "high",
  story: [
    "Isaac was both a minister and a shopkeeper. In 1870 he ran a general store in Heard County, with land worth $2,180 and seven children at home, five of them in school.",
    "He died at home in Corinth in December 1885 after a long illness. The Newnan Herald headed its notice “A Watchman Fallen” and said everybody held him in high esteem."
  ],
  events: [
    ["1821","Born."],
    ["1870","Keeping a general store in Heard County."],
    ["1885","Died December 9 at Corinth after a long illness."]
  ],
  next: "Church minutes that show which denomination he served.",
  photos: [
    ["A29-1870","1870 census, Heard County: Isaac and Mary Pitman with Jennie, 8","strip"]
  ],
  src: [
    ["1870 census, Pitman household","https://archive.org/details/populationschedu0157unit/page/n330"],
    ["Newnan Herald, 15 December 1885","https://gahistoricnewspapers.galileo.usg.edu/lccn/sn85034085/1885-12-15/ed-1/seq-3/"],
    ["Find a Grave","https://www.findagrave.com/memorial/112345785"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/2CBB-H4T/isaac-henry-pitman-1821-1885"]
  ]
},
59: {
  given: "Mary K.",
  last: "Waites",
  years: "1816–1892",
  conf: "high",
  story: [
    "In 1870 Mary was 52 and keeping house for a family of nine while Isaac ran his store. Most of her younger children were in school, and her son Henry was a student at 21. She outlived Isaac by about seven years.",
    "Her maiden name comes from an indexed death record of a son. Her parents are not known."
  ],
  events: [
    ["1816","Born, by a family tree. The 1870 census suggests about 1818, in Georgia."],
    ["1870","Keeping house in Heard County with seven children at home."],
    ["1885","Widowed."],
    ["1892","Died in Corinth."]
  ],
  next: "Her marriage record.",
  photos: [
    ["A29-1870","1870 census, Heard County: Isaac and Mary Pitman with Jennie, 8","strip"]
  ],
  src: [
    ["1870 census, Pitman household","https://archive.org/details/populationschedu0157unit/page/n330"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/2CBB-HCH/mary-k-waites-1816-1892"]
  ]
},
60: {
  given: "James Riley",
  last: "Rich",
  years: "1864–1928",
  conf: "high",
  story: [
    "James grew up without his father. In 1870 he was 5, living with his mother and two older children, with no man in the house.",
    "He became a farmer. In February 1888 the Canton newspaper reported that his wife had given birth to triplet girls. One died within days. By 1900 he owned his farm in Pickens County and had eight children at home, Andrew the eldest."
  ],
  events: [
    ["1864","Born in August."],
    ["1870","Aged 5, living with his mother in Pickens County."],
    ["1885","Married Martha Green on December 23, by a family tree."],
    ["1888","Triplet daughters Leila, Lila and Lillie were born in February."],
    ["1890","On the tax list in Cherokee County, on the same page as Solomon Reece, whose daughter later married his son."],
    ["1900","Farming his own land in Pickens County."],
    ["1928","Died May 30. Buried at Noonday."]
  ],
  next: "His 1928 Georgia death certificate, and the 1880 census of his mother’s home.",
  photos: [
    ["A60-couple","Family photo said to show James Riley Rich and Martha. The names come from the person who shared it"],
    ["A30-1900","1900 census, Pickens County: James R. and Martha Rich with Andrew J., age 13","strip"],
    ["A60-1870","1870 census, Pickens County: Mary E. Rich with James R., age 5","strip"]
  ],
  src: [
    ["Triplets, Cherokee Advance, 1888 (typed copy)","https://ancestors.familysearch.org/en/LHLT-45M"],
    ["1900 census, Rich household","https://archive.org/details/12thcensusofpopu216unit/page/n7"],
    ["1870 census, Rich household","https://archive.org/details/populationschedu0169unit/page/n21"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/LHLT-45M/james-riley-rich-1864-1928"]
  ]
},
61: {
  given: "Martha Ellen",
  last: "Green",
  years: "1865–1940",
  conf: "high",
  story: [
    "Martha had ten children by the time she was 34. Three of them came at once, in February 1888. The Canton newspaper said she and two of the girls were doing well, but the third had died.",
    "She was widowed in 1928 and lived until 1940. Her maiden name comes from a family tree."
  ],
  events: [
    ["1865","Born in September. A family tree says Ball Ground, Georgia."],
    ["1885","Married James Rich."],
    ["1888","Gave birth to triplet girls in February. One died days later."],
    ["1900","Living in Pickens County with eight children."],
    ["1928","Widowed."],
    ["1940","Died June 7."]
  ],
  next: "Her 1940 Georgia death certificate would name her parents.",
  photos: [
    ["A60-couple","Family photo said to show James Riley Rich and Martha. The names come from the person who shared it"],
    ["A30-1900","1900 census, Pickens County: James R. and Martha Rich with Andrew J., age 13","strip"]
  ],
  leads: [
    {"conf":"low","chain":["Dr. Jesse Green + Louisa Johnston","Martha Ellen Green"],"note":"Parents named in a family tree only. No record has been read.","src":[["FamilySearch","https://ancestors.familysearch.org/en/KCHY-BBD"]]}
  ],
  src: [
    ["1900 census, Rich household","https://archive.org/details/12thcensusofpopu216unit/page/n7"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/LHLT-45M/james-riley-rich-1864-1928"]
  ]
},
62: {
  given: "Solomon M.",
  last: "Reece",
  years: "1852–1900",
  conf: "high",
  story: [
    "Solomon grew up on his father’s farm in Pickens County. In 1890 he had 95 acres in Cherokee County, valued at $100.",
    "By June 1900 the family was living in a cotton mill district near Atlanta. Six of his children worked in a mill, the youngest of them aged 10. Solomon was still listed as a farmer. He died the next month, aged 47."
  ],
  events: [
    ["1852","Born in December."],
    ["1860","Aged 8, living with Josiah and Lucinda in Pickens County."],
    ["1873","Married Catherine Taylor about this year."],
    ["1880","Living in Pickens County with Catherine and five children, by a typed census copy."],
    ["1890","Taxed on 95 acres in Cherokee County."],
    ["1900","Living in Fulton County in June. Died July 27. Buried at Philadelphia Baptist Cemetery, Jasper."]
  ],
  next: "A record that explains his death in July 1900. A family tree gives several of his children the same year.",
  photos: [
    ["A31-1900","1900 census, Fulton County: Solomon and Catherine Reece with their children","strip"],
    ["A62-1890","1890 tax list, Cherokee County, with Solomon Reece and James R. Rich","strip"]
  ],
  src: [
    ["Dollie’s death certificate, 1976","https://ancestors.familysearch.org/en/KD12-LPK"],
    ["1900 census, Reece household","https://archive.org/details/12thcensusofpopu198unit/page/n4"],
    ["Find a Grave","https://www.findagrave.com/memorial/181330321"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/KD12-LPK/bessie-melinda-dollie-reece-1889-1976"]
  ]
},
63: {
  given: "Catherine E.",
  last: "Taylor",
  full: "Catherine “Cassie” Taylor Reece",
  years: "1851–1933",
  face: "A63-seated",
  conf: "high",
  story: [
    "Cassie had fourteen children. She could not read or write. In 1900 six of her children were working in a cotton mill, and that July she lost her husband.",
    "She lived as a widow for 33 more years and died in Cobb County, where several of her children had settled."
  ],
  events: [
    ["1851","Born in March, by the 1900 census. Her death certificate says 1841, which does not fit."],
    ["1873","Married Solomon Reece about this year."],
    ["1900","Living in Fulton County with eight children. Widowed in July."],
    ["1933","Died June 22 in Cobb County. Buried at Philadelphia Cemetery."]
  ],
  next: "The 1860 census of the Taylor household in Pickens County.",
  photos: [
    ["A63-seated","Family photo said to show Cassie Taylor Reece"],
    ["A63-portrait","Family photo said to show Cassie Taylor Reece in old age"],
    ["A31-1900","1900 census, Fulton County: the Reece household","strip"],
    ["A63-1933","Death certificate, June 1933, naming her parents","doc"]
  ],
  src: [
    ["Catherine’s death certificate, 1933","https://ancestors.familysearch.org/en/L7ZY-6WD"],
    ["1900 census, Reece household","https://archive.org/details/12thcensusofpopu198unit/page/n4"],
    ["Dollie’s death certificate, 1976","https://ancestors.familysearch.org/en/KD12-LPK"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/KD12-LPK/bessie-melinda-dollie-reece-1889-1976"]
  ]
},
80: {
  given: "Samuel C.",
  last: "Overman",
  years: "1816–1906",
  conf: "high",
  story: [
    "Samuel was left with young children when Mary Ann died in 1847. By the summer of 1850 he had married Hannah Harris and had five children at home near Charlestown, Indiana.",
    "The next year he was one of the named founders of a company set up to build a plank road between Charlestown and Brownstown. He probably moved to Camargo, Illinois. A Samuel Overman with the same birth date and the same wife died there in 1906, aged 89."
  ],
  events: [
    ["1816","Born in Clark County, Indiana."],
    ["1839","His son Patrick was born."],
    ["1847","His wife Mary Ann died."],
    ["1850","Married Hannah Harris on August 15, by a family tree. In September they had five children at home."],
    ["1851","Named as an incorporator of a plank road company."],
    ["1906","Died, if the Camargo, Illinois, grave is his."]
  ],
  next: "The 1860 census of Douglas County, Illinois.",
  photos: [
    ["A40-1850","1850 census, Clark County: Samuel and Hannah Overman with five children","strip"]
  ],
  src: [
    ["1850 census, Overman household","https://archive.org/details/7thcensus0138unit/page/n243"],
    ["Find a Grave","https://www.findagrave.com/memorial/87308320/samuel_c-overman"],
    ["Acts of Indiana, 1851","https://archive.org/details/isl-ind-gov-acts-1851-l_202206"],
    ["Descendant’s account","https://www.genealogy.com/forum/surnames/topics/pippin/288/"]
  ]
},
81: {
  given: "Mary Ann",
  last: "Campbell",
  years: "1816–1847",
  conf: "medium",
  story: [
    "Mary Ann grew up in Clark County, one of the children of a Pennsylvania-born farmer. She died at about 30 and left Samuel with young children. She is buried in Robertson Cemetery, on what was the Teeple farm."
  ],
  events: [
    ["1816","Born in Clark County, Indiana."],
    ["1839","Her son Patrick was born."],
    ["1847","Died June 5, by a family tree, when Patrick was about 8."]
  ],
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/163409393/mary_ann-overman"]
  ]
},
82: {
  given: "Isaac",
  last: "Coker",
  years: "1812–1905",
  conf: "high",
  story: [
    "Isaac was a Baptist preacher for most of his life. He was licensed at 20 in North Carolina, moved to Kentucky, and brought his family to Indiana at the end of 1854. He served the Kimberlin Creek and Hebron churches.",
    "After Jane died he married again. In 1880, at 67, he was still listed as a minister. One daughter at home taught school and another taught music. He lived to 92."
  ],
  events: [
    ["1812","Born in Rowan County, North Carolina."],
    ["1832","Joined the Baptists and was licensed to preach that October."],
    ["1833","Married Jane Furches on August 14."],
    ["1838","Living in Kentucky when his daughter Nancy was born."],
    ["1854","Moved to Clark County, Indiana, on December 31."],
    ["1873","His wife Jane died. He later married again."],
    ["1880","Minister in Vienna Township, Scott County."],
    ["1905","Died in Vienna, Indiana. Buried at Bethel Baptist Cemetery."]
  ],
  next: "The 1860 and 1870 census.",
  photos: [
    ["A82-1880","1880 census, Scott County: Isaac Coker, 67, minister, with his second wife and family","strip"]
  ],
  src: [
    ["1880 census, Coker household","https://archive.org/details/10thcensus0309unit/page/n688"],
    ["Nancy’s obituary, 1930 (typed copy)","https://www.findagrave.com/memorial/107752067"],
    ["Find a Grave","https://www.findagrave.com/memorial/111635324/isaac-coker"],
    ["History of the Coffee Creek Association","https://archive.org/details/historyofcoffeec00tibb"],
    ["Rowan County marriages","https://archive.org/details/marriagesofrowan0000unse"]
  ]
},
83: {
  given: "Jane",
  last: "Furches",
  years: "1809–1873",
  conf: "high",
  story: [
    "Jane married Isaac Coker in North Carolina at about 24, raised children in Kentucky, and moved again to Indiana when she was about 45. At least two of her daughters became teachers.",
    "A family history says her father was Tobias Furches. If so, she was an aunt of David Furches, Chief Justice of North Carolina. That is not proven."
  ],
  events: [
    ["1809","Born in North Carolina."],
    ["1833","Married Isaac Coker on August 14."],
    ["1838","Her daughter Nancy was born in Kentucky."],
    ["1854","Moved to Indiana with the family."],
    ["1873","Died."]
  ],
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/111635748/jane-coker"],
    ["Rowan County marriages","https://archive.org/details/marriagesofrowan0000unse"],
    ["David Furches","https://www.ncpedia.org/biography/furches-david-moffatt"]
  ]
},
84: {
  given: "Thomas J.",
  last: "Mount",
  years: "1823–1911",
  conf: "medium",
  story: [
    "At 27 Thomas was farming land worth $600, with a wife and a small son. His widowed mother lived next door. His brother Hezekiah, who lived with her, was a peddler.",
    "Two of his brothers died in the Union army in July 1864. Later pages call him a reverend, but no church record has been found."
  ],
  events: [
    ["1823","Born in Scott County, Indiana."],
    ["1840","His father drowned, by a family history."],
    ["1850","Farming in Vienna Township, next door to his mother."],
    ["1864","Two brothers, Nathaniel and James, died in the Union army within two weeks in July."],
    ["1911","Died in Scott County."]
  ],
  next: "Scott County marriage and probate records.",
  photos: [
    ["A84-1850","1850 census, Scott County: Thomas Mount’s household, with his mother Nancy next door","strip"]
  ],
  src: [
    ["1850 census, Mount households","https://archive.org/details/populationschedu0171iunix/page/n290"],
    ["Find a Grave","https://www.findagrave.com/memorial/58615182/thomas_jefferson-mount"]
  ]
},
85: {
  given: "Deliah S. E.",
  last: "Applegate",
  years: "1830–1912",
  conf: "medium",
  story: [
    "In 1850 the census lists Thomas’s wife as Elizabeth, 18, with a three-year-old son. That is very probably Deliah, whose third name was Elizabeth. She lived next door to her husband’s mother. Grave pages suggest she and Thomas were first cousins."
  ],
  events: [
    ["1830","Born in Scott County, Indiana."],
    ["1850","A young farm wife in Vienna Township with a son, John."],
    ["1912","Died."]
  ],
  next: "Scott County marriage and probate records.",
  photos: [
    ["A84-1850","1850 census, Scott County: Thomas and Elizabeth Mount","strip"]
  ],
  src: [
    ["1850 census, Mount households","https://archive.org/details/populationschedu0171iunix/page/n290"],
    ["Find a Grave","https://www.findagrave.com/memorial/58615194/deliah_susannah_elizabeth-mount"]
  ]
},
112: {
  given: "Alexander P.",
  last: "Houston",
  years: "1808–1849",
  conf: "medium",
  story: [
    "A county history says that A. P. Houston was an early teacher in the Third District of Coweta County. He is probably this Alexander Pleasant Houston. His son Leonidas also became a teacher.",
    "He died at about 41, when Leonidas was 15. There is no documented link to Sam Houston, who was born in Virginia."
  ],
  events: [
    ["1808","Born."],
    ["1829","Married Martha Webb in Elbert County, Georgia."],
    ["1834","His son Leonidas was born."],
    ["1849","Died."]
  ],
  next: "Martha’s 1852 estate file and the guardianship papers.",
  src: [
    ["History of Coweta County, 1825–1880","https://archive.org/details/historyofcowetac00ande"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/LH8Q-QMC/alexander-pleasant-houston-1808-1849"],
    ["Coweta first settlers","https://www.genealogytrails.com/geo/coweta/first-settlers.html"]
  ]
},
113: {
  given: "Martha",
  last: "Webb",
  years: "about 1805–1852",
  conf: "medium",
  story: [
    "Martha, known as Patsy, was married twice. Her first husband was Joseph Deadwyler. She married Alexander Houston in 1829 and was widowed again in 1849.",
    "She died three years later, and a guardian, Asa Huggins, was appointed for her son Leonidas."
  ],
  events: [
    ["1805","Born about this year in Elbert County, Georgia."],
    ["1829","Married Alexander Houston."],
    ["1849","Widowed again."],
    ["1852","Died. Her son Leonidas was left an orphan at about 18."]
  ],
  next: "Her 1852 estate file, Coweta County.",
  src: [
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/27DS-H7W/martha-patsy-webb-1805-1852"]
  ]
},
114: {
  given: "Appleton W.",
  last: "Melson",
  years: "about 1801–1870s",
  conf: "high",
  story: [
    "Appleton was one of the early settlers of Coweta County. His wife Penelope died in 1837, the year their daughter Penelope was born. He was still farming at 70, with that daughter’s family next door.",
    "Before the Civil War he held people in slavery. The 1860 schedule lists three: a woman of 48, a man of 45 and a boy of 17. It does not give their names."
  ],
  events: [
    ["1801","Born about this year in Hancock County, Georgia."],
    ["1824","Married Penelope Simms in Hancock County."],
    ["1837","His daughter Penelope was born, and his wife died the same year."],
    ["1860","Farming in Coweta County, with land worth $1,500. He held three people in slavery."],
    ["1870","Aged 70, farming next door to his daughter Penelope."],
    ["1870s","Died in Coweta County."]
  ],
  next: "His estate file, and records that might name the three people he held in slavery.",
  photos: [
    ["A114-1870","1870 census, Coweta County: Appleton’s household (written “Nelson”) next door to the Houstons","strip"],
    ["A114-1860","1860 census, Coweta County: Appleton Melson’s household","strip"],
    ["A114-1860-schedule","1860 slave schedule. Lines 20 to 22, left side, list three people held by Appleton Melson","doc"]
  ],
  src: [
    ["1870 census, Houston and Melson households","https://archive.org/details/populationschedu0145unit/page/n614"],
    ["1860 census, Melson household","https://archive.org/details/populationschedu118unit/page/n297"],
    ["1860 slave schedule, Coweta County","https://archive.org/details/populationschedu144unit/page/n391"],
    ["WikiTree","https://www.wikitree.com/wiki/Melson-236"],
    ["Death certificate, 1921","https://vault.georgiaarchives.org/digital/collection/gadeaths/id/77477"],
    ["Coweta first settlers","https://www.genealogytrails.com/geo/coweta/first-settlers.html"]
  ]
},
115: {
  given: "Penelope H.",
  last: "Simms",
  years: "1807–1837",
  conf: "high",
  story: [
    "Penelope married at about 17. She died at about 30, in the same year her daughter Penelope was born. Her father’s will, written 26 years later, still named that daughter among his grandchildren."
  ],
  events: [
    ["1807","Born in Hancock County, Georgia."],
    ["1824","Married Appleton Melson."],
    ["1837","Her daughter Penelope was born in May. She died the same year, aged about 30."]
  ],
  src: [
    ["WikiTree","https://www.wikitree.com/wiki/Sims-2183"]
  ]
},
116: {
  given: "John",
  last: "Pitman",
  years: "1785–1831",
  conf: "low",
  story: [
    "A family tree says John moved from Nash County, North Carolina, to Henry County, Georgia, about 1810, and was a lieutenant in the county militia in the 1820s. The records behind that have not been checked."
  ],
  events: [
    ["1785","Born."],
    ["1831","Died."]
  ],
  next: "Militia and land records for Henry County, Georgia.",
  src: [
    ["WikiTree","https://www.wikitree.com/wiki/Pitman-830"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/G8Z1-JWD/john-pitman-1785-1831"]
  ]
},
117: {
  given: "Mary",
  last: "Dortch",
  years: "1785–1853",
  conf: "low",
  story: [
    "Known as Polly. An online tree says a relative once owned an oil portrait of her. No record of her has been found yet."
  ],
  events: [
    ["1785","Born."],
    ["1853","Died."]
  ],
  src: [
    ["WikiTree","https://www.wikitree.com/wiki/Pitman-830"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/G8Z1-JWD/john-pitman-1785-1831"]
  ]
},
120: {
  given: "James",
  last: "Rich",
  years: "born about 1837",
  conf: "medium",
  story: [
    "James was a blacksmith in the Talking Rock district of Pickens County. In 1860 he was 23, with a wife, two small children and $120 in property.",
    "By 1870 he was gone from the household. Nobody has found a record of what happened to him."
  ],
  events: [
    ["1837","Born about this year in Georgia."],
    ["1858","Married on January 25, by a family tree."],
    ["1860","Blacksmith in the Talking Rock district."],
    ["1870","No longer listed with his family."]
  ],
  next: "A service record, or a Bartow County record of his death.",
  leads: [
    {"conf":"low","chain":["James R. Rich, musician, 18th Georgia Infantry","James Rich, blacksmith, Talking Rock"],"note":"A Confederate musician of this name surrendered at Appomattox in April 1865. A story shared online says he won money gambling on the way home and was shot dead for it. It cites no record. A family tree also says our James died in 1864. These may be two men, so do not join them without a record.","src":[["Company H roster","http://files.usgwarchives.net/ga/bartow/military/civilwar/rosters/coh18reg.txt"],["Appomattox parole list","https://www.nps.gov/apco/learn/historyculture/upload/parolelist-r1.pdf"]]}
  ],
  src: [
    ["1860 census, typed copy","http://files.usgwarchives.net/ga/pickens/census/1860/pg00922.txt"],
    ["1870 census, Rich household","https://archive.org/details/populationschedu0169unit/page/n21"]
  ]
},
121: {
  given: "Mary Elizabeth",
  last: "Mann",
  years: "about 1840–1900",
  conf: "medium",
  story: [
    "Mary married at about 17 and had two children by the time she was 20. In 1870 she was keeping house with three children and no husband listed.",
    "A family tree says she married Joseph Morris in 1873. Her maiden name also comes from that tree."
  ],
  events: [
    ["1840","Born about this year in Georgia."],
    ["1858","Married James Rich."],
    ["1860","Aged 19, with a two-year-old and a baby."],
    ["1870","Keeping house with three children and no husband listed."],
    ["1873","Married Joseph Morris, by a family tree."],
    ["1900","Died February 24."]
  ],
  next: "Her marriage record, Pickens County, January 1858.",
  photos: [
    ["A60-1870","1870 census, Pickens County: Mary E. Rich with James R., age 5","strip"]
  ],
  leads: [
    {"conf":"low","chain":["Arial Jackson Mann + Mary","Mary Elizabeth Mann"],"note":"Parents named in a family tree only. No record has been read.","src":[["FamilySearch","https://ancestors.familysearch.org/en/LDLX-2NN"]]}
  ],
  src: [
    ["1870 census, Rich household","https://archive.org/details/populationschedu0169unit/page/n21"],
    ["1860 census, typed copy","http://files.usgwarchives.net/ga/pickens/census/1860/pg00922.txt"],
    ["Family tree, FamilySearch","https://ancestors.familysearch.org/en/LHLT-45M/james-riley-rich-1864-1928"]
  ]
},
124: {
  given: "Josiah",
  last: "Reece",
  years: "about 1815–1885",
  conf: "medium",
  story: [
    "Josiah was born in South Carolina and farmed in Pickens County, Georgia. In 1860 he had $600 in land and six children in the house, including Solomon, 8.",
    "In August 1867 he registered to vote again, as Georgia men had to do after the Civil War."
  ],
  events: [
    ["1815","Born about this year in South Carolina."],
    ["1860","Farming in Pickens County."],
    ["1867","Registered to vote in Pickens County in August."],
    ["1870","Aged 54, living with Lucinda and four grown or teenage children, by a typed census copy."],
    ["1885","Died."]
  ],
  next: "A page image of the 1870 census, to confirm Solomon as his son.",
  photos: [
    ["A124-1867","1867 voter list, Pickens County, with Josiah Reece","strip"]
  ],
  src: [
    ["1860 census, typed copy","http://files.usgwarchives.net/ga/pickens/census/1860/pg00922.txt"],
    ["Find a Grave","https://www.findagrave.com/memorial/33603567"]
  ]
},
125: {
  given: "Lucinda",
  last: "Wood",
  years: "about 1816–1886",
  conf: "medium",
  story: [
    "Lucinda was born in South Carolina. In 1860 she was 43 and running a farm household in Pickens County with six children. She died less than a year after Josiah. Her maiden name comes from a family tree."
  ],
  events: [
    ["1816","Born about this year in South Carolina."],
    ["1860","Living in Pickens County with six children."],
    ["1886","Died."]
  ],
  src: [
    ["1860 census, typed copy","http://files.usgwarchives.net/ga/pickens/census/1860/pg00922.txt"]
  ]
},
126: {
  given: "Thomas Joseph",
  last: "Taylor",
  years: "about 1819–1856",
  conf: "medium",
  story: [
    "Named as Catherine’s father on her 1933 death certificate. The clerk wrote Joseph, and a second first name above it is hard to read. The full name and dates come from a family tree, which says he died when Catherine was about 5."
  ],
  events: [
    ["1819","Born about this year, by a family tree."],
    ["1851","His daughter Catherine was born."],
    ["1856","Died, by a family tree."]
  ],
  next: "The 1850 census of Pickens or Cherokee County.",
  photos: [
    ["A63-1933","Catherine’s death certificate, June 1933","doc"]
  ],
  src: [
    ["Catherine’s death certificate, 1933","https://ancestors.familysearch.org/en/L7ZY-6WD"]
  ]
},
127: {
  given: "Eveline",
  last: "Turner",
  years: "about 1820–1860",
  conf: "medium",
  story: [
    "Named as Catherine’s mother on her 1933 death certificate. The dates come from a family tree. If they are right, she was widowed at about 36 and died when Catherine was about 9."
  ],
  events: [
    ["1820","Born about this year, by a family tree."],
    ["1851","Her daughter Catherine was born."],
    ["1860","Died, by a family tree."]
  ],
  next: "The 1860 census of Pickens County.",
  photos: [
    ["A63-1933","Catherine’s death certificate, June 1933","doc"]
  ],
  src: [
    ["Catherine’s death certificate, 1933","https://ancestors.familysearch.org/en/L7ZY-6WD"]
  ]
},
162: {
  given: "Joseph B.",
  last: "Campbell",
  years: "1788–1855",
  conf: "medium",
  story: [
    "Joseph was a farmer, born in Pennsylvania. His older daughter was born in Virginia and the younger ones in Indiana, so the family probably came west about 1815. In 1850 he was 61, with five grown daughters still at home."
  ],
  events: [
    ["1788","Born."],
    ["1850","Farming near Charlestown, Clark County, Indiana."],
    ["1855","Died in Clark County, Indiana."]
  ],
  src: [
    ["1850 census, Campbell household (typed copy)","https://us-census.org/pub/usgenweb/census/in/clark/1850/pg0118a.txt"],
    ["Find a Grave","https://www.findagrave.com/memorial/117300304/joseph_b-campbell"]
  ]
},
163: {
  given: "Mary",
  last: "Campbell",
  years: "1791–1864",
  conf: "medium",
  story: [
    "Mary was born in Maryland. In 1850, at 58, she had five grown daughters at home near Charlestown. She outlived Joseph by nine years. Her surname at birth is not known."
  ],
  events: [
    ["1791","Born."],
    ["1850","Living near Charlestown with Joseph and five daughters."],
    ["1855","Widowed."],
    ["1864","Died."]
  ],
  src: [
    ["1850 census, Campbell household (typed copy)","https://us-census.org/pub/usgenweb/census/in/clark/1850/pg0118a.txt"],
    ["Find a Grave","https://www.findagrave.com/memorial/117300304/joseph_b-campbell"]
  ]
},
168: {
  given: "John Thomas",
  last: "Mount",
  years: "1802–1840",
  conf: "medium",
  story: [
    "John was born in Kentucky and married in Indiana at about 20. A family history says he drowned in 1840, at 38. Nancy was left with several children, the youngest born about the same year."
  ],
  events: [
    ["1802","Born January 15 in Shelby County, Kentucky."],
    ["1822","Married Nancy Applegate in Scott County, Indiana."],
    ["1840","Drowned, by a family history."]
  ],
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/13696599/john_thomas-mount"]
  ]
},
169: {
  given: "Nancy",
  last: "Applegate",
  years: "1802–1875",
  conf: "medium",
  story: [
    "Nancy came from Lee County, Virginia. She was widowed at about 38. Ten years later she had not remarried. She was running her own household, with her son Thomas farming next door.",
    "Two more of her sons, Nathaniel and James, died in the Union army within two weeks of each other in July 1864."
  ],
  events: [
    ["1802","Born in Lee County, Virginia."],
    ["1822","Married John Mount."],
    ["1840","Widowed."],
    ["1850","Head of her own household in Vienna Township."],
    ["1864","Two of her sons, Nathaniel and James, died in the Union army in July."],
    ["1875","Died in Scott County, Indiana."]
  ],
  photos: [
    ["A84-1850","1850 census, Scott County: Nancy Mount’s household, next door to her son Thomas","strip"]
  ],
  src: [
    ["1850 census, Mount households","https://archive.org/details/populationschedu0171iunix/page/n290"],
    ["Find a Grave","https://www.findagrave.com/memorial/13696608/nancy-mount"]
  ]
},
170: {
  given: "Thomas J.",
  last: "Applegate",
  years: "1797–1858",
  conf: "medium",
  story: [
    "Thomas came from Lee County, Virginia, where he married Sally Lovett at about 20. Sally died in 1840. By 1850 he was 53, farming land worth $1,200, with a much younger wife named Elizabeth and four small children.",
    "Grave pages show him as Nancy’s brother, so their parents appear twice on this chart."
  ],
  events: [
    ["1797","Born in Lee County, Virginia."],
    ["1817","Married Sally Lovett there."],
    ["1840","Sally died. He married again soon after."],
    ["1850","Farming in Scott County with Elizabeth and four young children."],
    ["1858","Died."]
  ],
  src: [
    ["1850 census (typed copy)","https://us-census.org/pub/usgenweb/census/in/scott/1850/pg0142a.txt"],
    ["Find a Grave","https://www.findagrave.com/memorial/142572162/thomas_jefferson-applegate"]
  ]
},
171: {
  given: "Sarah",
  last: "Lovett",
  years: "1797–1840",
  conf: "medium",
  story: [
    "Sally married Thomas Applegate in Virginia at about 20 and moved with him to Indiana. She died at about 43, ten years before the census began to list wives and children by name."
  ],
  events: [
    ["1797","Born in Lee County, Virginia."],
    ["1817","Married Thomas Applegate."],
    ["1840","Died in Scott County, Indiana."]
  ],
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/24208557/sarah-applegate"]
  ]
},
228: {
  given: "Daniel",
  last: "Melson",
  years: "about 1746–1827",
  conf: "low",
  story: [
    "Daniel is named as Appleton’s father in an online tree. No record of his life has been read yet."
  ],
  events: [
    ["1746","Born about this year."],
    ["1827","Died."]
  ],
  next: "Hancock County, Georgia, tax and estate records.",
  src: [
    ["WikiTree","https://www.wikitree.com/wiki/Melson-135"]
  ]
},
229: {
  given: "Mary",
  last: "Grace",
  years: "born about 1766–1775",
  conf: "low",
  story: [
    "Mary, called Polly, was a daughter of Thomas Grace of Hancock County. His 1806 will names her as Polly Melson. Her sister Comfort married John Simms, and in 1850 Mary was living in the Simms home.",
    "She may not be Appleton’s mother. One source dates her marriage to November 1806, about five years after he was born."
  ],
  events: [
    ["1766","Born between this year and 1775 in Maryland."],
    ["1806","Named as Polly Melson in her father’s will, November 1."],
    ["1850","Living in John Simms’s household in Georgia."]
  ],
  next: "A marriage record. If it is dated 1806, she was Appleton’s stepmother.",
  src: [
    ["Will of Thomas Grace (typed copy)","https://www.genealogy.com/forum/surnames/topics/grace/917/"],
    ["WikiTree","https://www.wikitree.com/wiki/Simms-725"]
  ]
},
230: {
  given: "John",
  last: "Simms",
  years: "about 1782–1864",
  conf: "high",
  story: [
    "John moved from North Carolina to Hancock County, Georgia, and was in Coweta County by 1830. He married Comfort Grace in 1816, and wrote his will in December 1863.",
    "He was a large slaveholder. The 1860 schedule lists 27 people held by John Simms of Coweta County, from babies of seven months to a man of 75, living in six houses. It does not give their names. The match to this John rests on the name and county."
  ],
  events: [
    ["1782","Born about this year in North Carolina."],
    ["1805","Bought land in Hancock County, Georgia."],
    ["1816","Married Comfort Grace on September 16."],
    ["1830","Living in Coweta County by this year."],
    ["1860","Listed as holding 27 people in slavery in Coweta County."],
    ["1863","Made his will in December."],
    ["1864","Died. The will was recorded in January."]
  ],
  next: "His 1863 will, which may name the people he held in slavery.",
  photos: [
    ["A230-1860-schedule","1860 slave schedule. Lines 5 to 31, right side, list 27 people held by John Simms","doc"]
  ],
  src: [
    ["1860 slave schedule, Coweta County","https://archive.org/details/populationschedu144unit/page/n392"],
    ["WikiTree","https://www.wikitree.com/wiki/Simms-725"]
  ]
},
231: {
  given: "Mary",
  last: "Connell",
  years: "born 1787",
  conf: "low",
  story: [
    "Mary is believed to be John’s first wife. No record has been found. If she was, she had died by 1816, when John married Comfort Grace."
  ],
  events: [
    ["1787","Born."],
    ["1807","Her daughter Penelope was born, if she was John’s first wife."]
  ],
  next: "A marriage record.",
  src: [
    ["WikiTree","https://www.wikitree.com/wiki/Simms-725"]
  ]
},
336: {
  given: "Matthias",
  last: "Mount",
  years: "1767–1848",
  conf: "low",
  story: [
    "Matthias is listed as John’s father on a grave page, and in two printed histories of the Mount family. He was a child during the Revolution, so stories that he fought in it belong to an older man of the same name."
  ],
  events: [
    ["1767","Born."],
    ["1848","Died."]
  ],
  next: "Probate records.",
  src: [
    ["Mount and Flippin family history, 1954","https://archive.org/details/historygenealogi00moun"],
    ["Find a Grave","https://www.findagrave.com/memorial/13696599/john_thomas-mount"]
  ]
},
337: {
  given: "Elizabeth",
  last: "Stephenson",
  years: "1776–1805",
  conf: "low",
  story: [
    "Elizabeth is listed as John’s mother on a grave page. It gives her a child born when she was only about 15, so this family needs checking. If the dates are right, she died at about 29, when John was three."
  ],
  events: [
    ["1776","Born."],
    ["1805","Died."]
  ],
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/13696599/john_thomas-mount"]
  ]
},
338: {
  given: "Hezekiah",
  last: "Applegate",
  years: "1753–1830",
  conf: "low",
  story: [
    "Hezekiah was a Baptist minister in the mountains of Lee County, Virginia. He was clerk of his church in 1801 and its pastor by 1816.",
    "Volunteer pages say he served as a ranger from Westmoreland County, Pennsylvania, in the Revolution, and cite Daughters of the American Revolution patriot number A002942. That record has not been checked. He appears twice because two of his children are on this chart."
  ],
  events: [
    ["1753","Born."],
    ["1801","Clerk of a Baptist church in Lee County, Virginia."],
    ["1816","Pastor of a church there."],
    ["1830","Died."]
  ],
  next: "Lee County, Virginia, records.",
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/13696608/nancy-mount"]
  ]
},
339: {
  given: "Susan",
  last: "Brittain",
  years: "1766–1829",
  conf: "low",
  story: [
    "Susan was the wife of a Baptist minister in Lee County, Virginia. She is also recorded as Sarah Susan Britton. She appears twice because two of her children are on this chart."
  ],
  events: [
    ["1766","Born."],
    ["1829","Died."]
  ],
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/13696608/nancy-mount"]
  ]
},
340: {
  given: "Hezekiah",
  last: "Applegate",
  years: "1753–1830",
  conf: "low",
  story: [
    "Hezekiah was a Baptist minister in the mountains of Lee County, Virginia. He was clerk of his church in 1801 and its pastor by 1816.",
    "Volunteer pages say he served as a ranger from Westmoreland County, Pennsylvania, in the Revolution, and cite Daughters of the American Revolution patriot number A002942. That record has not been checked. He appears twice because two of his children are on this chart."
  ],
  events: [
    ["1753","Born."],
    ["1801","Clerk of a Baptist church in Lee County, Virginia."],
    ["1816","Pastor of a church there."],
    ["1830","Died."]
  ],
  next: "Lee County, Virginia, records.",
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/142572162/thomas_jefferson-applegate"]
  ]
},
341: {
  given: "Susan",
  last: "Brittain",
  years: "1766–1829",
  conf: "low",
  story: [
    "Susan was the wife of a Baptist minister in Lee County, Virginia. She is also recorded as Sarah Susan Britton. She appears twice because two of her children are on this chart."
  ],
  events: [
    ["1766","Born."],
    ["1829","Died."]
  ],
  src: [
    ["Find a Grave","https://www.findagrave.com/memorial/142572162/thomas_jefferson-applegate"]
  ]
},
460: {
  given: "Robert",
  last: "Simms",
  years: "about 1760–1815",
  conf: "medium",
  story: [
    "Robert’s will, dated January 1815, is in Hancock County, Georgia. A summary says it left his wife Sallie land and the use of five enslaved people for her lifetime.",
    "A family tree says he served in the Revolution under Captain John Dickinson, his wife’s father. That has not been checked."
  ],
  events: [
    ["1760","Born about this year."],
    ["1815","Made his will in January in Hancock County, Georgia. Died the same year."]
  ],
  next: "The page image of his 1815 will.",
  src: [
    ["WikiTree summary of the will","https://www.wikitree.com/wiki/Simms-905"],
    ["WikiTree","https://www.wikitree.com/wiki/Simms-725"]
  ]
},
461: {
  given: "Sarah",
  last: "Dickinson",
  years: "about 1762–1850",
  conf: "medium",
  story: [
    "Sarah, called Sallie, was widowed in 1815 and lived 35 more years. A family tree says she spent her last years in Coweta County with her son Brittain, and died in June 1850 at about 87."
  ],
  events: [
    ["1762","Born about this year in North Carolina."],
    ["1815","Widowed."],
    ["1850","Died about this year."]
  ],
  src: [
    ["WikiTree","https://www.wikitree.com/wiki/Simms-905"],
    ["WikiTree","https://www.wikitree.com/wiki/Simms-725"]
  ]
},
16: {
  key: "william-rood-gasgarth",
  line: "gasgarth",
  given: "William Rood",
  last: "Gasgarth",
  years: "1876–1927",
  conf: "high",
  story: [
    "William was registered at birth under another surname. His mother Jane was twice widowed and had married a man named Blackler; the baby was entered as William Rood Blackler at Southampton in 1876. By the time he was five he was living as William Gasgarth, the name of his mother’s earlier husband, in a hotel his mother kept in St Peter Port, Guernsey.",
    "He appears to have served in the Royal Navy under his birth name. He crossed to America in 1910, sold on the road out of Springfield, then joined the Boston and Waltham fire departments. In 1920 he was a fireman at 85 Pond Street in Waltham, with his Irish wife Mae, two stepsons and his small son Donald.",
    "About 1925 the family moved to Toronto, where he was a stationary engineer at Canada Life. He seems to have died there in 1927, aged about 51, and Mae is listed as a widow the next year."
  ],
  events: [
    ["1876","Born March 29 and registered at Southampton as William Rood Blackler."],
    ["1881","Aged 5 at the York Hotel, St Peter Port, Guernsey, with his widowed mother."],
    ["1891","Aged 15, a scholar at the Albion Hotel, St Peter Port."],
    ["1904","Entered the Royal Navy as William Rood Blackler, service number SS101034."],
    ["1910","Came to the United States."],
    ["1915","A commercial traveller in Springfield, Massachusetts, then moved to Boston."],
    ["1916","A fireman in Boston."],
    ["1920","Aged 44, a fireman in Waltham with Mae, stepsons William and Clement Douglas, and Donald, 2."],
    ["1925","A stationary engineer at Canada Life, living on Mutual Street in Toronto."],
    ["1927","Died in York, Ontario, by an index entry spelled Gargarth. Mae is called a widow from 1928."]
  ],
  next: "The 1927 Ontario death registration, and the 1876 birth certificate that should name his father.",
  photos: [
    ["A16-1920","1920 census, Waltham: William, Mae, the two Douglas stepsons and Donald","strip"]
  ],
  src: [
    ["1920 census, Waltham","https://archive.org/details/14thcensusofpopu719unit/page/n583"],
    ["Waltham listing, 1921","https://archive.org/details/walthamannuallis1921walt/page/n36"],
    ["Royal Navy record","https://discovery.nationalarchives.gov.uk/details/r/D7086557"]
  ]
},
17: {
  key: "mae-lawler",
  line: "gasgarth",
  given: "Mae Theresa",
  last: "Lawler",
  conf: "high",
  story: [
    "Mae was born in Ireland about 1891 and came to America in 1908, when she was about 17. She had two sons, William and Clement Douglas, born in Vermont about 1912, before she married William Gasgarth.",
    "In 1920 she was keeping house in Waltham, Massachusetts, with four boys. She followed her husband to Toronto and was widowed there about 1927. She kept the house on Mutual Street for years afterwards."
  ],
  events: [
    ["1891","Born about this year in Ireland."],
    ["1908","Came to the United States."],
    ["1912","Her sons William and Clement Douglas born in Vermont."],
    ["1917","Her son Donald born in Boston."],
    ["1920","Aged 28, at 85 Pond Street, Waltham, with her husband and four sons."],
    ["1928","Listed in Toronto as the widow of William, on Mutual Street."]
  ],
  next: "Her first marriage, to a Douglas, and her Irish birthplace.",
  photos: [
    ["A16-1920","1920 census, Waltham: Mae on the second line, born Ireland, arrived 1908","strip"]
  ],
  src: [
    ["1920 census, Waltham","https://archive.org/details/14thcensusofpopu719unit/page/n583"]
  ]
},
32: {
  key: "john-blackler",
  line: "gasgarth",
  given: "John",
  last: "Blackler",
  conf: "medium",
  open: true,
  story: [
    "John Blackler married William’s mother Jane at St Mary’s, Walton, Liverpool, in 1875. Their son was registered the next summer at Southampton as William Rood Blackler. Peter Gasgarth, whose surname the boy later used, had died two years before the wedding and cannot be the father.",
    "Nothing else about him is proven. By 1881 Jane was calling herself a widow again and using the Gasgarth name. Two Devon-born seamen called John Blackler held certificates at Guernsey and Liverpool in the 1850s, and one of them may be the man, but no record joins either to Jane."
  ],
  events: [
    ["1875","Married Jane Gasgarth at St Mary’s, Walton, Liverpool."],
    ["1876","His son William Rood Blackler born at Southampton in the summer."],
    ["1881","Jane is living in Guernsey as a widow under the name Gasgarth."]
  ],
  next: "The 1875 marriage certificate, which gives his age, trade and father’s name.",
  leads: [
    {"conf":"low","chain":["John Blackler, master mariner, born Harberton 1824","John Blackler who married Jane Rood"],"note":"He was certified as a master at Guernsey in 1850, which is where Jane later kept hotels. A second candidate, born Torbryan in 1832, took a mate’s certificate at Liverpool in 1854 and is closer to her age. Neither is tied to her by any record.","src":[["Crew list index, masters","https://crewlist.org.uk/people/BT124masters"]]}
  ],
  src: [
    ["Lancashire marriage index","https://www.lancashirebmd.org.uk/"],
    ["FreeBMD","https://www.freebmd.org.uk/cgi/search.pl"]
  ]
},
33: {
  key: "jane-rood",
  line: "gasgarth",
  given: "Jane",
  last: "Rood",
  years: "about 1835–1901",
  conf: "high",
  story: [
    "Jane was a sea captain’s daughter from Liverpool who married three times. Thomas Belcher died young and left her with three children. In 1869 she married Peter Gasgarth and had three more, then Peter died in 1873. She married John Blackler in 1875 and had William the next year.",
    "By 1881 she was in Guernsey, calling herself a widow again and keeping the York Hotel in St Peter Port, with children of two or three fathers under one roof. Ten years later she was running the Albion Hotel. She died in Guernsey in 1901 and is buried at Foulon Cemetery."
  ],
  events: [
    ["1835","Born about this year in West Derby, Liverpool."],
    ["1851","Married Thomas Belcher at Walton in December."],
    ["1861","A widow living at her father’s house on West Derby Road."],
    ["1869","Married Peter Gasgarth at St Mary’s, Birkenhead, in January."],
    ["1873","Peter died."],
    ["1875","Married John Blackler at Walton."],
    ["1881","Hotel keeper at the York Hotel, St Peter Port, Guernsey."],
    ["1891","Hotel keeper at the Albion Hotel, St Peter Port."],
    ["1901","Died in Guernsey, buried at Foulon Cemetery."]
  ],
  next: "The Guernsey census images, to replace the typed copies used here.",
  src: [
    ["Compiled family tree","https://www.attagab.co.uk/tng/getperson.php?personID=I366795601&tree=Tony"],
    ["Liverpool Mercury marriage notices, 1869","http://www.old-merseytimes.co.uk/marriages1869.html"]
  ]
},
66: {
  key: "william-rood-captain",
  line: "gasgarth",
  given: "William",
  last: "Rood",
  years: "about 1810–1876",
  conf: "medium",
  story: [
    "William was born at Hamble in Hampshire, a village on the water, and went to sea. He settled in Liverpool, and in 1851 the Board of Trade gave him a master’s certificate, number 52,312, on the strength of his service. The register notes that in 1855 and 1856 he had charge of a tender.",
    "He was still called a master mariner at 70, living on West Derby Road. He died in January 1876, two months before his grandson William was born."
  ],
  events: [
    ["1810","Born at Hamble, Hampshire."],
    ["1834","Married Matilda Pugh at Port Glasgow in January."],
    ["1841","A mariner living in Toxteth, Liverpool."],
    ["1851","Certified as a master at Liverpool, certificate 52,312."],
    ["1855","In command of a tender, and again in 1856."],
    ["1871","A master mariner at 191 West Derby Road."],
    ["1876","Died January 16 in West Derby."]
  ],
  next: "His ships before 1851, and the Port Glasgow marriage entry.",
  photos: [
    ["A66-1851","His master’s certificate entry: born at “Amble”, Hampshire, 1810, certified at Liverpool","strip"]
  ],
  src: [
    ["Crew list index, masters","https://crewlist.org.uk/people/BT124masters"],
    ["Compiled family tree","https://www.attagab.co.uk/tng/getperson.php?personID=I366795601&tree=Tony"]
  ]
},
67: {
  key: "matilda-pugh",
  line: "gasgarth",
  given: "Matilda",
  last: "Pugh",
  years: "about 1814–1878",
  conf: "medium",
  story: [
    "Matilda married a young mariner at Port Glasgow in 1834 and raised a family in Liverpool while he was at sea. Seven children are recorded, and two of them died as infants in 1840.",
    "The censuses do not agree about where she came from. Two say Brighton and one says Bilston in Staffordshire. She outlived her husband by two years."
  ],
  events: [
    ["1814","Born about this year, in Brighton or Bilston."],
    ["1834","Married William Rood at Port Glasgow."],
    ["1835","Her daughter Jane born."],
    ["1840","Two of her children died."],
    ["1878","Died September 12 in West Derby."]
  ],
  next: "The 1834 Port Glasgow marriage entry, which should name her parents.",
  src: [
    ["Compiled family tree","https://www.attagab.co.uk/tng/getperson.php?personID=I366795601&tree=Tony"]
  ]
},
132: {
  key: "william-henry-rood",
  line: "gasgarth",
  given: "William Henry",
  last: "Rood",
  years: "1790–1836",
  conf: "low",
  story: [
    "William Henry was baptised at Hamble in Hampshire in 1790 and married at Alverstoke, across the water from Portsmouth, in 1809. Four children are recorded. One of them, George James, became a mariner and drowned in the Mersey many years later.",
    "He was buried at St Mary’s, Southampton, in 1836. Everything here comes from one compiled family tree; the parish registers have not been seen."
  ],
  events: [
    ["1790","Baptised at Hamble on August 15."],
    ["1809","Married Eleanor Lawrence at Alverstoke in June."],
    ["1836","Buried at St Mary’s, Southampton, in November."]
  ],
  next: "The Hampshire parish registers themselves.",
  src: [
    ["Compiled family tree","https://attagab.co.uk/fam16347.html"]
  ]
},
133: {
  key: "eleanor-lawrence",
  line: "gasgarth",
  given: "Eleanor",
  last: "Lawrence",
  years: "about 1791–1822",
  conf: "low",
  story: [
    "Eleanor married at Alverstoke in 1809 and had at least four children in Hampshire villages along the Solent. She was buried at Titchfield in January 1822, while the children were still small.",
    "Her parents are unknown. This rests on one compiled family tree."
  ],
  events: [
    ["1809","Married William Henry Rood at Alverstoke."],
    ["1813","Her daughter Eleanor born."],
    ["1822","Buried at Titchfield on January 23."]
  ],
  next: "Her baptism and her parents’ names.",
  src: [
    ["Compiled family tree","https://attagab.co.uk/fam16347.html"]
  ]
},
};

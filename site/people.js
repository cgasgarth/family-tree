// One record per person. The number is the ancestor number: the father of n is 2n, the mother is 2n+1.
const PEOPLE = {
1: {
  living: true,
  key: "connor",
  line: "gasgarth",
  face: "A1-richmond",
  given: "Connor",
  last: "Gasgarth",
  story: [
    "The chart spans nine generations, counting you. One of them put a doughnut machine in his shop window and drew such crowds that the police ordered him to stop. Another worked in a Rhode Island iron foundry and was later found drowned in New York’s East River. There is also a mill girl who was spinning cotton at ten, and there are soldiers from both sides of the Civil War.",
    "Your father, grandfather and great-grandfather all share the name Donald Gasgarth. Your great-grandfather Donald John was born in Boston and sold flowers in Toronto. His son Don came from Ontario and founded Gasgarth Ford in Florida."
  ],
  photos: [
    ["A1-richmond","Connor Gasgarth, University of Richmond ETF Fund profile"]
  ],
  src: [
    ["Richmond ETF Fund team","https://www.uretf.com/current-managers"]
  ]
},
2: {
  living: true,
  key: "donald-jr",
  line: "gasgarth",
  given: "Donald",
  last: "Gasgarth Jr.",
  story: ["Donald and Valarie Datz married in Palm Beach County, Florida, on October 9, 1999. They are the parents of Connor and Trevor."],
  src: [
    ["Florida marriage index, Palm Beach County, October 9, 1999","https://www.ancestry.com/search/collections/8784/records/5597762"]
  ]
},
3: {
  living: true,
  key: "valarie",
  line: "datz",
  given: "Valarie",
  last: "Datz",
  full: "Valarie Richelle Datz Gasgarth",
  face: "A3-1986",
  conf: "high",
  story: [
    "Valarie Richelle Datz was in the class of 1986 at Sprayberry High School in Marietta, Georgia. She grew up in a family of five children. Her sisters were Iris “Tina” Burns and Sabrina “Pepper” Short, and her brothers were Richard Jr. and George “Steve” Datz.",
    "Valarie spent her first two years at Sprayberry in student government and her last two in DECA. In her senior year the club helped run a haunted house at Cumberland Mall and adopted a family for the holidays.",
    "Valarie was one of four seniors honored in the school’s Miss Echo pageant. For her entry in the 1986 yearbook she chose Proverbs 10:12, a verse about love overcoming conflict.",
    "Valarie and Donald Gasgarth married in Palm Beach County, Florida, on October 9, 1999. They have two sons, Connor and Trevor. By 2012, Valarie was living in Roswell, Georgia."
  ],
  events: [
    ["1983","Freshman at Sprayberry High School in Marietta."],
    ["1986","Senior in the class of 1986. The senior directory gives her full name as Valarie Richelle Datz."],
    ["1999","Married Donald Gasgarth on October 9 in Palm Beach County."],
    ["2012","Her mother Joyce died in December."],
    ["2017","Her father Richard died in August and her brother Steve in October."]
  ],
  photos: [
    ["A3-1983","Freshman year, 1983. The Echo, page 172. The caption spells her name Valerie Datz."],
    ["A3-1984","Sophomore year, 1984. The Echo, page 98."],
    ["A3-1985","Junior year, 1985. The Echo, page 116."],
    ["A3-1986","Valarie R. Datz, senior portrait. Sprayberry High School, The Echo, 1986, page 92."],
    ["A3-senior-entry","Valarie’s activities, Miss Echo honor and choice of verse. The Echo, 1986, senior directory, page 101.","doc"]
  ],
  src: [
    ["Freshmen, 1983 Echo, p. 172","http://www.sprayberry-echo-project.com/1983/1983echo172.html"],
    ["Sophomores, 1984 Echo, p. 98","http://www.sprayberry-echo-project.com/1984/1984echo098.html"],
    ["Juniors, 1985 Echo, p. 116","http://www.sprayberry-echo-project.com/1985/1985echo116.html"],
    ["Seniors, 1986 Echo, p. 92","http://www.sprayberry-echo-project.com/1986/1986echo092.html"],
    ["Senior directory, 1986 Echo, p. 101","http://www.sprayberry-echo-project.com/1986/1986echo101.html"],
    ["Miss Echo, 1986 Echo, p. 20","http://www.sprayberry-echo-project.com/1986/1986echo020.html"],
    ["DECA, 1986 Echo, p. 223","http://www.sprayberry-echo-project.com/1986/1986echo223.html"],
    ["Student index, 1986 Echo, p. 231","http://www.sprayberry-echo-project.com/1986/1986echo231.html"],
    ["Florida marriage index, Palm Beach County, October 9, 1999","https://www.ancestry.com/search/collections/8784/records/5597762"],
    ["Joyce Datz’s obituary, 2012","https://www.mayeswarddobbins.com/obituaries/Joyce-Houston-Datz?obId=47928860"],
    ["Richard Datz’s obituary, 2017","https://www.collinsfuneralhome.org/obituaries/richard-datz-sr"],
    ["George “Steve” Datz’s obituary, 2017","https://www.hartsmort.com/obituaries/george-datz"]
  ],
  leads: [
    {
      conf: "low",
      chain: ["Valarie Gasgarth at American Airlines","Valarie Datz Gasgarth"],
      note: "A public professional profile lists American Airlines under the name Valarie Gasgarth. It gives no maiden name or school that would verify the match.",
      src: [
        ["Public professional profile","https://www.linkedin.com/in/valarie-gasgarth-84b160254"]
      ]
    }
  ]
},
4: {
  living: true,
  key: "donald-sr",
  line: "gasgarth",
  face: "A4-ford",
  given: "Donald",
  last: "Gasgarth Sr.",
  conf: "high",
  story: [
    "Don came from Ontario, Canada. His father, Donald John Gasgarth, sold flowers in Toronto. His mother was born Betty Link and later went by Betty Gasgarth and Bette Buckley.",
    "Don founded Gasgarth Ford in Port Charlotte, Florida. He and Kay Cronin married in Broward County in 1976. William Buckley’s obituary names Don and Kay among his surviving family."
  ],
  src: [
    ["Florida marriage index, 1976","https://www.ancestry.com/search/collections/8784/records/7885735"],
    ["Silver Sands, 1963, p. 58","https://archive.org/details/silversands1963juni/page/n61"],
    ["Silver Sands, 1962, p. 116","https://archive.org/details/silversands1962juni/page/n119"],
    ["Silver Sands, 1963, p. 133","https://archive.org/details/silversands1963juni/page/n136"],
    ["William Buckley’s obituary, 2006","https://obits.nj.com/us/obituaries/southjerseytimes/name/william-buckley-obituary?id=14069481"],
    [
      "Daily Sun, 2020",
      "https://www.yoursun.com/charlotte/long-time-gasgarth-ford-dealership-sold-employees-to-remain/article_c1fd9fa4-4952-11eb-814b-3fde952e20d4.html"
    ]
  ],
  photos: [
    ["A4-ford","Don at his desk in Port Charlotte. Sun file photo, published in 2020"],
    ["A4-1963","Donald Gasgarth, Junior College of Broward County. Silver Sands, 1963, page 58"],
    ["A4-1962","Don kneels at the left with the Gunners. Silver Sands, 1962, page 116"],
    ["A4-1963-team","Donald stands in the middle of the back row with the Bad Guys intramural team. Silver Sands, 1963, page 133"]
  ],
  familyConfirmation: "The family confirmed that Donald John and Betty Gasgarth were Don’s parents."
},
5: {
  living: true,
  key: "berle",
  line: "overman",
  given: "Berle",
  last: "Overman",
  full: "Berle Overman Diefenderfer",
  story: [
    "Berle is the daughter of Earl Overman and Addellyce Austin. She and Richard Diefenderfer Sr. made their home in Lady Lake, Florida. A family notice from 2001 names Berle as Richard Jr.’s stepmother and Don Gasgarth as his stepbrother."
  ],
  src: [
    ["Diefenderfer family notice, 2001","https://www.genealogybuff.com/ucd/webbbs_config.pl/noframes/read/4586"],
    ["Ocala notice, 2004","https://www.ocala.com/story/news/2004/07/26/obituaries/31313857007/"]
  ]
},
6: {
  key: "richard",
  line: "datz",
  given: "Richard Ronald",
  last: "Datz Sr.",
  years: "1936–2017",
  face: "A6-richard",
  conf: "high",
  story: [
    "When Richard was three, his family rented an apartment on Broome Street in Brooklyn. The census taker wrote his name just below his parents, Vladimir and Mary Datz.",
    "Richard, known as Dick, served in the Marine Corps. He was born in Brooklyn, New York, and later settled in Marietta, Georgia.",
    "Richard and Joyce had five children, including Valarie. Richard volunteered at a hospice near Kennesaw Mountain and belonged to Kiwanis. He loved swapping stories with customers at The Wine Shop at Parkaire.",
    "Richard and Joyce share a grave site in Georgia National Cemetery. Richard’s obituary names Felicidad Torres-Gomez as his surviving spouse."
  ],
  events: [
    ["1936","Born in Brooklyn, New York, on October 29."],
    ["1940","Living at 39½ Broome Street in Greenpoint, Brooklyn."],
    ["2017","Died in Marietta, Georgia, on August 3 and was buried in Georgia National Cemetery."]
  ],
  next: "Richard’s birth record could confirm Mary’s birth surname and the family’s address in 1936.",
  photos: [
    ["A12-broome","Brooklyn, April 1940. Lines 52–54 list Vladimir, Mary and Richard. The lower excerpt shows Vladimir’s work, weeks and wages on line 52.","strip"],
    ["A6-richard","Richard Ronald Datz Sr., portrait from his 2017 obituary"],
    ["A6-1","Headstone, Georgia National Cemetery"]
  ],
  src: [
    [
      "Datz family, 1940 census, lines 52–54",
      "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/kings-county/ed/24-1429/m-t0627-02583-00619.jpg"
    ],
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
    "Joyce grew up in Cobb County, one of five children. In 1950, when she was 10, her father worked as a car mechanic and her mother kept house. Joyce was the second oldest child at home.",
    "Joyce worked as a floral designer in Cobb County for decades. She and Richard raised five children, including Valarie, and loved taking cruises together.",
    "She married Richard Datz, who had served in the Marine Corps. They share a grave site in Georgia National Cemetery."
  ],
  events: [
    ["1939","Born May 9 in Georgia."],
    ["1950","Lived in Cobb County at age 10 with her parents, Leo and Mary, a brother and three sisters."],
    ["2012","Died December 1 in Marietta and was buried with Richard in Georgia National Cemetery."]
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
  full: "Donald John Gasgarth",
  years: "1917–1994",
  conf: "high",
  story: [
    "Donald John Gasgarth, father of Donald Gasgarth Sr., was born in Boston and spent much of his working life in Toronto. In 1920 the census taker found him in Waltham, Massachusetts, with his parents William and Mae and his two older half-brothers. Donald’s own Social Security application names his parents as William R. Gasgarth and Mary Lawler.",
    "His father grew up on Guernsey and his mother came from Ireland. His father’s birth was registered in Southampton as William Rood Blackler. The Gasgarth name came from William’s mother Jane, who had used it during an earlier marriage.",
    "By 1938 Donald was a clerk at Concord Floral in Toronto. He and his widowed mother Mary shared a home on Mutual Street. Five years later he was the company’s secretary-treasurer and lived at the Riviera Apartments on Maitland Street.",
    "Toronto’s 1951 directory gives two addresses for Donald. The street guide lists him in apartment 34 at the Windsor Apartments on Jarvis Street. The alphabetical section lists him as a roomer on Petman Avenue. In 1952 the two Gasgarth entries appear together. Donald was still on Petman and Betty, who worked at Dunlop Tires, was in apartment 34.",
    "A Betty Gasgarth appears in Fort Lauderdale in 1958, the year a Betty and Donald Gasgarth divorced in Broward County. The index gives no middle name for Donald. A Boston resident list places a Donald Gasgarth born in 1917 in Illinois in 1959 and working in a Boston hotel in 1960. He later worked as a cook and died in Boston in 1994."
  ],
  events: [
    ["1917","Born March 3 in Boston."],
    ["1919","A Vermont paper reports a visit by Mrs. Gasgarth of Waltham and three sons. Donald would have been two."],
    ["1920","Aged 2, living in Waltham, Massachusetts, with his parents and two half-brothers."],
    ["1938","A clerk at Concord Floral in Toronto, living at his mother’s house on Mutual Street."],
    ["1943","Secretary-treasurer of Concord Floral, living in C10 at 56 Maitland Street."],
    ["1944","Marked in the Toronto directory as on active service, and again in 1945."],
    ["1945","Listed at 34, 414 Jarvis Street, the same apartment as John Link, a painter. Both entries recur in 1946."],
    ["1949","A salesman for Central Wholesale Florists in Toronto."],
    ["1951","Listed at both the Windsor Apartments and 78 Petman Avenue in Toronto."],
    ["1952","Listed on Petman Avenue, with Betty Gasgarth now at the Windsor Apartments."],
    ["1958","A Donald and Betty Gasgarth divorced in Broward County, Florida, in August."],
    ["1959","Living in Illinois on January 1."],
    ["1960","A hotel worker living on Dartmouth Street in Boston."],
    ["1964","A cook in Boston."],
    ["1974","Retired, living on Norway Street in Boston."],
    ["1994","Died in April. One record says April 15 and his grave memorial says April 7."],
    ["1994","Buried June 21 at St Joseph Cemetery, West Roxbury."]
  ],
  next: "The 1958 Broward County divorce file could give Donald and Betty’s marriage date and place.",
  photos: [
    ["A16-holiday","Green River news, July 17 and August 2, 1919. The first item mentions three sons and the second names William.","doc"],
    [
      "A8-link45",
      "Toronto directory, 1945, pages 519 and 852. Donald and the painter John Link both give apartment 34 at 414 Jarvis. The next John worked at CGE and lived on Birchview Crescent.",
      "doc"
    ],
    [
      "A8-link",
      "Toronto directory, 1946. Donald’s entry is above the Link entries from page 842. The last line places John, a painter, in apartment 34 at 414 Jarvis.",
      "doc"
    ],
    ["A16-1920","Waltham census, 1920. Donald is the youngest boy in William and Mae’s household.","strip"],
    ["A8-1938","Toronto directory, 1938. Donald and Mary, widow of William, share a home and telephone.","doc"],
    ["A8-riviera","Toronto, 1943. The alphabetical entry and the Riviera Apartments tenant list agree on C10. Mary Quinlan occupied C11.","doc"],
    ["A8-1944","Toronto directory, 1944. Donald at Concord Floral and in apartment 34 on Jarvis Street.","doc"],
    [
      "A8-jarvis",
      "Windsor Apartments, Toronto. The 1951 street guide lists Donald in unit 34 on the left. The 1952 guide lists Betty in the same unit on the right.",
      "doc"
    ],
    ["A8-1952","Toronto directory, 1952. Betty worked at Dunlop Tires and Donald sold flowers. The entries give different addresses.","doc"],
    ["A8-1960","Boston residents, 1960. The column headings and Donald’s row show his birth year, hotel work and previous residence in Illinois.","doc"]
  ],
  leads: [
    {
      conf: "medium",
      chain: ["John Link, painter","Donald Gasgarth’s Toronto household"],
      note: "A father in the 1931 Toronto census was John N. Link, a painter with a daughter named Betty. A painter named John Link appeared at Donald’s apartment in 1945 and 1946. The directory omits his middle initial. Donald was marked on active service in 1945, so the shared address alone cannot tell us who was home or how the men were related.",
      src: [
        ["The Links at 116 Ann Street, 1931, lines 21–23","https://central.bac-lac.gc.ca/.item?id=e011682994&op=img&app=census1931"],
        ["John Norton Link · Form 30A, 1078","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04516&app=microform&op=img"],
        ["Betty Link · Form 30A, 1080","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04476&app=microform&op=img"],
        ["Bette Buckley, National Archives file description","https://catalog.archives.gov/id/699954993"],
        ["Donald, 1946, p. 515","https://archive.org/details/torontocitydirectory1946/page/n684"],
        ["John Link, 1946, p. 842","https://archive.org/details/torontocitydirectory1946/page/n1009"],
        ["Donald, 1945, p. 519","https://archive.org/details/torontocitydirectory1945/page/n698"],
        ["John Link, 1945, p. 852","https://archive.org/details/torontocitydirectory1945/page/n1027"]
      ]
    }
  ],
  src: [
    ["Donald John Gasgarth’s Social Security application index","https://aad.archives.gov/aad/record-detail.jsp?dt=3428&rid=4565481"],
    ["Green River, July 17, 1919","https://www.loc.gov/resource/sn86071593/1919-07-17/ed-1/?sp=7"],
    ["Green River, August 2, 1919","https://www.loc.gov/resource/sn86071593/1919-08-02/ed-1/?sp=6"],
    ["1920 census, Waltham","https://archive.org/details/14thcensusofpopu719unit/page/n583"],
    ["Toronto directory, 1938","https://archive.org/details/torontocitydirectory1938/page/n764"],
    ["Riviera Apartments, 1943","https://archive.org/details/torontocitydirectory1943/page/n2032"],
    ["Toronto directory, 1943","https://archive.org/details/torontocitydirectory1943/page/n665"],
    ["Toronto directory, 1944","https://archive.org/details/torontocitydirectory1944/page/n679"],
    ["Toronto directory, 1951","https://archive.org/details/torontocitydirectory1951/page/n711"],
    ["Toronto street guide, 1951","https://archive.org/details/torontocitydirectory1951/page/n2120"],
    ["Toronto directory, 1952","https://archive.org/details/torontocitydirectory1952/page/n744"],
    ["Toronto street guide, 1952","https://archive.org/details/torontocitydirectory1952/page/n2106"],
    ["Fort Lauderdale phone book, 1958","https://www.loc.gov/item/usteledirec06910/"],
    ["Florida divorce index, 1958","https://www.ancestry.com/search/collections/8837/records/594782"],
    ["Boston residents, 1960","https://archive.org/details/listofresidents604bost/page/n60"],
    ["Find a Grave","https://www.findagrave.com/memorial/241297138/donald-gasgarth"],
    ["Broward County court records","https://www.browardclerk.org/GeneralInformation/RecordsRequest"]
  ],
  familyConfirmation: "The family confirmed that Donald John Gasgarth was the father of Donald Gasgarth Sr."
},
9: {
  key: "bette",
  line: "link",
  given: "Betty",
  last: "Link",
  years: "1920–2010",
  conf: "high",
  story: [
    "Betty Link was born in the United Kingdom on August 23, 1920. She and Donald John Gasgarth were the parents of Donald Gasgarth Sr. In later life she was known as Bette L. Buckley.",
    "The strongest match for Betty’s childhood is a girl from Leeds whose birth was registered in Hunslet in the quarter that includes her birthday. Her mother’s maiden name was Nelson. In 1924, three-year-old Betty sailed for Canada with John Norton Link and Mary Emma Link. By 1931 the family lived on Ann Street in Toronto.",
    "John was a painter. In 1945 and 1946 a painter named John Link appeared in the Toronto directory at Donald Gasgarth’s apartment on Jarvis Street. In 1952 the directory listed Betty Gasgarth there. It also recorded her job at Dunlop Tires.",
    "The National Archives identifies Betty Gasgarth and Bette Buckley as the same person. Her file description records a U.S. entry through Chicago on November 29, 1953. She was probably the Betty Gasgarth who divorced Donald Gasgarth in Broward County, Florida, in 1958.",
    "Bette L. Gasgarth married William H. Buckley in Broward County, Florida, in 1971. His obituary names Bette as his wife of 35 years and lists Don and Gary Gasgarth among his sons."
  ],
  events: [
    ["1920","Born Betty Link on August 23 in the United Kingdom."],
    ["1924","Possible match. Betty Link sailed with John and Mary from England to Canada aboard the Montcalm."],
    ["1931","Possible match. Betty Link attended public school in Toronto and lived with her parents on Ann Street."],
    ["1952","A Betty Gasgarth worked for Dunlop Tires and lived at the Windsor Apartments in Toronto."],
    ["1953","Entered the United States through Chicago on November 29."],
    ["1958","A divorce index names Betty Gasgarth, probably Bette, and Donald Gasgarth."],
    ["1971","Married William H. Buckley in Broward County on May 29."],
    ["2006","William died."],
    ["2010","Died in Punta Gorda, Florida, on March 25."]
  ],
  next: "Compare the exact birth date on the Hunslet registration with August 23, 1920. The registration and Bette’s immigration file may also name her parents.",
  photos: [
    ["Link-b1924","Montcalm, April 25, 1924. Betty, age three, was travelling with her parents. Her uncle’s address matches the one on John’s form.","doc"],
    ["Link-1931","Toronto, 1931. On lines 21–23 John N. Link, painter, his wife Mary E. and their daughter Betty, age ten, live at 116 Ann Street.","doc"],
    ["A8-link45","Toronto, 1945. Donald Gasgarth and John Link, a painter, both give apartment 34 at 414 Jarvis. Betty Gasgarth appears there in 1952.","doc"],
    [
      "A8-jarvis",
      "Windsor Apartments, Toronto. The 1951 street guide lists Donald in unit 34 on the left. The 1952 guide lists Betty in the same unit on the right.",
      "doc"
    ],
    ["A8-1952","Toronto directory, 1952. Betty worked at Dunlop Tires and Donald sold flowers. The entries give different addresses.","doc"]
  ],
  leads: [
    {
      conf: "medium",
      chain: ["John Norton Link and Mary Emma Nelson","Betty Link of Hunslet","Betty Link Gasgarth Buckley"],
      note: "The family confirmed Betty’s maiden name. The English birth index includes a Betty Link in the right quarter. The passenger forms name the same Leeds relative as John’s brother and Betty’s uncle. The Toronto census calls Betty their daughter. None of these entries gives the girl’s exact birthday, so the identification of her parents remains likely.",
      src: [
        ["Betty Link, Hunslet, Sept. 1920, 9b 910","https://www.freebmd.org.uk/cgi/information.pl?r=144509055:5957&d=bmd_1795848739"],
        ["Leeds marriage index, 1915, CE25/H/375","https://www.yorkshirebmd.org.uk/marriagesearch.php"],
        ["John Norton Link · Form 30A, 1078","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04516&app=microform&op=img"],
        ["Mary Emma Link · Form 30A, 1079","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04534&app=microform&op=img"],
        ["Betty Link · Form 30A, 1080","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04476&app=microform&op=img"],
        ["The Links at 116 Ann Street, 1931, lines 21–23","https://central.bac-lac.gc.ca/.item?id=e011682994&op=img&app=census1931"],
        ["John N. Link, painter, Toronto, 1942","https://archive.org/details/torontocitydirectory1942/page/n1070"],
        ["John Link, Toronto, 1945","https://archive.org/details/torontocitydirectory1945/page/n1027"],
        ["Donald Gasgarth, Toronto, 1945","https://archive.org/details/torontocitydirectory1945/page/n698"]
      ]
    },
    {
      conf: "medium",
      chain: ["Betty Gasgarth of Toronto","Bette L. Gasgarth Buckley"],
      note: "The Toronto street guides list Betty in Donald’s former apartment from 1952 to 1954. No tenant is named for that unit in 1955. The U.S. file confirms Bette used the name Betty Gasgarth. It gives no Toronto address in the catalog, and the directory could have carried an old address forward.",
      src: [
        ["Toronto street guide, 1952","https://archive.org/details/torontocitydirectory1952/page/n2106"],
        ["Toronto street guide, 1953","https://archive.org/details/torontocitydirectory1953/page/n2030"],
        ["Toronto directory, 1954","https://archive.org/details/torontocitydirectory1954/page/n587"],
        ["Toronto street guide, 1955","https://archive.org/details/torontocitydirectory1955/page/n1945"]
      ]
    }
  ],
  src: [
    ["Bette Buckley, National Archives file description","https://catalog.archives.gov/id/699954993"],
    ["Florida divorce index, 1958","https://www.ancestry.com/search/collections/8837/records/594782"],
    ["Florida marriage index, 1971","https://www.ancestry.com/search/collections/8784/records/6210048"],
    ["William Buckley’s obituary, 2006","https://obits.nj.com/us/obituaries/southjerseytimes/name/william-buckley-obituary?id=14069481"],
    ["Social Security death index","https://www.ancestry.com/search/collections/3693/records/87048635"],
    ["Archives of Ontario","https://www.archives.gov.on.ca/topic/birth-marriage-and-death/"],
    ["John Norton Link · Form 30A, 1078","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04516&app=microform&op=img"],
    ["Mary Emma Link · Form 30A, 1079","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04534&app=microform&op=img"],
    ["Betty Link · Form 30A, 1080","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04476&app=microform&op=img"],
    ["The Links at 116 Ann Street, 1931, lines 21–23","https://central.bac-lac.gc.ca/.item?id=e011682994&op=img&app=census1931"],
    ["Betty Link, Hunslet, Sept. 1920, 9b 910","https://www.freebmd.org.uk/cgi/information.pl?r=144509055:5957&d=bmd_1795848739"],
    ["Leeds marriage index, 1915, CE25/H/375","https://www.yorkshirebmd.org.uk/marriagesearch.php"]
  ],
  familyConfirmation: "The family confirmed that Betty was Don’s mother and that her maiden name was Link.",
  full: "Betty Link Gasgarth Buckley"
},
10: {
  line: "overman",
  face: "A10-1931",
  given: "Earl Berton",
  last: "Overman",
  years: "1913–1998",
  conf: "high",
  story: [
    "Before he was a teacher, Earl drove a bus. In 1939 he worked for Indianapolis Railways, the company where his father ran streetcars, and he was living with his parents.",
    "A Peterborough, Ontario, newspaper placed him at the Austin family’s summer cottage in 1938. He married Addellyce Austin in Indianapolis the next April, on Easter Monday, and his brother stood up with him.",
    "The wedding notice says he held a science degree. The city directories show him teaching at Beech Grove High School in 1949 and at Lawrence Central High School in 1956. He died in Florida and is buried beside Addellyce in Avon Park."
  ],
  events: [
    ["1913","Born June 18 in Scottsburg, Indiana."],
    ["1934","Listed as a student in Indianapolis."],
    ["1939","Worked as a bus operator for Indianapolis Railways."],
    ["1939","Married Addellyce Austin in Indianapolis on April 10."],
    ["1940","Lived in Thorntown, Indiana, where his draft card named Addellyce."],
    ["1949","Taught at Beech Grove High School."],
    ["1956","Taught at Lawrence Central High School."],
    ["1998","Died in Highlands County, Florida, and was buried in Avon Park."]
  ],
  next: "Berle’s birth record or the 1950 census would confirm that he is Berle’s father.",
  photos: [
    ["A10-1931","Probably Earl Berton Overman. The yearbook names Earl Overman at Arsenal Technical High School, Indianapolis. The Arsenal Cannon, June 1931, page 24"],
    ["A10-1930-team","Earl sits in the middle of the front row with the 1929–30 basketball squad. The Arsenal Cannon, June 1930, page 40"],
    ["A10-1939","Wedding notice, Peterborough Examiner, 19 April 1939","doc"],
    ["A10-1","Shared marker, Lakeview Memorial Gardens, Avon Park"]
  ],
  src: [
    ["Arsenal Cannon, 1931","https://archive.org/details/arsenalcannonjun37unse/page/n25"],
    ["Arsenal Cannon, 1930","https://archive.org/details/arsenalcannonjun3516unse/page/n41"],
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
    "Addellyce was called Bessie. As a girl she moved between two places. In 1923 she was a pupil in Peterborough, Ontario, where her father ran a doughnut shop and tea room. She later went to school in Indianapolis and came home for the summers.",
    "In 1938 Earl Overman joined the family at their summer cottage. Bessie and Earl married in Indianapolis the next spring. The bride wore dawn-blue crepe with gardenias and white iris. The “Mrs. Austin” named in the wedding notice was Bertha, who was probably her stepmother."
  ],
  events: [
    ["1916","Born in Brooklyn, New York, in October."],
    ["1923","A pupil at school in Peterborough, Ontario."],
    ["1927","At school in Indianapolis and home in Peterborough for the summer."],
    ["1937","Listed as a student in the Indianapolis directory."],
    ["1938","Spent the summer at the family cottage, where Earl Overman joined them."],
    ["1939","Married Earl in Indianapolis on April 10."],
    ["2004","Died in Ocala, Florida, in July."]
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
  conf: "high",
  story: [
    "In April 1940 Vladimir drove for a lumber company. His wife Mary answered the census taker’s questions at 39½ Broome Street in Greenpoint. Their son Richard was three. The family paid $23 a month in rent. Vladimir had worked all 52 weeks of 1939 and earned $1,440.",
    "Vladimir Datz’s name is carved beneath George’s on a stone headed Basalyga in Mount Olivet Cemetery. The link runs through Sophie. Manhattan’s marriage license index pairs Vladimir Datz with Sophie Basalyga on July 30, 1951. The clerk recorded the same number, 20157, under each name.",
    "Eleven years earlier, a census taker found Sophie at 51 Box Street in Greenpoint, Brooklyn. She was 14 and lived with her parents George and Julia and her brothers Fred and John. George and Julia had both given that address when they married in 1913.",
    "By 1954 Vladimir had a telephone at 709 Leonard Street in Greenpoint. The same number appears again in 1955, 1956 and 1962. His memorial calls him Vladimir William Melko Datz. Both the stone and the license index use the shorter name."
  ],
  events: [
    ["1910","Born April 4. His memorial gives New York County as his birthplace."],
    ["1940","Listed as a chauffeur for a lumber company, with 48 hours worked the previous week."],
    ["1951","The Manhattan marriage license index pairs him with Sophie Basalyga on July 30, volume 29, number 20157."],
    ["1954","Listed at 709 Leonard Street in the Brooklyn telephone book."],
    ["1962","Still listed at the same address and telephone number."],
    ["1985","Died in Brooklyn on January 11 and was buried in Mount Olivet Cemetery, Maspeth."]
  ],
  leads: [
    {"conf":"low","chain":["The surname Datz","Vladimir’s European origins"],"note":"The Dictionary of American Family Names traces one German use of Datz to the personal name Dado. That history cannot identify Vladimir’s family. The places recorded as Russia and Poland belong to Sophie’s parents. A record giving Vladimir’s own parents is still needed.","src":[["Dictionary of American Family Names","https://www.familysearch.org/en/surname?surname=Datz"],["Social Security application records","https://www.ssa.gov/foia/request.html"]]}
  ],
  next: "The full 1951 Manhattan marriage file for license 20157 may name Vladimir’s parents and describe an earlier marriage. The index gives no parents or ceremony date.",
  photos: [
    ["A12-broome","Brooklyn, April 1940. Lines 52–54 list Vladimir, Mary and Richard. The lower excerpt shows Vladimir’s work, weeks and wages on line 52.","strip"],
    ["A12-1951","Manhattan, 1951. Each excerpt shows a page heading followed by three rows. Read the middle row for Vladimir above and Sophie below. Both entries give volume 29, number 20157, July 30.","doc"],
    ["A12-stone","Mount Olivet Cemetery, Maspeth. Vladimir Datz is inscribed below George Basalyga, with Julia on the right. Photograph by Lisa F. on Find a Grave.","doc"],
    ["A12-book","Brooklyn telephone directories. Each year’s excerpt ends with Vladimir’s listing at 709 Leonard Street. The number stays the same.","doc"],
    ["A12-census","Brooklyn, 1940. The house number appears on line 21. George, Julia, Fred, Sophie and John Basalyga are on lines 28–32.","strip"]
  ],
  src: [
    ["Datz family, 1940 census, lines 52–54","https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/kings-county/ed/24-1429/m-t0627-02583-00619.jpg"],
    ["Vladimir’s license entry, 1951","https://archive.org/details/NYC_Marriage_Index_Manhattan_1951/page/n459"],
    ["Sophie’s license entry, 1951","https://archive.org/details/NYC_Marriage_Index_Manhattan_1951/page/n210"],
    ["Basalyga household, 1940","https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/kings-county/ed/24-1570/m-t0627-02586-00895.jpg"],
    ["George and Julia’s marriage, 1913","https://a860-historicalvitalrecords.nyc.gov/view/8922037"],
    ["Brooklyn telephone book, 1954","https://archive.org/details/brooklynnewyorkc1954newy/page/n160"],
    ["Brooklyn telephone book, 1955","https://archive.org/details/brooklynnewyorkc1955newy/page/n162"],
    ["Brooklyn telephone book, 1956","https://archive.org/details/brooklynnewyorkc1956newy/page/n119"],
    ["Brooklyn telephone book, 1962","https://archive.org/details/brooklynnewyorkc1962newy/page/n164"],
    ["Memorial and marker","https://www.findagrave.com/memorial/112479665"],
    ["NYC City Clerk record request","https://www.cityclerk.nyc.gov/assets/cityclerk/downloads/pdf/mail_in_request_form%20final.pdf"]
  ]
},
13: {
  line: "babul",
  given: "Mary Josephine",
  last: "Babul",
  years: "1916–1997",
  conf: "high",
  story: [
    "Mary was born at 547 High Street in Central Falls on January 5, 1916. The birth register lists her as the fourth child. Her father, 29, worked in a cotton mill. Her mother was 27.",
    "Mary grew up in a Polish-speaking home in the mill town of Central Falls, Rhode Island. Her father worked in an iron foundry and her mother was a weaver. In 1920 Mary was three, the second youngest of five children.",
    "She was 19 when her father drowned in New York. Five years later she was living with Vladimir and their little boy Richard on Broome Street in Brooklyn. A circled X beside Mary’s name identifies her as the person who answered the census questions. That page gives New York as her birthplace. Her federal application points back to Central Falls, Rhode Island, where the 1920 census found her as a child.",
    "Mary’s Social Security record connects her two married names, Datz and Giglio, and gives her parents as Felix Babul and Karolina Chyrchel. She later lived as Mary Giglio and is buried in Pawtucket, in the same cemetery as her parents."
  ],
  events: [
    ["1916","Born in Central Falls, Rhode Island, on January 5."],
    ["1920","Living in Central Falls with her parents, three sisters and a brother."],
    ["1935","Her father drowned in New York."],
    ["1940","Recorded as Mary Datz, 24, in Brooklyn with Vladimir and Richard."],
    ["1997","Died on June 23 and was buried in Notre Dame Cemetery, Pawtucket."]
  ],
  next: "A marriage record with Vladimir would give the date and place they married.",
  photos: [
    [
      "A13-birth",
      "Mary’s January 5 birth, Central Falls, 1916. Follow the seventh entry in both halves of the register. The clerk typed Philix Babul and Carolina Herkel.",
      "doc"
    ],
    ["A12-broome","Brooklyn, April 1940. Lines 52–54 list Vladimir, Mary and Richard. The lower excerpt shows Vladimir’s work, weeks and wages on line 52.","strip"],
    ["A13-giglio","Vincent Giglio and Mary Babul at Notre Dame Cemetery, Pawtucket. Photograph by Bill Roberge on Find a Grave.","doc"],
    ["A26-1920","1920 census, Central Falls: Felix and Caroline Babul with their children","strip"]
  ],
  src: [
    ["Central Falls birth register, 1916, p. 16, seventh entry","https://sosri.access.preservica.com/uncategorized/IO_f7621547-11e5-464c-af32-4075d3937b93/"],
    ["Mary Giglio’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3428&rid=5133465"],
    [
      "Datz family, 1940 census, lines 52–54",
      "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/kings-county/ed/24-1429/m-t0627-02583-00619.jpg"
    ],
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Giglio family marker","https://www.findagrave.com/memorial/230818843/mary-josephine-datz_giglio"],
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
    "Leo worked on cars. By 1930 he owned an auto repair shop in Cobb County, and at 54 he was still working as a mechanic, 44 hours a week. In 1930 his widowed mother lived with him, and his wife’s brother worked as a mechanic.",
    "He grew up in Coweta County, where his father oversaw road work. His father died when Leo was 14. The 1930 census taker marked Leo as a veteran of the First World War.",
    "His first wife, Jimmie Susie Crain, died in January 1934. The next year he married Mary, who was then Mrs. Mary Davis, and they raised five children."
  ],
  events: [
    ["1895","Born February 26 in Georgia, and the 1900 census also says February 1895."],
    ["1900","Lived in Coweta County at age 5 with his parents, Rigdon and Jennie."],
    ["1909","His father died."],
    ["1923","Married Jimmie Susie Crain in Heard County on December 9."],
    ["1930","Owned an auto repair shop in Cobb County, with his mother living in his home."],
    ["1934","Jimmie died on January 25, aged 36."],
    ["1935","Married Mrs. Mary Davis on October 7."],
    ["1950","Worked as an auto mechanic at age 54."],
    ["1975","Died March 17 in DeKalb County and was buried in Kennesaw Memorial Park."]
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
    "At 18, Mary was running a machine in a knitting mill in Cobb County. Her father was a laborer at a marble mill. A Mary Rich married Harvey Davis that July, and this appears to be her. What became of him is not known.",
    "In 1935, as Mrs. Mary Davis, she married Leo Houston, a widowed garage owner from the same small town. By 1950 they had five children at home.",
    "When her mother died in 1976, it was Mary who gave the family details for the death certificate."
  ],
  events: [
    ["1911","Born September 27 in Georgia."],
    ["1930","A Mary E. Rich, 18, was running a machine in a knitting mill in Cobb County and living with Andrew and Betsy Rich."],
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
    ["A15-1930-marriage","Harvey Davis and Mary Rich, Cobb County marriage license 1831, July 26, 1930","doc"],
    ["A31-1976","Dollie Rich’s death certificate, 1976. Mary Houston signs as “daughter”","doc"]
  ],
  src: [
    ["1930 marriage license","https://vault.georgiaarchives.org/digital/collection/countyfilm/id/315261"],
    ["1935 marriage index","https://vault.georgiaarchives.org/digital/collection/countyfilm/id/313911"],
    ["Dollie’s death certificate, 1976","https://ancestors.familysearch.org/en/KD12-LPK"],
    ["1930 census, Rich household","https://archive.org/details/georgiacensus00reel347/page/n564"],
    ["Find a Grave","https://www.findagrave.com/memorial/80259618"]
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
    "William was registered at birth as William Rood Blackler. He lived most of his life as William Gasgarth. Gasgarth was the name of his mother’s second husband, who had died three years before William was born.",
    "He was born at Southampton in 1876 and grew up in hotels his mother kept in Guernsey. He appears to have served in the Royal Navy under his birth name. The Navy entry gives Liverpool and 1877, not Southampton and 1876, but the names, day and month match.",
    "He went to the United States in 1910 and was Gasgarth again. In November 1912 the Brattleboro paper reported that W. R. Gasgarth had bought the Ideal Hand Laundry. Two weeks later Mae placed an advertisement for the business under both her married names.",
    "He sold goods as a traveller, then worked as a fireman in Boston and in the Waltham fire department. In 1920 he lived in Waltham with his wife Mae, two stepsons and his son Donald. Donald later gave William R. Gasgarth and Mary Lawler as his parents.",
    "By 1925 he was in Toronto, working as an engineer for Canada Life. He seems to have died there in 1927, aged about 51. An index lists a “William Read Gargarth”, which looks like a misreading of Rood Gasgarth. The death record itself has not been seen."
  ],
  events: [
    ["1876","Born March 29 and registered at Southampton as William Rood Blackler."],
    ["1881","A boy of 5 named William Gasgarth, at the York Hotel in Guernsey."],
    ["1891","At 15, a scholar living at the Albion Hotel in Guernsey."],
    ["1904","Apparently joined the Royal Navy as William Rood Blackler."],
    ["1910","Immigrated to the United States."],
    ["1912","Took over the Ideal Hand Laundry on High Street in Brattleboro, Vermont."],
    ["1915","A commercial traveller in Springfield, Massachusetts, who later moved to Boston."],
    ["1916","By now a fireman in Boston."],
    ["1920","A fireman in the Waltham fire department, living with Mae and three boys."],
    ["1925","An engineer for Canada Life in Toronto."],
    ["1927","Probably died in York, Ontario."]
  ],
  next: "The 1927 Ontario death registration, and the 1876 birth certificate that should name his father.",
  photos: [
    ["A17-laundry","The Vermont Phoenix named W. R. Gasgarth as the new owner on November 29, 1912. Two weeks later Mae signed an ad for the same laundry.","doc"],
    ["A16-holiday","Green River news, July 17 and August 2, 1919. The first item mentions three sons and the second names William.","doc"],
    ["A16-1920","1920 census, Waltham: William, Mae, the two Douglas stepsons and Donald","strip"]
  ],
  src: [
    ["Donald John Gasgarth’s Social Security application index","https://aad.archives.gov/aad/record-detail.jsp?dt=3428&rid=4565481"],
    ["Sale of the laundry, November 29, 1912","https://www.loc.gov/resource/sn98060050/1912-11-29/ed-1/?sp=7"],
    ["Mae’s advertisement, December 13, 1912","https://www.loc.gov/resource/sn98060050/1912-12-13/ed-1/?sp=6"],
    ["Green River, July 17, 1919","https://www.loc.gov/resource/sn86071593/1919-07-17/ed-1/?sp=7"],
    ["Green River, August 2, 1919","https://www.loc.gov/resource/sn86071593/1919-08-02/ed-1/?sp=6"],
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
  years: "about 1891–1939",
  conf: "high",
  story: [
    "Mae was born in Ireland and came to America in 1908. She waited tables at Hall’s restaurant and the Brattleboro House in Vermont. In 1910 she married a carpenter, Clement Robert Douglas, at St. Michael’s in Brattleboro. They named their first boy William. Just after his first birthday his father died. Mae gave birth to a second son, Clement, that August.",
    "By December 1912 she was inviting customers to try the Ideal Hand Laundry. She signed the advertisement “Mrs. May Douglas Gasgarth.” The paper had reported the sale to W. R. Gasgarth two weeks earlier. The following summer she advertised special care for fancy goods.",
    "In July 1919 the Green River news column reported that Mrs. Gasgarth of Waltham and three sons had rented Mr. Churchill’s house for a few weeks. In August the paper reported William’s arrival and the family’s trip home.",
    "By 1920 Mae and William were living at 85 Pond Street in Waltham, Massachusetts. With them were her sons William and Clement Douglas, aged 8 and 7 and born in Vermont, and young Donald Gasgarth, born in Massachusetts. A Waltham list from 1921 calls her Mary and gives her age as 29. That year she also ran a bakery at 89 Moody Street.",
    "In Toronto the directories call her William’s widow from 1928. The census taker found her in 1931 at 115½ Mutual Street. She owned a ten-room brick house, valued at $7,000, where she took in roomers. She also had a radio. The handwriting reads May Gasgarth, though the index calls her May Gazerath.",
    "In 1934 two clerks, Clement and William Douglas, appear at her address. In 1938 she and Donald shared a telephone number, EL 3620. Clement Lawler Douglas and Donald John Gasgarth both gave Mary Lawler as their mother on their Social Security applications.",
    "She died in 1939 in York, Ontario. An index lists her both as Molly Gasgarth and as Molly Lawlor. The marriage and death records themselves have not been seen."
  ],
  events: [
    ["1908","Arrived in the United States from Ireland."],
    ["1910","Married Clement Douglas. The newspaper accounts disagree on the date."],
    ["1911","William Douglas was born on April 11."],
    ["1912","Clement died in April, aged 24."],
    ["1912","Her son Clement Douglas born August 9 in Brattleboro, Vermont."],
    ["1912","Advertised the laundry under the Gasgarth name in December."],
    ["1917","Her son Donald born in Massachusetts."],
    ["1920","Aged 28, living at 85 Pond Street, Waltham, with her husband and three boys."],
    ["1921","Listed in Waltham as Mary, aged 29, and as manager of a bakery on Moody Street."],
    ["1928","Named in Toronto as William’s widow, living on Mutual Street."],
    ["1931","Keeping a rooming house at 115½ Mutual Street, Toronto."],
    ["1935","Listed in the boarding house section at 115–115½ Mutual Street, Toronto."],
    ["1939","Died in York, Ontario, according to an index."]
  ],
  next: "Check the St. Michael’s marriage register for Mae’s parents, her Irish birthplace and the wedding date. The newspaper gives both a Monday and June 4, a Saturday.",
  photos: [
    ["A17-laundry","The Vermont Phoenix named W. R. Gasgarth as the new owner on November 29, 1912. Two weeks later Mae signed an ad for the same laundry.","doc"],
    ["A17-high-st","Brattleboro Daily Reformer, June 26, 1913. Customers could call 97-M for Mrs. Douglas-Gasgarth’s laundry on High Street.","doc"],
    [
      "A17-wedding",
      "The Vermont Phoenix, July 8 and 22, 1910. The first notice names the church and the second gives a date that falls on a different day of the week.",
      "doc"
    ],
    ["Douglas-family","William’s birth notice in 1911 and his father Clement’s obituary in 1912, both in The Vermont Phoenix.","doc"],
    ["A16-holiday","Green River news, July 17 and August 2, 1919. The first item mentions three sons and the second names William.","doc"],
    ["A16-1920","1920 census, Waltham: Mae on the second line, born Ireland, arrived 1908","strip"],
    [
      "A17-1931",
      "May Gasgarth on line 46 of Toronto’s 1931 census. The second half of the line shows her occupation as keeper of a rooming house. The index calls her May Gazerath.",
      "doc"
    ],
    ["A17-clem","Toronto, 1931. Under Douglas, Clement L. worked for Dominion Rubber and lived at 115½ Mutual.","doc"],
    ["A17-douglas","Toronto, 1934. Excerpts from the Douglas entries on successive pages show Clement and William at 115–115½ Mutual.","doc"],
    ["A17-board","Toronto, 1935. The heading and Mary’s listing come from two columns on the same page.","doc"],
    ["A8-1938","Toronto directory, 1938: “Mary (wid Wm)” at 115½ Mutual Street, with her son Donald","doc"]
  ],
  src: [
    ["St. Michael’s wedding, July 8, 1910","https://www.loc.gov/resource/sn98060050/1910-07-08/ed-1/?sp=4"],
    ["Marriage column, July 22, 1910","https://www.loc.gov/resource/sn98060050/1910-07-22/ed-1/?sp=1"],
    ["William’s birth, April 14, 1911","https://www.loc.gov/resource/sn98060050/1911-04-14/ed-1/?sp=7"],
    ["Clement’s obituary, April 19, 1912","https://www.loc.gov/resource/sn98060050/1912-04-19/ed-1/?sp=6"],
    ["Sale of the laundry, November 29, 1912","https://www.loc.gov/resource/sn98060050/1912-11-29/ed-1/?sp=7"],
    ["Mae’s advertisement, December 13, 1912","https://www.loc.gov/resource/sn98060050/1912-12-13/ed-1/?sp=6"],
    ["High Street advertisement, June 26, 1913","https://www.loc.gov/resource/sn86071593/1913-06-26/ed-1/?sp=5"],
    ["Green River, July 17, 1919","https://www.loc.gov/resource/sn86071593/1919-07-17/ed-1/?sp=7"],
    ["Green River, August 2, 1919","https://www.loc.gov/resource/sn86071593/1919-08-02/ed-1/?sp=6"],
    ["1920 census, Waltham","https://archive.org/details/14thcensusofpopu719unit/page/n583"],
    ["Toronto, 1931 census, page 10, line 46","https://central.bac-lac.gc.ca/.item?id=e011682744&op=img&app=census1931"],
    ["Clement Lawler Douglas’s Social Security application index","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=8000877"],
    ["Donald John Gasgarth’s Social Security application index","https://aad.archives.gov/aad/record-detail.jsp?dt=3428&rid=4565481"],
    ["Clement Douglas, 1931","https://archive.org/details/torontocitydirectory1931/page/n449"],
    ["Clement Douglas, 1934","https://archive.org/details/torontocitydirectory1934/page/n432"],
    ["William Douglas, 1934","https://archive.org/details/torontocitydirectory1934/page/n433"],
    ["Boarding houses, 1935","https://archive.org/details/torontocitydirectory1935/page/n45"],
    ["Toronto directory, 1938","https://archive.org/details/torontocitydirectory1938/page/n764"]
  ]
},
18: {
  key: "john-norton-link",
  given: "John Norton",
  last: "Link",
  years: "born about 1887",
  open: true,
  conf: "medium",
  story: [
    "John Norton Link was the father of Betty Link of Leeds and Toronto. He was probably Don’s maternal grandfather. The Hunslet registration could tell us whether his daughter was born on August 23, 1920.",
    "John was 36 when he left England with Mary and Betty. A painter by trade, he planned to do the same work in Canada. He listed $75 and gave his brother William’s address on Almond Street in Leeds. Three-year-old Betty’s form gives the same address for her uncle.",
    "In 1931 the family rented six rooms in a brick house on Ann Street for $30 a month. The census recorded $832 in earnings for John, 30 weeks out of work and a job painting at a dairy. The family had no radio.",
    "A painter and decorator named John N. Link lived on Gledhill Avenue in 1942. The John Link at Donald’s address three years later also painted for a living. The directory leaves out his middle initial, so we cannot be certain they were the same man."
  ],
  events: [
    ["1887","A John N. Link was registered in Hunslet. The year fits the age on the passenger form."],
    ["1915","John N. Link married Mary E. Nelson at St Peter with St Cuthbert, Hunslet Moor, Leeds."],
    ["1920","Betty Link’s birth was registered in Hunslet in the September quarter. The index gives Nelson as her mother’s surname."],
    ["1924","The family’s three passenger forms give April 25 as the sailing date for the Montcalm. They were bound for Lindsay, Ontario."],
    ["1931","Living at 116 Ann Street, Toronto, with Mary and Betty."]
  ],
  photos: [
    ["Link-j1924","Montcalm, April 25, 1924. John, 36, a painter from Leeds, named his brother William on Almond Street.","doc"],
    ["Link-b1924","Montcalm, April 25, 1924. Betty, age three, was travelling with her parents. Her uncle’s address matches the one on John’s form.","doc"],
    ["Link-1931","Toronto, 1931. On lines 21–23 John N. Link, painter, his wife Mary E. and their daughter Betty, age ten, live at 116 Ann Street.","doc"],
    ["A8-link45","Toronto, 1945. Donald Gasgarth and John Link, a painter, both give apartment 34 at 414 Jarvis. Betty Gasgarth appears there in 1952.","doc"]
  ],
  src: [
    ["John Norton Link · Form 30A, 1078","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04516&app=microform&op=img"],
    ["Mary Emma Link · Form 30A, 1079","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04534&app=microform&op=img"],
    ["Betty Link · Form 30A, 1080","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04476&app=microform&op=img"],
    ["The Links at 116 Ann Street, 1931, lines 21–23","https://central.bac-lac.gc.ca/.item?id=e011682994&op=img&app=census1931"],
    ["Toronto directory, 1931, John N. Link","https://archive.org/details/torontocitydirectory1931/page/n931"],
    ["John N. Link, Hunslet, 1887, HUNS/131/457","https://www.yorkshirebmd.org.uk/birthsearch.php"],
    ["Leeds marriage index, 1915, CE25/H/375","https://www.yorkshirebmd.org.uk/marriagesearch.php"],
    ["Betty Link, Hunslet, Sept. 1920, 9b 910","https://www.freebmd.org.uk/cgi/information.pl?r=144509055:5957&d=bmd_1795848739"],
    ["John N. Link, painter, Toronto, 1942","https://archive.org/details/torontocitydirectory1942/page/n1070"],
    ["John Link, Toronto, 1945","https://archive.org/details/torontocitydirectory1945/page/n1027"],
    ["Donald Gasgarth, Toronto, 1945","https://archive.org/details/torontocitydirectory1945/page/n698"]
  ],
  next: "Check the 1915 marriage register for John’s father and occupation. Compare the British birth entry for Betty with Bette’s date of August 23, 1920.",
  leads: [
    {
      conf: "low",
      chain: ["Joseph and Mary Link","Abraham Link and Sarah Barker Norton","John Norton Link"],
      note: "A family history lists both John Norton and Willie among Abraham and Sarah’s children. The name Norton and the brother William fit, but the family history puts John’s birth about three years too early. The Leeds marriage index pairs Abraham and Sarah in 1864. In 1861 Abraham worked in a foundry and lived with Joseph, a blacksmith, and Mary. The link from Abraham to the painter needs a birth or marriage record.",
      src: [
        ["Abraham Link and Sarah Barker Norton, compiled family","https://www.snookyhouse.com/f2123.htm#f18922"],
        ["Link and Norton, 1864, CE46/68/198","https://www.yorkshirebmd.org.uk/marriagesearch.php"],
        [
          "Joseph and Abraham Link, Hunslet, 1861",
          "https://www.freecen.org.uk/search_records/5acd034ef4040b6d5187a71f/mary-link-1861-yorkshire-west-riding-hunslet-1816-"
        ],
        ["Joseph and Mary Link, Holbeck, 1871","https://www.freecen.org.uk/search_records/6228e3def493fd6e56359d73/mary-link-1871-yorkshire-west-riding-holbeck-1811-"],
        ["John N. Link, Hunslet, 1887, HUNS/131/457","https://www.yorkshirebmd.org.uk/birthsearch.php"]
      ]
    }
  ]
},
19: {
  key: "mary-emma-nelson",
  given: "Mary Emma",
  last: "Nelson",
  years: "born about 1889",
  open: true,
  conf: "medium",
  story: [
    "Mary Emma Nelson was probably Betty Link’s mother and Don’s maternal grandmother. The Hunslet marriage and birth indexes agree on Nelson as the mother’s maiden name. The Canadian census identifies Mary’s daughter as Betty, aged ten in 1931.",
    "Mary gave Leeds as her birthplace when she sailed for Canada in 1924. On the line for her nearest relative back home she wrote that she had a sister, Mrs. Lodge, near Leeds. John and Mary named one another as husband and wife on their forms.",
    "By 1931 Mary was 41 and keeping house on Ann Street in Toronto. Her daughter Betty had spent eight months in public school that year. The census gives earlier arrival years than the passenger forms, which say this was their first trip to Canada."
  ],
  events: [
    ["1889","A Mary Emma Nelson was registered in Hunslet. Her age on the passenger form is consistent with this birth."],
    ["1915","John N. Link married Mary E. Nelson at St Peter with St Cuthbert, Hunslet Moor, Leeds."],
    ["1920","Betty Link’s birth was registered in Hunslet in the September quarter. The index gives Nelson as her mother’s surname."],
    ["1924","The family’s three passenger forms give April 25 as the sailing date for the Montcalm. They were bound for Lindsay, Ontario."],
    ["1931","Living with John and Betty on Ann Street in Toronto."]
  ],
  photos: [
    ["Link-m1924","Montcalm, April 25, 1924. Mary, 34, gave her husband’s full name and identified a sister, Mrs. Lodge, near Leeds.","doc"],
    ["Link-j1924","Montcalm, April 25, 1924. John, 36, a painter from Leeds, named his brother William on Almond Street.","doc"],
    ["Link-1931","Toronto, 1931. On lines 21–23 John N. Link, painter, his wife Mary E. and their daughter Betty, age ten, live at 116 Ann Street.","doc"]
  ],
  src: [
    ["Mary Emma Link · Form 30A, 1079","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04534&app=microform&op=img"],
    ["John Norton Link · Form 30A, 1078","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04516&app=microform&op=img"],
    ["Betty Link · Form 30A, 1080","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04476&app=microform&op=img"],
    ["The Links at 116 Ann Street, 1931, lines 21–23","https://central.bac-lac.gc.ca/.item?id=e011682994&op=img&app=census1931"],
    ["Mary Emma Nelson, Hunslet, 1889, HUNS/139/356","https://www.yorkshirebmd.org.uk/birthsearch.php"],
    ["Leeds marriage index, 1915, CE25/H/375","https://www.yorkshirebmd.org.uk/marriagesearch.php"],
    ["Betty Link, Hunslet, Sept. 1920, 9b 910","https://www.freebmd.org.uk/cgi/information.pl?r=144509055:5957&d=bmd_1795848739"]
  ],
  next: "Compare the father named on Mary’s marriage record with the father on the 1889 birth registration.",
  leads: [
    {
      conf: "low",
      chain: ["Mrs. Lodge near Leeds","Mary Emma Nelson"],
      note: "A possible sister is Ada Nelson, who married George Lodge at Holy Trinity, Leeds, in 1901. Mary’s passenger form gives only her sister’s married surname. Matching the fathers on both marriage records would help test this idea.",
      src: [
        ["Mary Emma Link · Form 30A, 1079","https://central.bac-lac.gc.ca/.item/?id=30927_2000915014-04534&app=microform&op=img"],
        ["Nelson and Lodge, Leeds, 1901, CE43/304","https://www.yorkshirebmd.org.uk/marriagesearch.php"]
      ]
    }
  ]
},
20: {
  given: "Charles H.",
  last: "Overman",
  years: "1877–1967",
  conf: "high",
  story: [
    "Charles spent about twenty years on the Indianapolis streetcars. The city directories first call him a conductor and later a car operator. He was still at work in 1945, when he was about 67.",
    "He and Leota raised ten children: Edna, Blanche, Freda, Delma, Noel, Thomas, Bernice, James, Earl and Daisy. In 1930 Bernice was living with them and working as a glove maker. In 1939 Earl was still at home and driving a bus for the same company as his father.",
    "What Charles did before the 1920s is not known."
  ],
  events: [
    ["1877","Born in Scottsburg, Indiana."],
    ["1899","Married Leota Mount on March 1."],
    ["1928","Worked as a streetcar conductor in Indianapolis."],
    ["1936","Listed as a car operator."],
    ["1939","Living in Indianapolis when his youngest son, Earl, married."],
    ["1945","Still worked as an operator for Indianapolis Railways."],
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
    "Leota was one year old and living on her parents’ farm in Finley Township when the census taker called in 1880. He wrote her name as “Leotie”.",
    "She married Charles Overman when she was about 20, and they raised ten children. By the late 1920s the family was in Indianapolis, where Charles worked on the streetcars."
  ],
  events: [
    ["1879","Born in Scott County, Indiana."],
    ["1880","Lived on the farm, aged 1, with her parents and her sister Olive, 2."],
    ["1899","Married Charles Overman on March 1."],
    ["1930","Lived in Indianapolis with Charles."],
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
    "Edward knew how to draw a crowd. In August 1922 he had just opened a doughnut shop on George Street in Peterborough, Ontario, with the doughnut machine working in the window. So many people stopped to watch that they blocked the pavement, and the police ordered him to shut the display down.",
    "He told the newspaper that he had put on window displays like that in New York, as New York manager of the Beechnut Packing Company. He also said that his lawyers now had the matter.",
    "His Downyflake shop grew into a tea room and then banquet rooms. By 1929 it was called Austin’s Dining Rooms, and local clubs held their dances there. One winter he called off his weekly dance to make way for a relief benefit. By the late 1930s the restaurant was behind him and he was working at Outboard Marine."
  ],
  events: [
    ["1916","His daughter Addellyce was born in Brooklyn."],
    ["1922","Opened the Downyflake doughnut shop in Peterborough, and police stopped his window display because of the crowds."],
    ["1927","Opened new banquet and dining rooms in April."],
    ["1929","Renamed the business Austin’s Dining Rooms."],
    ["1930","The death of his mother called him to Indianapolis."],
    ["1939","His daughter married in Indianapolis."],
    ["1939","Working at Outboard Marine about this time."],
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
    "Almost nothing about Addellyce has survived. Her name comes from her daughter’s Social Security entry, and her daughter is known to have been born in Brooklyn.",
    "She was probably gone from Edward’s life by the 1920s. The Mrs. Austin who lived with him in Peterborough was Bertha Telford, a former New York nurse who had served in France in the First World War. It is not known whether Addellyce died or the couple parted."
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
  years: "1886 or 1887–1935",
  conf: "high",
  story: [
    "Felix was 23 and living on Maple Avenue when he married Carolina Chyrchel on January 19, 1910. She was 19 and lived on High Street. The priest recorded in the Central Falls register was Francis Kluger.",
    "Felix worked in an iron foundry in Central Falls, Rhode Island. In 1920 he rented a home on Cross Street for his wife, Karolina, their five children and a boarder from the same part of the world. Karolina worked as a weaver in a mill. The census taker wrote that Felix could write but not read, and that he did not speak English.",
    "The strongest lead to Felix’s birthplace is Kozakowszczyzna, a village in Raduń parish in what is now Belarus. The parish index records a Feliks Babula born there on September 26, 1887. His parents, Dominik and Józefa, match the Dominick and Josephine on his New York death certificate. The marriage register also gives a surname for Josephine that closely matches Ziemianczuk in the birth index. An American genealogy index gives the same day and month a year earlier. The difference remains unresolved.",
    "The village records give his mother’s surname as Ziemienczuk or Ziemianczuk. They also show that the family lost two little girls, Michalina and Marianna, in 1886, the year before Feliks was born. The original register images still need checking.",
    "In January 1935 he was found drowned in the East River in Manhattan, far from his home in Pawtucket. The medical examiner could not say how it happened. His last job was listed as kitchen man. He was brought back to Pawtucket for burial."
  ],
  events: [
    ["1886","An American index gives September 26, 1886. The likely Raduń birth entry gives September 26, 1887."],
    ["1907","Came to the United States, according to the 1920 census."],
    ["1910","Felix and Karolina married on January 19 in Central Falls, Rhode Island. The register calls this the first marriage for both."],
    ["1916","Working in a cotton mill when Mary was born. The register spells his name Philix."],
    ["1919","The June 13 birth register lists a fifth child, Antonia, at 55 Cross Street. Felix was a liquor dealer."],
    ["1920","Working in an iron foundry in Central Falls, Rhode Island."],
    ["1935","Drowned in the East River at 22nd Street, Manhattan, and died about January 8."],
    ["1935","Buried in Notre Dame Cemetery, Pawtucket."]
  ],
  next: "The marriage age of 23 in January 1910 fits September 1886. Look for a passenger list or church register naming his village and compare the original Raduń birth date.",
  photos: [
    [
      "Babul-1910",
      "January 19, 1910, Central Falls. The first strip shows Felix and Carolina and their ages. The second shows where they were born, their parents and the priest.",
      "doc"
    ],
    [
      "A13-birth",
      "Mary’s January 5 birth, Central Falls, 1916. Follow the seventh entry in both halves of the register. The clerk typed Philix Babul and Carolina Herkel.",
      "doc"
    ],
    ["A27-anita","Central Falls, June 13, 1919. The middle line in each half gives Antonia Babola, fifth child of Felix Babola and Carolina Hyichel.","doc"],
    ["A26-1","Felix Babul’s death certificate, January 1935","doc"],
    ["A26-1920","1920 census, Central Falls: Felix and Caroline Babul with their children","strip"]
  ],
  src: [
    ["Central Falls marriages, 1910, page 13, ninth couple","https://sosri.access.preservica.com/uncategorized/IO_a71e76ad-58e1-4024-a5c1-983bfa075dbd/"],
    ["Central Falls birth register, 1916, p. 16, seventh entry","https://sosri.access.preservica.com/uncategorized/IO_f7621547-11e5-464c-af32-4075d3937b93/"],
    ["Central Falls births, 1919, p. 27, June 13","https://sosri.access.preservica.com/uncategorized/IO_fac7fd21-6bcd-4441-be47-32ff76976bff/"],
    [
      "Feliks, Raduń 257, 1887 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Feliks&from_date=1887&to_date=1887&bdm=B"
    ],
    ["Feliks, Raduń 257, 1887 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-HSW1-F"],
    [
      "Dominik and Józefa, Raduń 35, 1882 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Babul&search_name=Dominik&from_date=1882&to_date=1882&bdm=S"
    ],
    ["Dominik and Józefa, Raduń 35, 1882 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-F4YS"],
    ["Kozakowszczyzna in Raduń parish, Ziemia Lidzka","https://www.zl.pawet.net/zl/2005_68/6.html"],
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Death certificate, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6550806"],
    ["Ancestry index","https://www.ancestry.com/genealogy/records/felix-babul-24-6q3tk1"],
    ["Mary Giglio’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3428&rid=5133465"],
    ["Anita Babul’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3446&rid=2328332"],
    [
      "Michalina, Raduń 128, 1886 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Babul&search_name=Michalina&from_date=1886&to_date=1886&bdm=D"
    ],
    ["Michalina, Raduń 128, 1886 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-DS3W-S"],
    [
      "Marianna, Raduń 225, 1886 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Babul&search_name=Marianna&from_date=1886&to_date=1886&bdm=D"
    ],
    ["Marianna, Raduń 225, 1886 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-DSMF-Q"]
  ]
},
27: {
  given: "Karolina",
  last: "Chyrchel",
  years: "about 1888–1976",
  conf: "high",
  story: [
    "Her wedding entry in Central Falls gives her name as Carolina Chyrchel. She was living on High Street when she married Felix Babul on January 19, 1910. Her parents are named as John Chyrchel and Catherine, whose surname appears to read Stepien.",
    "In 1920 Karolina was weaving in a mill while raising five children, the youngest six months old. The family lived in Central Falls, Rhode Island. The census taker wrote that she could read and write but did not speak English.",
    "She was born in Galicia, a Polish region then ruled by Austria, and came to America in 1906. She was widowed in 1935 and lived until 1976.",
    "The clerk who recorded Mary’s birth typed Carolina Herkel. Three years later a clerk wrote Carolina Hyichel for Antonia Babola. Her birth date, city and parents match those given by Anita Babul. As adults, Mary and Anita gave versions of the same name on their federal applications. Mary gave Karolina Chyrchel and Anita gave Karoline Herchel. Herhel also appears in obituary transcriptions. Her own spelling remains uncertain.",
    "In what is now southeastern Poland, Jan Chyrchel and Katarzyna Stępień had a son Władysław in Wielowieś and a daughter Antonina in Machów. They may be Karolina’s family. We have yet to find her own baptism in that area."
  ],
  events: [
    ["1888","Her daughters’ birth records suggest about 1888. Her age of 19 at her wedding suggests 1890 or early 1891."],
    ["1906","Came to the United States."],
    ["1910","Felix and Karolina married on January 19 in Central Falls, Rhode Island. The register calls this the first marriage for both."],
    ["1916","Her daughter Mary was born in Rhode Island."],
    ["1919","The June 13 birth register lists a fifth child, Antonia, at 55 Cross Street. Felix was a liquor dealer."],
    ["1920","Weaving in a mill in Central Falls, Rhode Island, with five children at home."],
    ["1935","Widowed."],
    ["1976","Died and was buried in Notre Dame Cemetery, Pawtucket."]
  ],
  next: "Look for Karolina’s birthplace in the church register behind the 1910 civil entry. Compare the parents, witnesses and any parish of baptism with the Tarnobrzeg records.",
  photos: [
    [
      "Babul-1910",
      "January 19, 1910, Central Falls. The first strip shows Felix and Carolina and their ages. The second shows where they were born, their parents and the priest.",
      "doc"
    ],
    [
      "A13-birth",
      "Mary’s January 5 birth, Central Falls, 1916. Follow the seventh entry in both halves of the register. The clerk typed Philix Babul and Carolina Herkel.",
      "doc"
    ],
    ["A27-anita","Central Falls, June 13, 1919. The middle line in each half gives Antonia Babola, fifth child of Felix Babola and Carolina Hyichel.","doc"],
    ["A26-1920","1920 census, Central Falls: Felix and Caroline Babul with their children","strip"]
  ],
  src: [
    ["Central Falls marriages, 1910, page 13, ninth couple","https://sosri.access.preservica.com/uncategorized/IO_a71e76ad-58e1-4024-a5c1-983bfa075dbd/"],
    ["Central Falls birth register, 1916, p. 16, seventh entry","https://sosri.access.preservica.com/uncategorized/IO_f7621547-11e5-464c-af32-4075d3937b93/"],
    ["Central Falls births, 1919, p. 27, June 13","https://sosri.access.preservica.com/uncategorized/IO_fac7fd21-6bcd-4441-be47-32ff76976bff/"],
    ["Mary Giglio’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3428&rid=5133465"],
    ["Anita Babul’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3446&rid=2328332"],
    ["1920 census, Babul household","https://archive.org/details/14thcensusofpopu1673unit/page/n591"],
    ["Ancestry index","https://www.ancestry.com/genealogy/records/mary-babul-24-3v7z5n"],
    [
      "Władysław and Antonina, 1889 and 1890",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=Chyrchel&search_name=&from_date=1887&to_date=1890&bdm=B"
    ],
    ["Machów, baptism 13, left page · via the index if needed","https://fotolubgens.lubgens.eu/USC_Tarnobrzeg/USC_Tarnobrzeg/Machow_U_1889-1922/Skan0004.jpg"]
  ]
},
28: {
  given: "Rigdon A.",
  last: "Houston",
  years: "1859–1909",
  conf: "high",
  story: [
    "Rigdon grew up on his parents’ farm in Coweta County, next door to his grandfather Appleton Melson. At 12 he was going to school. By 22 he had a household of his own, with a wife of 18 and a baby girl.",
    "In 1900 he was a road overseer. He rented a house for Jennie and their four children.",
    "He died in December 1909. A local correspondent for the Newnan paper called it a sad death and sent the family the neighborhood’s sympathy."
  ],
  events: [
    ["1859","Born August 31, by his gravestone, though census ages suggest a year or two earlier."],
    ["1870","Attended school at age 12 while living with Leonidas and Penelope."],
    ["1879","Married Jennie about this year."],
    ["1880","Lived at age 22 with Jennie and their seven-month-old daughter."],
    ["1895","His son Leo was born."],
    ["1900","Worked as a road overseer in Coweta County."],
    ["1909","Died December 2 and was buried in Corinth Cemetery, Heard County."]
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
    "Jennie grew up in a full house. In 1870, when she was 8 and going to school, she was the youngest of seven children at home. Her father kept a general store. By 18 she was married and had a baby.",
    "She had six children, but only four were living in 1900. After Rigdon died she made her home with her son Leo. In 1928 a Franklin newspaper reported that she and Leo and his wife, of Marietta, were visiting at Cooksville. She was still living with Leo in Cobb County at 68."
  ],
  events: [
    ["1862","Born in September, though the overwritten 1900 census page could read 1862 or 1863."],
    ["1870","Attended school in Heard County at age 8, living with Isaac and Mary Pitman."],
    ["1879","Married Rigdon about this year."],
    ["1880","Lived at age 18 with Rigdon and their baby daughter."],
    ["1900","Lived in Coweta County with Rigdon and four children."],
    ["1909","Widowed."],
    ["1930","Lived with Leo in Cobb County at age 68."],
    ["1934","Died and was buried in Corinth."]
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
    "In 1930 Andrew was a laborer at a marble mill in Cobb County. He had seven children at home, and his son James worked at the mill too.",
    "He had started work young. At 13 he was already listed as a farm laborer for his father, in the hills of north Georgia. At 19 he married Dollie Reece, who had worked in a cotton mill as a child.",
    "He became known as Rev. Andrew Rich. That is the title on his widow’s death certificate, and a Marietta newspaper used it in 1971. Which church he served is not yet known."
  ],
  events: [
    ["1886","Born in October in Pickens County, Georgia."],
    ["1900","Working on his father’s farm at age 13."],
    ["1906","Married Dollie Reece on February 21, according to one family tree."],
    ["1930","A laborer at a marble mill in Cobb County, where his son James also worked."],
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
  face: "A31-reeces",
  given: "Bessie Melinda",
  last: "Reece",
  full: "Bessie Melinda “Dollie” Reece Rich",
  years: "1889–1976",
  conf: "high",
  story: [
    "At ten years old, Dollie was a spinner in a cotton mill near Atlanta. Five of her brothers and sisters were working in a cotton mill too. The census taker wrote that she could not read or write. Her father died that same summer.",
    "She married Andrew Rich at 16 and raised a large family in Cobb County.",
    "She died at 86. Her funeral was at Noonday Baptist Church, and her grandsons carried her coffin. The funeral notice counted 31 grandchildren and 63 great-grandchildren."
  ],
  events: [
    ["1889","Born September 14, by her death certificate. The 1900 census says December."],
    ["1900","Spinning in a cotton mill in Fulton County at age 10. Her father died in July."],
    ["1906","Married Andrew Rich."],
    ["1930","Living in Cobb County with seven children and a daughter-in-law."],
    ["1969","Widowed."],
    ["1976","Died January 15 in Marietta. Her funeral was at Noonday Baptist Church, with her grandsons as pallbearers."]
  ],
  next: "Her 1906 marriage record from Pickens County.",
  photos: [
    ["A31-sisters","Family photograph captioned “Tennie & Dollie Reece”. The names are those supplied with the photograph."],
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
32: {
  key: "john-blackler",
  line: "gasgarth",
  given: "John",
  last: "Blackler",
  open: true,
  conf: "medium",
  story: [
    "John Blackler married Jane at St Mary’s, Walton, Liverpool, in 1875. She was then the widow of Peter Gasgarth. The next year her son was registered at Southampton as William Rood Blackler. John was probably the father, though paper records alone cannot prove it.",
    "Almost nothing else is known about him. By 1881 Jane was calling herself a widow and using the name Gasgarth again. The reason is unknown. He may have died or left, or the marriage may not have been valid.",
    "He may have been a seaman, but this is only a weak guess. Two men from Devon named John Blackler held officers’ certificates in the 1850s. No record joins either of them to Jane."
  ],
  events: [
    ["1875","Married Jane Gasgarth at Walton, Liverpool."],
    ["1876","William Rood Blackler, probably his son, was born at Southampton."],
    ["1881","Jane was living in Guernsey as a widow named Gasgarth."]
  ],
  next: "The 1875 Walton St Mary marriage entry, reference 2012WD/9/204. Check for John’s age, trade and father’s name.",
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
    "Jane grew up in Liverpool, the daughter of a sea captain. Her first husband was Thomas Belcher, son of a grocer named Charles. Their three children were Charlotte Pye, Matilda Rood and Charles Frederick. Jane was widowed by 1861.",
    "In 1869 she married Peter Gasgarth and had three more. Peter died in 1873. In 1875 she married John Blackler, and her son William was born the next year.",
    "By 1881 she was keeping the York Hotel in St Peter Port, and calling herself a widow named Gasgarth. Ten years later she was at the Albion Hotel. She died in Guernsey in 1901 and was buried at Foulon Cemetery.",
    "In February 1875 Jane witnessed Matilda’s wedding at St Paul’s, Liverpool. The register names Matilda’s late father as Thomas Belcher. That agrees with Jane’s own first marriage and clears up a later notice that called her the widow of Charles."
  ],
  events: [
    ["1835","Born about this year in West Derby, Liverpool."],
    ["1851","Married Thomas Belcher by licence at St Mary’s, Walton on the Hill, on December 18."],
    ["1861","A widow living at her father’s house in Liverpool."],
    ["1869","Married Peter Gasgarth at Birkenhead."],
    ["1873","Widowed when Peter died."],
    ["1875","Witnessed her daughter Matilda’s marriage to William Brown on February 5."],
    ["1875","Married John Blackler."],
    ["1881","Kept the York Hotel in St Peter Port, Guernsey."],
    ["1891","Kept the Albion Hotel in St Peter Port."],
    ["1901","Died in Guernsey and was buried at Foulon Cemetery."]
  ],
  next: "The Guernsey census images, to replace the typed copies used here.",
  src: [
    ["Walton St Mary, marriage 358, December 18, 1851","https://www.lan-opc.org.uk/Liverpool/Walton/stmary/marriages_1846-1854.html#358"],
    ["Charlotte Pye’s baptism, Walton St Mary, 1854","https://www.lan-opc.org.uk/Liverpool/Walton/stmary/baptisms_1851-1858.html#1757"],
    ["Matilda Rood’s baptism, Liverpool St Peter, 1856","https://www.lan-opc.org.uk/Liverpool/Liverpool-Central/stpeter/baptisms_1856s.html#611"],
    ["Matilda’s marriage, Liverpool St Paul, 1875","https://www.lan-opc.org.uk/Liverpool/Liverpool-Central/stpaul/marriages_1866-1878.html#376"],
    ["Thomas and Jane, compiled family history","https://attagab.co.uk/fam16352.html"],
    ["Liverpool Mercury, 1869 marriage notices","https://www.old-merseytimes.co.uk/marriages1869.html"],
    ["Compiled family tree","https://www.attagab.co.uk/tng/getperson.php?personID=I366795601&tree=Tony"]
  ]
},
40: {
  given: "Patrick Henry",
  last: "Overman",
  years: "1839–1913",
  conf: "high",
  story: [
    "Patrick was about 8 when his mother died. At 11 he was living near Charlestown, Indiana, with his father, a young stepmother and four other children.",
    "He married Nancy Coker on the last day of 1861. Less than three years later he was drafted into the Union army. His regiment, the 59th Indiana, marched across Georgia to the sea and then through the Carolinas. No record seen shows when Patrick joined it or which of those marches he made.",
    "He was mustered out in May 1865. His death certificate is reported to give his work as wagon maker, though the certificate itself has not been seen. Late in life, Congress raised his pension to $40 a month. He and Nancy had seven children."
  ],
  events: [
    ["1839","Born in Clark County, Indiana."],
    ["1850","Lived with his father Samuel and stepmother Hannah, aged 11."],
    ["1861","Married Nancy Coker on December 31."],
    ["1864","Drafted on September 20 into Company E, 59th Indiana Infantry."],
    ["1865","Mustered out on May 8."],
    ["1865","Settled in Scott County."],
    ["1909","Had his pension raised to $40 a month by Congress, in the 1909–1911 session."],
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
    "Nancy’s obituary remembered her for looking after the sick and people in distress. It also says that she suffered greatly in her own last years. She lived to 92.",
    "She was a preacher’s daughter. She joined the Baptist church in Kentucky, and her family came north to Indiana on the last day of 1854, when she was 16.",
    "She married Patrick on another New Year’s Eve, in 1861, and saw him drafted in 1864. They had seven children. In 1865 they were living in Scott County, and she joined Bethel Baptist Church. Around 1910 she moved her membership to the Baptist church in Scottsburg."
  ],
  events: [
    ["1838","Born in Calloway County, Kentucky."],
    ["1853","Joined Sinking Spring Baptist Church in Kentucky."],
    ["1854","Arrived in Clark County, Indiana, on December 31."],
    ["1861","Married Patrick Overman on December 31."],
    ["1864","Saw Patrick drafted into the Union army."],
    ["1865","Moved to Scott County and joined Bethel Baptist Church."],
    ["1930","Died on May 19, aged 92, with five of her seven children still living."]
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
    "In 1880 Thomas was a 29-year-old farmer in Finley Township, with a young wife and two little girls, Olive and Leota. The next household was that of George Mount.",
    "One family tree on Find a Grave lists three more children: Albert, James and Mary Pearl. Thomas later moved to Indianapolis, though when and why are not known. He died there at about 83."
  ],
  events: [
    ["1850","Born in Scott County, Indiana."],
    ["1880","Farmed in Finley Township, Scott County, and lived with Mary, Olive and Leota."],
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
    "At 22 Mary was keeping house on a farm in Finley Township, with two daughters under three.",
    "The census says that she and both her parents were born in Indiana. Who her parents were is not known, though other Stark families lived close by. Her age in 1880 suggests she may have been born in 1858 rather than 1857."
  ],
  events: [
    ["1857","Born."],
    ["1880","Lived on the farm, aged 22, with Thomas, Olive and Leota."],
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
  given: "Dominik",
  last: "Babul",
  conf: "high",
  story: [
    "The register of Felix’s wedding in Rhode Island names both parents. It gives his father as Dominique Babul, later recorded as Dominick at Felix’s death. His mother’s surname closely matches the name in Raduń parish. There, Dominik Babul was 26 when he married Józefa Ziemienczuk on May 9, 1882. Both came from Kozakowszczyzna.",
    "The same village appears in an 1856 birth entry for Dominik Babula, son of Jan and Rozalia. Those first names agree with the marriage index. The surname given for his mother varies between records."
  ],
  events: [
    ["1856","A likely birth entry gives August 7 in Kozakowszczyzna."],
    ["1882","Married Józefa in Raduń parish on May 9."],
    ["1885","Daughter Marianna was born on September 1."],
    ["1887","Son Feliks appears in the parish index on September 26."],
    ["1910","Named in Felix’s marriage register in Central Falls, Rhode Island."]
  ],
  next: "Verify Rozalia’s surname in the original Raduń birth and marriage records.",
  photos: [
    [
      "Babul-1910",
      "January 19, 1910, Central Falls. The first strip shows Felix and Carolina and their ages. The second shows where they were born, their parents and the priest.",
      "doc"
    ],
    ["A26-1","Felix Babul’s death certificate, January 1935","doc"]
  ],
  src: [
    ["Central Falls marriages, 1910, page 13, ninth couple","https://sosri.access.preservica.com/uncategorized/IO_a71e76ad-58e1-4024-a5c1-983bfa075dbd/"],
    ["Felix Babul, Manhattan 1076, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6550806"],
    [
      "Dominik and Józefa, Raduń 35, 1882 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Babul&search_name=Dominik&from_date=1882&to_date=1882&bdm=S"
    ],
    ["Dominik and Józefa, Raduń 35, 1882 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-F4YS"],
    [
      "Dominik, Raduń 108, 1856 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Dominik&from_date=1856&to_date=1856&bdm=B"
    ],
    ["Dominik, Raduń 108, 1856 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9B8-S988-Y"],
    [
      "Marianna, Raduń 243, 1885 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Marianna&from_date=1885&to_date=1885&bdm=B"
    ],
    ["Marianna, Raduń 243, 1885 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-Z47K-5"],
    [
      "Feliks, Raduń 257, 1887 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Feliks&from_date=1887&to_date=1887&bdm=B"
    ],
    ["Feliks, Raduń 257, 1887 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-HSW1-F"]
  ],
  full: "Dominik “Dominick” Babul",
  years: "born about 1856"
},
53: {
  given: "Józefa",
  last: "Ziemienczuk",
  full: "Józefa “Josephine” Ziemienczuk",
  conf: "high",
  story: [
    "The register of Felix’s 1910 marriage gives his mother’s name as Josephine and a surname that appears to read Ziemianczuk. The New York death record also names Josephine. In Raduń, Józefa Ziemienczuk was 23 when she married Dominik Babul. Her parents were Antoni and Anna. The bride and groom came from the same village.",
    "Their daughter Marianna was born in 1885. The following year the parish recorded the deaths of Michalina in May and Marianna in October. The index spells their mother’s surname Ziemianczuk, the spelling also used in her son Feliks’s birth entry."
  ],
  events: [
    ["1882","Married Dominik on May 9 in Raduń parish."],
    ["1886","The parish recorded the deaths of two daughters."],
    ["1887","The parish index records the birth of Feliks."],
    ["1910","Named in Felix’s marriage register in Central Falls, Rhode Island."]
  ],
  next: "Check her mother’s surname on the original marriage page. The index reads Nidul, while other candidates give Hajdul or Gajduk.",
  photos: [
    [
      "Babul-1910",
      "January 19, 1910, Central Falls. The first strip shows Felix and Carolina and their ages. The second shows where they were born, their parents and the priest.",
      "doc"
    ],
    ["A26-1","Felix Babul’s death certificate, January 1935","doc"]
  ],
  src: [
    ["Central Falls marriages, 1910, page 13, ninth couple","https://sosri.access.preservica.com/uncategorized/IO_a71e76ad-58e1-4024-a5c1-983bfa075dbd/"],
    ["Felix Babul, Manhattan 1076, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6550806"],
    [
      "Dominik and Józefa, Raduń 35, 1882 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Babul&search_name=Dominik&from_date=1882&to_date=1882&bdm=S"
    ],
    ["Dominik and Józefa, Raduń 35, 1882 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-F4YS"],
    [
      "Marianna, Raduń 243, 1885 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Marianna&from_date=1885&to_date=1885&bdm=B"
    ],
    ["Marianna, Raduń 243, 1885 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-Z47K-5"],
    [
      "Michalina, Raduń 128, 1886 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Babul&search_name=Michalina&from_date=1886&to_date=1886&bdm=D"
    ],
    ["Michalina, Raduń 128, 1886 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-DS3W-S"],
    [
      "Marianna, Raduń 225, 1886 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Babul&search_name=Marianna&from_date=1886&to_date=1886&bdm=D"
    ],
    ["Marianna, Raduń 225, 1886 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-DSMF-Q"],
    [
      "Feliks, Raduń 257, 1887 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Feliks&from_date=1887&to_date=1887&bdm=B"
    ],
    ["Feliks, Raduń 257, 1887 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-HSW1-F"]
  ],
  years: "born about 1859"
},
54: {
  key: "jan-chyrchel",
  given: "Jan",
  last: "Chyrchel",
  conf: "high",
  story: [
    "The 1910 marriage register names Carolina’s father as John Chyrchel and gives Austria as his birthplace. Jan is the Polish form of John.",
    "The parish indexes near Tarnobrzeg include three children with parents named Jan Chyrchel and Katarzyna Stępień. Józef was born in Kajmów in 1885, Władysław in Wielowieś in 1889 and Antonina in Machów in 1890. They may be Karolina’s siblings. Her own baptism would help decide whether these entries belong to her family.",
    "Władysław died in April 1889, only a few months old. A death entry in Gawłuszowice names another Józef with parents of the same names in June 1884, before the birth of the boy in Kajmów."
  ],
  events: [
    ["1910","Named as the bride’s father at Karolina’s marriage in Central Falls."]
  ],
  photos: [
    [
      "Babul-1910",
      "January 19, 1910, Central Falls. The first strip shows Felix and Carolina and their ages. The second shows where they were born, their parents and the priest.",
      "doc"
    ]
  ],
  src: [
    ["Central Falls marriages, 1910, page 13, ninth couple","https://sosri.access.preservica.com/uncategorized/IO_a71e76ad-58e1-4024-a5c1-983bfa075dbd/"],
    [
      "Józef, Kajmów, 1885",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=Chyrchel&search_name=&from_date=1885&to_date=1885&bdm=B"
    ],
    [
      "Władysław and Antonina, 1889 and 1890",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=Chyrchel&search_name=&from_date=1887&to_date=1890&bdm=B"
    ],
    ["Machów, baptism 13, left page · via the index if needed","https://fotolubgens.lubgens.eu/USC_Tarnobrzeg/USC_Tarnobrzeg/Machow_U_1889-1922/Skan0004.jpg"],
    [
      "Józef and Władysław, deaths in 1884 and 1889",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=D&search_lastname=Chyrchel&from_date=1882&to_date=1889&bdm=D"
    ]
  ],
  leads: [
    {
      conf: "low",
      chain: ["Wojciech and a mother whose name is disputed","Jan Chyrchel","Karolina Chyrchel"],
      note: "Antonina’s baptism on July 17, 1890 names her father Joannes Chyrchel and describes him as a servant. His parents appear as Adalbert and Marcella, probably Midura. We still need to show that this Jan was Karolina’s father. A marriage indexed in Wojków on October 12, 1875 names Jan Hirschel and Katarzyna Stępień. The bride’s parents agree with the baptism, but the groom’s mother is indexed as Marcjanna Jasińska. These names need checking against the original.",
      src: [
        [
          "Jan Hirschel and Katarzyna Stępień, Wojków, 1875, no. 6",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=S&search_lastname=St%C4%99pie%C5%84&search_name=Katarzyna&from_date=1875&to_date=1875&bdm=S"
        ],
        [
          "Władysław and Antonina, 1889 and 1890",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=Chyrchel&search_name=&from_date=1887&to_date=1890&bdm=B"
        ],
        ["Machów, baptism 13, left page · via the index if needed","https://fotolubgens.lubgens.eu/USC_Tarnobrzeg/USC_Tarnobrzeg/Machow_U_1889-1922/Skan0004.jpg"]
      ]
    }
  ]
},
55: {
  key: "katarzyna-stepien",
  given: "Katarzyna",
  last: "Stępień",
  conf: "medium",
  story: [
    "Karolina’s marriage register names her mother as Catherine. Her surname looks like Stepien. A family in Galicia used the Polish forms Katarzyna Stępień and Jan Chyrchel.",
    "Antonina Chyrchel’s baptism at Machów gives a valuable clue. Her mother Katarzyna was a daughter of Łukasz Stępień and Marianna Woszczyna. In Rożniaty, a girl with those exact parents was born on November 14, 1852, in house 31. Whether she was also Karolina’s mother remains an open question.",
    "A bride named Katarzyna Stępień married Jan Hirschel at Wojków in 1875. She was 23 and the index names her parents as Łukasz and Marianna Waszczyna. Her age and the names fit the Rożniaty family closely."
  ],
  events: [
    ["1910","Named in the record of Karolina’s wedding in Rhode Island."]
  ],
  photos: [
    [
      "Babul-1910",
      "January 19, 1910, Central Falls. The first strip shows Felix and Carolina and their ages. The second shows where they were born, their parents and the priest.",
      "doc"
    ]
  ],
  src: [
    ["Central Falls marriages, 1910, page 13, ninth couple","https://sosri.access.preservica.com/uncategorized/IO_a71e76ad-58e1-4024-a5c1-983bfa075dbd/"],
    [
      "Władysław and Antonina, 1889 and 1890",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=Chyrchel&search_name=&from_date=1887&to_date=1890&bdm=B"
    ],
    ["Machów, baptism 13, left page · via the index if needed","https://fotolubgens.lubgens.eu/USC_Tarnobrzeg/USC_Tarnobrzeg/Machow_U_1889-1922/Skan0004.jpg"],
    [
      "Katarzyna, Rożniaty, birth 10, 1852",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=St%C4%99pie%C5%84&search_name=Katarzyna&from_date=1852&to_date=1852&bdm=B"
    ],
    [
      "Łukasz and Marianna, Rożniaty, marriage 2, 1851",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=S&search_lastname=St%C4%99pie%C5%84&search_name=%C5%81ukasz&from_date=1851&to_date=1851&bdm=S"
    ]
  ],
  leads: [
    {
      conf: "low",
      chain: ["Łukasz Stępień and Marianna Woszczyna","Katarzyna of Rożniaty","Karolina Chyrchel"],
      note: "The Rożniaty couple married on November 13, 1851. Both the marriage and their daughter’s birth give the same grandparents. Łukasz was the son of Wincenty Stępień and Elżbieta Babula. Marianna’s parents were Wojciech Woszczyna and Marianna Dydo. The surname Babula alone gives no reason to connect Elżbieta with Felix’s family in Raduń. The Rożniaty index records marriages for these two couples in 1811 and 1825.",
      src: [
        [
          "Jan Hirschel and Katarzyna Stępień, Wojków, 1875, no. 6",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=S&search_lastname=St%C4%99pie%C5%84&search_name=Katarzyna&from_date=1875&to_date=1875&bdm=S"
        ],
        [
          "Katarzyna, Rożniaty, birth 10, 1852",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=St%C4%99pie%C5%84&search_name=Katarzyna&from_date=1852&to_date=1852&bdm=B"
        ],
        [
          "Łukasz and Marianna, Rożniaty, marriage 2, 1851",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=S&search_lastname=St%C4%99pie%C5%84&search_name=%C5%81ukasz&from_date=1851&to_date=1851&bdm=S"
        ],
        [
          "Łukasz, Rożniaty, birth 12, 1829",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=St%C4%99pie%C5%84&search_name=%C5%81ukasz&from_date=1829&to_date=1829&bdm=B"
        ],
        [
          "Marianna, Rożniaty, birth 6, 1833",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=B&search_lastname=Woszczyna&search_name=Marianna&from_date=1833&to_date=1833&bdm=B"
        ],
        [
          "Wincenty and Elżbieta, Rożniaty, 1811",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=S&search_lastname=St%C4%99pie%C5%84&search_name=Wincenty&from_date=1811&to_date=1811&bdm=S"
        ],
        [
          "Wojciech and Marianna, Rożniaty, 1825",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=09pk&rid=S&search_lastname=Woszczyna&search_name=Wojciech&from_date=1825&to_date=1825&bdm=S"
        ]
      ]
    }
  ]
},
56: {
  given: "Leonidas A.",
  last: "Houston",
  years: "1834–1910",
  conf: "high",
  story: [
    "Leonidas was a teacher and a farmer. He had been left an orphan at about 18, and he married Penelope Melson at 21.",
    "In the Civil War he served as a private for the Confederacy. He was first in the 7th Georgia State Guards and then in Glenn’s Squadron, Georgia State Troops, until the surrender at Atlanta. Later in life he received a soldier’s pension.",
    "In 1870 he was farming next door to his father-in-law, and his children were going to school. He belonged to Corinth Baptist Church for many years. When he died in 1910, the church called him a good citizen and neighbor and a useful member."
  ],
  events: [
    ["1834","Born May 14 in Elbert County, Georgia."],
    ["1852","Orphaned by this year, with Asa Huggins as his guardian."],
    ["1855","Married Penelope Melson on June 26 in Coweta County."],
    ["1863","Enlisted in August in Company G, 7th Georgia State Guards."],
    ["1864","Joined Company B, Glenn’s Squadron, Georgia State Troops, in April."],
    ["1865","Surrendered at Atlanta in April."],
    ["1870","Farmed in Coweta County, with Penelope and five children at home."],
    ["1880","Lived in Coweta County at age 45 with Penelope and six children."],
    ["1897","Granted a soldier’s pension in Heard County."],
    ["1900","Farmed rented land in Coweta County, with five grown or teenage children and a grandson at home."],
    ["1910","Died early in the year: his church said March, one gravestone says February 26, and his widow later swore it was June, which is wrong because the church had already mourned him by May 8."]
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
    "Penelope raised a large family. She had twelve children, and nine of them were living in 1900. In 1870 she was keeping house next door to her father, Appleton Melson.",
    "Her mother died the year Penelope was born. Penelope married Leonidas at 18. After he died in 1910, she applied for a Confederate widow’s pension and was granted $60.",
    "She died of bronchitis in 1921, at 83, while living with a son."
  ],
  events: [
    ["1837","Born in May in Coweta County."],
    ["1855","Married Leonidas Houston on June 26."],
    ["1870","Kept house at age 33, next door to her father."],
    ["1900","Had nine of her twelve children living, and a son at home who was a teacher."],
    ["1910","Widowed, then applied for a widow’s pension in September and was granted $60."],
    ["1921","Died of bronchitis on March 27 and was buried at Corinth the same day."]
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
    "Isaac was a minister and also a shopkeeper. In 1870 he ran a general store in Heard County. He had land worth $2,180 and seven children at home, five of them in school.",
    "He died at home in Corinth in December 1885 after a long illness. The Newnan Herald headed its notice “A Watchman Fallen” and said everybody held him in high esteem."
  ],
  events: [
    ["1821","Born."],
    ["1870","Kept a general store in Heard County."],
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
    "In 1870 Mary was 52 and keeping house for a family of nine while Isaac ran his store. Most of her younger children were in school, and her son Henry was a student at 21. She outlived Isaac by about six years.",
    "Her maiden name comes from an indexed death record of a son. Her parents are not known."
  ],
  events: [
    ["1816","Born, according to a family tree, though the 1870 census suggests about 1818, in Georgia."],
    ["1870","Kept house in Heard County, with seven children at home."],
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
  face: "A60-james",
  given: "James Riley",
  last: "Rich",
  years: "1864–1928",
  conf: "high",
  story: [
    "In February 1888 the Canton newspaper reported that James’s wife had given birth to three girls at once. One of them died within days.",
    "James had grown up without his father. In 1870 he was 5, living with his mother and two older children, with no man in the house.",
    "He became a farmer. By 1900 he owned his farm in Pickens County and had eight children at home, Andrew the eldest."
  ],
  events: [
    ["1864","Born in August."],
    ["1870","Living with his mother in Pickens County at age 5."],
    ["1885","Married Martha Green on December 23, according to one family tree."],
    ["1888","His triplet daughters Leila, Lila and Lillie were born in February."],
    ["1890","On the tax list in Cherokee County, on the same page as Solomon Reece, whose daughter later married James’s son."],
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
  face: "A61-martha",
  given: "Martha Ellen",
  last: "Green",
  years: "1865–1940",
  conf: "high",
  story: [
    "Martha had three daughters at once in February 1888. The Canton newspaper said that she and two of the girls were doing well, but the third had died.",
    "By the time she was 34 she had had ten children. She was widowed in 1928 and lived until 1940. Her maiden name, Green, comes from one family tree."
  ],
  events: [
    ["1865","Born in September. One family tree says the place was Ball Ground, Georgia."],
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
    "By June 1900 the family was living in a cotton mill district near Atlanta. Six of his children were working in a cotton mill, the youngest of them aged 10. The census still listed Solomon as a farmer. He died the next month, aged 47."
  ],
  events: [
    ["1852","Born in December."],
    ["1860","Living with Josiah and Lucinda in Pickens County at age 8."],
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
  face: "A63-portrait",
  conf: "high",
  story: [
    "Cassie had fourteen children. She could not read or write.",
    "In 1900 the family was living near Atlanta, and six of her children were working in a cotton mill. That July she lost her husband.",
    "She lived as a widow for 33 more years. She died in Cobb County, where several of her children had settled."
  ],
  events: [
    ["1851","Born in March, by the 1900 census. Her death certificate says 1841, which does not fit."],
    ["1873","Married Solomon Reece about this year."],
    ["1900","Living in Fulton County with eight children. Widowed in July."],
    ["1933","Died June 22 in Cobb County. Buried at Philadelphia Cemetery."]
  ],
  next: "The 1860 census of the Taylor household in Pickens County.",
  photos: [
    ["A63-lillian","Lillian Morris and Cassie Taylor Reece, as identified in the family photograph."],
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
66: {
  key: "william-rood-captain",
  line: "gasgarth",
  given: "William",
  last: "Rood",
  years: "about 1810–1876",
  conf: "medium",
  story: [
    "William was a Hamble boy from Hampshire who went to sea and settled in Liverpool. In 1851 he received a master’s certificate, the paper that recorded him as a ship’s captain. It was granted for his past service.",
    "In 1855 and 1856 he was master of a tender, a boat that serves other ships or stations. The entry is hard to read. This is a guess, but it may have served the lightships or boats at Liverpool.",
    "Later he lived on West Derby Road. His widowed daughter Jane was staying in his house in 1861. He died in January 1876, two months before her son William Rood was born."
  ],
  events: [
    ["1810","Born at Hamble, Hampshire."],
    ["1811","Baptised at Hamble on April 21."],
    ["1834","Married Matilda Pugh at Port Glasgow."],
    ["1841","A mariner living in Toxteth, Liverpool."],
    ["1851","Received his master’s certificate at Liverpool."],
    ["1855","Master of a tender, and again in 1856."],
    ["1871","Listed as a master mariner on West Derby Road."],
    ["1876","Died on January 16 in West Derby."]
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
    "Matilda married William Rood, a seaman, at Port Glasgow in Scotland in 1834. They made their home in Liverpool. One family tree lists seven children for them, and two of those children died in 1840.",
    "Where she was born is not clear. The census gives Brighton in 1851 and 1861, but Bilston in 1871. Her parents are not known."
  ],
  events: [
    ["1814","Born about this year."],
    ["1834","Married William Rood at Port Glasgow."],
    ["1835","Had a daughter, Jane, about this year."],
    ["1840","Lost two of her children."],
    ["1878","Died on September 12 in West Derby."]
  ],
  next: "The 1834 Port Glasgow marriage entry may identify her home parish. Check it for relatives and witnesses.",
  src: [
    ["Compiled family tree","https://www.attagab.co.uk/tng/getperson.php?personID=I366795601&tree=Tony"]
  ]
},
80: {
  given: "Samuel C.",
  last: "Overman",
  years: "1816–1906",
  conf: "high",
  story: [
    "When his wife Mary Ann died in 1847, Samuel was left with young children. By the summer of 1850 he had married again, to Hannah, and had five children at home near Charlestown, Indiana. One family tree gives her surname as Harris.",
    "In 1851 he was one of the named founders of a company set up to build a plank road between Charlestown and Brownstown.",
    "He probably moved to Camargo, Illinois. A Samuel Overman with the same birth date, and a wife who appears to be the same Hannah, died there in 1906, aged 89."
  ],
  events: [
    ["1816","Born in Clark County, Indiana."],
    ["1839","Had a son, Patrick."],
    ["1847","Lost his wife Mary Ann."],
    ["1850","Married Hannah Harris on August 15, according to one family tree."],
    ["1850","Had five children at home in September."],
    ["1851","Named as an incorporator of a plank road company."],
    ["1906","Died, if the grave in Camargo, Illinois, is his."]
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
    "Mary Ann died at about 30 and left Samuel with young children. Her son Patrick was about 8. A descendant wrote that she is buried in Robertson Cemetery, on what was the Teeple farm.",
    "She grew up in Clark County and is shown here as a daughter of a farmer born in Pennsylvania, Joseph Campbell. No record naming her parents has been found."
  ],
  events: [
    ["1816","Born in Clark County, Indiana."],
    ["1839","Had a son, Patrick."],
    ["1847","Died on June 5, according to one family tree."]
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
    "Isaac was a Baptist preacher for most of his life. He was licensed at 20 in North Carolina, moved to Kentucky, and brought his family to Indiana at the end of 1854. In Indiana he served the Kimberlin Creek and Hebron churches, each for a year.",
    "After Jane died he married again. In 1880, at 67, he was still listed as a minister. His household then included his new wife, whose name looks like Eunice in the census, and two stepchildren. One of his daughters at home taught school and another taught music. He lived to 92."
  ],
  events: [
    ["1812","Born in Rowan County, North Carolina."],
    ["1832","Joined the Baptists and was licensed to preach that October."],
    ["1833","Married Jane Furches on August 14."],
    ["1838","Living in Kentucky when his daughter Nancy was born."],
    ["1854","Moved to Clark County, Indiana, on December 31."],
    ["1873","Lost his wife Jane, and later married again."],
    ["1880","A minister in Vienna Township, Scott County."],
    ["1905","Died in Vienna, Indiana, and was buried at Bethel Baptist Cemetery."]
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
    "Jane married Isaac Coker in North Carolina when she was about 23. She raised children in Kentucky, then moved again to Indiana when she was about 45. At least two of her daughters became teachers.",
    "A family history says her father was Tobias Furches. If so, she was an aunt of David Furches, Chief Justice of North Carolina. That is not proven."
  ],
  events: [
    ["1809","Born in North Carolina."],
    ["1833","Married Isaac Coker on August 14."],
    ["1838","Had a daughter, Nancy, in Kentucky."],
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
    "Thomas was farming land worth $600 at 27, with a wife and a small son. His widowed mother lived next door. His brother Hezekiah, who lived with her, was a peddler.",
    "In July 1864 two of his brothers died in the Union army. Nathaniel, a sergeant in an Iowa regiment, died of disease at Memphis. James was killed at Atlanta less than two weeks later.",
    "Later pages call Thomas a reverend, but no church record has been found."
  ],
  events: [
    ["1823","Born in Scott County, Indiana."],
    ["1840","Lost his father, who drowned, by a family history."],
    ["1850","Farmed in Vienna Township, next door to his mother."],
    ["1864","Lost two brothers, Nathaniel and James, who died in the Union army in July."],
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
    "In 1850 Thomas’s wife was a young farm woman with a three-year-old son, living next door to her husband’s mother. The census calls her Elizabeth. That is very probably Deliah, whose third name was Elizabeth, and a grave page gives her the nickname “Aunt Betty”.",
    "One thing does not quite fit. The census gives her age as 18, which would mean she was born about 1832, not 1830. Grave pages also suggest that she and Thomas were first cousins."
  ],
  events: [
    ["1830","Born in Scott County, Indiana."],
    ["1850","Lived on a farm in Vienna Township with her husband and a son, John."],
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
    "A history of Coweta County says that A. P. Houston was an early teacher in the county’s Third District. This was probably Alexander Pleasant Houston. His son Leonidas also became a teacher.",
    "Alexander died in 1849, while Leonidas was still a boy. No record has been found that links this family to Sam Houston, who was born in Virginia."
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
    "Martha, known as Patsy, was married twice. Her first husband was Joseph Deadwyler. She married Alexander Houston in 1829 and was widowed in 1849.",
    "She died three years later. Her son Leonidas, then about 18, was given a guardian named Asa Huggins."
  ],
  events: [
    ["1805","Born about this year in Elbert County, Georgia."],
    ["1829","Married Alexander Houston."],
    ["1849","Widowed again."],
    ["1852","Died, leaving her son Leonidas an orphan at about 18."]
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
    "Appleton farmed in Coweta County, where a county history names him as one of the early settlers. He was still farming at 70, with his daughter Penelope’s family next door. His wife, also named Penelope, had died in 1837, the year that daughter was born.",
    "Appleton held people in slavery. The 1860 slave schedule lists three: a woman of 48, a man of 45 and a boy of 17. It does not give their names."
  ],
  events: [
    ["1801","Born about this year in Hancock County, Georgia."],
    ["1824","Married Penelope Simms in Hancock County."],
    ["1837","His daughter Penelope was born, and his wife died the same year."],
    ["1860","Farmed in Coweta County with land worth $1,500, and held three people in slavery."],
    ["1870","Farmed at age 70, next door to his daughter Penelope."],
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
    "Penelope married Appleton Melson when she was about 17. She died at about 30, in the same year that her daughter Penelope was born.",
    "Twenty-six years later, her father’s will still named that daughter among his grandchildren."
  ],
  events: [
    ["1807","Born in Hancock County, Georgia."],
    ["1824","Married Appleton Melson."],
    ["1837","Gave birth to her daughter Penelope in May and died later the same year, aged about 30."]
  ],
  src: [
    ["WikiTree","https://www.wikitree.com/wiki/Sims-2183"]
  ]
},
104: {
  key: "jan-babul",
  given: "Jan",
  last: "Babul",
  years: "about 1817–1869",
  conf: "medium",
  story: [
    "Dominik’s marriage index names Jan and Rozalia as his parents. In Kozakowszczyzna the parish recorded the death of a Jan Babula, aged 52, on February 20, 1869. He left a wife Rozalia and children. That family is a likely match."
  ],
  events: [
    ["1856","A son Dominik was born in Kozakowszczyzna."],
    ["1869","A likely death entry names his widow Rozalia."]
  ],
  src: [
    [
      "Dominik and Józefa, Raduń 35, 1882 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Babul&search_name=Dominik&from_date=1882&to_date=1882&bdm=S"
    ],
    ["Dominik and Józefa, Raduń 35, 1882 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-F4YS"],
    [
      "Dominik, Raduń 108, 1856 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Dominik&from_date=1856&to_date=1856&bdm=B"
    ],
    ["Dominik, Raduń 108, 1856 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9B8-S988-Y"],
    [
      "Jan, Raduń 50, 1869 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Babul&search_name=Jan&from_date=1869&to_date=1869&bdm=D"
    ],
    ["Jan, Raduń 50, 1869 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3QS7-8924-2S56"]
  ]
},
105: {
  key: "rozalia-babul",
  given: "Rozalia",
  last: "Babul",
  years: "living in 1869",
  conf: "medium",
  story: [
    "The Raduń records consistently pair Jan with Rozalia in Kozakowszczyzna. A daughter’s birth and Jan’s death point to Jodź as her birth surname. Dominik’s marriage index reads Babarik. Until the registers resolve that disagreement, Babul is used here as her married name."
  ],
  events: [
    ["1846","Ewa’s birth entry names Jan Babul and Rozalia Jodź."],
    ["1856","Dominik’s birth entry gives his mother’s first name as Rozalia."],
    ["1869","Jan’s death entry names Rozalia as his widow."]
  ],
  src: [
    [
      "Dominik and Józefa, Raduń 35, 1882 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Babul&search_name=Dominik&from_date=1882&to_date=1882&bdm=S"
    ],
    ["Dominik and Józefa, Raduń 35, 1882 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-F4YS"],
    [
      "Dominik, Raduń 108, 1856 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Dominik&from_date=1856&to_date=1856&bdm=B"
    ],
    ["Dominik, Raduń 108, 1856 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9B8-S988-Y"],
    [
      "Ewa, Raduń 2, 1846 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Babul&search_name=Ewa&from_date=1846&to_date=1846&bdm=B"
    ],
    ["Ewa, Raduń 2, 1846 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9BZ-H3NP"],
    [
      "Jan, Raduń 50, 1869 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Babul&search_name=Jan&from_date=1869&to_date=1869&bdm=D"
    ],
    ["Jan, Raduń 50, 1869 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3QS7-8924-2S56"]
  ]
},
106: {
  key: "antoni-ziemienczuk",
  given: "Antoni",
  last: "Ziemienczuk",
  years: "19th century",
  conf: "medium",
  story: [
    "Józefa named Antoni and Anna in the Raduń marriage index. An earlier couple with these names married in Osowo on February 2, 1847. That groom belonged to Raduń parish. The different spellings of Anna’s surname leave this identification open."
  ],
  events: [
    ["1847","Possible wedding in Osowo, entry 11."],
    ["1882","Named as Józefa’s father in her marriage entry."]
  ],
  src: [
    [
      "Dominik and Józefa, Raduń 35, 1882 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Babul&search_name=Dominik&from_date=1882&to_date=1882&bdm=S"
    ],
    ["Dominik and Józefa, Raduń 35, 1882 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-F4YS"],
    [
      "Antoni and Anna, Osowo 11, 1847 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Ziemienczuk&search_name=Antoni&from_date=1847&to_date=1847&bdm=S"
    ],
    ["Antoni and Anna, Osowo 11, 1847 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9B8-QQ9K-7"],
    [
      "Anna, Raduń 36, 1877 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Ziemianczuk&search_name=Anna&from_date=1877&to_date=1877&bdm=D"
    ],
    ["Anna, Raduń 36, 1877 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3QS7-L924-2J3"]
  ]
},
107: {
  key: "anna-ziemienczuk",
  given: "Anna",
  last: "Ziemienczuk",
  years: "19th century",
  conf: "medium",
  story: [
    "The index to Józefa’s marriage gives her mother’s name as Anna Nidul. One possibility is Anna Hajdul, who married Antoni Ziemienczuk of Raduń parish in 1847. A death in Kozakowszczyzna in 1877 names Anna Gajduk and her surviving husband Antoni. A second Anna who died there in 1878 was married to Andrzej.",
    "The name shown here is her married name. The evidence for the earlier Hajdul family is listed below."
  ],
  events: [
    ["1877","Possible death on February 1 in Kozakowszczyzna."],
    ["1882","Named in the marriage entry of her daughter Józefa."]
  ],
  src: [
    [
      "Dominik and Józefa, Raduń 35, 1882 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Babul&search_name=Dominik&from_date=1882&to_date=1882&bdm=S"
    ],
    ["Dominik and Józefa, Raduń 35, 1882 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMW-F4YS"],
    [
      "Antoni and Anna, Osowo 11, 1847 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Ziemienczuk&search_name=Antoni&from_date=1847&to_date=1847&bdm=S"
    ],
    ["Antoni and Anna, Osowo 11, 1847 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9B8-QQ9K-7"],
    [
      "Anna, Raduń 36, 1877 · parish index",
      "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=D&search_lastname=Ziemianczuk&search_name=Anna&from_date=1877&to_date=1877&bdm=D"
    ],
    ["Anna, Raduń 36, 1877 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3QS7-L924-2J3"]
  ],
  leads: [
    {
      conf: "low",
      chain: ["Bartłomiej Hajdul and Teresa","Anna Hajdul of Osowo","Anna, mother of Józefa"],
      note: "The 1847 wedding gives Bartłomiej and Teresa Laskowska as Anna’s parents. An Anna with those parental first names was born in Powiłańce on July 9, 1823. A local 1821 marriage gives Teresa’s surname as Laszczańska. The age at death in 1877 would suggest a birth around 1817. The names and years need to be reconciled before extending this branch.",
      src: [
        [
          "Antoni and Anna, Osowo 11, 1847 · parish index",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Ziemienczuk&search_name=Antoni&from_date=1847&to_date=1847&bdm=S"
        ],
        ["Antoni and Anna, Osowo 11, 1847 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9B8-QQ9K-7"],
        [
          "Anna, Osowo, 1823 · parish index",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=B&search_lastname=Hajdul&search_name=Anna&from_date=1823&to_date=1823&bdm=B"
        ],
        ["Anna, Osowo, 1823 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3QS7-89FL-92B6"],
        [
          "Bartłomiej and Teresa, Osowo, 1821 · parish index",
          "https://geneteka.genealodzy.pl/index.php?lang=eng&op=gt&w=22br&rid=S&search_lastname=Hajdul&search_name=Bart%C5%82omiej&from_date=1821&to_date=1821&bdm=S"
        ],
        ["Bartłomiej and Teresa, Osowo, 1821 · register (sign-in)","https://www.familysearch.org/ark:/61903/3:1:3QS7-99FL-SX2B"]
      ]
    }
  ]
},
116: {
  given: "John",
  last: "Pitman",
  years: "1785–1831",
  conf: "low",
  story: [
    "One family tree says John moved from Nash County, North Carolina, to Henry County, Georgia, about 1810. It says he was a lieutenant in the county militia in the 1820s. The records behind these statements have not been seen."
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
    "Mary was known as Polly. An online tree says a relative once had an oil portrait of her. No record of her has been found yet."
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
    "By 1870 he was gone from the household. Nobody has found a record that shows for certain what happened to him.",
    "A musician named James R. Rich served in the 18th Georgia Infantry and surrendered at Appomattox in April 1865. A story shared online says he was shot dead on the way home after winning money gambling, but it cites no record. One family tree says this James died in 1864. These may be two different men."
  ],
  events: [
    ["1837","Born about this year in Georgia."],
    ["1858","Married on January 25, according to one family tree."],
    ["1860","Working as a blacksmith in the Talking Rock district."],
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
    "In 1870 Mary was keeping house with three children, and no husband was listed.",
    "She had married at about 17 and had two children by the time she was 20. One family tree says she married Joseph Morris in 1873. Her maiden name, Mann, also comes from one family tree."
  ],
  events: [
    ["1840","Born about this year in Georgia."],
    ["1858","Married James Rich."],
    ["1860","Had a two-year-old and a baby at age 19."],
    ["1870","Keeping house with three children and no husband listed."],
    ["1873","Married Joseph Morris, according to one family tree."],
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
    "Josiah farmed in Pickens County, Georgia. In 1860 he had $600 in land and six children in the house, including Solomon, who was 8. Josiah had been born in South Carolina.",
    "In August 1867 he registered to vote again, as Georgia men had to do after the Civil War."
  ],
  events: [
    ["1815","Born about this year in South Carolina."],
    ["1860","Farming in Pickens County."],
    ["1867","Registered to vote in Pickens County in August."],
    ["1870","Living with Lucinda and four grown or teenage children at age 54, by a typed census copy."],
    ["1885","Died."]
  ],
  next: "A page image of the 1870 census, to confirm Solomon as his son.",
  photos: [
    ["A124-stone","Weathered marker bearing the name Josiah Reece. The dates are difficult to read."],
    ["A124-1867","1867 voter list, Pickens County, with Josiah Reece","strip"]
  ],
  src: [
    ["FamilySearch, Josiah Reece","https://ancestors.familysearch.org/en/LJ51-6Y9"],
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
    "Lucinda was running a farm household in Pickens County with six children in 1860, when she was 43. She had been born in South Carolina.",
    "She died less than a year after Josiah. Her maiden name, Wood, comes from one family tree."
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
    "Catherine’s death certificate, made in 1933, names a Taylor as her father. The clerk wrote Joseph, and a second first name above it is hard to read. The full name and dates come from one family tree, which says he died when Catherine was about 5."
  ],
  events: [
    ["1819","Born about this year, according to one family tree."],
    ["1851","His daughter Catherine was born."],
    ["1856","Died, according to one family tree."]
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
    "Eveline is named as the mother on Catherine’s death certificate of 1933. Eveline’s dates come from one family tree. If they are right, she was widowed at about 36 and died when Catherine was about 9."
  ],
  events: [
    ["1820","Born about this year, according to one family tree."],
    ["1851","Her daughter Catherine was born."],
    ["1860","Died, according to one family tree."]
  ],
  next: "The 1860 census of Pickens County.",
  photos: [
    ["A63-1933","Catherine’s death certificate, June 1933","doc"]
  ],
  src: [
    ["Catherine’s death certificate, 1933","https://ancestors.familysearch.org/en/L7ZY-6WD"]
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
    "William Henry came from Hamble in Hampshire. He married Eleanor Lawrence at Alverstoke in 1809. Their children included William, who is probably the later sea captain, and George James, a mariner who drowned in the Mersey in 1875.",
    "William Henry’s own trade is not known. He was buried at St Mary’s, Southampton, in 1836.",
    "Two baptisms in the register of St Mary’s, Alverstoke, support part of this account. A daughter Eleanor was baptised there in 1813 and a son George James in 1815. The entries give the father as William. We still need the Hamble baptism to tie the future sea captain to this couple."
  ],
  events: [
    ["1790","Baptised at Hamble on August 15."],
    ["1809","Married Eleanor Lawrence at Alverstoke."],
    ["1836","Buried at St Mary’s, Southampton."]
  ],
  next: "The Hamble baptism register for August 15, 1790, and the marriage or baptism record that identifies Henry’s parents.",
  leads: [
    {"conf":"low","chain":["Andrew Rood and Ann","Henry Rood and Mary Ann","William Henry Rood"],"note":"A compiled family tree names Henry and Mary Ann as William Henry’s parents and Andrew and Ann as Henry’s parents. It cites Hampshire baptisms but gives no date or parish for Henry’s own baptism. A marriage at Hound in 1785 names Andrew Rood of Hamble and Ann Straftan. A child born after that wedding would have been under five at William Henry’s baptism in 1790. That marriage cannot explain the proposed two generations on its own.","src":[["Henry and Mary Ann","https://attagab.co.uk/fam16348.html"],["Andrew and Ann","https://attagab.co.uk/fam16349.html"],["Hound marriages, 1785","https://www.tinstaafl.co.uk/eandwhmi/hampshire/church%20pages/hound.htm#801648"],["Hampshire parish registers","https://www.hants.gov.uk/librariesandarchives/archives/popular-records/parish-registers"]]}
  ],
  src: [
    ["Compiled family tree","https://attagab.co.uk/fam16347.html"],
    ["Eleanor’s baptism, 1813","https://www.freereg.org.uk/search_records/683723438655749cd63b5e18/eleanor-rood-baptism-hampshire-alverstoke-1813-09-15"],
    ["George James’s baptism, 1815","https://www.freereg.org.uk/search_records/6837234a8655749cd63b62d1/george-james-rood-baptism-hampshire-alverstoke-1815-11-17"]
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
    "Eleanor married William Henry Rood at Alverstoke, Hampshire, in 1809. Their children were born between 1811 and 1818. She was buried at Titchfield in January 1822, when the children were still young.",
    "The baptism transcriptions for two of her likely children give the mother’s name as Eleanor in 1813 and Ellen in 1815. Both took place at St Mary’s, Alverstoke. The dates match the family history. Her own parents remain unknown."
  ],
  events: [
    ["1809","Married William Henry Rood at Alverstoke."],
    ["1813","Eleanor, daughter of William and Eleanor Rood, baptised on September 15 at St Mary’s, Alverstoke."],
    ["1815","George James, son of William and Ellen Rood, baptised there on November 17."],
    ["1822","Buried at Titchfield on January 23."]
  ],
  next: "Her baptism and her parents’ names.",
  src: [
    ["Compiled family tree","https://attagab.co.uk/fam16347.html"],
    ["Eleanor’s baptism, 1813","https://www.freereg.org.uk/search_records/683723438655749cd63b5e18/eleanor-rood-baptism-hampshire-alverstoke-1813-09-15"],
    ["George James’s baptism, 1815","https://www.freereg.org.uk/search_records/6837234a8655749cd63b62d1/george-james-rood-baptism-hampshire-alverstoke-1815-11-17"]
  ]
},
162: {
  given: "Joseph B.",
  last: "Campbell",
  years: "1788–1855",
  conf: "medium",
  story: [
    "Joseph was a farmer, born in Pennsylvania. In 1850 he was 61, and five grown daughters were still at home near Charlestown.",
    "His eldest daughter at home was born in Virginia and the younger ones in Indiana. The family probably came west about 1815."
  ],
  events: [
    ["1788","Born."],
    ["1850","Farmed near Charlestown, Clark County, Indiana."],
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
    "Mary had five grown daughters at home near Charlestown in 1850, when she was 58. She had been born in Maryland. She outlived Joseph by nine years. Her surname at birth is not known."
  ],
  events: [
    ["1791","Born."],
    ["1850","Lived near Charlestown with Joseph and five daughters."],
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
    "A family history says John drowned in 1840, at 38. Nancy was left with several children, and the youngest appears to have been born about the same year.",
    "John was born in Kentucky and married in Indiana when he was about 20."
  ],
  events: [
    ["1802","Born on January 15 in Shelby County, Kentucky."],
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
    "Nancy was widowed at about 38. Ten years later she had not remarried. She was running her own household, and living with her were her son Hezekiah, a peddler, and two younger children. Her son Thomas farmed next door.",
    "In July 1864 two more of her sons, Nathaniel and James, died in the Union army within two weeks of each other.",
    "She had come to Indiana from Lee County, Virginia."
  ],
  events: [
    ["1802","Born in Lee County, Virginia."],
    ["1822","Married John Mount."],
    ["1840","Widowed."],
    ["1850","Headed her own household in Vienna Township."],
    ["1864","Lost two sons, Nathaniel and James, who died in the Union army in July."],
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
    "By 1850 Thomas was 53 and farming land worth $1,200 in Scott County. His first wife, Sally, had died ten years before. He now had a much younger wife, Elizabeth, and four small children.",
    "He came from Lee County, Virginia, where he married Sally Lovett when he was about 20. Grave pages show him as Nancy Applegate’s brother, so their parents appear twice on this chart."
  ],
  events: [
    ["1797","Born in Lee County, Virginia."],
    ["1817","Married Sally Lovett there."],
    ["1840","Lost Sally, and married again soon after."],
    ["1850","Farmed in Scott County and had Elizabeth and four young children at home."],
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
    "Sally married Thomas Applegate in Virginia when she was about 20 and moved with him to Indiana. She died there at about 43. That was ten years before the 1850 census, the first to list wives and children by name."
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
    "An online tree names Daniel as Appleton’s father. No record of his life has been read yet."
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
    "Mary, called Polly, was a daughter of Thomas Grace of Hancock County. His 1806 will, read here only as a posted copy, names her as Polly Melson. Her sister Comfort married John Simms, and in 1850 Mary was living in the Simms home.",
    "She may not be Appleton’s mother. One source dates her marriage to November 1806, about five years after he was born."
  ],
  events: [
    ["1766","Born between this year and 1775 in Maryland, according to family trees."],
    ["1806","Named as Polly Melson in her father’s will on November 1."],
    ["1850","Lived in John Simms’s household in Georgia."]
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
    "John held many people in slavery. The 1860 slave schedule lists 27 people held by a John Simms of Coweta County, from a baby of seven months to a man of 75. They lived in six houses. The schedule does not give their names. The match to this John rests on the name and county.",
    "He came from North Carolina to Hancock County, Georgia, and was in Coweta County by 1830. He married Comfort Grace in 1816. His will, written in December 1863, names Penelope Houston among his grandchildren."
  ],
  events: [
    ["1782","Born about this year in North Carolina."],
    ["1805","Bought land in Hancock County, Georgia."],
    ["1816","Married Comfort Grace on September 16."],
    ["1830","Living in Coweta County by this year."],
    ["1860","Listed as holding 27 people in slavery in Coweta County."],
    ["1863","Made his will in December."],
    ["1864","His will was recorded in January, after his death."]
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
    "Mary is believed to have been John’s first wife, but no record of this has been found. If she was, she had died by 1816, when John married Comfort Grace."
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
    "A grave page and two printed histories of the Mount family list Matthias as John’s father.",
    "He was a child during the Revolution. Stories that he fought in it belong to an older man of the same name."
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
    "A grave page lists Elizabeth as John’s mother. The same source gives her a child born when she was only about 15, so this family needs checking. If the dates are right, she died at about 29, when John was three."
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
    "Hezekiah was a Baptist minister in the mountains of Lee County, Virginia. Volunteer pages say he was clerk of his church in 1801 and its pastor by 1816.",
    "The same kind of pages say he served as a ranger from Westmoreland County, Pennsylvania, in the Revolution. They cite Daughters of the American Revolution patriot number A002942, but the record has not been seen.",
    "He appears twice because two of his children are on this chart."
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
    "Susan was the wife of a Baptist minister in Lee County, Virginia. Her name is also recorded as Sarah Susan Britton.",
    "She appears twice because two of her children are on this chart."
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
    "Hezekiah was a Baptist minister in the mountains of Lee County, Virginia. Volunteer pages say he was clerk of his church in 1801 and its pastor by 1816.",
    "The same kind of pages say he served as a ranger from Westmoreland County, Pennsylvania, in the Revolution. They cite Daughters of the American Revolution patriot number A002942, but the record has not been seen.",
    "He appears twice because two of his children are on this chart."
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
    "Susan was the wife of a Baptist minister in Lee County, Virginia. Her name is also recorded as Sarah Susan Britton.",
    "She appears twice because two of her children are on this chart."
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
    "Robert made his will in Hancock County, Georgia, in January 1815. A summary of it says he left his wife Sallie land and the use of five enslaved people for the rest of her life.",
    "One family tree says he served in the Revolution under Captain John Dickinson, Sallie’s father. That has not been checked."
  ],
  events: [
    ["1760","Born about this year."],
    ["1815","Made his will in January in Hancock County, Georgia, and died the same year."]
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
    "Sarah was called Sallie. She was widowed in 1815 and lived about 35 more years. A summary of her husband’s will says he left her land and the use of five enslaved people for her lifetime.",
    "One family tree says she spent her last years in Coweta County with her son Brittain, and died in June 1850 at about 87."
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
};

// Relatives outside the direct line have stable slugs instead of ancestor numbers.
// A partner link describes a marriage. Only an explicit parents list adds a child.
const RELATIVES = {
  "daniel-gasgarth": {
    given: "Daniel",
    last: "Gasgarth",
    role: "Father",
    branch: "peter-gasgarth",
    conf: "medium",
    story: [
      "Daniel and Frances appear with William and Peter in the 1841 Westmorland index. A published account of William’s 1836 baptism places the family in Sleagill, in the parish of Morland. Peter’s place in this household is probable.",
      "A 1777 window tax index puts John Gasgarth in nearby Newby. The Morland burial register records a young blacksmith named Peter Gasgarth there in 1794. Neither entry establishes Daniel’s parents."
    ],
    src: [
      ["1841 census index, Westmorland","https://www.ancestry.com/search/collections/8978/?name=_Gasgarth&name_x=_1"],
      ["William’s Morland baptism, compiled account","https://www.wikitree.com/wiki/Gasgarth-7"],
      ["Civil registration index","https://www.freebmd.org.uk/"],
      ["Cumbria Family History Society, Gaskarth index","https://www.cumbriafhs.com/indexes/peoplefinder"]
    ],
    years: "about 1804–1881",
    next: "Look for Daniel’s baptism and his marriage to Frances in the Morland area."
  },
  "frances-gasgarth": {
    given: "Frances",
    last: "Gasgarth",
    role: "Mother",
    branch: "peter-gasgarth",
    conf: "medium",
    story: ["The Morland baptism account names Frances and Daniel as William’s parents in 1836. The 1841 index puts a younger Peter with the family. Frances’s birth surname remains open."],
    src: [
      ["1841 census index, Westmorland","https://www.ancestry.com/search/collections/8978/?name=_Gasgarth&name_x=_1"],
      ["William’s Morland baptism, compiled account","https://www.wikitree.com/wiki/Gasgarth-7"]
    ]
  },
  "john-joseph-cronin": {
    given: "John Joseph",
    last: "Cronin",
    role: "Father",
    branch: "kathleen-cronin",
    conf: "high",
    story: [
      "William named his father John Joseph Cronin on his marriage affidavit and John J. Cronin on his federal application. The affidavit gives the United States as John’s birthplace. His son William was born in Brooklyn in 1912."
    ],
    photos: [
      ["Cronin-affidavit","William and Kathleen signed the affidavit on May 24, 1941. Excerpts show their birth dates, their parents and the signatures.","doc"]
    ],
    src: [
      ["Cronin and Kalriess, Richmond marriage file 564, 1941","https://a860-historicalvitalrecords.nyc.gov/view/11739203"],
      ["William’s Social Security application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=4815860"]
    ],
    next: "A marriage record with Rose or a census household with William would help identify John among the other New York Cronins."
  },
  "rose-vandeputte": {
    given: "Rose",
    last: "Vandeputte",
    role: "Mother",
    branch: "kathleen-cronin",
    conf: "high",
    story: [
      "William Francis Cronin gave his mother’s full birth name twice, once on his marriage affidavit and again on his federal application. He spelled it Rose Vandeputte.",
      "A likely match is the Rose Cronin who died on Staten Island on October 20, 1935, aged 63. The certificate gives a very similar surname for her father and names her mother as Cecelia Smith. It leaves the husband’s name and informant blank, so the identity still needs checking."
    ],
    photos: [
      ["Cronin-affidavit","William and Kathleen signed the affidavit on May 24, 1941. Excerpts show their birth dates, their parents and the signatures.","doc"]
    ],
    src: [
      ["Cronin and Kalriess, Richmond marriage file 564, 1941","https://a860-historicalvitalrecords.nyc.gov/view/11739203"],
      ["William’s Social Security application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=4815860"],
      ["Rose Cronin, Richmond death certificate 1823, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6348404"]
    ],
    next: "Look for a funeral notice or a household that names both Rose and her son William.",
    leads: [
      {
        conf: "low",
        chain: ["John Van Derputte and Cecelia Smith","Rose Cronin of Staten Island","William Francis Cronin"],
        note: "The death certificate gives France for the birthplace of Rose’s father John and Ireland for her mother Cecelia Smith. The father’s surname appears to be Van Derputte. The certificate does not name William, so we need another source to connect this couple to Kay.",
        photos: [
          [
            "Cronin-Rose",
            "Family details from Rose Cronin’s 1935 Staten Island death certificate. The informant field is blank and the spelling of her father’s surname varies from William’s account.",
            "doc"
          ]
        ],
        src: [
          ["Rose Cronin, Richmond death certificate 1823, 1935","https://a860-historicalvitalrecords.nyc.gov/view/6348404"]
        ]
      }
    ]
  },
  "william-cronin": {
    given: "William Francis",
    last: "Cronin",
    role: "Father",
    branch: "kathleen-cronin",
    conf: "high",
    story: [
      "William was born on May 7, 1912, in Kings County, New York. In his marriage affidavit he named his parents as John Joseph Cronin and Rose Vandeputte. His federal application gives the same names, with just an initial for his father’s middle name.",
      "A clerk turned the paper sideways to write down an earlier wedding. William and Kathleen had married in Hardin County, Kentucky, on March 15, 1941. Three months later, on June 14, they stood together again at St. Thomas Chapel on Staten Island. Martin Cronin was a witness.",
      "William served as a corporal in the U.S. Army during World War II. Back in New York, he worked as an assistant gardener for the city parks department. In 1950 he and his wife lived on Staten Island with their three children.",
      "William and Vivian share a plot at Florida National Cemetery in Bushnell. The cemetery register identifies Vivian as his wife."
    ],
    src: [
      ["Cronin and Kalriess, Richmond marriage file 564, 1941","https://a860-historicalvitalrecords.nyc.gov/view/11739203"],
      ["William’s Social Security application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=4815860"],
      [
        "Staten Island census, 1950, sheet 18",
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-009535%2F43290879-New_York-009535-0019.jpg/full/2420,/0/default.jpg"
      ],
      ["Vivian Cronin’s obituary","https://www.legacy.com/us/obituaries/heraldtribune/name/vivian-cronin-obituary?id=50412064"],
      ["Florida National Cemetery, section 320, site 1871","https://www.interment.net/data/us/fl/sumter/flornat/surnames-cr-cs.htm"]
    ],
    years: "1912–1999",
    photos: [
      ["Cronin-affidavit","William and Kathleen signed the affidavit on May 24, 1941. Excerpts show their birth dates, their parents and the signatures.","doc"],
      [
        "Cronin-Hardin",
        "The clerk’s note in the margin of the May affidavit, rotated to read horizontally. It gives Hardin County, Kentucky, license 334 and March 15, 1941.",
        "strip"
      ],
      ["Cronin-return","The priest recorded the ceremony at St. Thomas Chapel on June 14, 1941, at half past five in the afternoon.","doc"],
      ["Cronin-1950","The Cronin family on Staten Island, April 29, 1950. Kay appears on the last line, below William Jr. and Theodore.","strip"]
    ],
    parents: ["john-joseph-cronin","rose-vandeputte"],
    next: "The New York clerk gives Kentucky license 334. The original Hardin County return could name the witnesses."
  },
  "august-kachelriess": {
    given: "August Godfrey",
    last: "Kachelriess",
    role: "Father",
    branch: "kathleen-cronin",
    conf: "high",
    story: [
      "August was a toolmaker. His daughter placed his birth in Astoria, Long Island. The New York index has an August under a variant spelling there on August 18, 1887. That date agrees with the family history.",
      "In 1920 August owned a home in Mountainside, New Jersey. The census lists five children, including Vivian, and gives Germany as the birthplace of both his parents. By 1950 August and Catherine lived on Staten Island. Three sons were still at home.",
      "Two of his children, August Jr. and Kathleen, used Kalriess when they married. His son Theodore gave his own surname as Kalriess and his father’s as Kachelriess. Both spellings appear on the same federal entry."
    ],
    photos: [
      ["Kalriess-Astoria","The 1887 New York birth index lists August in Astoria on August 18, entry 27594. The index spells the name Kachalreis.","strip"],
      ["Cronin-affidavit","William and Kathleen signed the affidavit on May 24, 1941. Excerpts show their birth dates, their parents and the signatures.","doc"],
      ["Kalriess-1920","Mountainside, New Jersey, 1920. The census lists August and his family. Vivian is five on line 77, between August and Edna.","strip"],
      ["Kalriess-1937","In 1937 Kathleen’s brother August Godfrey Kalriess named his parents as August and Katherine Murray.","doc"],
      [
        "Kachelriess-1950",
        "Staten Island, 1950. A correction above August’s name gives the longer surname. The next four lines show Katherine and sons John, Lawrence and Theodore.",
        "strip"
      ]
    ],
    src: [
      ["Cronin and Kalriess, Richmond marriage file 564, 1941","https://a860-historicalvitalrecords.nyc.gov/view/11739203"],
      ["New York birth index, 1887, p. 350","https://archive.org/details/New_York_State_Birth_Index_1887/page/n355"],
      ["Mountainside census, 1920, sheet 4B, lines 72–78","https://archive.org/details/14thcensusofpopu1071unit/page/n291"],
      ["August G. Kalriess Jr., Richmond marriage 618, 1937","https://a860-historicalvitalrecords.nyc.gov/view/10182843"],
      ["Vivian’s Social Security entry under Kalriess","https://aad.archives.gov/aad/record-detail.jsp?dt=3430&rid=94081"],
      ["Theodore’s Social Security application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3430&rid=94078"],
      [
        "Staten Island, 1950, sheet 2, lines 1–5",
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-009538%2F43290879-New_York-009538-0003.jpg/full/2420,/0/default.jpg"
      ],
      ["John Dewar Kachelriess, family tree and sources","https://ancestors.familysearch.org/en/GVD2-GL4/john-dewar-kachelriess-1920-1970"]
    ],
    years: "born 1887",
    next: "Check the Astoria birth return for the names of August’s German-born parents."
  },
  "catherine-murray": {
    given: "Catherine",
    last: "Murray",
    role: "Mother",
    branch: "kathleen-cronin",
    conf: "high",
    story: [
      "Catherine came from Prince Edward Island, Canada. Her daughter’s marriage affidavit gives the island by name. Her children’s records variously call her Catherine and Katherine Murray.",
      "The 1920 census places her in Mountainside, New Jersey, with August and their children. By 1950 she lived on Staten Island. The enumerator recorded Canada as her birthplace."
    ],
    photos: [
      ["Cronin-affidavit","William and Kathleen signed the affidavit on May 24, 1941. Excerpts show their birth dates, their parents and the signatures.","doc"],
      ["Kalriess-1920","Mountainside, New Jersey, 1920. The census lists August and his family. Vivian is five on line 77, between August and Edna.","strip"],
      ["Kalriess-1937","In 1937 Kathleen’s brother August Godfrey Kalriess named his parents as August and Katherine Murray.","doc"],
      [
        "Kachelriess-1950",
        "Staten Island, 1950. A correction above August’s name gives the longer surname. The next four lines show Katherine and sons John, Lawrence and Theodore.",
        "strip"
      ]
    ],
    src: [
      ["Cronin and Kalriess, Richmond marriage file 564, 1941","https://a860-historicalvitalrecords.nyc.gov/view/11739203"],
      ["Mountainside census, 1920, sheet 4B, lines 72–78","https://archive.org/details/14thcensusofpopu1071unit/page/n291"],
      ["August G. Kalriess Jr., Richmond marriage 618, 1937","https://a860-historicalvitalrecords.nyc.gov/view/10182843"],
      ["Vivian’s Social Security entry under Kalriess","https://aad.archives.gov/aad/record-detail.jsp?dt=3430&rid=94081"],
      ["Theodore’s Social Security application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3430&rid=94078"],
      [
        "Staten Island, 1950, sheet 2, lines 1–5",
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-009538%2F43290879-New_York-009538-0003.jpg/full/2420,/0/default.jpg"
      ],
      ["John Dewar Kachelriess, family tree and sources","https://ancestors.familysearch.org/en/GVD2-GL4/john-dewar-kachelriess-1920-1970"]
    ],
    next: "An island baptism or marriage entry naming her parents would distinguish Catherine from several other Murrays."
  },
  "vivian-cronin": {
    given: "Kathleen Vivian",
    last: "Kalriess",
    role: "Mother",
    branch: "kathleen-cronin",
    conf: "high",
    story: [
      "Vivian was born on January 22, 1915. Her family used several spellings of their surname. The Union County birth index lists Kathleen Kachelriess. The 1920 census calls her Vivian, five years old, with four siblings in Mountainside. On her marriage affidavit she signed Kathleen Kalriess Cronin.",
      "Her federal records use Vivian Kathlyn. Both the Kalriess and Cronin entries name August G. Kalriess and Katherine Murray. She spelled her mother’s name Catherine on the marriage papers and gave her birthplace as Prince Edward Island, Canada.",
      "On Staten Island Vivian led Girl Scouts, guided visitors along the nature trails at High Rock and served as president of the South Shore Garden Club. She volunteered at Richmond Memorial Hospital and later lived in St. Petersburg and Port Charlotte, Florida."
    ],
    src: [
      ["Cronin and Kalriess, Richmond marriage file 564, 1941","https://a860-historicalvitalrecords.nyc.gov/view/11739203"],
      ["Vivian’s Social Security entry under Kalriess","https://aad.archives.gov/aad/record-detail.jsp?dt=3430&rid=94081"],
      ["Vivian’s Social Security entry under Cronin","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=4817865"],
      ["Mountainside census, 1920, sheet 4B, lines 72–78","https://archive.org/details/14thcensusofpopu1071unit/page/n291"],
      ["August G. Kalriess Jr., Richmond marriage 618, 1937","https://a860-historicalvitalrecords.nyc.gov/view/10182843"],
      ["Theodore’s Social Security application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3430&rid=94078"],
      ["Kathleen’s birth index, Union County, p. 275","https://archive.org/details/New_Jersey_Geographic_Birth_Index_-_reel_57_-_1915-1919/page/n281"],
      ["Augusta’s birth index, Union County, p. 277","https://archive.org/details/New_Jersey_Geographic_Birth_Index_-_reel_57_-_1915-1919/page/n285"],
      [
        "Staten Island, 1950, sheet 2, lines 1–5",
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-009538%2F43290879-New_York-009538-0003.jpg/full/2420,/0/default.jpg"
      ],
      [
        "Staten Island census, 1950, sheet 18",
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-009535%2F43290879-New_York-009535-0019.jpg/full/2420,/0/default.jpg"
      ],
      ["Vivian Cronin’s obituary","https://www.legacy.com/us/obituaries/heraldtribune/name/vivian-cronin-obituary?id=50412064"],
      ["Florida National Cemetery, section 320, site 1871","https://www.interment.net/data/us/fl/sumter/flornat/surnames-cr-cs.htm"]
    ],
    years: "1915–2004",
    parents: ["august-kachelriess","catherine-murray"],
    photos: [
      ["Cronin-affidavit","William and Kathleen signed the affidavit on May 24, 1941. Excerpts show their birth dates, their parents and the signatures.","doc"],
      [
        "Cronin-Hardin",
        "The clerk’s note in the margin of the May affidavit, rotated to read horizontally. It gives Hardin County, Kentucky, license 334 and March 15, 1941.",
        "strip"
      ],
      ["Kalriess-1920","Mountainside, New Jersey, 1920. The census lists August and his family. Vivian is five on line 77, between August and Edna.","strip"],
      ["Cronin-return","The priest recorded the ceremony at St. Thomas Chapel on June 14, 1941, at half past five in the afternoon.","doc"],
      [
        "Cronin-1915",
        "Union County, New Jersey. Kathleen Kachelriess appears under January 1915 and Augusta E. Kachelreiss under October 1917. Excerpts from pages 275 and 277.",
        "doc"
      ],
      [
        "Kachelriess-1950",
        "Staten Island, 1950. A correction above August’s name gives the longer surname. The next four lines show Katherine and sons John, Lawrence and Theodore.",
        "strip"
      ],
      ["Cronin-1950","The Cronin family on Staten Island, April 29, 1950. Kay appears on the last line, below William Jr. and Theodore.","strip"]
    ],
    full: "Kathleen Vivian “Vivian” Kalriess Cronin"
  },
  "george-basalyga": {
    given: "George",
    last: "Basalyga",
    role: "Father",
    branch: "sophie-basalyga",
    conf: "high",
    story: [
      "George worked as a laborer when he married Julia in Brooklyn in 1913. The ceremony was performed by a Russian Orthodox priest. George gave his parents’ names as Theodor and Thekla.",
      "The marriage record gives Russia as his birthplace. In 1940 the census gives Poland, and lists Fred, Sophie and John in his household. The two country names alone cannot identify the village.",
      "George became a U.S. citizen in Brooklyn on June 12, 1941. He signed the card in a flowing hand beneath the same Box Street address that he and Julia had given when they married 28 years before."
    ],
    src: [
      ["George’s naturalization card, 1941","https://catalog.archives.gov/id/72267768"],
      ["Brooklyn census, 1940","https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/kings-county/ed/24-1570/m-t0627-02586-00895.jpg"],
      ["Brooklyn marriage certificate 4782","https://a860-historicalvitalrecords.nyc.gov/view/8922037"],
      ["Julia’s death certificate 9190","https://a860-historicalvitalrecords.nyc.gov/view/7011769"],
      ["Basalyga marker","https://www.findagrave.com/memorial/112479665"]
    ],
    next: "Look for his birthplace and ship in the Brooklyn federal court petition. The handwritten number appears to be 305672.",
    years: "1888–1961",
    parents: ["theodor-basalyga","thekla-basalyga"],
    photos: [
      ["Basalyga-1941","George’s signature on his naturalization index card, June 12, 1941. A registration number has been covered.","doc"],
      ["A12-marriage","George and Julia’s 1913 Brooklyn marriage record names both sets of parents.","doc"],
      ["A12-census","The Basalyga household at 51 Box Street, lines 28–32.","strip"],
      ["A12-stone","Mount Olivet Cemetery. Photograph by Lisa F. on Find a Grave.","doc"]
    ]
  },
  "julia-legeza": {
    given: "Julia",
    last: "Legeza",
    role: "Mother",
    branch: "sophie-basalyga",
    conf: "high",
    story: [
      "Julia and George both gave 51 Box Street when they married. Nearly three decades later, Julia’s death certificate gives the same address. Their daughter Sophie was a teenager when Julia died in 1942.",
      "The surname looks like Legezy on the marriage record. Her death certificate gives her father’s name as Zachary Legeza. The records disagree about Julia’s birth year.",
      "Two of Julia’s sons, Fred and John, independently gave the name Julia Legeza on their federal applications. Both named George Basalyga as their father."
    ],
    src: [
      ["Brooklyn census, 1940","https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/kings-county/ed/24-1570/m-t0627-02586-00895.jpg"],
      ["Brooklyn marriage certificate 4782","https://a860-historicalvitalrecords.nyc.gov/view/8922037"],
      ["Julia’s death certificate 9190","https://a860-historicalvitalrecords.nyc.gov/view/7011769"],
      ["Basalyga marker","https://www.findagrave.com/memorial/112479665"],
      ["Fred’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3446&rid=3454426"],
      ["John’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3446&rid=3454449"]
    ],
    parents: ["zachary-legeza","helen-legeza"],
    photos: [
      ["A12-marriage","George and Julia’s 1913 Brooklyn marriage record names both sets of parents.","doc"],
      ["A12-box","Julia’s home and husband on the 1942 Brooklyn death certificate.","doc"],
      ["A12-stone","Mount Olivet Cemetery. Photograph by Lisa F. on Find a Grave.","doc"]
    ]
  },
  "theodor-basalyga": {
    given: "Theodor",
    last: "Basalyga",
    role: "Father",
    branch: "sophie-basalyga",
    conf: "medium",
    story: ["George named Theodor as his father when he married Julia in Brooklyn in 1913. The clerk wrote only the father’s given name. The surname here follows George’s."],
    src: [["Brooklyn marriage certificate 4782","https://a860-historicalvitalrecords.nyc.gov/view/8922037"]],
    photos: [["A12-marriage","George and Julia’s 1913 Brooklyn marriage record names both sets of parents.","doc"]]
  },
  "thekla-basalyga": {
    given: "Thekla",
    last: "Basalyga",
    role: "Mother",
    branch: "sophie-basalyga",
    conf: "medium",
    story: ["George’s marriage certificate records his mother as Thekla. Her birth surname is missing. Basalyga is the family name used here to place her with her son."],
    src: [["Brooklyn marriage certificate 4782","https://a860-historicalvitalrecords.nyc.gov/view/8922037"]],
    photos: [["A12-marriage","George and Julia’s 1913 Brooklyn marriage record names both sets of parents.","doc"]]
  },
  "zachary-legeza": {
    given: "Zachary",
    last: "Legeza",
    role: "Father",
    branch: "sophie-basalyga",
    conf: "high",
    story: ["Julia named Zachary as her father on her marriage record. Her death record supplies his surname, Legeza."],
    src: [
      ["Brooklyn marriage certificate 4782","https://a860-historicalvitalrecords.nyc.gov/view/8922037"],
      ["Julia’s death certificate 9190","https://a860-historicalvitalrecords.nyc.gov/view/7011769"]
    ],
    photos: [["A12-marriage","George and Julia’s 1913 Brooklyn marriage record names both sets of parents.","doc"]]
  },
  "helen-legeza": {
    given: "Helen",
    last: "Legeza",
    role: "Mother",
    branch: "sophie-basalyga",
    conf: "medium",
    story: ["Julia’s marriage record gives her mother’s name as Hellen. The surname on Julia’s death certificate may read Pahovich. Until that reading can be checked, she appears here under the family surname."],
    src: [
      ["Brooklyn marriage certificate 4782","https://a860-historicalvitalrecords.nyc.gov/view/8922037"],
      ["Julia’s death certificate 9190","https://a860-historicalvitalrecords.nyc.gov/view/7011769"]
    ],
    photos: [["A12-marriage","George and Julia’s 1913 Brooklyn marriage record names both sets of parents.","doc"]]
  },
  "james-telford": {
    given: "James",
    last: "Telford",
    role: "Father",
    branch: "bertha-telford",
    conf: "high",
    story: ["James died before Margaret. Her 1930 notice identifies her as James’s widow and names their daughter by her married name, Mrs. E. M. Austin."],
    src: [["Peterborough Examiner, June 21, 1928 and October 8, 1930","https://archive.org/details/peterboroughexaminer1935110719351219"]],
    photos: [["Telford-1930","Peterborough Examiner, October 8, 1930, page 16. Margaret’s death notice names her late husband James and her daughter Mrs. E. M. Austin.","doc"]]
  },
  "margaret-telford": {
    given: "Margaret",
    last: "Telford",
    role: "Mother",
    branch: "bertha-telford",
    conf: "high",
    story: ["Margaret died at St. Joseph’s Hospital in Peterborough on October 8, 1930. Her family arranged a funeral at Comstock’s and burial in Little Lake Cemetery. Her birth surname remains open."],
    src: [["Peterborough Examiner, June 21, 1928 and October 8, 1930","https://archive.org/details/peterboroughexaminer1935110719351219"]],
    photos: [["Telford-1930","Peterborough Examiner, October 8, 1930, page 16. Margaret’s death notice names her late husband James and her daughter Mrs. E. M. Austin.","doc"]]
  },
  "francis-rose": {
    given: "Francis",
    last: "Rose",
    role: "Father",
    branch: "elizabeth-applegate",
    conf: "low",
    story: ["The Applegate Project names Francis as the father of Elizabeth Rose, Thomas Applegate’s second wife. An estate or church record naming the children would help verify the link."],
    src: [["Applegate Project, family 497","https://applegate-project.org/core/pafg22.htm"]]
  },
  "mary-hale": {
    given: "Mary",
    last: "Hale",
    role: "Mother",
    branch: "elizabeth-applegate",
    conf: "low",
    story: ["Mary Hale appears as Elizabeth’s mother in the Applegate family history. The census entry for Elizabeth’s own household gives no parents."],
    src: [["Applegate Project, family 497","https://applegate-project.org/core/pafg22.htm"]]
  },
  "thomas-grace": {
    given: "Thomas",
    last: "Grace Sr.",
    role: "Father",
    branch: "comfort-grace",
    conf: "medium",
    story: ["A family history traces Thomas from the Broad Creek Baptist community in Sussex County, Delaware, to Georgia. It reports that his 1806 will named his wife Sally and their daughter Comfort."],
    src: [
      ["Comfort Grace, biography and probate references","https://www.wikitree.com/wiki/Grace-987"],
      ["Maddox and Grace records","https://www.wikitree.com/wiki/Maddux-672"]
    ]
  },
  "sarah-grace": {
    given: "Sarah",
    last: "Grace",
    role: "Mother",
    branch: "comfort-grace",
    conf: "medium",
    story: ["Called Sally in the account of Thomas’s will, Sarah appears with him in a family history of the Grace and Maddox families. Her proposed birth surname, Maddox, is still uncertain."],
    src: [
      ["Comfort Grace, biography and probate references","https://www.wikitree.com/wiki/Grace-987"],
      ["Maddox and Grace records","https://www.wikitree.com/wiki/Maddux-672"]
    ]
  },
  trevor: {
    living: true,
    face: "trevor-2024",
    given: "Trevor",
    last: "Gasgarth",
    role: "Brother",
    parents: [2, 3],
    story: ["Trevor and Connor are the sons of Donald Gasgarth Jr. and Valarie Datz Gasgarth."],
    photos: [
      ["trevor-2024","Trevor Gasgarth, Amherst College baseball roster, 2024"],
      ["trevor-2023","Trevor Gasgarth, Amherst College baseball roster, 2023"],
      ["trevor-2022","Trevor Gasgarth, Amherst College baseball roster, 2022"]
    ],
    src: [
      ["Amherst College Athletics, roster and seasons","https://athletics.amherst.edu/sports/baseball/roster/trevor-gasgarth/16348"]
    ]
  },
  "kathleen-cronin": {
    given: "Kathleen Eleanor",
    last: "Cronin",
    full: "Kathleen Eleanor “Kay” Cronin Gasgarth",
    role: "Later wife",
    partner: 4,
    conf: "high",
    story: [
      "Kay grew up on Staten Island with two older brothers, William and Theodore. In 1950 their father worked in the city parks and their mother worked in payroll at a shipbuilding business. The census taker put Kathleen E. on the very last line of the page.",
      "Her parents celebrated their marriage twice in 1941. A clerk wrote the details of the Kentucky wedding along the edge of their New York affidavit. The second ceremony took place in June at St. Thomas Chapel on Staten Island.",
      "Kay’s father William was born in Brooklyn. Her mother, known as Vivian, grew up in New Jersey. The couple signed their marriage papers as William Francis Cronin and Kathleen Vivian Kalriess. Those papers take Kay’s family back to four grandparents, John and Rose on one side and August and Catherine on the other.",
      "Kay and Don married in Broward County, Florida, in 1976. Her mother’s obituary names her as Kathleen C. Gasgarth. In the Buckley family’s notice, the couple are Don and Kay of Port Charlotte."
    ],
    src: [
      ["Cronin and Kalriess, Richmond marriage file 564, 1941","https://a860-historicalvitalrecords.nyc.gov/view/11739203"],
      ["William’s Social Security application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=4815860"],
      ["Vivian’s Social Security entry under Kalriess","https://aad.archives.gov/aad/record-detail.jsp?dt=3430&rid=94081"],
      ["Kathleen’s birth index, Union County, p. 275","https://archive.org/details/New_Jersey_Geographic_Birth_Index_-_reel_57_-_1915-1919/page/n281"],
      [
        "Staten Island, 1950, sheet 2, lines 1–5",
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-009538%2F43290879-New_York-009538-0003.jpg/full/2420,/0/default.jpg"
      ],
      [
        "Staten Island census, 1950, sheet 18",
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-009535%2F43290879-New_York-009535-0019.jpg/full/2420,/0/default.jpg"
      ],
      ["Florida marriage index","https://www.ancestry.com/search/collections/8784/records/7885735"],
      ["Vivian Cronin’s obituary","https://www.legacy.com/us/obituaries/heraldtribune/name/vivian-cronin-obituary?id=50412064"],
      ["William Buckley’s obituary","https://obits.nj.com/us/obituaries/southjerseytimes/name/william-buckley-obituary?id=14069481"]
    ],
    parents: ["william-cronin","vivian-cronin"],
    photos: [
      ["Cronin-1950","The Cronin family on Staten Island, April 29, 1950. Kay appears on the last line, below William Jr. and Theodore.","strip"],
      ["Cronin-affidavit","William and Kathleen signed the affidavit on May 24, 1941. Excerpts show their birth dates, their parents and the signatures.","doc"],
      [
        "Cronin-Hardin",
        "The clerk’s note in the margin of the May affidavit, rotated to read horizontally. It gives Hardin County, Kentucky, license 334 and March 15, 1941.",
        "strip"
      ],
      [
        "Cronin-1915",
        "Union County, New Jersey. Kathleen Kachelriess appears under January 1915 and Augusta E. Kachelreiss under October 1917. Excerpts from pages 275 and 277.",
        "doc"
      ],
      [
        "Kachelriess-1950",
        "Staten Island, 1950. A correction above August’s name gives the longer surname. The next four lines show Katherine and sons John, Lawrence and Theodore.",
        "strip"
      ]
    ]
  },
  "richard-diefenderfer": {
    given: "Richard S.",
    last: "Diefenderfer Sr.",
    role: "Later husband",
    partner: 5,
    conf: "high",
    story: [
      "Richard and Berle brought two families together in Florida. Richard’s children included Richard Jr., Michael and Michelle. Berle’s son Donald and daughter Tammy became their stepbrother and stepsister.",
      "Richard Spencer Diefenderfer Jr. was born on New Year’s Day in 1964 in Miami. His federal application record names Richard S. Diefenderfer and Andrea as his parents.",
      "In 2001 Richard and Berle were living in Lady Lake. That summer the family lost Richard Jr. His obituary remembers a mechanic who loved tending bonsai trees and taking his boat out on the rivers near Fort White."
    ],
    src: [
      ["Richard Spencer Diefenderfer Jr.’s federal application index","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=7285791"],
      ["Richard S. Diefenderfer Jr.’s obituary, 2001","https://www.genealogybuff.com/ucd/webbbs_config.pl/noframes/read/4586"],
      ["Addellyce Overman’s obituary, 2004","https://www.ocala.com/story/news/2004/07/26/obituaries/31313857007/"]
    ],
    next: "A marriage application naming Richard’s parents would help establish where he grew up. His son’s federal record confirms the family’s Miami connection. The school and telephone listings give only a first and last name.",
    leads: [
      {
        conf: "low",
        chain: ["Richard Diefenderfer of Hialeah High","Richard S. Diefenderfer Sr."],
        note: "In 1956 the Hialeah High band elected a Richard Diefenderfer as a sergeant. Two years later a student of that name made the dean’s list in grade 12. The Miami telephone books for 1962 and 1964 list a Richard Diefenderfer at the same address both years. Richard Jr.’s North Miami roots make the area worth checking, but no record yet connects the student or the subscriber to Berle’s husband.",
        photos: [
          [
            "Diefenderfer-leads",
            "Possible matches only. School band officers in 1956, dean’s list in 1958 and Miami listings in 1962 and 1964. The four excerpts show the name without a middle initial.",
            "doc"
          ]
        ],
        src: [
          ["Hialeah High Record, January 16, 1956, p. 4","https://www.longwebs.org/hhs/Record/HialeahHighSchoolRecord560116.pdf#page=4"],
          ["Hialeah High Record, March 31, 1958, p. 7","https://longwebs.org/hhs/Record/HialeahHighSchoolRecord580331.pdf#page=7"],
          ["Miami, September 1962, image 96","https://www.loc.gov/resource/gdcmassbookdig.usteledirec07093/?sp=96"],
          ["Miami, September 1964, image 99","https://www.loc.gov/resource/gdcmassbookdig.usteledirec07096/?sp=99"]
        ]
      }
    ]
  },
  "felicidad-torres-gomez": {
    given: "Felicidad",
    last: "Torres-Gomez",
    role: "Later wife",
    partner: 6,
    conf: "high",
    story: ["Felicidad lived in Marietta, Georgia. When Richard died in 2017 his family named her as his surviving spouse. The same notice remembers his first wife Joyce, who died in 2012."],
    next: "A marriage record or notice naming Felicidad’s parents would help distinguish her from another woman of the same name.",
    src: [["Richard Datz’s obituary, 2017","https://www.collinsfuneralhome.org/obituaries/richard-datz-sr"]]
  },
  "william-buckley": {
    given: "William H.",
    last: "Buckley Jr.",
    years: "1922–2006",
    role: "Second husband",
    partner: 9,
    conf: "high",
    story: ["William and Bette married in Broward County, Florida, in 1971. They had been married for 35 years when he died in Port Charlotte."],
    src: [
      ["Florida marriage index","https://www.ancestry.com/search/collections/8784/records/6210048"],
      ["William’s obituary","https://robersonfh.com/obituary/william-buckley/"]
    ]
  },
  "sophie-basalyga": {
    given: "Sophie",
    last: "Basalyga",
    role: "Likely later wife",
    partner: 12,
    conf: "medium",
    story: [
      "Sophie grew up on Box Street in Greenpoint. In the 1940 census she was 14, born in New York and living in the same house as in 1935. Her parents had given that address on their 1913 marriage certificate. Her mother Julia’s death certificate still gives 51 Box Street in 1942.",
      "Sophie and Vladimir Datz appear under the same Manhattan marriage license number in 1951. Vladimir’s inscription on her parents’ stone helps identify the bride. The marriage return would confirm the ceremony."
    ],
    photos: [
      ["A12-census","On line 31 Sophie appears as George Basalyga’s daughter, between Fred and John. Brooklyn, April 5, 1940.","strip"],
      ["A12-1951","Vladimir and Sophie in the separate groom and bride indexes. Both entries give number 20157 on July 30, 1951.","doc"],
      ["A12-marriage","George Basalyga and Julia, Brooklyn, May 25, 1913. Both gave 51 Box Street as their residence and both reported a first marriage.","doc"],
      ["A12-box","Residence and family details from Julia’s 1942 death record. The address is still 51 Box Street.","doc"],
      ["A12-stone","George, Julia and Vladimir on the Basalyga marker. Photograph by Lisa F. on Find a Grave.","doc"]
    ],
    src: [
      ["Marriage license index, bride","https://archive.org/details/NYC_Marriage_Index_Manhattan_1951/page/n210"],
      ["Marriage license index, groom","https://archive.org/details/NYC_Marriage_Index_Manhattan_1951/page/n459"],
      ["Brooklyn census, 1940","https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/kings-county/ed/24-1570/m-t0627-02586-00895.jpg"],
      ["Brooklyn marriage certificate 4782","https://a860-historicalvitalrecords.nyc.gov/view/8922037"],
      ["Julia’s death certificate 9190","https://a860-historicalvitalrecords.nyc.gov/view/7011769"],
      ["Basalyga marker","https://www.findagrave.com/memorial/112479665"],
      ["Fred’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3446&rid=3454426"],
      ["John’s federal application entry","https://aad.archives.gov/aad/record-detail.jsp?dt=3446&rid=3454449"]
    ],
    parents: ["george-basalyga","julia-legeza"]
  },
  "vincent-giglio": {
    given: "Vincent",
    last: "Giglio",
    years: "1917–1976",
    role: "Later husband",
    partner: 13,
    conf: "high",
    story: ["Vincent and Mary share a marker at Notre Dame Cemetery in Pawtucket, Rhode Island. The inscription names his wife as Mary Babul and gives both their birth and death years."],
    photos: [["A13-giglio","Giglio marker, Notre Dame Cemetery. Photograph by Bill Roberge on Find a Grave.","doc"]],
    src: [
      ["Mary’s memorial and marker","https://www.findagrave.com/memorial/230818843/mary-josephine-datz_giglio"],
      ["Vincent’s memorial","https://www.findagrave.com/memorial/230818842/vincent-giglio"]
    ]
  },
  "jimmie-crain": {
    given: "Jimmie Susie",
    last: "Crain",
    years: "1897–1934",
    role: "First wife",
    partner: 14,
    conf: "high",
    story: ["Jimmie and Leo married in 1923. In 1930 they lived in Cobb County with their two children, Leo’s mother and Jimmie’s brother. Jimmie died in Marietta in 1934."],
    photos: [["A14-1930","1930 census, Cobb County, with Jimmie on the second line","strip"]],
    src: [
      ["1930 census","https://archive.org/details/georgiacensus00reel347/page/n569"],
      ["Find a Grave","https://www.findagrave.com/memorial/76817917"]
    ]
  },
  "harvey-davis": {
    given: "Harvey",
    last: "Davis",
    role: "Likely first husband",
    partner: 15,
    conf: "medium",
    story: ["Harvey married Mary Rich in Cobb County in 1930. Five years later Mrs. Mary Davis married Leo Houston there. The names fit, but the first license gives no parents to help identify Mary."],
    photos: [["A15-1930-marriage","Harvey Davis and Mary Rich, Cobb County marriage license 1831, July 26, 1930","doc"]],
    src: [
      ["1930 marriage license","https://vault.georgiaarchives.org/digital/collection/countyfilm/id/315261"],
      ["1935 marriage index","https://vault.georgiaarchives.org/digital/collection/countyfilm/id/313911"]
    ]
  },
  "albert-douglas": {
    given: "Albert",
    last: "Douglas",
    role: "Father",
    branch: "clement-douglas",
    conf: "high",
    story: ["Clement’s obituary names Albert Douglas and Anna Rourke as his parents. Their son was born in Providence. The family later moved to Winchester, New Hampshire, and then to Vernon, Vermont."],
    photos: [["Douglas-family","William’s birth notice in 1911 and his father Clement’s obituary in 1912, both in The Vermont Phoenix.","doc"]],
    src: [["Clement’s obituary, April 19, 1912","https://www.loc.gov/resource/sn98060050/1912-04-19/ed-1/?sp=6"]]
  },
  "anna-rourke": {
    given: "Anna",
    last: "Rourke",
    role: "Mother",
    branch: "clement-douglas",
    conf: "high",
    story: ["Clement’s obituary gives his mother’s name as Anna Rourke Douglas. It also identifies her as Mrs. Oscar Thayer of Vernon, Vermont, when he died in 1912."],
    photos: [["Douglas-family","William’s birth notice in 1911 and his father Clement’s obituary in 1912, both in The Vermont Phoenix.","doc"]],
    src: [["Clement’s obituary, April 19, 1912","https://www.loc.gov/resource/sn98060050/1912-04-19/ed-1/?sp=6"]]
  },
  "clement-douglas": {
    given: "Clement Robert",
    last: "Douglas",
    role: "First husband",
    partner: 17,
    years: "1887–1912",
    conf: "high",
    parents: ["albert-douglas","anna-rourke"],
    photos: [
      [
        "A17-wedding",
        "The Vermont Phoenix, July 8 and 22, 1910. The first notice names the church and the second gives a date that falls on a different day of the week.",
        "doc"
      ],
      ["Douglas-family","William’s birth notice in 1911 and his father Clement’s obituary in 1912, both in The Vermont Phoenix.","doc"]
    ],
    story: [
      "Clement was born in Providence, Rhode Island, on June 20, 1887. His parents moved first to Winchester, New Hampshire, then to Vernon, Vermont. In Brattleboro he worked as a carpenter and served in Company I of the First Vermont Regiment.",
      "He married Mae Lawler at St. Michael’s in 1910. When he died in April 1912, soldiers from his company escorted him from Birge Street to the same church. His obituary names his wife, their one-year-old son William Wendell and his mother, then Mrs. Oscar Thayer.",
      "Their younger boy was born in Brattleboro on August 9, four months after his father died. His full name was Clement Lawler Douglas. He named Clement R. Douglas and Mary Lawler as his parents."
    ],
    src: [
      ["St. Michael’s wedding, July 8, 1910","https://www.loc.gov/resource/sn98060050/1910-07-08/ed-1/?sp=4"],
      ["Marriage column, July 22, 1910","https://www.loc.gov/resource/sn98060050/1910-07-22/ed-1/?sp=1"],
      ["William’s birth, April 14, 1911","https://www.loc.gov/resource/sn98060050/1911-04-14/ed-1/?sp=7"],
      ["Clement’s obituary, April 19, 1912","https://www.loc.gov/resource/sn98060050/1912-04-19/ed-1/?sp=6"],
      ["Vermont marriage index","https://www.ancestry.com/search/collections/1606/records/296941"],
      ["Newspaper marriage index","https://www.ancestry.com/search/collections/62116/records/62366058"],
      ["1920 census","https://archive.org/details/14thcensusofpopu719unit/page/n583"],
      ["Clement Lawler Douglas’s Social Security application index","https://aad.archives.gov/aad/record-detail.jsp?dt=3447&rid=8000877"]
    ]
  },
  "bertha-telford": {
    given: "Bertha",
    last: "Telford",
    role: "Later wife",
    partner: 22,
    conf: "high",
    story: [
      "Bertha worked as a nurse in New York and Brooklyn before her marriage. In 1928 friends from her wartime nursing unit in France visited her in Peterborough, Ontario.",
      "The local paper named Bertha as James and Margaret Telford’s daughter when Margaret died in 1930. By the 1940s Bertha was working at Lyda Telford’s clothing shop on Charlotte Street."
    ],
    src: [
      ["Peterborough Examiner, June 21, 1928 and October 8, 1930","https://archive.org/details/peterboroughexaminer1935110719351219"],
      ["Peterborough directory, 1929","https://archive.org/details/vernonscityofpet1929vern"],
      ["Peterborough directory, 1944","https://archive.org/details/vernonscityofpet1944vern"]
    ],
    parents: ["james-telford","margaret-telford"],
    photos: [["Telford-1930","Peterborough Examiner, October 8, 1930, page 16. Margaret’s death notice names her late husband James and her daughter Mrs. E. M. Austin.","doc"]]
  },
  "charles-belcher": {
    given: "Charles",
    last: "Belcher",
    role: "Father",
    branch: "thomas-belcher",
    conf: "high",
    story: [
      "Thomas’s marriage entry names his father as Charles Belcher, a grocer. The best clue to the location of his shop comes from Thomas’s two daughters.",
      "A family history places Charlotte and Matilda Belcher at 4 Wilmore Street in Much Wenlock in 1861. A grocer named Charles Belcher appears on that street in Lord Forester’s 1842 rent roll. His half-year’s rent was £10 and 14 shillings. Two trade directories still list him there in 1851 and 1859.",
      "A Charles F. Belcher died aged 66 in the Madeley registration district in 1866. Much Wenlock was part of that district. The index alone cannot identify him as the grocer."
    ],
    photos: [
      [
        "Belcher-rent",
        "A likely match for Thomas’s father. The Wenlock rent roll lists Charles Belcher, grocer, on Wilmore Street in 1842. These excerpts show the headings and his row in a modern transcription.",
        "doc"
      ]
    ],
    src: [
      ["Walton St Mary, marriage 358, December 18, 1851","https://www.lan-opc.org.uk/Liverpool/Walton/stmary/marriages_1846-1854.html#358"],
      ["Thomas and Jane, compiled family history","https://attagab.co.uk/fam16352.html"],
      ["Lord Forester’s rent roll, 1842, Wenlock, p. 18","https://broseley.org.uk/miscfiles/1842%20rents.pdf#page=18"],
      ["Bagshaw’s directory, 1851, Wilmore Street","https://parishmouse.co.uk/england/shropshire/much-wenlock-shropshire-family-history/"],
      ["Slater’s directory, 1859, p. 61, grocers","https://www.gutenberg.org/files/60729/60729-h/60729-h.htm#page61"],
      ["Charles F. Belcher, Madeley, 1866, 6a 363","https://www.freebmd.org.uk/cgi/information.pl?r=40731053:8113&d=bmd_1795848739"],
      ["Much Wenlock in the Madeley registration district","https://ukbmd.org.uk/Reg/districts/madeley.html"]
    ],
    next: "Check 4 Wilmore Street in the 1861 census to see how the two girls were related to the head of the household. Look for Thomas in the grocer’s household in 1841 or 1851.",
    leads: [
      {
        conf: "medium",
        chain: ["Charles Frederick Belcher and Charlotte","Thomas Belcher of Liverpool"],
        note: "In 1828 a Liverpool grocer named Charles Frederick Belcher and his wife Charlotte had a daughter baptised Charlotte Ann. Thomas and Jane later named two of their children Charlotte Pye and Charles Frederick. The names and occupation suggest this could be his family, but the baptism is for Charlotte Ann. Thomas’s mother and his father’s middle name still need verification.",
        src: [
          ["Charlotte Ann, Liverpool St Peter, 1828, entry 906","https://www.lan-opc.org.uk/Liverpool/Liverpool-Central/stpeter/baptisms_1828e.html#908"],
          [
            "FreeREG transcription of the same baptism",
            "https://www.freereg.org.uk/search_records/5ef28868f493fd5c9387e876/charlotte-belcher-baptism-lancashire-liverpool-1828-01-10"
          ],
          ["Walton St Mary, marriage 358, December 18, 1851","https://www.lan-opc.org.uk/Liverpool/Walton/stmary/marriages_1846-1854.html#358"],
          ["Charlotte Pye’s baptism, Walton St Mary, 1854","https://www.lan-opc.org.uk/Liverpool/Walton/stmary/baptisms_1851-1858.html#1757"],
          ["Charles Frederick Belcher, West Derby, 1858, 8b 303","https://www.freebmd.org.uk/cgi/information.pl?r=27969065:5915&d=bmd_1795848739"],
          ["Charles F. Belcher, Madeley, 1866, 6a 363","https://www.freebmd.org.uk/cgi/information.pl?r=40731053:8113&d=bmd_1795848739"]
        ]
      }
    ]
  },
  "thomas-belcher": {
    given: "Thomas",
    last: "Belcher",
    role: "First husband",
    partner: 33,
    conf: "high",
    years: "died before 1861",
    parents: ["charles-belcher"],
    story: [
      "Thomas Belcher married Jane Rood by licence on December 18, 1851, at St Mary’s, Walton on the Hill. The register calls Thomas a gentleman from Liverpool. His father Charles was a grocer. Jane’s father William was a mariner. Catherine Parry and George Evans witnessed the wedding.",
      "The family lived in Kirkdale when their daughter Charlotte Pye was baptised in 1854. Two years later they gave Bootle as their home. This time the clerk who recorded the baptism of Matilda Rood called Thomas a mariner. Their son Charles Frederick was born in 1858.",
      "A family history places Jane, by then a widow, and two-year-old Charles Frederick with her father in Liverpool in 1861. Charlotte, six, and Matilda, four, were together in Much Wenlock, Shropshire, on the same street as a grocer named Charles Belcher.",
      "A notice of Jane’s second marriage calls her the widow of Charles. Her first marriage entry and both daughters’ baptisms name Thomas. So does Matilda’s 1875 marriage entry, which lists her father as deceased. The clerk listed Jane Gasgarth as a witness."
    ],
    events: [
      ["1851","Married Jane Rood on December 18 at Walton on the Hill."],
      ["1854","Charlotte Pye was baptised on August 3 at the same church."],
      ["1856","Matilda Rood was born on May 12 and baptised on September 29 at St Peter’s, Liverpool."],
      ["1858","Charles Frederick’s birth was registered in West Derby in the last quarter of the year."],
      ["1861","The family history places Jane, now widowed, at 191 West Derby Road on April 7."]
    ],
    src: [
      ["Walton St Mary, marriage 358, December 18, 1851","https://www.lan-opc.org.uk/Liverpool/Walton/stmary/marriages_1846-1854.html#358"],
      ["Thomas Belcher, West Derby, 1851, vol. 20, p. 1022","https://www.freebmd.org.uk/cgi/information.pl?r=17956349:7162&d=bmd_1795848739"],
      ["Jane Rood, same page","https://www.freebmd.org.uk/cgi/information.pl?r=18020923:5233&d=bmd_1795848739"],
      ["Charlotte Pye’s baptism, Walton St Mary, 1854","https://www.lan-opc.org.uk/Liverpool/Walton/stmary/baptisms_1851-1858.html#1757"],
      ["Matilda Rood’s baptism, Liverpool St Peter, 1856","https://www.lan-opc.org.uk/Liverpool/Liverpool-Central/stpeter/baptisms_1856s.html#611"],
      ["Charles Frederick Belcher, West Derby, 1858, 8b 303","https://www.freebmd.org.uk/cgi/information.pl?r=27969065:5915&d=bmd_1795848739"],
      ["Matilda’s marriage, Liverpool St Paul, 1875","https://www.lan-opc.org.uk/Liverpool/Liverpool-Central/stpaul/marriages_1866-1878.html#376"],
      ["Thomas and Jane, compiled family history","https://attagab.co.uk/fam16352.html"],
      ["Liverpool Mercury, 1869 marriage notices","https://www.old-merseytimes.co.uk/marriages1869.html"],
      ["Slater’s directory, 1859, p. 61, grocers","https://www.gutenberg.org/files/60729/60729-h/60729-h.htm#page61"]
    ],
    next: "A baptism naming both parents would establish Thomas’s mother and birthplace. The parish entry gives no exact age. No death or burial has yet been matched to the mariner."
  },
  "peter-gasgarth": {
    given: "Peter",
    last: "Gasgarth",
    role: "Second husband",
    partner: 33,
    conf: "high",
    story: [
      "Peter came from Westmorland in northern England. A family history gives Reagill as his birthplace and describes him as a flour dealer. The 1841 census index suggests that he was the younger boy in Daniel and Frances Gasgarth’s family.",
      "Peter and Jane married in Birkenhead in 1869. Peter died aged 33 in 1873. Jane’s son William was born three years later, registered as Blackler and raised as Gasgarth. This branch follows the family that gave William his surname."
    ],
    src: [
      ["Liverpool Mercury marriage notices, 1869","http://www.old-merseytimes.co.uk/marriages1869.html"],
      ["Jane Rood’s family history","https://www.attagab.co.uk/tng/getperson.php?personID=I366795601&tree=Tony"],
      ["1841 census index, Westmorland","https://www.ancestry.com/search/collections/8978/?name=_Gasgarth&name_x=_1"],
      ["William’s Morland baptism, compiled account","https://www.wikitree.com/wiki/Gasgarth-7"],
      ["Civil registration index","https://www.freebmd.org.uk/"]
    ],
    years: "1840–1873",
    parents: ["daniel-gasgarth","frances-gasgarth"],
    next: "The West Ward birth entry for Peter in the June quarter of 1840 should identify his parents. Check it against the 1841 household."
  },
  "hannah-overman": {
    given: "Hannah",
    last: "Overman",
    role: "Second wife",
    partner: 80,
    conf: "medium",
    story: ["Hannah was 23 when the census taker reached the Overman home near Charlestown, Indiana, in September 1850. Five children were living there. A family history dates her wedding to August 15 that year and gives her birth surname as Harris."],
    next: "Check the Clark County marriage entry for the spelling of her name before tracing the Harris family.",
    photos: [["A40-1850","Samuel and Hannah Overman in the 1850 census","strip"]],
    src: [["1850 census","https://archive.org/details/7thcensus0138unit/page/n243"]]
  },
  "eunice-coker": {
    given: "Eunice",
    last: "Coker",
    role: "Second wife",
    partner: 82,
    conf: "medium",
    story: ["In 1880 Eunice was 43 and lived with Isaac in Vienna Township, Indiana. Two daughters of Isaac’s taught school and music. His stepson and stepdaughter lived there too. The handwriting makes Eunice’s given name uncertain."],
    next: "The stepson’s surname appears to be Love. Check the children together in 1870 before assigning a surname to Eunice.",
    photos: [["A82-1880","Isaac and his wife on the first two lines of the 1880 census extract","strip"]],
    src: [["1880 census","https://archive.org/details/10thcensus0309unit/page/n688"]]
  },
  "joseph-deadwyler": {
    given: "Joseph",
    last: "Deadwyler",
    role: "First husband",
    partner: 113,
    conf: "medium",
    story: ["The family tree on FamilySearch names Joseph as Martha’s husband before she married Alexander Houston in 1829."],
    src: [["Martha Webb on FamilySearch","https://ancestors.familysearch.org/en/27DS-H7W/martha-patsy-webb-1805-1852"]]
  },
  "elizabeth-applegate": {
    given: "Elizabeth",
    last: "Rose",
    role: "Second wife",
    partner: 170,
    conf: "medium",
    story: [
      "In 1850 Elizabeth lived with Thomas and four children in Scott County, Indiana. The Applegate Project identifies her as Elizabeth Rose, daughter of Francis Rose and Mary Hale, and dates her marriage to November 28, 1840.",
      "The census gives her age as 30. The family history gives a birth year of 1818, about two years earlier than that age suggests. The proposed parents come from that family history."
    ],
    src: [
      ["1850 census transcription, household 166","https://us-census.org/pub/usgenweb/census/in/scott/1850/pg0142a.txt"],
      ["Applegate Project, family 497","https://applegate-project.org/core/pafg22.htm"]
    ],
    full: "Elizabeth Rose Applegate",
    parents: ["francis-rose","mary-hale"],
    next: "Check the 1840 Scott County marriage register and look for Elizabeth in the Rose estate records."
  },
  "comfort-grace": {
    given: "Comfort Maddox",
    last: "Grace",
    role: "Wife",
    partner: 230,
    conf: "medium",
    story: [
      "Comfort grew up in Hancock County, Georgia. A family history reports that her father Thomas named her in his 1806 will. In 1816 she married John Simms. They later settled in Coweta County.",
      "John’s daughter Penelope was born before the wedding. The records here leave the identity of Penelope’s mother open."
    ],
    src: [
      ["John Simms on WikiTree","https://www.wikitree.com/wiki/Simms-725"],
      ["Comfort Grace, biography and probate references","https://www.wikitree.com/wiki/Grace-987"],
      ["Maddox and Grace records","https://www.wikitree.com/wiki/Maddux-672"]
    ],
    years: "1798–1880",
    parents: ["thomas-grace","sarah-grace"]
  }
};

if (typeof module !== 'undefined') module.exports = { ancestors: PEOPLE, relatives: RELATIVES };

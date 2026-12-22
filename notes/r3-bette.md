# Round 3: A-9 Bette L. (later Buckley) — birth surname and first husband

Started 2026-12-21. Target: A-9, paternal great-grandmother, possibly living. Only public record indexes; no addresses, phones, emails or extra private details. Findings appended as made.

## 1. Archive.org — Reclaim The Records copies of Florida marriage/divorce indexes

Queried the advancedsearch API (https://archive.org/advancedsearch.php?q=...&output=json) on 2026-12-21:

- `title:("Florida" AND (marriage OR marriages OR divorce OR divorces)) AND mediatype:texts` → 36 hits, all how-to books, blank Florida vital-record forms, or 19th/early-20th-century county marriage transcriptions. No statewide marriage or divorce index.
- `"Florida" AND "Marriage Index" AND mediatype:texts` → 0. `"Florida Divorce Index"` → 0. `identifier:(*FL_Marriage* OR *FL_Divorce* ...)` → 0.
- `creator:"Reclaim The Records"` → 2225 items. Its divorce indexes are Idaho, Wisconsin, Wyoming only; its marriage indexes seen are New Jersey, New York (state and NYC), Wyoming. A Florida restriction on that creator returned no Florida vital indexes.
- Known-positive control: the same API returns the New Jersey indexes (e.g. `NJ_Marriage_Index_Brides_1970_A-G`; `NJ_Marriage_Index_Grooms_1971_A-L`), so the query works and the absence is real.

**Outcome: ABSENT** — Archive.org holds no Reclaim The Records (or other) copy of the Florida Marriage Index or Florida Divorce Index. Nothing to search for Gasgarth or Buckley there.

## 2. Broward County Clerk — public case search

- Site reachable (HTTP 200): https://www.browardclerk.org/ and the anonymous public case search at https://www.browardclerk.org/Web2/CaseSearchECA/Index/?AccessLevel=ANONYMOUS (2026-12-21).
- The search page has a Party Name form (Last/First/Middle, court type, date range) posting to `/Web2/CaseSearchECA/PersonSearchResults`, but every one of its four search forms (person, business, case number, citation) renders a Cloudflare Turnstile widget (`<div class="cf-turnstile" data-sitekey="...">`) plus a reCAPTCHA field placeholder. It is not a no-CAPTCHA source.
- Per the rules I did not submit the form or attempt to solve/bypass the challenge. (The site's separate "Official Records" link also points to myfloridacounty.com, a state portal, not a free Broward Clerk search.)

**Outcome: COULD NOT MEASURE** — Broward Clerk case index (which would hold any Gasgarth divorce case) is behind a CAPTCHA. No search performed; no negative inference.

## 3. Charlotte County Clerk — records for a Buckley marriage about 1971

Checked the Clerk's own systems (https://www.charlotteclerk.com/, 2026-12-21):

- **Court case search** https://courts.charlotteclerk.com/Benchmark/Home.aspx/Search (HTTP 200) has an All Name / Case Number party search form, but the page embeds a Google reCAPTCHA ("I'm not a robot") widget in `#WebCaptcha` immediately above the Search button (`https://www.google.com/recaptcha/api.js`, `g-recaptcha`). Not a no-CAPTCHA source; not submitted.
- **Official Records search** https://recording.charlotteclerk.com/ (HTTP 200) is a grantor/grantee, book/page, document-type index of recorded instruments (deeds, liens, etc.), not a marriage-licence index. Its name search script (`/js/self/searchName.js`) calls `grecaptcha.execute(... action: 'search/name')` with an invisible reCAPTCHA and a hidden `#siteKey`. It also requires an email confirmation code for full document access. Not used.
- **Marriage services** https://marriage.charlotteclerk.com/ is only an online application/appointment system for new licences; no historical lookup; nothing submitted.

**Outcome: COULD NOT MEASURE** — Charlotte County's case index is CAPTCHA-gated and its official-records index is both reCAPTCHA-gated and not a marriage index. No search performed; no negative inference about any Charlotte County marriage.

## 4. Social Security Death Index — Bette Buckley / Bette Gasgarth

Free mirrors: sortedbyname.com returns HTTP 403 with a Cloudflare "Just a moment..." challenge; ssdmf.info redirects there (same 403). Stopped on those.

Ancestry's public SSDI search page (U.S., Social Security Death Index, 1935–2014, collection 3693) is readable logged out at HTTP 200 with curl; no sign-in was needed. Search URL: https://www.ancestry.com/search/collections/3693/?name=Bette_Buckley (also tried with `name=Bette_L._Buckley`, same results).

- **FOUND: Bette L. Buckley, born 23 Aug 1920, died 25 Mar 2010, last residence Punta Gorda, Charlotte, Florida.** Record id 87048635, https://www.ancestry.com/search/collections/3693/records/87048635
  - Same full name (first, middle initial, surname) and same city of residence as the Bette L. Buckley named in William H. Buckley Jr.'s 2006 obituary. High confidence this is A-9, and she is therefore **deceased (2010)**, not living.
  - Gives birth date 23 Aug 1920 (age 85 in 2006). No birthplace, parents or prior surname in the SSDI entry.
- Other Bettes/Bettys in the same result list were checked and are different people by name/initial/residence/date: Bette D. Buckley 1928–2004 Lakeland FL (the Doersam memorial already rejected in round 2); Bette Buckley 1923–2002 Seattle; Bette J. Buckley 1925–2008 Stirling NJ; Bette H. Buckley 1928–2009 Clermont FL; Bette A. Buckley 1933–2010 Abington MA; plus various Bettys. None is a match on "Bette L." + Punta Gorda other than the hit above. Rejected as A-9.
- `name=Bette_Gasgarth` → 0 hits in the SSDI. The search is fuzzy for surnames (a bare `Gasgarth` query returned 1.46M loosely similar names with no Gasgarth in the first 20), so this is a weak negative for a death recorded under Gasgarth; it does not mean she never bore the name.

**Outcome: FOUND** birth date, death date and 2010 residence for A-9. Birth surname and first husband still NOT found from this source.

## 5. 1950 U.S. Census — 1950census.archives.gov name search

Uses the NARA/National Archives OCR name index via `https://1950census.archives.gov/api/search?state=<ST>&name=<Name>&page=<n>` (JSON, HTTP 200). The search is fuzzy with no exact-name mode.

- `name=Bette Gasgarth`: first page totals were NY 2004, MA 698, OH 1084, MI 965, PA 1368. Top hits were unrelated names; no Gasgarth household and no Bette/Betty Gasgarth appeared.
- To be thorough I then ran `name=Gasgarth` and read **every** result sheet returned for each of the five states: NY 159 sheets (all 7 pages), MA 91 (4 pages), OH 87 (4 pages), MI 74 (3 pages), PA 143 (6 pages) — 554 sheets, 25 names each. I filtered every OCR name for Gasgarth-like strings (gasg*, garth, gargarth, gasgarth, gasgard, gazgarth, gaswirth, gashart, gasfar*, gaspar*, etc.).
  - No OCR token read as "Gasgarth" or a plausible spelling of it. The only non-Margaret hits were other surnames: Gaswirth (NY), Gashart Raymond C. (Cayuga NY; also Dale E. Gashart, St. Joseph MI; Earnsh Gashart, Westmoreland PA), Gasfargh Joseph P. (Hampden MA), Gasgah (Cincinnati OH), Gaspareth Bruno (Chester PA), Gasparih Gus (Pittsburgh PA), plus misc. Hagarth/Jagarth/Magarth. The overwhelming majority of returned sheets matched OCR garblings of "Margaret"/"Margarth", not Gasgarth.
  - No sheet returned carried a Bette/Betty/Bettie with a Gasgarth-like surname. The scattered "Bette/ Betty" hits on returned sheets (e.g. Detroit Wayne ED 85-2465; Westchester NY ED 60-21; Kalamazoo MI ED 89-35) were against Margaret-garbled tokens and have no link to A-9.
- Control check: the API answered each query with ranked results and OCR synonyms for a known surname shape, so the mechanism works; it simply cannot resolve cursive "Gasgarth" in 1950.

**Outcome: COULD NOT MEASURE** — no exact Gasgarth household was found in the OCR results for NY, MA, OH, MI, PA. This is not proof of absence from the 1950 census; handwriting OCR likely misread the surname. No family members or birth surname derived from this source.

## 6. Florida marriage and divorce indexes — found through Ancestry's public (logged-out) search

After finding Bette's death date I tried the Florida state indexes directly on Ancestry's public search pages, which render logged out over plain HTTP 200 (no sign-in, no CAPTCHA encountered). These are the same Florida indexes the brief pointed to; they were not on Archive.org. Exact-surname search uses `name=_Gasgarth&name_x=_1`.

### 6a. Florida, U.S., Divorce Index, 1927–2001 (collection 8837)

URL: https://www.ancestry.com/search/collections/8837/?name=_Gasgarth&name_x=_1

**FOUND, 2 index entries (one for each party) for the same divorce:**
- Betty Gasgarth (wife) / Donald Gasgarth (husband) — divorce Aug 1958, Broward County. Record id 1460656. https://www.ancestry.com/search/collections/8837/records/1460656
- Donald Gasgarth (husband) / Betty Gasgarth (wife) — divorce Aug 1958, Broward County. Record id 594782. https://www.ancestry.com/search/collections/8837/records/594782
- These are the only two Gasgarth entries in the whole divorce index (exact search hitCount 2; an unanchored search returned fuzzy noise, the anchored one is clean).

### 6b. Florida, U.S., Marriage Indexes, 1822–1875 and 1927–2001 (collection 8784)

URL: https://www.ancestry.com/search/collections/8784/?name=_Gasgarth&name_x=_1

**FOUND, all 7 Gasgarth entries (hitCount 7):**
- **Bette L Gasgarth married William H Buckley on 29 May 1971, Broward County.** Record id 6210048. https://www.ancestry.com/search/collections/8784/records/6210048
  - Independent confirmation that A-9 is the Bette L. Buckley of the 2006 obituary: same names, and 29 May 1971 to Dec 2006 rounds to the obituary's "35 years". It also proves her surname between her first marriage and 1971 was Gasgarth (the name the obituary's sons bear).
- Donald John Gasgarth married Kathleen Eleanor Cronin, 14 Aug 1976, Broward. Record id 7885735. (Probably her son Don Jr.; not needed for A-9.)
- Donald Berton Gasgarth married Valarie Richelle Datz, 9 Oct 1999, Palm Beach. Record id 5597762. (Relation not established; do not attach.)
- Tamara Rene Gasgarth (as bride and in related entries) 3 Jan 1987 and 31 Dec 1994, Broward; the 1994 entry also appears under Tamara Rene Garrett marrying Thomas Allen Bolton. Berle Marie Gasgarth, 31 Aug 1975, Broward. (Relation not established; likely younger family members.)
- No Florida marriage entry for a Donald Gasgarth to a Betty/Bette before 1958 appears, so the first marriage was probably solemnised outside Florida (or is not indexed under Gasgarth).

### 6c. Working conclusion on the first husband

- **First husband: Donald Gasgarth; the marriage ended by divorce in Broward County, Florida, in August 1958** (index explicitly names both spouses).
- Confidence that this is A-9's first husband: **medium-high**. The divorce entry says "Betty", not "Bette L.", and no single record yet read names "Bette L. Gasgarth" together with "Donald Gasgarth". The links are: unique Gasgarth surname in Broward; Bette L Gasgarth is the only adult Gasgarth woman of that era in the indexes; she marries as Gasgarth in Broward in 1971; her known son Don was at Broward's junior college 1962–63; and a Donald John Gasgarth marries in Broward in 1976. A record naming both Betty and Donald with a birth date/middle initial for Betty, or the divorce file itself, would raise this to high.
- **Birth surname: still NOT found.** Neither index gives the bride's maiden name for the 1958-era divorce, and her first marriage is not in the Florida index.

## 7. Follow-ups on the first husband, and attempts at the birth surname

### 7a. SSDI for Donald Gasgarth (identity of the first husband)

Ancestry SSDI public search, `name=Donald_Gasgarth` (https://www.ancestry.com/search/collections/3693/?name=Donald_Gasgarth):

- **FOUND: Donald Gasgarth, born 3 Mar 1917, died 15 Apr 1994, last residence Boston, Suffolk, Massachusetts.** Record id 21567070, https://www.ancestry.com/search/collections/3693/records/21567070. Exact-name search returned hitCount 1 for this name; `Betty_Gasgarth` returned 0; `Donald_John_Gasgarth` was parsed by the fuzzy engine as surname "John" and returned unrelated people.
- This is the same man as the Donald John Gasgarth (1917–1994, Boston) already noted in `notes/r2-gasgarth_name.md` and on Find a Grave. It fits the divorce record's "Donald Gasgarth" and is the only Donald Gasgarth death in the SSDI. **Confidence that A-9's first husband was Donald (John) Gasgarth, born 3 Mar 1917, died 15 Apr 1994: medium.** The divorce index itself gives only "Donald Gasgarth", no middle name, age or birth date, so the equation rests on the unique name plus the Broward/Toronto trail in the r2 note; no single record read here names this 1917 man together with Betty/Bette.
- `notes/r2-gasgarth_name.md` (round 2, one-name study) already has Toronto directories 1940–51 showing Donald Gasgarth and 1953–54 showing Betty Gasgarth at his Jarvis St apartment, and a possible identity with Donald John b. 1917 Boston. My Florida records add: Betty/Bette Gasgarth was in Broward County by the 1958 divorce and married there in 1971. The first marriage was therefore probably solemnised in Ontario about 1940–45, not in Florida or Massachusetts.

### 7b. Massachusetts marriage index (weak negative)

- Ancestry "Massachusetts, U.S., Marriage Index, 1901–1955 and 1966–1970" (collection 2966), exact surname `name=_Gasgarth&name_x=_1`: **hitCount 0**. https://www.ancestry.com/search/collections/2966/?name=_Gasgarth&name_x=_1
- I did not run a known-positive query on this collection, and a Boston wedding under a variant spelling is not excluded. Treat as no exact-spelling hit, not as proof; it is consistent with an Ontario marriage.

### 7c. Web searches for her own obituary / maiden name

- Searches for a 2010 obituary of Bette L. Buckley of Punta Gorda (and variants such as "Betty Gasgarth", "Bette Louise Buckley") returned only unrelated Bette/Betty Buckleys, the 2006 William Buckley obituary, and a MyHeritage public index page repeating the SSDI dates (1920–2010). No 2010 obituary naming children, parents or a maiden name was located. Outcome: could not measure / nothing found.
- Direct Ancestry record-detail pages (`/search/collections/8784/records/6210048`, `/8837/records/1460656`) redirect to an offers/subscription URL and returned HTTP 403 Access denied. Stopped; the index-row data used above came from the public search result pages, which is all that is needed.

## Result

- **A-9 is deceased.** Bette L. (Gasgarth) Buckley: born 23 Aug 1920; died 25 Mar 2010; last residence Punta Gorda, Charlotte, Florida. SSDI + Florida marriage index; confidence high. She is no longer a living-person privacy concern, but no address, phone, email or SSN is recorded here.
- **First husband FOUND (medium-high):** Donald Gasgarth. Divorced August 1958, Broward County, Florida (Florida Divorce Index 1927–2001, both party entries). She was "Bette L Gasgarth" when she married William H Buckley on 29 May 1971 in Broward (Florida Marriage Indexes), which is the marriage the 2006 obituary describes as 35 years. Probable identity of the first husband: Donald (John) Gasgarth, 3 Mar 1917 – 15 Apr 1994, Boston (SSDI); medium confidence.
- **Birth surname: NOT FOUND.** No source read names her parents or her name before Gasgarth. No parent is proposed for A-9.
- Rejected: the other SSDI Bette/Betty Buckleys (see section 4); Bette D. (Doersam) Buckley already rejected in r2. The divorce record's "Betty" is treated as a spelling of Bette L., not as a separate person.

## Records that would answer the birth surname

1. **Ontario marriage registration for Donald Gasgarth and Betty/Bette, about 1940–45 (probably Toronto/York County).** It should give her full birth name, age, birthplace and parents. Not online free (Ontario marriages after 1939 are restricted; FamilySearch/Ancestry signed in).
2. **Broward County, Florida divorce file, August 1958, Betty Gasgarth v. Donald Gasgarth** (certificate/volume/file number from the index image or Clerk). The file may state her maiden name and birthplace; Broward Clerk online search is CAPTCHA-gated.
3. **Broward County marriage licence application, 29 May 1971, Bette L Gasgarth and William H Buckley** (index record 6210048 names both). Florida applications usually ask birthplace and parents' names; the full record is at the Broward Clerk, not in the free index.
4. **Ontario birth registrations of her sons Don Jr. (about 1942–43) and Gary (about 1944–47)** — these name the mother's maiden name. Restricted records; available to the family.
5. **Bette's 2010 Florida death certificate or Social Security application** (family/legal access), which should name parents and maiden name.
6. 1950 census household of Donald and Betty Gasgarth in Toronto (Canada; US census does not cover it). Canadian 1951 census is not publicly searchable by name yet.


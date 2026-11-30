# LSR Wix Site — Full Audit (read-only, 30 Nov 2026)

Audited via the logged-in Wix session (owner) in Chrome, plus public-site fetches.
**No changes were made to the Wix site.**

Artifacts in this folder:
- `pages/*.txt` / `pages/*.json` — extracted text + structure of all 19 public pages
- `raw/pages/*.html` — raw HTML of every page
- `raw/viewer-model.json`, `raw/pagesMap.json` — site structure from the Wix viewer model
- `raw/contacts-page1.txt` — full dashboard contact list (28 site members + other contacts)
- `reader/*.txt` — extracted text from The Reader's site (parent body)
- `shots/` — editor screenshots
- `raw/media-inventory.json` — all 19 original image files used on the site

---

## 1. Site structure

**Domain:** leicestershiresharedreading.org (Wix, site id `f0c2376b-…`, revision 850)

**Visible navigation** (green bar, 7 top-level items, 2 of which are dropdowns):

| Nav item | Page(s) |
|---|---|
| HOME | home |
| CONTACT | contact |
| WHAT WE DO ▾ | what-is-leicestershire-shared-readi · what-happens-in-shared-reading · who-are-the-groups-for · what-are-the-benefits-of-shared-rea · group-report |
| GET INVOLVED ▾ | copy-of-admin-volunteer-role-description (Steering Group role) · available-roles · volunteer-role-description (Reader Leader role) · apply-for-training |
| OUR GROUPS | our-groups |
| ABOUT US | about-us |
| File Share | file-share (Wix File Share app) |

A header button **“Volunteers’ area”** opens the Wix Members-area login (sign-up/log-in).

### All 19 site pages (from the Wix router `pagesMap`)

| Slug | Title | Notes |
|---|---|---|
| `home` | HOME | Landing page |
| `what-is-leicestershire-shared-readi` | What is Leicestershire Shared Reading? | ⚠ slug is truncated by Wix |
| `what-we-do` | WHAT WE DO | ⚠ **Duplicate** of `what-is-leicestershire-shared-readi` (identical content); the dropdown links to the `what-is-…` page, so `what-we-do` is effectively an orphan/alias |
| `what-happens-in-shared-reading` | What happens in shared reading | |
| `what-are-the-benefits-of-shared-rea` | What are the benefits of shared reading? | ⚠ truncated slug |
| `who-are-the-groups-for` | Who are the groups for? | |
| `our-groups` | OUR GROUPS | 9 groups + map |
| `group-report` | group report | Sample report extract (lowercase title) |
| `how-to-get-involved` | GET INVOLVED | ⚠ **Not in the nav** — the nav links to the role-description pages instead; this page is only reachable via internal links |
| `apply-for-training` | How to apply to be a Reader Leader | 5-step process |
| `available-roles` | Available Roles | Fundraising Leader vacancy + Reader Leader recruitment (Glenfield/Loughborough) |
| `volunteer-role-description` | Reader Leader volunteer role description | Long role description |
| `copy-of-admin-volunteer-role-description` | Steering Group role description | ⚠ awful slug (a Wix “copy of”); long role description incl. history + The Reader research stats |
| `general-5` | Chairperson volunteer role description | ⚠ auto-named slug; **hidden from nav**; near-duplicate of the Steering Group page |
| `the-fine-print` | The fine print | App-iframe page, essentially empty in public view |
| `about-us` | ABOUT US | Aims + governance |
| `contact` | CONTACT | Wix contact form (old-forms app) + phones |
| `file-share` | File Share | Wix File Share app page |
| `members` | Members | Members-area landing (empty shell in public view) |

### Members area (Wix Members app, behind login)
Pages in the members router (from the site config):
- `my-account` (My Account), `notifications`, `followers`, `files`, `profile-1` (standard Wix member pages)
- **Content pages:** “What's new?” · “Resources and inspiration” · “Useful stuff for you” · “Publicity materials” · “Suggested Texts” · “Coronavirus guidelines” · “The fine print” · “Copyright”
- (content of these 8 pages not yet extracted — requires a member login; see §7)

---

## 2. Per-page content (public pages)

### HOME
- Hero: teal band, LSR logo + big orange “Leicestershire Shared Reading” title, tagline “Looking for a book club or a reading group? Find out about shared reading!”
- **LATEST NEWS** (yellow band, manual text block — not a blog):
  - “Lsr reaches the finals in the 2026 VAL awards! see below for more.”
  - “We are looking for new reader leaders in glenfield and Loughborough - more details below.”
- “What is Leicestershire Shared Reading?” intro (voluntary org, set up 2016, partnership with LCC library service, weekly Zoom or in-person, drop-in)
- Zoom groups block: **Mon 10.30am–12 · Wed 7–8pm (poetry focus, shorter) · Thu 2.30–4pm** — “open to anyone who has n internet connection” (typo)
- Link to video “Ruth, one of our Reader Leaders, with her group”
- VAL awards paragraph (October 2026, Winstanley House, final four of ~3,800 grassroots orgs / ~2,400 charities)
- Photo: “Some of the Glenfield Library group members”
- **VIDEO CORNER**: Volunteers' Week 2025 Nicky interview (LCC-filmed, embedded) + link to Zoom group video
- “Volunteer with us!” recruitment block, **specifically seeking Reader Leaders in Glenfield and Loughborough**
- Quote from **Helena, Reader Leader**
- “What do we read?” — authors listed: Katherine Mansfield, Jane Gardam, V S Pritchett, Samantha Harvey (*Orbital*), Bonnie Garmus (*Lessons in Chemistry*), Shelley, Blake, Yeats, Carol Ann Duffy, Wendell Berry, Norman Nicholson
- Group-report teaser with link to the sample
- “What people say” — 5 member quotes
- “Want to join us?” CTA

### WHAT WE DO section (5 pages)
1. **What is LSR?** — org description (Sept 2016, LCC partnership, National Lottery funding, Read to Lead training supplied by The Reader, supporters incl. Blaby DC + LCC). CTA button to www.thereader.org.uk
2. **WHAT WE DO** — duplicate of above
3. **What happens in a shared reading group** — weekly story+poem, read aloud by leader or willing members, pauses to reflect, novel option for some groups, quality literature (Dickens/Wordsworth/Austen → Heaney/Bowen → Atwood/Duffy)
4. **Who are the groups for?** — everyone; especially elderly/lonely/isolated; disabilities & mental health welcome; quote from a Reader Leader (jigsaw puzzle metaphor)
5. **What are the benefits of shared reading?** — The Reader survey stats: **93% felt better after a session, 91% confidence/communication improved**; Jane Davis (Director & Founder) quote (“like a meditation… or a retreat”); 9 member one-liners
6. **group report** — the sample extract (“To Speak” Denise Levertov, “Commission” Tim Winton, “Arrival” R.S. Thomas; initials changed)

### OUR GROUPS — the 9 groups (with details as on the site)
| Group | Where | When |
|---|---|---|
| **Market Harborough** (NEW) | Market Harborough library | Tue 2.00–3.30pm (from Tue 3 March 2026) |
| **Thursday Zoom** | Zoom | Thu 2.30–4.00pm (link on request) |
| **Ashby** | North Street, LE65 1HU | Mon 10.30am–noon |
| **Coalville** | High Street, LE67 3EA | Tue 1.00–2.30pm |
| **Glenfield** | Sandown Court, LE3 8BT | Fri 10.15–11.45am |
| **Hinckley** | Lancaster Road, LE10 0AT | Tue 10.30am–noon |
| **Wednesday Zoom** | Zoom (video or phone) | Wed 7.00–8.00pm, poetry-focused taster |
| **Monday Zoom** (originally Melton) | Zoom | Mon 10.30am–noon, open to all |
| **Wigston** | Bull Head Street, LE18 1PA | Wed 10.30am–noon |

Plus “Map of groups” block and The Reader link for groups outside the county.
⚠ Note: the Monday Zoom group text still says “whether or not they live in Melton” — legacy naming.

### GET INVOLVED section
- **Reader Leader role description** (long): model developed by The Reader; up to 1 session a fortnight; 1.5h sessions; Read to Lead training; support from team + “The Reader’s membership website”; covering for colleagues
- **Steering Group role description** (long): includes the org history (2014 LCC×The Reader pilot → 2016 LSR founded; nine groups, ~60 attendees/week), purpose incl. “work in partnership … with The Reader”, and The Reader research stats (95% mood, 97% look forward, 93% “conversations that matter”, 90% connect deeply)
- **Chairperson role** (`general-5`, hidden): near-duplicate of the steering group page with chairperson duties
- **Available Roles**: Steering Group mostly filled; **vacancy: Fundraising Leader** (3 bullets); Reader Leader recruitment for **Loughborough and Glenfield**
- **How to apply**: 5 steps — online application form → admin volunteer arranges discussion + shadowing → informal interview → Read-to-Lead course form → **online Read to Lead course, six half-day sessions**
- **HOW TO GET INVOLVED** (`how-to-get-involved`, off-nav): general volunteer recruitment + “Do you find it hard to pick a good book?” member-facing copy + steering group invite + 3 cards (Reader Leader / Come to a group / Behind the scenes)

### ABOUT US
- 3 aims (engage older/isolated people; volunteer network for support/development; partnership with LCC library services **and The Reader** — “described in Memoranda of Understanding, reviewed and renewed annually”)
- “unincorporated voluntary association, with a formal constitution, governed by a committee”

### CONTACT
- Wix contact form (old-forms app, “Contact”, created Aug 2020 — **no submissions table configured; submissions go by email only**, nothing archived in Wix)
- “Call Nicky on 07415 125409 or Ruth on 07940 817214”
- Footer email: leicssharedreading@gmail.com (site-wide)

### FILE SHARE / MEMBERS / THE FINE PRINT
- App-based pages; public view is empty/shell (content gated behind login, see §4/§7)

---

## 3. Design observations (why a redesign is justified)

From the editor screenshot (`shots/editor-1.png`) and public CSS:
- Palette: **teal/turquoise header, orange display type, yellow news band, olive-green nav, cream/peach content bands** — nothing to do with The Reader's plum/teal/amber identity, and the orange-on-yellow text fails contrast
- Layout: single-column stack of flat colour bands; basic Wix template look
- Nav: 7 top items + 2 dropdowns + a separate “Volunteers' area” button; several pages buried or off-nav
- Fonts: Wix default stack (no distinctive typeface)
- The site is otherwise **content-rich but visually 2015-era**; the new design (The Reader palette, Rubik, cards) is a clear upgrade

---

## 4. Members & volunteer infrastructure (the hidden half of the site)

### Wix Members area
- **28 site members**, 1 pending approval (as of 30 Nov 2026)
- “Volunteers” label: **17 contacts**
- Notable site members (Volunteers label): the org account “Leics SharedReading / LSR” (since Oct 2019), **Helena Abbey**, **Glenys Willars**, **Ruth Pointer**, **Kathryn Wheeler**
- The rest of the contact list = form responders / email subscribers (no member status)
- The 8 content pages (What's new? / Resources and inspiration / Useful stuff for you / Publicity materials / Suggested Texts / Coronavirus guidelines / The fine print / Copyright) are the volunteer resource hub — **content not yet extracted** (needs member login, §7)

### Wix File Share app (the `/file-share` page) — the document library
| Item | Contents | Last updated |
|---|---|---|
| **poetry** | 470 items | Sep 2021 |
| **stories** | 115 items | Sep 2021 |
| **book excerpts** | 165 items | Sep 2021 |
| **Life Lines & other packaged texts** | 76 items | Feb 2021 |
| **Group photos (inc Wigston professional set May 22)** | 126 items | Nov 2024 |
| **Market Harborough Group 2026** | 15 items | Jun 2026 |
| **AGMs** | 10 items | Sep 2021 |
| **committee minutes** | 10 items | Feb 2021 |
| **group reports** | 11 items | Feb 2021 |
| **Group data files, updated monthly** | 1 item | May 2021 |
| **Admin Archive** | 3 items | Aug 2023 |
| **Expenses** | 3 items | Dec 2022 |
| **Finance Archive** | 3 items | Aug 2025 |
| **Resources & Inspiration** | 1 item | Jun 2023 |
| **Induction Pack for Volunteers V3 May 2026.pdf** | 334 KB | Sep 2026 |
| **LCC 2026 Volunteer Handbook.pdf** | 2.19 MB | Sep 2026 |
| **Master list of texts Oct 2026.xlsx** | 633 KB | Nov 2026 |

Takeaways:
- This is **the** volunteer library: ~826 texts (poetry/stories/excerpts), photos, reports, governance docs, onboarding PDFs
- Text folders are old (2021) but there's a fresh “Master list of texts Oct 2026.xlsx” — the master list, not the folders, is the live source
- **This library must be migrated** (into Google Drive per the consolidation plan) when leaving Wix — it's not just the Dropbox/Drive data
- Governance files (AGMs, minutes, expenses, finance) are mixed in with volunteer content — a good moment to split “governance” from “volunteer resources”

### Contact form
- Old Wix “Contact” form (since Aug 2020), still live (last updated today), **no submissions stored in Wix** — email-only
- The Google Form for session reports (`docs.google.com/forms/…LSR Group reports`) is separate and used by Reader Leaders

---

## 5. The Reader (parent body) — what the LSR site says & what their site offers

### Relationship as described on the LSR site
- Shared Reading was **pioneered by The Reader** (Liverpool charity & social enterprise)
- **2014**: joint pilot between Leicestershire Libraries and The Reader; **2016**: funding ended → LSR founded to keep groups going
- LSR **follows the shared reading model developed by The Reader**
- Reader Leaders all take **Read to Lead training supplied by The Reader**; ongoing support from “The Reader's membership website”
- LSR aims to “work in partnership … with The Reader” (MoUs reviewed annually)
- Stats quoted on LSR pages (all sourced from The Reader): 93% felt better / 91% confidence (benefits page); 95% mood / 97% look forward / 93% “conversations that matter” / 90% connect deeply (steering group page)
- Quote from **Jane Davis, Director and Founder, The Reader**
- LSR's one live link to The Reader: `https://www.thereader.org.uk/` (on the “Our groups” page: “To find information about reading groups outside of Leicestershire, please refer to The Reader website”)

### LSR on The Reader's site
- **Find a Group** directory (`thereader.org.uk/get-involved/find-a-group/`), East Midlands region (9 groups) lists:
  - Leicestershire Shared Reading – Coalville / Glenfield / Hinckley / Wigston Library
  - “Leicestershire Shared Reading Ashby Library Monday 10.30”
  - “Leicestershire Shared Reading ESOL Group Loughborough Library”
  - (non-LSR neighbours: Boston, Blaby, Market Harborough)
- ⚠ **Stale**: 6 entries vs LSR's 9 groups; no Zoom groups; the Market Harborough entry in that directory is attributed to a separate “Shared Reading Group - Market Harborough Library” — needs reconciling with The Reader

### The Reader's site (for the redesign's “parent” context)
- **Shared Reading** hub page: “Free, and for everyone.”; model description; sectors (communities, health & social care, children & young people, criminal justice, workplace, international); 2024/25 Impact Report PDF; FAQs
- **Get Involved**: Find a Group · **Become a Volunteer** (500+ volunteers, 19,500+ people reached, 92% would recommend; “if you're based in a funded area your training may be fully funded”; volunteer application form) · **Partner With Us** (commission us / corporate packages) · Donations
- **Visit**: Calderstones Park, Liverpool — home of shared reading, Storybarn, open-air cinema, membership, hire a space
- **Volunteers' Area = `readers.thereader.org.uk` — “The Reader Community Hub”** (login-walled; this is the “membership website” referenced in LSR's role descriptions)
- **What's Happening / News**: mostly Calderstones events; `shared-reading/something-more/` is the news hub; reader stories at `shared-reading/reader-stories/`
- **Shop**: `shop.thereader.org.uk`

### Design language (already in the new mock)
- Rubik typeface; palette extracted from their theme CSS: plum `#87336C`, teal `#027D9C`, raspberry `#CF2C63`, amber `#E5920C`, green `#357543`, fox orange `#DC6412`

---

## 6. Media inventory

19 unique original files across the whole site (see `raw/media-inventory.json`). The only image used sitewide is the **LSR logo** (`a1a926_3328…~mv2_d_1596_1347_s_2.jpg`, 1596×1347 original). Page-specific photos: home hero + Glenfield group photo + video thumbnails + get-involved/who-are photos (a1a926_47…, a1a926_d8…, a1a926_f5…, a1a926_8028…, a1a926_804f…jpeg, a1a926_f2f7….png, etc.). All downloadable at full resolution from `static.wixstatic.com/media/<id>` (original = no `/v1/` transform suffix).
Bigger photo archive (126 group photos incl. the Wigston professional set) lives in the File Share app, not on the site.

---

## 7. Members-area content (extracted via member login, 30 Nov 2026)

The members area is a Wix "community"-style area (members can follow each other — barely used: a handful of followers). Its 8 content pages live at `/account/new-page*` (all `noIndex`). Extracted texts are in `members/*.txt`.

| Page | Content | Status |
|---|---|---|
| **Suggested Texts** | How to find texts in File Share (filed by author); **Sara's pairings**: Kiran Desai *Inheritance of Loss* × Elizabeth Jennings *A Company of Friends*; Carol Shields *Mrs Turner Cuts the Grass* × D.H. Lawrence *Beautiful Old Age*; William Saroyan *Summer of the Beautiful White Horse* × Betjeman/Allan D Evans; Dodie Smith *I Capture the Castle* × Naomi Shihab Nye *So Much Happiness*. **Nicky's selections**: Tim Gautreaux *Easy Pickings* × Maya Angelou (*Still I Rise*, *Phenomenal Woman*, *Old Folks Laugh*); *Welding with Children* × Larkin *Born Yesterday*; *Waiting for the Evening News* × Brecht *Everything Changes*; Joanne Harris *Tea with the Birds* × Kipling/Zephaniah/Angelou; Bill Brown *The Star Ducks* × Craig Raine *A Martian Sends a Postcard Home* | Live, contributor-based |
| **Resources & inspiration** | File-Share upload news (2021, thanks to Char March); monthly collated **group reports** as inspiration (pre-2021 reports in Dropbox); **master list of texts** usage (Excel search, updated monthly); **15 useful websites** (Poetry Foundation, Narrative Magazine, Library of America, Poetry by Heart, Poemhunter, Poets.org, Fairlight Books, Poems for the Wall, UK Short Story Award, Vestoj, Lifesaving Poems, Classic Short Stories, The Short Story, Short Story Guide, Wenlock Books blog); **LifeLines** — The Reader's weekly packaged texts (LSR subscribes; files need editing before group use) | Live, mostly evergreen |
| **What's new?** | Spring-2021 news: file uploads, gathering on 9 April, 7 groups on WhyPay/Zoom (7–8 attendance), committee minutes Jan 14 2021, June Lim & Eleanor Davidson stepping down | ⚠ **Abandoned since 2021** — this was the members-area "blog"; replace with the new Markdown news or drop |
| **Publicity materials** | Introductory leaflet (project background; for funders), "all groups" flier (times/places at a glance), custom posters/fliers on request (documents linked) | Live, 2 linked docs |
| **Copyright** | Copyright licence (renewed annually, covers photocopying for members) + The Reader's photocopying guidelines (2 linked docs) | Live, 2 linked docs |
| **The fine print** | Constitutional docs: LSR constitution, committee minutes, **MoUs with The Reader and LCC** (reviewed/updated yearly), volunteer agreements (LSR+LCC), LCC insurance/policies, "OWL" library contact, LCC Guide to Safeguarding Vulnerable Adults, privacy statement | Live, ~7 linked docs |
| **Useful stuff for you** | **Data**: master list (Excel, per-group tabs) + attendance-figures workbook (updated monthly, links refreshed); **forms**: GDPR-compliant member contact form, photo-consent form; **expenses**: library-leadership expenses (mileage/parking/fares) claimed via Libraries Service, LSR-event expenses (Read to Lead, refresher training, gatherings) claimed by email with receipts, BACS, **45p per mile** (both LCC and LSR); **who's who**: volunteer→group mapping | Live, operational core |
| **Coronavirus guidelines** | The Reader's "Keep Reading, Stay Connected" doc | ⚠ **Obsolete** (pandemic-era) |

**Implication:** the volunteer area's real value = (a) the File-Share library, (b) the two data workbooks + monthly report circulation, (c) ~15 linked documents (constitution, MoUs, licence, leaflets, forms, guidelines), (d) editorial content (suggested pairings, websites list, expenses policy). That maps cleanly onto: Google Drive for (a)+(c), Markdown pages for (b)+(d) in the future volunteer area.

---

## 8. Redesign implications (mapping audit → new site)

| Wix reality | New site action |
|---|---|
| 19 pages, several duplicates/off-nav (`what-we-do` dup, `general-5` hidden, `how-to-get-involved` orphaned) | New IA already collapses these: one "What happens" page (merge the 5 WHAT WE DO sub-pages), one "Get involved" page (merge 4 role pages), groups, volunteer area, contact |
| Manual “LATEST NEWS” text block on every page | ✅ Markdown news (done in `src/news/`) |
| Groups as text cards with times/addresses | ✅ groups.html (verify all 9 incl. new Market Harborough + 3 Zoom groups) |
| Contact form = email-only, unarchived | Replace with Netlify Forms / Formspree (archived) — or keep the Google Form |
| Volunteers' area = Wix Members app (8 resource pages) + File Share app (~1,100 files) | Phase-2 volunteer area (login) backed by **Google Drive** library; migrate File Share folders now: texts → Drive with the master xlsx, photos → Drive, governance → separate shared folder |
| The Reader directory lists 6 stale LSR entries | Ask The Reader to update (or link from our groups page); consider listing all 9 incl. Zoom + ESOL Loughborough |
| Recurring content facts to preserve: 2016 founding, ~60 attendees/week, Read to Lead (6 half-days), The Reader stats, MoUs with LCC, unincorporated association | Keep in About/What-happens copy (most already in the mock) |
| The Reader branding alignment | ✅ done (Rubik + plum/teal/amber palette) |
| Photos | Full-res originals available from wixstatic (19 site images) + 126-file group photo archive in File Share |

### Data-quality issues to fix during migration
1. `what-we-do` is a duplicate page (merge/delete)
2. `general-5` (Chairperson role) hidden — decide if it belongs in Available Roles
3. Monday Zoom still references “Melton”
4. Truncated slugs (`…readi`, `…rea`) — irrelevant after migration (clean URLs on the new site)
5. “n internet connection” typo on home
6. The Reader's group directory out of date
7. Contact form submissions not archived
8. “Coronavirus guidelines” member page is very likely obsolete (review with the group)

// Article content for /blog. Rendered by components/ArticleBody.tsx.
// Keep facts verifiable: no invented fees, dates, rankings or statistics.

export type Inline = string | { text: string; href: string };
export type Rich = string | Inline[];

export type Block =
  | { p: Rich }
  | { h3: string }
  | { ul: Rich[] }
  | { ol: Rich[] }
  | { table: { caption: string; head: string[]; rows: string[][] } }
  | { faq: { q: string; a: string }[] };

export type Section = { id?: string; heading: string; blocks: Block[] };

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  image: string;
  imageAlt: string;
  published: string;
  updated: string;
  legacyPath: string;
  intro: string;
  body: Section[];
};

const PUBLISHED = "2026-03-09";
const UPDATED = "2026-11-30";

// One CBSE school entry. Details come from the schools' public information (sister directory data).
function school(name: string, details: string, about: string, website: string): Block[] {
  return [
    { h3: name },
    { p: details },
    { p: [`${about} `, { text: `Visit the ${name} website`, href: website }, "."] },
  ];
}

export const articles: Article[] = [
  {
    slug: "best-cbse-schools-in-sikar",
    title: "Best CBSE Schools in Sikar",
    seoTitle: "Best CBSE Schools in Sikar: Guide",
    description:
      "A practical guide to CBSE schools in Sikar: how to check CBSE affiliation, what to compare on facilities and academics, and a starting list of schools.",
    summary:
      "How to evaluate CBSE-affiliated schools in Sikar, how to verify affiliation, and a starting list of CBSE schools with their areas, classes and official websites.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80",
    imageAlt: "A teacher at the front of a classroom with students seated around group tables",
    published: PUBLISHED,
    updated: UPDATED,
    legacyPath: "/blog1.html",
    intro:
      "Choosing a CBSE school is one of the bigger decisions a family in Sikar makes. This guide looks at CBSE-affiliated schools in Sikar district in a practical way: how to confirm a school's affiliation, how to judge its facilities, academics and extracurricular offerings, and a starting list of CBSE schools you can research further. The aim is simple: to help parents make an informed decision about their child's education, based on facts they have checked for themselves.",
    body: [
      {
        heading: "What CBSE affiliation means for your child",
        blocks: [
          {
            p: "CBSE is the Central Board of Secondary Education, a national school board. Affiliated schools follow the CBSE scheme of studies, and students in Classes 10 and 12 sit the CBSE board examinations. Many CBSE schools use NCERT textbooks for core subjects, which keeps the syllabus broadly similar from one school to the next.",
          },
          {
            p: "In Sikar, families usually compare CBSE schools with schools affiliated to the Rajasthan board (RBSE). Neither board is automatically better. The right choice depends on your child's learning style, the language they are most comfortable in, your plans for the senior classes, and whether your family may move to another state. Some schools in Sikar run both CBSE and RBSE programmes on the same campus, so always confirm which board your child's class will follow.",
          },
        ],
      },
      {
        id: "verify-affiliation",
        heading: "Always verify CBSE affiliation first",
        blocks: [
          {
            p: "Before you look at buildings or brochures, confirm that the school is affiliated with CBSE, and up to which class. It takes a few minutes.",
          },
          {
            ol: [
              [
                "Open the official CBSE affiliation directory, ",
                { text: "CBSE SARAS (saras.cbse.gov.in)", href: "https://saras.cbse.gov.in/" },
                ".",
              ],
              "Search for the school by name, or browse by state (Rajasthan) and district (Sikar).",
              "Note the affiliation number and the level of affiliation. Affiliation can be up to the secondary level (Class 10) or the senior secondary level (Class 12).",
              "Check that the name and address match the campus you are visiting, as each campus has its own affiliation.",
              "Ask the school for its affiliation number and its mandatory public disclosure, which CBSE-affiliated schools are expected to publish on their websites.",
            ],
          },
          {
            p: "If a school says it follows a \"CBSE pattern\" but cannot give an affiliation number, ask for clarification before you pay anything.",
          },
        ],
      },
      {
        id: "how-to-evaluate",
        heading: "How to evaluate a CBSE school in Sikar",
        blocks: [
          { h3: "Academics and teaching" },
          {
            ul: [
              "Ask about class size and how many sections each class has.",
              "Find out how progress is shared with parents: report cards, parent-teacher meetings, an app or a diary.",
              "Ask how the school supports a child who falls behind, and how it stretches a child who is ahead.",
              "For the senior classes, check which streams and subject combinations are actually offered, not just advertised.",
            ],
          },
          { h3: "Facilities that matter day to day" },
          {
            ul: [
              "Science laboratories and a computer lab that students actually use, not only show to visitors.",
              "Clean toilets, safe drinking water and a first-aid room.",
              "Playgrounds, sports facilities and shade for outdoor activities in the hot months.",
              "If you need it, transport: routes, pick-up times, supervision on the bus and how parents are informed of delays.",
            ],
          },
          { h3: "Extracurricular activities and sport" },
          {
            p: "Music, art, debate, clubs and sport help children build confidence and friendships. Ask which activities are part of the regular timetable and which are optional or charged separately.",
          },
          { h3: "Safety, wellbeing and boarding" },
          {
            p: "Ask about entry controls, supervision during breaks and whether there is a counsellor. For a hostel, ask about separate accommodation for boys and girls, wardens, meals and medical support.",
          },
          {
            p: [
              "For a fuller checklist on health and wellbeing, read our guide to ",
              { text: "student health in Sikar schools", href: "/blog/student-health-in-sikar-schools" },
              ".",
            ],
          },
          { h3: "Fees and the real annual cost" },
          {
            p: "We do not publish fees here because they change every session. Ask each school for its written fee schedule and compare the annual total: tuition, admission charges, transport, books, uniforms, activities and any hostel charges.",
          },
        ],
      },
      {
        id: "cbse-schools-list",
        heading: "A starting list of CBSE schools in Sikar",
        blocks: [
          {
            p: "The schools below are CBSE schools in Sikar listed alphabetically, in no particular order of quality. This is a starting list for your own research, not a ranking, and it is not a complete list of every CBSE school in the district. Details are summarised from publicly available information, including the schools' official websites, and may have changed. Confirm the affiliation of each school on CBSE SARAS, and confirm classes, facilities and fees directly with the school.",
          },
          ...school(
            "Bhartiya Public School",
            "Area: Sanwali Circle, Jaipur-Bikaner Bypass · Classes: Playgroup to XII · Board: CBSE",
            "A co-educational day and boarding school with smart classrooms, laboratories, a library, sport, arts, transport and separate boarding for boys and girls.",
            "https://bpssikar.org/",
          ),
          ...school(
            "Bhartiya Sainik School",
            "Area: Sanwali Circle, Jaipur-Bikaner Bypass · Classes: VI to XII · Board: CBSE, Sainik School programme",
            "A residential Sainik School programme linked with Bhartiya Public School, with a structured routine and sport.",
            "https://sainik.bpssikar.org/",
          ),
          ...school(
            "Daffodils World School",
            "Area: Jeevan Nagar, Sanwali Road · Classes: Pre-primary to XII · Board: CBSE",
            "Established in 2008, with a focus on academics and all-round development.",
            "https://daffodilsworldschool.com/",
          ),
          ...school(
            "Euro International School",
            "Area: Chandpura · Classes: Playgroup to XII · Board: CBSE",
            "A day school offering skill clubs, AI and coding, laboratories, a digital library and a sports complex.",
            "https://eurointernationalschool.in/",
          ),
          ...school(
            "Matrix High School, City Campus",
            "Area: Piprali Road · Classes: Middle school to XII · Board: CBSE",
            "A day campus focused on structured learning and academic mentoring.",
            "https://matrixhighschool.org/",
          ),
          ...school(
            "Matrix High School, Residential Campus",
            "Area: Piplya Nagar, Malkera, Jaipur-Bikaner Bypass · Classes: Playgroup to XII · Board: CBSE",
            "A co-educational, English-medium residential campus with separate hostels for girls and boys, laboratories and outdoor sport.",
            "https://matrixhighschool.org/",
          ),
          ...school(
            "Navjeevan CBSE School",
            "Area: Vrindavan City, Jaipur-Jhunjhunu Bypass · Classes: Pre-primary to XII · Board: CBSE",
            "A co-educational day-boarding school with laboratories, sport and activities.",
            "https://navjeevanacademy.com/",
          ),
          ...school(
            "Prince Academy of Higher Education",
            "Area: Palwas Road, Jaipur-Bikaner Bypass · Classes: Nursery to XII · Board: CBSE",
            "Part of the Prince Education Hub, with a large campus, technology-supported learning and hostels.",
            "https://princecbse.com/",
          ),
          ...school(
            "Prince Sainik School",
            "Area: Palwas Road · Classes: VI to XII · Board: CBSE, Sainik School programme",
            "A residential Sainik School setting combining academics with physical training and a structured routine.",
            "https://princesainikschool.com/",
          ),
          ...school(
            "Swami Keshwanand School",
            "Area: NH-52, Bhadhadar · Classes: Nursery to XII · Board: CBSE and RBSE programmes",
            "Offers smart classrooms, a sports academy and boarding with supervised study.",
            "https://keshwanandschool.com/",
          ),
          ...school(
            "Tagore International School",
            "Area: Kudli, Bhadwasi Road · Classes: Pre-primary to XII · Board: CBSE and RBSE programmes",
            "A co-educational day and boarding school with smart classrooms, laboratories, a library and sport.",
            "https://tagoreedu.in/",
          ),
          ...school(
            "Vidya Bharati Public School",
            "Area: Todi Nagar · Classes: Primary to XII · Board: CBSE",
            "A day and boarding school listing digital classrooms, a school clinic, CCTV and transport.",
            "http://vps.ac.in/",
          ),
        ],
      },
      {
        heading: "Next steps: shortlist, visit, verify",
        blocks: [
          {
            ol: [
              "Write down the three things that matter most for your child, such as commute time, teaching support, subject choices or boarding.",
              "Pick three to five schools from your research and check each one on CBSE SARAS.",
              "Visit on a normal school day, use the same checklist everywhere, and ask for the current fees and admission process in writing.",
              "Talk to parents whose children already study there, and ask your child how the visit felt.",
            ],
          },
          {
            p: [
              "When you are ready to apply, our ",
              { text: "Sikar school admissions FAQ", href: "/blog/sikar-school-admissions-faq" },
              " explains the usual process, the documents to keep ready and how RTE seats work.",
            ],
          },
        ],
      },
      {
        id: "faq",
        heading: "Frequently asked questions",
        blocks: [
          {
            faq: [
              {
                q: "Which is the best CBSE school in Sikar?",
                a: "There is no single best school for every child. The best choice is properly affiliated, fits your child's needs, is a manageable commute and has a total cost you can plan for.",
              },
              {
                q: "How do I check whether a school in Sikar is CBSE affiliated?",
                a: "Search for the school on the official CBSE SARAS directory at saras.cbse.gov.in, note its affiliation number and level, and make sure the address matches the campus your child will attend.",
              },
              {
                q: "Is CBSE better than RBSE?",
                a: "Not automatically. Compare teaching quality, language of instruction and your child's comfort rather than the board alone.",
              },
              {
                q: "Do CBSE schools in Sikar offer hostels?",
                a: "Several schools on the list above describe boarding or residential options. Hostel availability, supervision and charges change, so confirm them directly with the school and visit the hostel if you can.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "sikar-school-admissions-faq",
    title: "Sikar School Admissions FAQ",
    seoTitle: "Sikar School Admissions FAQ and RTE",
    description:
      "Sikar school admission questions answered: the step-by-step process, documents required, age for Class 1, RTE 25% seats and fee questions to ask.",
    summary:
      "The school admission process in Sikar explained step by step, with a document checklist, age guidance, how RTE seats in private schools work, and fee questions to ask.",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80",
    imageAlt: "Parents and students talking together around a table",
    published: PUBLISHED,
    updated: UPDATED,
    legacyPath: "/blog2.html",
    intro:
      "This FAQ answers the questions parents in Sikar ask most often about school admissions. It covers how the admission process usually works, the documents to keep ready, how age and eligibility are decided, how free RTE seats in private schools work, and how to plan around admission dates so the whole experience goes smoothly. Every school sets its own rules, so treat this as a guide and confirm the details with the school you are applying to.",
    body: [
      {
        id: "process",
        heading: "How does school admission work in Sikar?",
        blocks: [
          {
            p: "Most private schools in Sikar follow a similar sequence, although the names of the steps and the timing vary. Government schools usually have a simpler process; ask the school office directly.",
          },
          {
            ol: [
              "Research and shortlist. Decide what matters most for your child and shortlist a few schools.",
              "Enquiry. Visit or call the admissions office. Ask for the prospectus, the seats available in your child's class, the admission steps and the current fee schedule.",
              "Registration or application form. Fill in the form online or at the school. Many schools charge a registration fee; ask whether it is refundable.",
              "Assessment or interaction. Young children usually have an informal interaction. For higher classes, many schools hold a written entrance test. Ask what is covered and how results are shared.",
              "Document verification. The school checks original documents against the copies you submitted.",
              "Offer and fee deposit. If a seat is offered, pay the admission and first instalment of fees within the deadline and always collect a receipt.",
              "Joining. Collect the book list, uniform details, timetable and transport information before the first day.",
            ],
          },
        ],
      },
      {
        id: "documents",
        heading: "Which documents are required for school admission?",
        blocks: [
          {
            p: "The exact list depends on the school and the class, but these documents are commonly requested:",
          },
          {
            ul: [
              "Birth certificate of the child.",
              "Aadhaar card of the child (and often of the parents).",
              "Recent passport-size photographs of the child, and sometimes of the parents.",
              "Address proof, such as a utility bill, rent agreement or Aadhaar with the current address.",
              "Previous report card or marksheet, for admission above the entry class.",
              "Transfer certificate (TC) from the previous school, when changing schools.",
            ],
          },
          {
            p: "Some schools also ask for a medical or vaccination record, a caste or category certificate where relevant, or an income certificate for fee concessions and RTE applications.",
          },
          { h3: "Tips for keeping documents ready" },
          {
            ul: [
              "Keep originals in one folder and carry two sets of self-attested photocopies.",
              "Make sure your child's name and date of birth are spelled the same way on every document.",
              "Request the transfer certificate from the current school early, as it can take time to issue.",
              "If you are moving from another state or board, ask the new school whether it needs any extra certificate.",
              "Scan everything and keep the files on your phone for online forms.",
            ],
          },
        ],
      },
      {
        id: "age",
        heading: "What is the right age for nursery and Class 1?",
        blocks: [
          {
            p: "The National Education Policy (NEP) 2020 describes a foundational stage that includes three years of pre-school from age 3, followed by Classes 1 and 2. In line with this, the recommended age for entry into Class 1 is 6 years.",
          },
          {
            p: "However, the minimum age for nursery, LKG, UKG and Class 1, and the date on which age is calculated, can differ between schools and boards and can change from year to year. Always confirm the age rule for the session you are applying for with the school, and with the relevant board or education department if you are unsure.",
          },
        ],
      },
      {
        id: "rte",
        heading: "How do RTE free seats in private schools work?",
        blocks: [
          {
            p: "Under Section 12(1)(c) of the Right of Children to Free and Compulsory Education Act, 2009 (the RTE Act), private unaided schools must reserve at least 25% of seats in their entry-level class for children from disadvantaged groups and weaker sections. Children admitted on these seats receive free education up to the end of elementary education, and the government reimburses the school.",
          },
          {
            ul: [
              "In Rajasthan, applications for RTE seats in private schools are made online through the Rajasthan government's official RTE portal.",
              "The portal sets out who is eligible, the documents needed (such as income or category certificates), how seats are allotted and the timetable for the current year.",
              "Dates change every year. Check the official portal and announcements from the state Education Department for current dates rather than relying on social media posts.",
              "Apply only through the official portal. Be careful of agents who ask for money to guarantee an RTE seat.",
            ],
          },
          {
            p: "If you think your family may qualify, prepare the documents early, because certificates from government offices can take time to issue.",
          },
        ],
      },
      {
        id: "fees",
        heading: "What should I ask about fees before I pay?",
        blocks: [
          {
            p: "Fee structures vary widely between schools in Sikar. Before you pay any amount, ask for the fee schedule for the current session in writing and check what each line covers.",
          },
          {
            ul: [
              "Registration or application fee, and whether it is refundable.",
              "One-time admission charges.",
              "Tuition fees, and whether they are paid monthly, quarterly or annually.",
              "Refundable security or caution deposits, and how they are returned.",
              "Transport charges by route or distance.",
              "Books, notebooks, uniforms and shoes.",
              "Activity, sports, computer, laboratory or examination charges.",
              "Hostel and mess charges, if your child will board.",
              "The refund policy if your child leaves mid-session.",
            ],
          },
          {
            p: "Add these items together to get the real annual cost, and compare schools on that total. Always pay through official channels and keep every receipt.",
          },
        ],
      },
      {
        id: "dates",
        heading: "When do admissions open in Sikar?",
        blocks: [
          {
            p: "There is no single admission date for all schools. Each school sets its own registration window, and popular classes can fill early. Rather than waiting for an announcement, contact your shortlisted schools well before the session you are aiming for and ask:",
          },
          {
            ul: [
              "When does registration open and close for my child's class?",
              "When will the assessment or interaction take place?",
              "When are results shared, and how long do we have to pay the fees?",
              "Is there a waiting list if seats are full?",
            ],
          },
          {
            p: "Note the dates in your phone calendar and keep your contact number and email address up to date on the application form, because schools usually send updates by phone or message.",
          },
        ],
      },
      {
        id: "faq",
        heading: "More frequently asked questions",
        blocks: [
          {
            faq: [
              {
                q: "Is there an entrance test for nursery admission?",
                a: "For very young children, schools usually hold an informal interaction rather than a written test. Ask the school what to expect so you can prepare your child calmly.",
              },
              {
                q: "Can my child get admission in the middle of the session?",
                a: "Some schools accept mid-session admissions if seats are available, especially for families who have moved to Sikar. Contact the school directly and keep the transfer certificate and latest report card ready.",
              },
              {
                q: "What if one of my child's documents is missing?",
                a: "Tell the school at the enquiry stage. Many schools will explain which alternative documents they accept or give time to submit a missing certificate, but confirm this before you pay any fees.",
              },
              {
                q: "Can I apply to more than one school?",
                a: "Yes. Many parents apply to two or three schools. Keep track of each school's deadlines and registration fees so you do not lose a seat or pay twice unnecessarily.",
              },
              {
                q: "Where can I find a list of CBSE schools in Sikar?",
                a: "Our guide to the best CBSE schools in Sikar includes a starting list of CBSE schools with their areas, classes and official websites, plus a checklist for comparing them.",
              },
            ],
          },
          {
            p: [
              "Next, read our ",
              { text: "guide to CBSE schools in Sikar", href: "/blog/best-cbse-schools-in-sikar" },
              " to build your shortlist.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "student-health-in-sikar-schools",
    title: "Student Health in Sikar Schools",
    seoTitle: "Student Health in Sikar Schools",
    description:
      "What health and wellness facilities to look for in Sikar schools: first aid, health check-ups, clean water, meals, sport, counselling and hostel care.",
    summary:
      "A parent's guide to health and wellness in Sikar schools: the facilities to ask about, questions for your school visit, and simple ways to support your child at home.",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1200&q=80",
    imageAlt: "Smiling students sitting together in a bright classroom",
    published: PUBLISHED,
    updated: UPDATED,
    legacyPath: "/blog3.html",
    intro:
      "This guide explores the health and wellness side of school life in Sikar. It covers the nutrition initiatives, physical fitness, mental health support and medical facilities worth asking about, the questions to raise on a school visit, and practical ways parents can help children stay healthy and thrive. It is general guidance for parents, not medical advice; for any health concern, speak to a qualified doctor.",
    body: [
      {
        heading: "Why health belongs on your school checklist",
        blocks: [
          {
            p: "Children spend a large part of their day at school. A child who is well rested, well fed, active and emotionally secure is better able to concentrate, make friends and enjoy learning. When parents compare schools, results and buildings often get the most attention, but the everyday basics of water, toilets, meals, play and care matter just as much.",
          },
          {
            p: "The good news is that most of these basics are easy to check on a visit, as long as you know what to look for.",
          },
        ],
      },
      {
        id: "facilities",
        heading: "Health and wellness facilities to ask about",
        blocks: [
          { h3: "First aid and a sick room" },
          {
            p: "Every school should have a stocked first-aid kit, staff who know basic first aid, and a quiet place where an unwell child can rest until a parent arrives. Ask who handles medical emergencies, which hospital or clinic the school uses, and how quickly parents are contacted.",
          },
          { h3: "Regular health check-ups" },
          {
            p: "Ask whether the school organises periodic health check-ups, such as height and weight, eyesight and dental checks, and whether the results are shared with parents. Find out how the school records allergies, long-term conditions and medicines your child may need during the day.",
          },
          { h3: "Clean drinking water and sanitation" },
          {
            ul: [
              "Safe, filtered drinking water that children can reach easily throughout the day.",
              "Clean, separate toilets for girls and boys, with water and soap for handwashing.",
              "Regular cleaning, and enough toilets for the number of students.",
              "Support for older girls, such as access to sanitary products and a private space.",
            ],
          },
          { h3: "Nutrition, meals and the canteen" },
          {
            p: "In government and government-aided schools, eligible students receive a cooked mid-day meal under the PM POSHAN scheme (earlier known as the Mid-Day Meal scheme). In private schools, children usually bring a tiffin or buy food from a canteen. Ask what the canteen sells, whether sugary drinks and fried snacks are limited, how food is stored and served hygienically, and whether there is enough time to eat lunch calmly.",
          },
          { h3: "Physical activity and sport" },
          {
            p: "Regular physical activity supports health, mood and concentration. Ask how many games or physical education periods each class has, whether there is a safe playground, and who supervises sport. Because summers in Rajasthan can be very hot, also ask how the school adjusts outdoor activities in the heat and makes sure children drink enough water.",
          },
          { h3: "Mental health and counselling" },
          {
            p: "Exam pressure, friendship problems and bullying affect many children. Ask whether the school has a trained counsellor or a teacher responsible for student wellbeing, how bullying is handled, and how teachers flag a child who seems withdrawn or anxious. A school that talks openly about these issues is usually better prepared to handle them.",
          },
          { h3: "Health care in hostels" },
          {
            p: "If your child will board, health care becomes even more important. Ask about wardens and night supervision, access to a nurse or doctor, the sick bay, how medicines are stored and given, the daily meal menu, and exactly how and when parents are informed if a child falls ill.",
          },
        ],
      },
      {
        heading: "Quick facility checklist",
        blocks: [
          {
            table: {
              caption: "What to check on your school visit",
              head: ["Facility", "What good looks like", "How to check"],
              rows: [
                ["First aid", "Stocked kit, trained staff, a rest area", "Ask to see the sick room"],
                ["Drinking water", "Filtered water within easy reach", "Look at the water points"],
                ["Toilets", "Clean, separate, with soap and water", "Visit the toilets during the tour"],
                ["Food", "Hygienic, balanced options and enough eating time", "See the canteen or meal area"],
                ["Sport", "Regular PE periods and a safe playground", "Check the timetable"],
                ["Wellbeing", "A counsellor or named wellbeing teacher", "Ask who students can talk to"],
              ],
            },
          },
        ],
      },
      {
        id: "questions",
        heading: "Questions to ask on a school visit",
        blocks: [
          {
            ol: [
              "What happens if my child feels unwell or is injured at school?",
              "Do you hold health check-ups, and are the results shared with parents?",
              "How do you record and manage allergies and medical conditions?",
              "Where does drinking water come from, and how often are the filters serviced?",
              "How often are toilets cleaned during the school day?",
              "What food is available, and how long is the lunch break?",
              "How many sports or PE periods does each class have each week?",
              "Who can my child talk to if they feel stressed, worried or bullied?",
              "For boarders: who looks after a sick child at night, and how am I informed?",
            ],
          },
        ],
      },
      {
        id: "senior-students",
        heading: "Senior students and study pressure",
        blocks: [
          {
            p: "Many senior students in Sikar combine school with coaching for competitive exams and follow long study days. Ambition is healthy, but children still need sleep, meals at regular times, some physical activity and someone to talk to. If your child combines school with coaching, ask both the school and the coaching centre how they support student wellbeing, and keep an eye on signs of exhaustion or stress.",
          },
        ],
      },
      {
        id: "tips",
        heading: "Tips for parents: supporting health at home",
        blocks: [
          {
            ul: [
              "Keep a regular sleep routine, especially before exams.",
              "Make sure your child eats breakfast and carries a filling, home-cooked tiffin and a water bottle.",
              "Encourage outdoor play or a sport your child enjoys, and limit late-night screen time.",
              "Share your child's medical conditions, allergies and emergency contacts with the school, and update them each year.",
              "Keep vaccination and health records in one place.",
              "Talk with your child about their day, their friends and how they feel, and take changes in mood, sleep or appetite seriously.",
              "If you have a concern, speak to the class teacher early and consult a doctor for any health issue.",
            ],
          },
          {
            p: [
              "Health is one part of choosing the right school. Our ",
              { text: "guide to CBSE schools in Sikar", href: "/blog/best-cbse-schools-in-sikar" },
              " and ",
              { text: "school admissions FAQ", href: "/blog/sikar-school-admissions-faq" },
              " cover the rest of the decision.",
            ],
          },
        ],
      },
      {
        id: "faq",
        heading: "Frequently asked questions",
        blocks: [
          {
            faq: [
              {
                q: "Do private schools in Sikar provide mid-day meals?",
                a: "The PM POSHAN scheme covers eligible students in government and government-aided schools. Private schools usually rely on home tiffins or a canteen, so ask each school how food is provided and checked for hygiene.",
              },
              {
                q: "Should a school have a doctor on campus?",
                a: "Not every school has a full-time doctor, but every school should have trained first-aid staff, a sick room and a clear plan for medical emergencies. Boarding schools should be able to explain how students get medical care at any time.",
              },
              {
                q: "How can I tell if my child is stressed at school?",
                a: "Watch for changes in sleep, appetite, mood or interest in school, frequent complaints of headaches or stomach aches, or reluctance to attend. Talk calmly with your child and their teacher, and seek professional help if the signs continue.",
              },
              {
                q: "What health information should I share with the school?",
                a: "Share any allergies, long-term conditions, regular medicines, emergency contacts and your preferred doctor or hospital. Update the school whenever something changes.",
              },
              {
                q: "What should I check in a school hostel?",
                a: "Check the sick bay, access to a nurse or doctor, night supervision, the meal menu, drinking water and toilets, and how parents are informed when a child is unwell.",
              },
            ],
          },
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

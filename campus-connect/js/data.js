/* =========================================================
   Campus Connect – Sample data
   All content below is fictional demonstration data.
   Edit these arrays to change what appears on the website.
   ========================================================= */

const DEFAULT_EVENTS = [
  {
    id: "ev101", title: "Code Sprint 2027: 24-Hour Hackathon", category: "Technology",
    date: "2027-01-16", time: "09:00", endTime: "9:00 AM (next day)", venue: "CS Lab Block, Labs 1–4",
    organizer: "Tech & Coding Society", societyId: "soc-tech", capacity: 80, icon: "💻", featured: true,
    description: "Teams of three to four build a working prototype for a campus problem in 24 hours. Mentors from industry will review progress every six hours, and the top three teams present to a judging panel on the final morning.",
    requirements: ["Team of 3–4 currently enrolled students", "Own laptop and charger", "Basic knowledge of any programming language"],
    contact: "techsociety@campusconnect.demo"
  },
  {
    id: "ev102", title: "Annual Inter-Department Debate Championship", category: "Academic",
    date: "2027-01-22", time: "10:00", endTime: "16:00", venue: "Main Auditorium",
    organizer: "Debating Society", societyId: "soc-debate", capacity: 120, icon: "🎤", featured: true,
    description: "British Parliamentary-style debates between department teams. Motions cover technology, economics and public policy. Spectators are welcome and the final round is open to all students.",
    requirements: ["Teams of two per department", "Registration by team captain", "Spectators register individually"],
    contact: "debate@campusconnect.demo"
  },
  {
    id: "ev103", title: "Spring Career Fair", category: "Career",
    date: "2027-02-03", time: "11:00", endTime: "17:00", venue: "Sports Complex Hall",
    organizer: "Career Services Office", societyId: "soc-entre", capacity: 300, icon: "💼", featured: true,
    description: "Meet recruiters from banking, technology, FMCG and consulting firms. Bring printed CVs, attend the morning CV clinic and sign up for on-the-spot interview slots.",
    requirements: ["Printed CV (5+ copies recommended)", "Business-formal dress", "Student ID card"],
    contact: "careers@campusconnect.demo"
  },
  {
    id: "ev104", title: "Inter-University Cricket Tournament", category: "Sports",
    date: "2027-02-10", time: "08:30", endTime: "18:00", venue: "University Ground",
    organizer: "Sports Society", societyId: "soc-sports", capacity: 150, icon: "🏏", featured: false,
    description: "A three-day T20 tournament with eight university teams. Volunteers are needed for scoring, hospitality and media coverage; spectators register for seating.",
    requirements: ["Players: selected through trials only", "Volunteers: available all three days"],
    contact: "sports@campusconnect.demo"
  },
  {
    id: "ev105", title: "Cultural Night: Colours of Pakistan", category: "Cultural",
    date: "2027-02-19", time: "18:00", endTime: "22:00", venue: "Open-Air Amphitheatre",
    organizer: "Dramatics & Performing Arts Club", societyId: "soc-drama", capacity: 400, icon: "🎭", featured: true,
    description: "Regional food stalls, traditional dress showcase, folk music and a short theatre performance representing the provinces of Pakistan.",
    requirements: ["Open to all students and faculty", "Entry pass issued after registration"],
    contact: "drama@campusconnect.demo"
  },
  {
    id: "ev106", title: "Intro to Python & Data Analysis Workshop", category: "Technology",
    date: "2027-01-09", time: "14:00", endTime: "17:00", venue: "CS Lab 3",
    organizer: "Tech & Coding Society", societyId: "soc-tech", capacity: 35, icon: "🐍", featured: false,
    description: "A hands-on beginner workshop covering Python basics, reading CSV files with pandas and creating simple charts. Starter notebooks are provided.",
    requirements: ["Laptop with Python 3 installed", "No prior programming experience needed"],
    contact: "techsociety@campusconnect.demo"
  },
  {
    id: "ev107", title: "Blood Donation Drive", category: "Community",
    date: "2027-01-28", time: "09:00", endTime: "15:00", venue: "Student Centre Lobby",
    organizer: "Community Service Society", societyId: "soc-community", capacity: 100, icon: "🩸", featured: false,
    description: "Organised with a licensed blood bank. Donors are screened on site by qualified staff; refreshments are provided after donation.",
    requirements: ["Age 18–60 and weight above 50 kg", "Eat a meal before donating", "Bring CNIC or student ID"],
    contact: "community@campusconnect.demo"
  },
  {
    id: "ev108", title: "Photography Walk: Old City Heritage", category: "Cultural",
    date: "2027-03-06", time: "07:30", endTime: "11:30", venue: "Meet at Main Gate (transport provided)",
    organizer: "Photography Club", societyId: "soc-photo", capacity: 30, icon: "📷", featured: false,
    description: "A guided early-morning walk through heritage buildings, followed by a short composition and editing session. Phone cameras are welcome.",
    requirements: ["Any camera or smartphone", "Comfortable walking shoes"],
    contact: "photo@campusconnect.demo"
  },
  {
    id: "ev109", title: "Startup Pitch Competition", category: "Career",
    date: "2027-03-13", time: "13:00", endTime: "17:30", venue: "Seminar Hall B",
    organizer: "Entrepreneurship Club", societyId: "soc-entre", capacity: 60, icon: "🚀", featured: false,
    description: "Student founders pitch for five minutes to a panel of investors and alumni entrepreneurs. Prize money and incubation mentoring for the top two ideas.",
    requirements: ["Team of 1–4 students", "Five-slide pitch deck", "Submit one-page summary at registration"],
    contact: "entrepreneurship@campusconnect.demo"
  },
  {
    id: "ev110", title: "Creative Writing & Poetry Evening", category: "Academic",
    date: "2027-02-25", time: "16:00", endTime: "18:30", venue: "Library Hall",
    organizer: "Literary Society", societyId: "soc-literary", capacity: 50, icon: "✍️", featured: false,
    description: "Open-mic readings in English and Urdu followed by a short-story writing prompt. Selected pieces will be published in the society's spring newsletter.",
    requirements: ["Bring one original piece (max. 3 minutes)", "Listeners welcome"],
    contact: "literary@campusconnect.demo"
  },
  {
    id: "ev111", title: "Futsal League Finals", category: "Sports",
    date: "2026-11-20", time: "16:00", endTime: "20:00", venue: "Indoor Sports Arena",
    organizer: "Sports Society", societyId: "soc-sports", capacity: 200, icon: "⚽", featured: false,
    description: "Finals of the autumn futsal league between the top four department teams.",
    requirements: ["Spectators only"],
    contact: "sports@campusconnect.demo"
  },
  {
    id: "ev112", title: "Freshers' Orientation Fair", category: "Community",
    date: "2026-11-05", time: "10:00", endTime: "15:00", venue: "Central Lawn",
    organizer: "Student Affairs Office", societyId: "soc-community", capacity: 500, icon: "🎉", featured: false,
    description: "Societies set up stalls to introduce themselves to new students. Society sign-ups, campus tours and a welcome address.",
    requirements: ["Open to all"],
    contact: "studentaffairs@campusconnect.demo"
  }
];

const DEFAULT_SOCIETIES = [
  {
    id: "soc-tech", name: "Tech & Coding Society", category: "Technology", icon: "💻", members: 184, founded: 2014,
    short: "Programming, hackathons, workshops and peer coding circles for every skill level.",
    purpose: "To build a community of students who learn programming together and apply it to real problems through projects, competitions and peer teaching.",
    activities: ["Weekly coding circles (Python, Web, C++)", "Annual 24-hour hackathon", "Industry talks and lab visits", "Competitive programming practice"],
    meeting: "Every Tuesday, 3:00–4:30 PM, CS Lab 2",
    criteria: "Open to all departments. Attend two sessions in your first month.",
    contact: "techsociety@campusconnect.demo", president: "Ayesha Siddiqui"
  },
  {
    id: "soc-debate", name: "Debating Society", category: "Literary", icon: "🎤", members: 96, founded: 2009,
    short: "Parliamentary debate training and national-level competitions.",
    purpose: "To develop critical thinking, public speaking and structured argument through regular practice debates and inter-university tournaments.",
    activities: ["Practice debates twice a week", "Annual inter-department championship", "Public-speaking workshops", "National tournament delegations"],
    meeting: "Monday & Thursday, 4:00–5:30 PM, Room 204",
    criteria: "Short speaking trial (3 minutes on a given motion).",
    contact: "debate@campusconnect.demo", president: "Hamza Qureshi"
  },
  {
    id: "soc-sports", name: "Sports Society", category: "Sports", icon: "🏆", members: 260, founded: 2005,
    short: "Cricket, futsal, badminton, table tennis and inter-university tournaments.",
    purpose: "To promote physical fitness and sportsmanship by organising intramural leagues, trials and representation in inter-university events.",
    activities: ["Futsal and cricket leagues", "Badminton and table tennis ladders", "Fitness sessions", "Inter-university tournaments"],
    meeting: "Daily practice slots, Sports Complex (schedule on notice board)",
    criteria: "Open to all. Team selection is through trials.",
    contact: "sports@campusconnect.demo", president: "Bilal Ahmed"
  },
  {
    id: "soc-drama", name: "Dramatics & Performing Arts Club", category: "Arts", icon: "🎭", members: 72, founded: 2011,
    short: "Theatre productions, stage management and the annual Cultural Night.",
    purpose: "To give students a platform for acting, scriptwriting, direction and backstage work through two full productions a year.",
    activities: ["Semester theatre production", "Script-reading sessions", "Stage and lighting workshops", "Cultural Night organisation"],
    meeting: "Wednesday, 3:30–5:30 PM, Auditorium Green Room",
    criteria: "Auditions for acting roles; backstage teams open to all.",
    contact: "drama@campusconnect.demo", president: "Mahnoor Raza"
  },
  {
    id: "soc-photo", name: "Photography Club", category: "Arts", icon: "📷", members: 88, founded: 2016,
    short: "Photo walks, editing workshops and event coverage for campus.",
    purpose: "To teach composition, lighting and editing while documenting campus life and events.",
    activities: ["Monthly photo walks", "Lightroom and mobile-editing workshops", "Event photography team", "End-of-year exhibition"],
    meeting: "Friday, 2:30–4:00 PM, Media Room",
    criteria: "Open to all; any camera, including smartphones.",
    contact: "photo@campusconnect.demo", president: "Usman Tariq"
  },
  {
    id: "soc-literary", name: "Literary Society", category: "Literary", icon: "📚", members: 64, founded: 2008,
    short: "Book circles, creative writing and the bilingual campus newsletter.",
    purpose: "To encourage reading and writing in English and Urdu through discussion circles, open-mic events and student publications.",
    activities: ["Fortnightly book circle", "Poetry and open-mic evenings", "Campus newsletter", "Writing competitions"],
    meeting: "Alternate Thursdays, 3:00–4:30 PM, Library Hall",
    criteria: "Open to all; submit one short piece to join the editorial team.",
    contact: "literary@campusconnect.demo", president: "Fatima Noor"
  },
  {
    id: "soc-entre", name: "Entrepreneurship Club", category: "Business", icon: "🚀", members: 142, founded: 2013,
    short: "Startup pitches, founder talks and business-plan competitions.",
    purpose: "To help students turn ideas into ventures through mentoring, pitch practice and links with the campus incubator.",
    activities: ["Startup pitch competition", "Founder fireside chats", "Business model canvas workshops", "Career fair support"],
    meeting: "Tuesday, 5:00–6:00 PM, Seminar Hall B",
    criteria: "Open to all departments.",
    contact: "entrepreneurship@campusconnect.demo", president: "Zain Malik"
  },
  {
    id: "soc-community", name: "Community Service Society", category: "Community", icon: "🤝", members: 156, founded: 2010,
    short: "Blood drives, tutoring programmes and community welfare projects.",
    purpose: "To organise volunteering that benefits the local community and builds civic responsibility among students.",
    activities: ["Blood donation drives", "Weekend tutoring for school children", "Ration and winter-clothing drives", "Tree plantation"],
    meeting: "Saturday, 10:00–11:30 AM, Student Centre",
    criteria: "Open to all; complete one volunteer activity per semester.",
    contact: "community@campusconnect.demo", president: "Sana Iqbal"
  },
  {
    id: "soc-music", name: "Music Society", category: "Arts", icon: "🎵", members: 58, founded: 2012,
    short: "Vocal and instrumental practice, jam sessions and campus performances.",
    purpose: "To bring together vocalists and instrumentalists for practice, collaboration and performance at campus events.",
    activities: ["Weekly jam sessions", "Vocal training", "Performances at university events"],
    meeting: "Thursday, 4:00–6:00 PM, Music Room",
    criteria: "Short audition for performance team; practice sessions open to all.",
    contact: "music@campusconnect.demo", president: "Ali Hassan"
  },
  {
    id: "soc-ai", name: "AI & Robotics Club", category: "Technology", icon: "🤖", members: 77, founded: 2019,
    short: "Machine learning study groups, Arduino builds and robotics competitions.",
    purpose: "To explore artificial intelligence and robotics through study groups, hardware builds and national competitions.",
    activities: ["ML study group", "Arduino and sensor workshops", "Line-follower robot competition", "Paper-reading sessions"],
    meeting: "Wednesday, 2:00–3:30 PM, Robotics Lab",
    criteria: "Basic programming recommended; beginners welcome.",
    contact: "ai@campusconnect.demo", president: "Hira Khan"
  }
];

const DEFAULT_ANNOUNCEMENTS = [
  { id: "an01", title: "Hackathon registration closes on 10 January", category: "Event", date: "2026-12-10", pinned: true,
    body: "Teams must register before 10 January 2027. Each team needs one captain who completes the registration form for all members.",
    link: { text: "View hackathon details", href: "event-details.html?id=ev101" } },
  { id: "an02", title: "Mid-term examination schedule published", category: "Academic", date: "2026-12-08", pinned: true,
    body: "The spring mid-term schedule is available from the Examinations Office. Clashes must be reported within five working days.",
    link: null },
  { id: "an03", title: "Photography Club recruiting event photographers", category: "Society", date: "2026-12-05", pinned: false,
    body: "Members interested in covering the Cultural Night and Career Fair should apply through the Join a Society form.",
    link: { text: "Apply to Photography Club", href: "join-society.html?society=soc-photo" } },
  { id: "an04", title: "Library extended hours during exams", category: "General", date: "2026-12-03", pinned: false,
    body: "The main library will stay open until 10:00 PM on weekdays from 15 December to 15 January.",
    link: null },
  { id: "an05", title: "Career Fair: CV clinic sign-ups open", category: "Event", date: "2026-11-30", pinned: false,
    body: "Career Services will review CVs in 15-minute slots on the morning of the Career Fair. Slots are limited.",
    link: { text: "Spring Career Fair", href: "event-details.html?id=ev103" } },
  { id: "an06", title: "Debating Society trials this Thursday", category: "Society", date: "2026-11-26", pinned: false,
    body: "New members will speak for three minutes on a motion given on the day. Trials start at 4:00 PM in Room 204.",
    link: { text: "Debating Society profile", href: "society-details.html?id=soc-debate" } },
  { id: "an07", title: "Course withdrawal deadline", category: "Academic", date: "2026-11-20", pinned: false,
    body: "The last date to withdraw from a course without a grade penalty is 4 December 2026.",
    link: null },
  { id: "an08", title: "Campus Wi-Fi maintenance on Sunday", category: "General", date: "2026-11-15", pinned: false,
    body: "Wi-Fi in academic blocks will be unavailable between 8:00 AM and 12:00 PM for scheduled upgrades.",
    link: null }
];

const GALLERY = [
  { src: "images/gallery/hackathon.svg", title: "Code Sprint 2026", category: "Technology", caption: "Teams working through the night at last year's hackathon." },
  { src: "images/gallery/debate.svg", title: "Debate Championship Final", category: "Academic", caption: "Final round of the inter-department championship." },
  { src: "images/gallery/cricket.svg", title: "Cricket Tournament", category: "Sports", caption: "Inter-university T20 tournament at the university ground." },
  { src: "images/gallery/cultural.svg", title: "Cultural Night", category: "Cultural", caption: "Folk performance at the open-air amphitheatre." },
  { src: "images/gallery/photowalk.svg", title: "Heritage Photo Walk", category: "Cultural", caption: "Photography Club members documenting old-city architecture." },
  { src: "images/gallery/blood-drive.svg", title: "Blood Donation Drive", category: "Community", caption: "Over 90 donors registered at the autumn drive." },
  { src: "images/gallery/careerfair.svg", title: "Career Fair", category: "Career", caption: "Students meeting recruiters at the Sports Complex Hall." },
  { src: "images/gallery/robotics.svg", title: "Robotics Showcase", category: "Technology", caption: "Line-follower robots built by the AI & Robotics Club." },
  { src: "images/gallery/futsal.svg", title: "Futsal League Final", category: "Sports", caption: "The autumn league final at the indoor arena." },
  { src: "images/gallery/poetry.svg", title: "Poetry Evening", category: "Academic", caption: "Open-mic readings in English and Urdu at the Library Hall." },
  { src: "images/gallery/tutoring.svg", title: "Weekend Tutoring", category: "Community", caption: "Volunteers tutoring school children on Saturdays." },
  { src: "images/gallery/orientation.svg", title: "Freshers' Orientation", category: "Community", caption: "Society stalls welcoming new students on the central lawn." }
];

const DEMO_STUDENT = {
  name: "Demo Student", studentId: "STD_40000", email: "demo.student@campusconnect.demo",
  program: "BS Computer Science"
};

const play = (id) => ["Google Play", `https://play.google.com/store/apps/details?id=${id}`];
const appStore = (url) => ["App Store", url];

export const stats = [
  ["4 years", "Frontend engineering"],
  ["100K+", "ADA Play Store downloads"],
  ["+50%", "BAZAAR KUWAIT user growth"],
  ["+25%", "Duncan Vroland retention"],
];

export const projects = [
  { name: "ADA Designer Chikan Studio", category: "MOBILE COMMERCE", outcome: "100K+ Play Store downloads",
    text: "Shipped four live releases for a fashion shopping app. Updated cart and checkout, wallet and rewards, and payment flows. Fixed crashes and production bugs between releases.",
    links: [play("com.ada.chikan"), appStore("https://apps.apple.com/in/app/ada-designer-chikan-studio/id1628109359")] },
  { name: "BAZAAR KUWAIT", category: "MOBILE COMMERCE", outcome: "3,000+ downloads · 50% user growth",
    text: "Launched the React Native shopping app, integrated REST APIs, and optimized product listings. The current public listing is named Bazaarcom.",
    links: [play("com.bazaar.kw"), ["Official site", "https://bazaar.com.kw/"]] },
  { name: "Duncan Vroland", category: "FITNESS", outcome: "25% higher retention",
    text: "Built separate workout, cardio, and nutrition tracking modules with React Navigation. The public listing is named DV APEX Performance.",
    links: [play("com.duncan.vroland")] },
  { name: "MedTech Atlas", category: "HEALTH TECH", outcome: "12+ screens and modules",
    text: "Delivered mobile and responsive web screens for PATH’s live health-tech platform. Used React Native on mobile and React.js with Tailwind CSS on web.",
    links: [["Visit website", "https://medtechatlas.info/"]] },
  { name: "Yalla Drive", category: "MOBILITY", outcome: "Background driver tracking",
    text: "Integrated react-native-background-geolocation so riders can find drivers while the app is in the background. Also optimized the booking flow.",
    links: [["Official links", "https://linktr.ee/yalladrive"]] },
  { name: "TrueBuyMart", category: "MOBILE COMMERCE", outcome: "Role-based login · customer and retailer", icon: "/assets/truebuymart.png",
    text: "Built role-based login with separate customer and retailer flows, plus bulk ordering, cart, wishlist, and Razorpay payments. Shortened the checkout flow and reduced load time and API calls.",
    links: [play("com.truebuymart")] },
  { name: "A2Z Trek", category: "SCHOOL TRANSPORT", outcome: "Real-time GPS tracking",
    text: "Built a Flutter app with live vehicle routes and parent–driver communication, helping families follow school pickups and drop-offs.",
    links: [play("com.a2ztrek.app"), appStore("https://apps.apple.com/us/app/a2z-trek/id6477424666")] },
  { name: "BossWell", category: "BUSINESS", outcome: "Deep links and notifications",
    text: "Added WhatsApp deep links and push notifications for real-time user outreach.",
    links: [play("com.bosswell.gas")] },
  { name: "SYDNEY-MH Education app", category: "EDUCATION", outcome: "Attendance and dashboards", icon: "/assets/sydney-mh.png",
    text: "Improved calendar-based attendance tracking and built visual dashboards backed by APIs for educators. The app serves teachers, parents and students of an institute in Sydney, Australia.",
    links: [play("com.sydney.mhussamiyah")] },
  { name: "Siakari", category: "WEB COMMERCE", outcome: "5+ storefront sections",
    text: "Built nearly all of the storefront frontend, including navigation, listings, categories, promotional banners, and collections. Reused layouts across mobile, tablet, and desktop.",
    links: [["Visit website", "https://www.siakari.com/"]] },
];

export const caseStudies = [
  { ...projects[0], image: "/assets/ada-play.png", bg: "bg-[#f2e4d1]", stack: "React Native  ·  Store releases" },
  { ...projects[2], image: "/assets/duncan.png", bg: "bg-[#e5f0e7]", stack: "React Native  ·  React Navigation" },
  { ...projects[6], image: "/assets/a2z.png", bg: "bg-[#e6edf4]", stack: "Flutter  ·  GPS tracking" },
];

export const jobs = [
  { dates: "JUN 2026 – NOV 2026", place: "Remote", company: "Siakari", role: "Frontend Engineer", points: [
    "Built nearly all of the website frontend with HTML5, CSS3, Bootstrap 5, and JavaScript.",
    "Delivered 5+ sections: navigation, product listings, categories, promotions, and collections.",
    "Reused responsive layouts across desktop, tablet, and mobile."] },
  { dates: "SEP 2024 – JUN 2026", place: "Lucknow, Uttar Pradesh", company: "Eighteen Pixels India Pvt. Ltd.", role: "Frontend Engineer · React Native & React.js", points: [
    "Led React Native and React.js frontend work across 8 projects (4 live), partnering with a backend and a frontend developer in Agile sprints.",
    "Integrated REST APIs with Axios interceptors and token-based authentication; managed state with Redux Toolkit and Context API.",
    "Tuned FlatList rendering, used memoization and image caching, and built reusable UI components.",
    "Reviewed code, translated Figma designs into responsive UI, and handled Fastlane releases and app store rejections."] },
  { dates: "JUL 2022 – AUG 2024", place: "Udaipur, Rajasthan", company: "Ooze IT Solution Pvt. Ltd.", role: "Jr. React Native Developer", points: [
    "Built and released React Native and Flutter apps for iOS and Android, using Google Play Console and App Store Connect.",
    "Shipped commerce and fitness features including REST-backed product listings and workout, cardio, and nutrition tracking.",
    "Built deep links, push notifications, educator dashboards, and GPS-based school vehicle tracking."] },
];

export const skills = [
  ["Mobile development", "React Native (CLI & Expo) · React Navigation · Fabric & TurboModules · Android & iOS"],
  ["Web & UI", "React.js · Next.js · TypeScript · JavaScript · Tailwind CSS · Bootstrap 5 · Responsive UI"],
  ["State & integrations", "Redux Toolkit · Context API · REST APIs · Axios · Firebase · Google Maps · Razorpay"],
  ["Build & release", "Git · Fastlane · CI/CD · Android Studio · Xcode · Play Console · App Store Connect"],
];

export const strengths = [
  ["Mobile and web", "React Native for iOS and Android, React.js and Next.js for the web, so one engineer can cover both."],
  ["Ships to stores", "Comfortable with Fastlane, Play Console and App Store Connect, including fixing store rejections."],
  ["Performance minded", "Tunes FlatList rendering, uses memoization and image caching, and trims unnecessary API calls."],
  ["Team ready", "Works in Agile sprints, reviews code and turns Figma designs into responsive screens."],
];

export const education = [
  ["MCA  /  2025", "Master of Computer Applications", "Janardan Rai Nagar Rajasthan Vidyapeeth"],
  ["BCA  /  2023", "Bachelor of Computer Applications", "Mohanlal Sukhadia University (MLSU)"],
  ["LANGUAGES", "English · Fluent", "Hindi · Native"],
];

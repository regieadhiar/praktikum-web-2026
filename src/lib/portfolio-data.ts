export interface CheckpointItem {
  id: string;
  num: string;
  label: string;
  cursor: string;
}

export interface WorkItem {
  id: string;
  initials: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface EducationItem {
  id: string;
  initials: string;
  institution: string;
  degree: string;
  period: string;
}

export type ProjectCategory = "all" | "web" | "data" | "graphics";

export interface ProjectItem {
  id: string;
  title: string;
  category: "web" | "data" | "graphics";
  period: string;
  description: string;
  imageUrl?: string;
  websiteUrl?: string;
  sourceUrl?: string;
}

export const AVATAR_URL = "/images/avatar.png";

export const CHECKPOINTS: CheckpointItem[] = [
  { id: "hero", num: "01", label: "Intro", cursor: "Intro" },
  { id: "about", num: "02", label: "About", cursor: "About" },
  { id: "work", num: "03", label: "Work", cursor: "Work" },
  { id: "education", num: "04", label: "Education", cursor: "Edu" },
  { id: "skills", num: "05", label: "Skills", cursor: "Skills" },
  { id: "projects", num: "06", label: "Projects", cursor: "Work" },
  { id: "contact", num: "07", label: "Contact", cursor: "DM" },
];

export const WORK_EXPERIENCE: WorkItem[] = [
  {
    id: "egyadya-studio",
    initials: "EA",
    company: "EgyAdya Studio",
    role: "Founder & Web Developer",
    period: "2025 - Present",
    description:
      "Independent studio behind egyadya.my.id. I take web apps from database schema to deployment: PHP and MariaDB backends, Tailwind interfaces, and the server work that keeps them online — including RestoMaju, live at resto.egyadya.site.",
  },
  {
    id: "grafkom-team",
    initials: "GK",
    company: "Computer Graphics Team Projects",
    role: "Team Member - C++ / OpenGL",
    period: "Dec 2025 - Feb 2026",
    description:
      "Wrote the base code, buildings and door interaction for an interactive Onsen scene, then built the 2D/3D primitives, parametric fountain curve and camera modes for an eco-city park visualisation.",
  },
  {
    id: "prak-web",
    initials: "PW",
    company: "Web Programming Practicum",
    role: "Student - IFRWP5151",
    period: "Sep 2026 - Present",
    description:
      "Coursework repo tracking the practicum from HTML, CSS and JavaScript fundamentals through PHP and MySQL exercises, with setup notes for VS Code, Node.js, Laragon and Git.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "itg",
    initials: "TI",
    institution: "Institut Teknologi Garut",
    degree: "S1 Teknik Informatika (S.Kom.)",
    period: "2024 - Present",
  },
  {
    id: "smk",
    initials: "TKJ",
    institution: "SMK Negeri 3 Garut",
    degree: "Teknik Jaringan Komputer dan Telekomunikasi (TJKT)",
    period: "2021 - 2024",
  },
];

export const SKILLS: string[] = [
  "PHP",
  "JavaScript",
  "HTML & CSS",
  "Tailwind CSS",
  "MariaDB / MySQL",
  "Python",
  "scikit-learn",
  "C++",
  "OpenGL",
  "Git",
  "Astro",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "restomaju",
    title: "RestoMaju",
    category: "web",
    period: "May 2026 - Jul 2026",
    description:
      "Restaurant ordering system in native PHP and MariaDB with four separate roles: admin dashboards and revenue analytics, waiter order taking, a kitchen queue, and cashier payment.",
    imageUrl: "/images/projects/restomaju-1.png",
    websiteUrl: "https://resto.egyadya.site",
    sourceUrl: "https://github.com/regieadhiar/restomaju",
  },
  {
    id: "foodrescue",
    title: "FoodRescue",
    category: "web",
    period: "Jun 2026 - Jul 2026",
    description:
      "Mobile-first platform for surplus food: merchants post portions before they expire, rescuers find them on an OpenStreetMap map, claim with a QR ticket and confirm pickup with WhatsApp.",
    imageUrl: "/images/projects/foodrescue-1.png",
    sourceUrl: "https://github.com/regieadhiar/foodrescue",
  },
  {
    id: "prediksi-pembelian",
    title: "E-Commerce Purchase Prediction",
    category: "data",
    period: "Jun 2026",
    description:
      "Gradient Boosting model with SMOTE balancing that predicts whether a store session ends in a purchase, trained on 17 behavioural features and served through a Streamlit app.",
    imageUrl: "/images/projects/ecommerce-ml.png",
    sourceUrl: "https://github.com/regieadhiar/prediksi-pembelian-ecommerce",
  },
  // {
  //   id: "klasifikasi-perawatan",
  //   title: "Patient Care Classification",
  //   category: "data",
  //   period: "Jul 2026",
  //   description:
  //     "Compared Decision Tree, KNN, SVM, Random Forest and Naive Bayes on 4,413 patient records to classify in-patient versus out-patient care, from EDA and imbalance handling to evaluation.",
  //   sourceUrl: "https://github.com/regieadhiar/UAS-KecerdasanBuatan",
  // },
  // {
  //   id: "onsen",
  //   title: "Onsen",
  //   category: "graphics",
  //   period: "Dec 2025 - Jan 2026",
  //   description:
  //     "Interactive C++ and OpenGL hot-spring scene: translucent water, steam particles, night lighting, a door you can open, plus free and orbit cameras.",
  //   sourceUrl:
  //     "https://github.com/regieadhiar/TB_Prak_Grafkom_Kelompok_4_Kelas_A",
  // },
  // {
  //   id: "taman-kota",
  //   title: "Eco City Park",
  //   category: "graphics",
  //   period: "Jan 2026 - Feb 2026",
  //   description:
  //     "OpenGL visualisation of a sustainable city park: multi-zone ground, layered trees, an animated 3D parametric fountain, perspective and orthographic views, and WASD/mouse navigation.",
  //   sourceUrl: "https://github.com/regieadhiar/UAS-Grafkom-Kelompok-3",
  // },
];

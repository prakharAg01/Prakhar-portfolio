import { RadioTower, Code, CodeXml } from "lucide-react";

export const ROLES = [
  "Full-Stack Developer",
  "UI/UX Enthusiast",
  "Computer and Communications Engineer",
  "Embedded Systems & IoT Learner",
  "Exploring Signal Processing",
];

export const PROJECTS_DATA = [
  {
    title: "CAN Protocol Controller on FPGA",
    description: "Designed, simulated, and implemented a modular Classical CAN 2.0A/B protocol controller in synthesizable SystemVerilog on an Artix-7 FPGA (Nexys 4 DDR), verified via self-checking testbenches and 500 kbps differential bus communication with an Arduino Uno + MCP2515 node.",
    techStack: ["SystemVerilog", "FPGA", "Verilog", "VLSI"],
    categories: ["FPGA", "VLSI"],
    githubUrl: "https://github.com/prakharAg01/CAN-controller-FPGA"
  },
  {
    title: "ASL Recognition",
    description: "Real-time American Sign Language (ASL) alphabet recognition using MediaPipe and Random Forest, deployed on Raspberry Pi. Includes dataset preparation, landmark detection, model training, and live gesture prediction via webcam.",
    techStack: ["Python", "Raspberry Pi", "MediaPipe", "Random Forest"],
    categories: ["Python", "Machine Learning", "IoT"],
    githubUrl: "https://github.com/prakharAg01/asl-recognition"
  },
  {
    title: "City-Link Analyzer",
    description: "Built a graph-based travel optimization system integrating Dijkstra, Floyd-Warshall, TSP, and MST with real-time traffic data (GraphHopper API), enabling analysis and visualization of 330+ city routes.",
    techStack: ["Python", "Folium", "GraphHopper API", "NetworkX"],
    categories: ["Python"],
    githubUrl: "https://github.com/Aman018-gif/CityLinkAnalyzer"
  },
  {
    title: "CodeCampus - College Coding Platform",
    description: "A highly scalable full-stack college coding platform. Implemented core features including user authentication, problem management, code submission with real-time status updates, and an integrated code editor.",
    techStack: ["JavaScript", "Node.js", "MongoDB", "React", "Tailwind CSS", "Express.js"],
    categories: ["Full-Stack"],
    githubUrl: "https://github.com/prakharAg01/coding_platform_jklu"
  },
  {
    title: "4-bit ALU Design & Verification",
    description: "Designed a 16-operation 4-bit ALU in Verilog supporting arithmetic and logic operations selected via a 4-bit control input, verified through behavioral simulation and deployed on Artix-7 FPGA hardware.",
    techStack: ["Verilog", "Xilinx Vivado", "Artix-7 FPGA"],
    categories: ["VLSI", "FPGA"],
    githubUrl: "" // add your repo link
  },
  {
    title: "64x8 FIFO Memory Design & Verification",
    description: "Designed a 64-stage, 8-bit synchronous FIFO in SystemVerilog with full, empty, overflow, underflow, and threshold status flags, verified using a self-checking testbench with automated pass/fail tracking.",
    techStack: ["SystemVerilog", "Xilinx Vivado"],
    categories: ["VLSI", "FPGA"],
    githubUrl: "" // add your repo link
  },
  {
    title: "Traffic Light Controller — Verilog FSM",
    description: "Designed a synchronous Moore FSM in Verilog to sequence a 4-way intersection through timed green and yellow phases, verified via RTL schematic synthesis in Vivado.",
    techStack: ["Verilog", "Xilinx Vivado", "Artix-7 FPGA"],
    categories: ["VLSI", "FPGA"],
    githubUrl: "" // add your repo link
  },
  {
    title: "QPSK Modulation & BER Performance Analysis",
    description: "Derived and validated QPSK bit-error-rate performance analytically, simulated the transmitter-receiver chain in Scilab and MATLAB, and built a Simulink model to verify symbol recovery under AWGN noise.",
    techStack: ["Scilab", "MATLAB", "Simulink"],
    categories: ["Signal Processing"],
    githubUrl: "" // add your repo link
  },
];

export const TIMELINE_DATA = [
  {
    type: "Education",
    title: "Higher Secondary (PCM + IP)",
    subtitle: "Maheshwari Public School, Pratap Nagar, Jaipur",
    duration: "2020 : 2022",
    description: "Completed with distinction in Physics, Chemistry, Mathematics and Computer Science.",
  },
  {
    type: "Education",
    title: "B.Tech – Computer and Communications Eng.",
    subtitle: "JK Lakshmipat University, Jaipur",
    duration: "2023 : 2027",
    description: "Specializing in VLSI, FPGA systems, Digital Signal Processing, and Full-Stack Development.",
  },
  {
    type: "Experience",
    title: "AI/ML Research Intern",
    subtitle: "LNMIIT, Jaipur",
    duration: "May 2025 : July 2025",
    description: "Worked on a project titled Hardware implementation of ASL Recognition using Deep Learning on Raspberry Pi.",
  }
];

export const CERTIFICATIONS_DATA = [
  {
    name: "Adobe Hackathon 2026 - Participation",
    organization: "Adobe",
    logo: Code,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQCxrizchX8OQprD2ADHlTdiAQ8CxnpZE3FTipXMTv0qTK0?e=9ISNkn"
  },
  {
    name: "C-Programming Course",
    organization: "Infosys Springboard",
    logo: CodeXml,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQDgQHMSule7RaX3Ahxhi-TaAYz8yrnkeiA-X5xkZoNHC2k?e=sRjcgL",
  },
  {
    name: "Digital System Design using open-source EDA tools",
    organization: "Object Automation System Solutions",
    logo: Code,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQCb5YnUzJTMQ7a_xrNLmqR0AUineBTwJJJjieofqJprs6s?e=cNGf0w"
  },
  {
    name: "Hands-on Training, Research Aspects and Demonstrations in 5G Use Case Lab",
    organization: "AICTE Training And Learning (ATAL) Academy",
    logo: RadioTower,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQCtECgDOI3fSY-LJyxn_rYbAXOD2Y2wDpW2h_pSPHB0sIw?e=FIjYt6",
  },
  {
    name: "IEEE Chandicon 2026 - Presentation",
    organization: "IEEE",
    logo: RadioTower,
    url: "https://jklujaipur-my.sharepoint.com/:b:/r/personal/prakharagrawal_jklu_edu_in/Documents/Certificates/Cerificate_IEEE_Chandicon_2026.pdf?d=w6119554d0f98444cb49f80e95ce0fb1b&csf=1&web=1&e=4F5p65"
  },
  {
    name: "Introduction to Drone Engineering",
    organization: "Elecon Aerotech",
    logo: RadioTower,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQB5OTPZSoVQQ7hIn9nBOy1cAXjNRo1NmBHpnYfotUAOddE?e=gasXZ7",
  },
  {
    name: "Learn Python Programming",
    organization: "CodeChef",
    logo: CodeXml,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQA6eCAdqtY-S4ryYkeIQ6d3AdEeol6xxnbkYulMxOix8vc?e=NoLrQu",
  },
  {
    name: "LNMHacks 7.0 Participation",
    organization: "LNMHacks-LNMIIT Jaipur",
    logo: Code,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQClZJ_zogUiTq6E5Bp7rv3hAY1t24zew96VNYnNLc8siGU?e=R3uLEE",
  },
  {
    name: "LUSIP 2025 - Project Completion",
    organization: "LNMIIT Jaipur",
    logo: Code,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQDvZchm454ZRImXo2VJQkLhAUZs3dIx6pg_UY4bI-oKysQ?e=ihxZEp",
  },
  {
    name: "Programming in C",
    organization: "CodeChef",
    logo: CodeXml,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQD709jK9XO7TL2eXIeWhVmvAeNKXvCXKCZpmbuAaobSmmA?e=cTXeTa",
  },
  {
    name: "Programming in C",
    organization: "Infosys Springboard",
    logo: CodeXml,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQBZ17GdQAa-QJV-BcAN9mWYAY7CY6AdHQI7QrSfCkpoPYM?e=HCkP7G",
  },
  {
    name: "Red Hat System Administration I",
    organization: "Red Hat",
    logo: CodeXml,
    url: "https://jklujaipur-my.sharepoint.com/:b:/g/personal/prakharagrawal_jklu_edu_in/IQAqRyNJXkW6S7Dn9L1msngmATLRdLpuEAqf08zY3d-boZ8?e=0Dm43t",
  },
];

export const PUBLICATIONS_DATA = [
  {
    title: "Robust Physical Layer Authentication via Machine Learning on DSP-Derived Channel Features",
    authors: ["Dr. Rajnish Kumar", "Prakhar Agrawal", "Aahan Bansal", "Menanki Shekhawat"],
    highlightAuthor: "Prakhar Agrawal",
    conference: "IEEE Chandigarh Sub-Section International Conference (Chandicon) 2026",
    conferencShort: "IEEE Chandicon 2026",
    location: "Chandigarh, India",
    date: "August, 2026",
    abstract: "Physical layer authentication (PLA) has emerged as an effective approach for securing wireless communication systems by leveraging the inherent channel characteristics. In this work, we propose a machine learning (ML)-based channel authentication that exploits digital signal processing (DSP) features extracted from received signals. Both time-domain statistics, including energy and higher-order moments, and frequency-domain descriptors, such as spectral centroid, spectral spread, and power spectral density components, are extracted to capture channel-dependent signatures. A simulation framework is developed by modeling the legitimate channel with slight variations and a spatially distinct attacker channel under varying signal-to-noise ratio (SNR) conditions. A Random Forest classifier is employed to learn discriminative patterns in the multi-dimensional feature space. To benchmark performance, a classical distance-based threshold detector is implemented as a baseline and compared to ML methods. Simulation results show that the proposed method outperforms the classical detector and achieves higher authentication performance with an accuracy of 0.89 and an are under ROC curve (AUC) of 0.97. The proposed method significantly outperforms the baseline detector, achieving better detection probability across all false alarm rates. These results confirm that integrating DSP-based feature extraction with ML provides a highly effective and scalable solution for physical layer authentication in wireless communication systems.",
    tags: ["Physical Layer Authentication", "Machine Learning", "Digital Signal Processing", "Random Forest", "Wireless Security", "Signal Processing"],
    paperUrl: "",       // Add your IEEE Xplore or DOI link here
    presentedAt: true,
  },
];

export const SKILLS_DATA = [
  {
    category: "RTL & Hardware Design",
    skills: [
      { name: "Verilog" },
      { name: "SystemVerilog" },
      { name: "VHDL" },
    ],
  },

  {
    category: "Programming Languages",
    skills: [
      { name: "C++" },
      { name: "C" },
      { name: "Python" },
      { name: "JavaScript" },
    ],
  },

  {
    category: "Embedded & Hardware-Software Systems",
    skills: [
      { name: "Raspberry Pi" },
      { name: "Arduino" },
      { name: "CAN" },
      { name: "UART" },
      { name: "SPI" },
      { name: "Computer Architecture" },
    ],
  },

  {
    category: "Software Development",
    skills: [
      { name: "React.js" },
      { name: "Redux" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "REST APIs" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" },
    ],
  },

  {
    category: "Engineering & Development Tools",
    skills: [
      { name: "Xilinx Vivado" },
      { name: "GHDL" },
      { name: "Yosys" },
      { name: "OpenROAD" },
      { name: "MATLAB" },
      { name: "Linux" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
    ],
  },

  {
    category: "Core CS Fundamentals",
    skills: [
      { name: "Data Structures & Algorithms" },
      { name: "Object-Oriented Programming" },
      { name: "Operating Systems" },
      { name: "Computer Networks" },
      { name: "DBMS" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com/prakharAg01", icon: "FiGithub" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/prakhar-agrawal-1135352aa/", icon: "FiLinkedin" },
];

export const FOOTER_NAV = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Publications", href: "/#publications" },
  { name: "Credentials", href: "/#credentials" },
  { name: "Contact", href: "/#contact" },
];

export const TECHNICAL_INTERESTS = [
  { area: "Hardware", skills: "VLSI, FPGA, Raspberry-Pi, Verilog, Arduino" },
  { area: "Programming", skills: "Python, C" },
  { area: "Simulation", skills: "LtSpice, MATLAB" },
  { area: "Web Development", skills: "MERN Stack" },
];

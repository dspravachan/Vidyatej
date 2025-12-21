
export const streams = ["Engineering", "MCA", "MBA", "Diploma"] as const;
export type Stream = typeof streams[number];

export const branches = {
    Engineering: ["Computer Science", "Information Science", "Electronics & Communication", "Mechanical", "Civil", "Electrical"],
    MCA: ["General"],
    MBA: ["Finance", "Marketing", "Human Resources", "Operations", "IT & Systems"],
    Diploma: ["Computer Science", "Mechanical", "Civil", "Electrical"],
};

export const yearsOfStudy = {
    Engineering: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
    MCA: ["1st Year", "2nd Year"],
    MBA: ["1st Year", "2nd Year"],
    Diploma: ["1st Year", "2nd Year", "3rd Year"],
};

export const careerGoals = {
    Engineering: {
        "Computer Science": ["Full Stack Developer", "AI/ML Engineer", "Data Scientist", "Cybersecurity Analyst", "Cloud Engineer", "DevOps Engineer", "Game Developer", "Blockchain Developer", "Software Development Engineer in Test (SDET)", "Mobile App Developer", "AR/VR Developer", "Quantum Computing Scientist"],
        "Information Science": ["Full Stack Developer", "Data Analyst", "IT Consultant", "Cloud Engineer", "Database Administrator", "Business Analyst", "Systems Analyst", "UI/UX Designer", "Product Manager", "Network Architect"],
        "Electronics & Communication": ["Embedded Systems Engineer", "VLSI Design Engineer", "Telecommunication Engineer", "Hardware Engineer", "IoT Solutions Architect", "Signal Processing Engineer", "Robotics and Automation Engineer", "5G Technologist", "Sensor Fusion Engineer"],
        "Mechanical": ["Design Engineer (CAD/CAM)", "Manufacturing Engineer", "Thermal Engineer", "Robotics Engineer", "Automotive Engineer", "Aerospace Engineer", "HVAC Engineer", "Mechatronics Engineer", "Supply Chain Analyst"],
        "Civil": ["Structural Engineer", "Construction Manager", "Geotechnical Engineer", "Transportation Engineer", "Environmental Engineer", "Urban Planner", "Water Resources Engineer", "BIM Specialist"],
        "Electrical": ["Power Systems Engineer", "Control Systems Engineer", "Electrical Design Engineer", "Renewable Energy Engineer", "Instrumentation Engineer", "Electric Vehicle (EV) Engineer", "Smart Grid Engineer"]
    },
    MCA: {
        "General": ["Software Developer", "Full Stack Developer", "Cloud Architect", "Data Scientist", "Mobile App Developer", "IT Project Manager", "Systems Analyst", "Cybersecurity Specialist", "E-commerce Specialist"]
    },
    MBA: {
        "Finance": ["Financial Analyst", "Investment Banker", "Portfolio Manager", "Corporate Finance Manager", "Risk Analyst", "Wealth Manager", "Fintech Consultant", "Venture Capital Analyst"],
        "Marketing": ["Marketing Manager", "Brand Manager", "Digital Marketing Head", "Market Research Analyst", "Product Manager", "SEO Specialist", "Content Strategist", "Customer Relationship Manager (CRM)"],
        "Human Resources": ["HR Manager", "Talent Acquisition Lead", "HR Business Partner", "Compensation and Benefits Manager", "Organizational Development Consultant", "HR Tech Specialist", "Diversity and Inclusion Officer"],
        "Operations": ["Operations Manager", "Supply Chain Manager", "Logistics Manager", "Project Manager", "Quality Assurance Manager", "Procurement Manager", "Business Process Improvement Consultant"],
        "IT & Systems": ["IT Manager", "Systems Analyst", "IT Consultant", "Chief Technology Officer (CTO)", "Information Security Manager", "Cloud Strategist", "Digital Transformation Lead", "IT Governance Expert"]
    },
    Diploma: {
        "Computer Science": ["Junior Software Developer", "Web Developer", "Network Administrator", "IT Support Specialist", "QA Tester", "Cloud Operations Associate", "Junior DevOps Engineer"],
        "Mechanical": ["CAD Technician", "Production Supervisor", "Maintenance Technician", "CNC Operator", "Quality Control Inspector", "Automotive Technician", "Industrial Automation Technician"],
        "Civil": ["Site Supervisor", "Draughtsman", "Surveyor", "Assistant Project Manager", "Quality Testing Assistant", "Junior Urban Planner"],
        "Electrical": ["Electrician", "Technician", "PLC Programmer", "Control Panel Wirer", "Solar Panel Installation Technician", "EV Charger Technician"]
    },
};


export const salaryRanges = [
  "< ₹5 LPA",
  "₹5-10 LPA",
  "₹10-20 LPA",
  "> ₹20 LPA",
] as const;


export type FormData = {
  stream: Stream | null;
  branch: string | null;
  yearOfStudy: string | null;
  careerGoal: string | null;
  expectedSalaryRange: typeof salaryRanges[number] | null;
  communicationSkills: 'Beginner' | 'Intermediate' | 'Advanced' | null;
  problemSolvingSkills: 'Beginner' | 'Intermediate' | 'Advanced' | null;
  teamworkSkills: 'Beginner' | 'Intermediate' | 'Advanced' | null;
  creativitySkills: 'Beginner' | 'Intermediate' | 'Advanced' | null;
  analyticalSkills: 'Beginner' | 'Intermediate' | 'Advanced' | null;
  codingSkills: 'Beginner' | 'Intermediate' | 'Advanced' | null;
  skillLevels?: Record<string, 'Beginner' | 'Intermediate' | 'Advanced'>;
};

export const initialFormData: FormData = {
  stream: null,
  branch: null,
  yearOfStudy: null,
  careerGoal: null,
  expectedSalaryRange: null,
  communicationSkills: null,
  problemSolvingSkills: null,
  teamworkSkills: null,
  creativitySkills: null,
  analyticalSkills: null,
  codingSkills: null,
};

export const relevantSkillsByGoal: Record<string, string[]> = {
    // Engineering - Computer Science
    "Full Stack Developer": ["JavaScript", "React", "Node.js", "SQL", "NoSQL", "Data Structures & Algorithms", "Cloud (AWS/GCP/Azure)"],
    "AI/ML Engineer": ["Python", "Machine Learning", "Data Structures & Algorithms", "Linear Algebra", "Calculus", "Probability & Statistics"],
    "Data Scientist": ["Python", "SQL", "Machine Learning", "Data Visualization", "Statistical Analysis", "Big Data Technologies"],
    "Cybersecurity Analyst": ["Networking", "Linux", "Cryptography", "Security Information and Event Management (SIEM)", "Penetration Testing"],
    "Cloud Engineer": ["Cloud (AWS/GCP/Azure)", "Linux", "Networking", "Infrastructure as Code (Terraform)", "Docker/Kubernetes"],
    "DevOps Engineer": ["CI/CD", "Docker", "Kubernetes", "Linux", "Scripting (Python/Bash)"],
    "Game Developer": ["C++", "Unity/Unreal Engine", "Linear Algebra", "3D Graphics", "Physics"],
    "Blockchain Developer": ["Solidity", "Ethereum", "Cryptography", "JavaScript", "Node.js"],

    // Engineering - Information Science
    "Data Analyst": ["SQL", "Excel", "Python/R", "Data Visualization (Tableau/PowerBI)", "Statistics"],
    "IT Consultant": ["Business Analysis", "Project Management", "Cloud Computing", "Networking", "Cybersecurity"],
    "Database Administrator": ["SQL", "Database Design", "Performance Tuning", "Backup & Recovery", "NoSQL"],
    "Business Analyst": ["Requirements Gathering", "UML", "SQL", "Data Analysis", "Agile/Scrum"],
    "Systems Analyst": ["System Design", "UML", "Data Modeling", "Project Management", "Business Process Mapping"],

    // Engineering - E&C
    "Embedded Systems Engineer": ["C/C++", "Microcontrollers", "RTOS", "Electronics", "Assembly Language"],
    "VLSI Design Engineer": ["Verilog/VHDL", "Digital Logic", "Semiconductor Physics", "CAD Tools", "Scripting (Tcl/Perl)"],
    "Telecommunication Engineer": ["5G/LTE", "Networking Protocols", "Signal Processing", "RF Engineering"],
    "Hardware Engineer": ["PCB Design", "Circuit Design", "Verilog/VHDL", "Embedded C"],
    "IoT Solutions Architect": ["IoT Platforms (Azure/AWS)", "MQTT", "Python", "Embedded Systems", "Networking"],
    "Signal Processing Engineer": ["MATLAB", "Python", "DSP Algorithms", "Fourier Analysis"],

    // Engineering - Mechanical
    "Design Engineer (CAD/CAM)": ["AutoCAD", "SolidWorks", "CATIA", "GD&T", "FEA"],
    "Manufacturing Engineer": ["Lean Manufacturing", "Six Sigma", "AutoCAD", "Process Improvement"],
    "Thermal Engineer": ["CFD", "Heat Transfer", "Thermodynamics", "ANSYS"],
    "Robotics Engineer": ["C++", "Python", "ROS (Robot Operating System)", "Control Systems", "Kinematics & Dynamics"],
    "Automotive Engineer": ["CATIA/AutoCAD", "Thermodynamics", "Vehicle Dynamics", "FEA"],
    "Aerospace Engineer": ["CFD", "Aerodynamics", "Propulsion", "Structural Analysis"],
    
    // ... all other goals ...
    "Software Developer": ["JavaScript", "Python", "Java", "C++", "Data Structures & Algorithms", "SQL"],
    "Cloud Architect": ["AWS/GCP/Azure", "Networking", "Security", "Infrastructure as Code", "Kubernetes"],
    "Mobile App Developer": ["Kotlin/Swift", "React Native/Flutter", "API Integration", "UI/UX Design"],
    "IT Project Manager": ["Agile/Scrum", "Project Planning", "Risk Management", "Budgeting"],
    "Financial Analyst": ["Excel", "Financial Modeling", "Statistics", "SQL", "Valuation"],
    "Marketing Manager": ["Digital Marketing", "SEO/SEM", "Content Strategy", "Social Media Marketing", "Data Analysis"],
    "Junior Software Developer": ["JavaScript", "Python", "Java", "C++", "Data Structures & Algorithms", "SQL"],
    "Web Developer": ["HTML", "CSS", "JavaScript", "React", "Node.js"],
};

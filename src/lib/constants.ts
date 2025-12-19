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
        "Computer Science": ["Full Stack Developer", "AI/ML Engineer", "Data Scientist", "Cybersecurity Analyst", "Cloud Engineer", "DevOps Engineer", "Game Developer", "Blockchain Developer"],
        "Information Science": ["Full Stack Developer", "Data Analyst", "IT Consultant", "Cloud Engineer", "Database Administrator", "Business Analyst", "Systems Analyst"],
        "Electronics & Communication": ["Embedded Systems Engineer", "VLSI Design Engineer", "Telecommunication Engineer", "Hardware Engineer", "IoT Solutions Architect", "Signal Processing Engineer"],
        "Mechanical": ["Design Engineer (CAD/CAM)", "Manufacturing Engineer", "Thermal Engineer", "Robotics Engineer", "Automotive Engineer", "Aerospace Engineer"],
        "Civil": ["Structural Engineer", "Construction Manager", "Geotechnical Engineer", "Transportation Engineer", "Environmental Engineer", "Urban Planner"],
        "Electrical": ["Power Systems Engineer", "Control Systems Engineer", "Electrical Design Engineer", "Renewable Energy Engineer", "Instrumentation Engineer"]
    },
    MCA: {
        "General": ["Software Developer", "Full Stack Developer", "Cloud Architect", "Data Scientist", "Mobile App Developer", "IT Project Manager", "Systems Analyst"]
    },
    MBA: {
        "Finance": ["Financial Analyst", "Investment Banker", "Portfolio Manager", "Corporate Finance Manager", "Risk Analyst", "Wealth Manager"],
        "Marketing": ["Marketing Manager", "Brand Manager", "Digital Marketing Head", "Market Research Analyst", "Product Manager", "SEO Specialist"],
        "Human Resources": ["HR Manager", "Talent Acquisition Lead", "HR Business Partner", "Compensation and Benefits Manager", "Organizational Development Consultant"],
        "Operations": ["Operations Manager", "Supply Chain Manager", "Logistics Manager", "Project Manager", "Quality Assurance Manager"],
        "IT & Systems": ["IT Manager", "Systems Analyst", "IT Consultant", "Chief Technology Officer (CTO)", "Information Security Manager"]
    },
    Diploma: {
        "Computer Science": ["Junior Software Developer", "Web Developer", "Network Administrator", "IT Support Specialist", "QA Tester"],
        "Mechanical": ["CAD Technician", "Production Supervisor", "Maintenance Technician", "CNC Operator", "Quality Control Inspector"],
        "Civil": ["Site Supervisor", "Draughtsman", "Surveyor", "Assistant Project Manager"],
        "Electrical": ["Electrician", "Technician", "PLC Programmer", "Control Panel Wirer"]
    },
};


export const salaryRanges = [
  "Not sure yet",
  "₹3-5 LPA",
  "₹5-8 LPA",
  "₹8-12 LPA",
  "₹12-15 LPA",
  "₹15+ LPA",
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
    "Full Stack Developer": ["JavaScript", "React", "Node.js", "SQL", "NoSQL", "Data Structures & Algorithms", "Cloud (AWS/GCP/Azure)"],
    "AI/ML Engineer": ["Python", "Machine Learning", "Data Structures & Algorithms", "Linear Algebra", "Calculus", "Probability & Statistics"],
    "Data Scientist": ["Python", "SQL", "Machine Learning", "Data Visualization", "Statistical Analysis", "Big Data Technologies"],
    "Cybersecurity Analyst": ["Networking", "Linux", "Cryptography", "Security Information and Event Management (SIEM)", "Penetration Testing"],
    "Cloud Engineer": ["Cloud (AWS/GCP/Azure)", "Linux", "Networking", "Infrastructure as Code (Terraform)", "Docker/Kubernetes"],
    "Embedded Systems Engineer": ["C/C++", "Microcontrollers", "RTOS", "Electronics", "Assembly Language"],
    "Robotics Engineer": ["C++", "Python", "ROS (Robot Operating System)", "Control Systems", "Kinematics & Dynamics"],
    "Financial Analyst": ["Excel", "Financial Modeling", "Statistics", "SQL", "Valuation"],
    "Marketing Manager": ["Digital Marketing", "SEO/SEM", "Content Strategy", "Social Media Marketing", "Data Analysis"],
    "Data Analyst": ["SQL", "Excel", "Python/R", "Data Visualization (Tableau/PowerBI)", "Statistics"],
    "Junior Software Developer": ["JavaScript", "Python", "Java", "C++", "Data Structures & Algorithms", "SQL"],
    "Web Developer": ["HTML", "CSS", "JavaScript", "React", "Node.js"],
};

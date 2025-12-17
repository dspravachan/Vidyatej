export const streams = ["Engineering", "BCA", "MCA", "Commerce", "Arts", "Science", "Diploma"] as const;
export type Stream = typeof streams[number];

export const branches = {
    Engineering: ["Computer Science", "Information Science", "Electronics & Communication", "Mechanical", "Civil", "Electrical"],
    BCA: ["General"],
    MCA: ["General"],
    Commerce: ["B.Com", "BBA"],
    Arts: ["BA"],
    Science: ["B.Sc"],
    Diploma: ["Computer Science", "Mechanical", "Civil", "Electrical"],
};

export const yearsOfStudy = {
    Engineering: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
    BCA: ["1st Year", "2nd Year", "3rd Year"],
    MCA: ["1st Year", "2nd Year"],
    Commerce: ["1st Year", "2nd Year", "3rd Year"],
    Arts: ["1st Year", "2nd Year", "3rd Year"],
    Science: ["1st Year", "2nd Year", "3rd Year"],
    Diploma: ["1st Year", "2nd Year", "3rd Year"],
};

export const careerGoals = {
    Engineering: {
        "Computer Science": ["Full Stack Developer", "AI/ML Engineer", "Data Scientist", "Cybersecurity Analyst", "Cloud Engineer"],
        "Information Science": ["Full Stack Developer", "Data Analyst", "IT Consultant", "Cloud Engineer", "Database Administrator"],
        "Electronics & Communication": ["Embedded Systems Engineer", "VLSI Design Engineer", "Telecommunication Engineer", "Hardware Engineer"],
        "Mechanical": ["Design Engineer (CAD/CAM)", "Manufacturing Engineer", "Thermal Engineer", "Robotics Engineer"],
        "Civil": ["Structural Engineer", "Construction Manager", "Geotechnical Engineer", "Transportation Engineer"],
        "Electrical": ["Power Systems Engineer", "Control Systems Engineer", "Electrical Design Engineer"]
    },
    BCA: {
        "General": ["Web Developer", "Software Tester", "System Administrator", "Technical Support Engineer"]
    },
    MCA: {
        "General": ["Software Developer", "Full Stack Developer", "Cloud Architect", "Data Scientist"]
    },
    Commerce: {
        "B.Com": ["Chartered Accountant (CA)", "Financial Analyst", "Tax Consultant", "Investment Banker"],
        "BBA": ["Marketing Manager", "HR Manager", "Operations Manager", "Business Analyst"]
    },
    Arts: {
        "BA": ["Journalist", "Content Writer", "UX/UI Designer", "Digital Marketer"]
    },
    Science: {
        "B.Sc": ["Research Scientist", "Lab Technician", "Data Analyst (with stats specialization)"]
    },
    Diploma: {
        "Computer Science": ["Junior Software Developer", "Web Developer", "Network Administrator"],
        "Mechanical": ["CAD Technician", "Production Supervisor", "Maintenance Technician"],
        "Civil": ["Site Supervisor", "Draughtsman", "Surveyor"],
        "Electrical": ["Electrician", "Technician"]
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

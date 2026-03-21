export interface EducationEntry {
    id: number;
    degree: string;
    institution: string;
    duration: string;
    location: string;
    grade?: string;
    description: string;
    highlights: string[];
    current?: boolean;
}

export const educationData: EducationEntry[] = [
    {
        id: 1,
        degree: "B.Tech – Data Science",
        institution: "Gokaraju Rangaraju Institute of Engineering and Technology",
        duration: "2025 – 2028",
        location: "Hyderabad, Telangana",
        grade: "Current CGPA: 8.2",
        description:
            "Pursuing a Bachelor of Technology in Data Science with a focus on machine learning, full-stack development, and data engineering. Actively engaged in project-based learning and academic competitions.",
        highlights: [
            "Core subjects: Data Structures, DBMS, Machine Learning, Web Technologies, Statistics",
            "Built multiple full-stack projects applying classroom concepts",
            "Participated in hackathons and coding competitions",
            "Served as a student volunteer in college tech events",
            "Consistent academic performance with strong fundamentals in CS",
        ],
        current: true,
    },
    {
        id: 2,
        degree: "Diploma – Computer Science Engineering",
        institution: "Government Polytechnic College",
        duration: "2022 – 2025",
        location: "Telanagan, Nizamabad dist",
        grade: "Percentage: 89%",
        description:
            "Completed a three-year diploma in Computer Science Engineering, building a strong foundation in programming, networking, and software development fundamentals.",
        highlights: [
            "Core subjects: C Programming, Data Structures, Networking, OOP with Java",
            "Developed a Chatbot as a mini-project during final year",
            "Secured top positions in internal examinations",
            "Active participant in college tech fests",
            "Graduated with distinction among top students",
        ],
    },
    {
        id: 3,
        degree: "Secondary School Certificate (SSC)",
        institution: "Sri Vijaya Sai High School",
        duration: "Completed 2020",
        location: "Telangana",
        grade: "Percentage: 95%",
        description:
            "Completed schooling with outstanding academic performance, demonstrating early aptitude for mathematics and science subjects.",
        highlights: [
            "Scored 95% in SSC board examinations",
            "Strong performance in Mathematics and Science",
            "Participated in school-level academic competitions",
            "Recognized for consistent academic excellence",
        ],
    },
];

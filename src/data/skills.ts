export interface SkillCategory {
    id: string;
    title: string;
    icon: string;
    description: string;
    skills: string[];
}

export const skillsData: SkillCategory[] = [
    {
        id: "languages",
        title: "Programming Languages",
        icon: "Code2",
        description: "Core languages I write and think in",
        skills: ["Java", "Python", "C", "SQL", "R", "JavaScript", "TypeScript"],
    },
    {
        id: "web",
        title: "Web Technologies",
        icon: "Globe",
        description: "Tools for building modern web experiences",
        skills: [
            "Next.js",
            "React",
            "Node.js",
            "Express.js",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "REST APIs",
        ],
    },
    {
        id: "data",
        title: "Database & Data",
        icon: "Database",
        description: "Storing, querying and analysing data",
        skills: [
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "Data Analysis",
            "Data Visualization",
            "Pandas",
            "NumPy",
        ],
    },
    {
        id: "tools",
        title: "Concepts & Tools",
        icon: "Wrench",
        description: "Engineering practices and platforms",
        skills: [
            "Git & GitHub",
            "OOP",
            "DSA",
            "Machine Learning",
            "Agile",
            "Vercel",
            "VS Code",
            "Postman",
            "Linux",
        ],
    },
];

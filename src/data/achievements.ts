export interface Achievement {
    id: string;
    category: "certification" | "growth" | "leadership" | "academic";
    icon: string;
    title: string;
    organization?: string;
    highlights: string[];
}

export const achievementsData: Achievement[] = [
    {
        id: "cert-1",
        category: "certification",
        icon: "Award",
        title: "Technical Certifications",
        organization: "Multiple Platforms",
        highlights: [
            "Java Programming – completed structured certification covering OOP, collections, and multithreading",
            "SQL & Database Design – certified in relational database fundamentals and query optimization",
            "Web Development Fundamentals – HTML, CSS, JavaScript certification from reputed online platform",
        ],
    },
    {
        id: "growth-1",
        category: "growth",
        icon: "TrendingUp",
        title: "Consistency & Technical Growth",
        highlights: [
            "Maintained consistent git commit history across personal and academic projects",
            "Self-taught multiple frameworks including Next.js, React, and Node.js beyond curriculum",
            "Regularly practices DSA problems to strengthen problem-solving skills",
            "Documented all projects with detailed README and architecture notes",
        ],
    },
    {
        id: "leadership-1",
        category: "leadership",
        icon: "Users",
        title: "Leadership & Volunteering",
        highlights: [
            "Served as student volunteer for college-level technical events and workshops",
            "Coordinated team efforts during group academic projects, ensuring timely delivery",
            "Mentored junior students in programming fundamentals during peer learning sessions",
            "Active contributor to collaborative coding environments and team discussions",
        ],
    },
    {
        id: "academic-1",
        category: "academic",
        icon: "Star",
        title: "Academic Achievements",
        highlights: [
            "Scored 95% in SSC board examinations – ranked among top performers in school",
            "Scored 89% in Diploma (CSE) – graduated with distinction",
            "Maintaining 8.2 CGPA in B.Tech Data Science at Vasavi College of Engineering",
            "Consistent top-tier performance across all academic milestones",
        ],
    },
];

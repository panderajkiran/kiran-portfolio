export interface Project {
    id: string;
    title: string;
    shortDescription: string;
    description: string;
    stack: string[];
    featured?: boolean;
    features: string[];
    problem: string;
    role: string;
    learnings: string[];
    github?: string;
    demo?: string;
}

export const projectsData: Project[] = [
    {
        id: "Smart-Energy-Analysis-System",
        title: "Web-Based Energy Analysis System",
        shortDescription:
            "A full-stack platform for real-time monitoring, analysis, and reporting of energy consumption data.",
        description:
            "A full-stack web application that enables real-time monitoring, intelligent analysis, and comprehensive reporting of energy consumption across multiple facilities. Built with Next.js on the frontend and Node.js/Express on the backend, it empowers users to track energy usage, identify inefficiencies, and generate actionable insights through interactive dashboards.",
        stack: ["Next.js", "Node.js", "Express.js", "MySQL", "Chart.js", "Tailwind CSS", "REST API"],
        featured: true,
        problem:
            "Organizations struggle with fragmented energy data spread across systems, making it difficult to monitor consumption trends, identify wastage, and make informed sustainability decisions. A centralized, real-time platform was needed.",
        role:
            "Full-stack developer responsible for architecting the system, designing the REST API, building the database schema, integrating real-time data streams, and creating the interactive dashboard UI.",
        features: [
            "Real-time energy consumption dashboard with interactive charts",
            "Multi-facility comparison and benchmarking",
            "Automated anomaly detection and alerts",
            "Custom report generation (PDF/CSV export)",
            "User authentication with role-based access control",
            "Historical data analysis with trend visualization",
            "RESTful API with comprehensive endpoints",
        ],
        learnings: [
            "Deepened understanding of full-stack architecture and system design",
            "Gained experience with real-time data visualization and charting libraries",
            "Learned best practices for REST API design and database optimization",
            "Understood the importance of role-based authentication in enterprise systems",
        ],
    },
    {
        id: "student-dbms",
        title: "Student Data Management System",
        shortDescription:
            "A relational database system to manage student records, grades, and administrative data efficiently.",
        description:
            "A comprehensive database management system built using MySQL with a Java Swing frontend. Allows administrators to manage student records, course enrollment, grades, and generates academic reports with normalized data structures.",
        stack: ["Java", "Java Swing", "MySQL", "JDBC"],
        problem:
            "Manual management of student records was error-prone and inefficient. A centralized DBMS with a clean UI was needed for academic institutions.",
        role:
            "Designed the normalized relational database schema (3NF), built stored procedures, and developed the Java Swing GUI.",
        features: [
            "Student enrollment and record management",
            "Course and grade tracking with GPA calculation",
            "Search, filter, and sort across all records",
            "Report generation for academic performance",
            "Input validation and error handling",
        ],
        learnings: [
            "Applied normalization principles (1NF, 2NF, 3NF) in real database design",
            "Learned JDBC connectivity and prepared statements",
            "Understood relational data modeling for academic contexts",
        ],
    },
    {
        id: "performance-analysis",
        title: "Student Performance Analysis System",
        shortDescription:
            "A statistical analysis and visualization tool for academic performance trends built in R.",
        description:
            "An R-based analytics project that processes academic data to identify patterns, predict at-risk students, and visualize performance metrics using ggplot2 and statistical models.",
        stack: ["R", "ggplot2", "dplyr", "Statistical Modeling", "Data Visualization"],
        problem:
            "Educators lacked data-driven tools to identify struggling students early. Statistical analysis was needed to find patterns in academic performance.",
        role:
            "Sole developer – handled data cleaning, exploratory data analysis, visualization, and building predictive models.",
        features: [
            "Exploratory Data Analysis (EDA) with descriptive statistics",
            "Performance trend visualization (line charts, heatmaps, scatter plots)",
            "Correlation analysis across subjects",
            "Basic predictive model for at-risk student identification",
            "Automated report generation with R Markdown",
        ],
        learnings: [
            "Gained proficiency in R and data manipulation with dplyr",
            "Understood statistical significance and correlation analysis",
            "Learned data storytelling through effective visualizations",
        ],
    },
    {
        id: "stock-simulation",
        title: "Stock Exchange Simulation",
        shortDescription:
            "A Java application simulating real-time stock trading with portfolio management and market dynamics.",
        description:
            "A desktop application built with Java Swing that simulates a stock exchange environment. Users can buy/sell stocks, track portfolio performance, and experience simulated market fluctuations.",
        stack: ["Java", "Java Swing", "OOP", "Data Structures", "Algorithms"],
        problem:
            "Building an interactive simulation to understand market mechanisms, demonstrate OOP principles, and apply data structure knowledge in a real-world project context.",
        role:
            "Designed and built the entire application from architecture to UI, applying OOP design patterns.",
        features: [
            "Real-time simulated market price fluctuations",
            "Buy/sell order management with portfolio tracking",
            "Profit/loss calculation and history",
            "Multiple stock listings with simulated volume",
            "Interactive Java Swing GUI with dynamic updates",
        ],
        learnings: [
            "Strengthened understanding of OOP design patterns (Observer, Strategy)",
            "Applied data structures for efficient order book management",
            "Learned GUI programming with Java Swing",
        ],
    },
    {
        id: "chatbot",
        title: "Rule-Based Chatbot",
        shortDescription:
            "A conversational chatbot built during diploma final year using rule-based NLP techniques.",
        description:
            "A rule-based chatbot application developed as a diploma mini-project. Uses pattern matching and predefined response trees to handle common queries, demonstrating foundational NLP and application development concepts.",
        stack: ["Python", "NLTK", "Rule-based NLP", "Pattern Matching"],
        problem:
            "Exploring the fundamentals of conversational AI and natural language processing through a hands-on implementation of a chatbot system.",
        role: "Designed the response rules, implemented pattern matching logic, and built the interface.",
        features: [
            "Keyword detection and intent classification",
            "Predefined response patterns for common queries",
            "Context tracking for multi-turn conversations",
            "Clean terminal/GUI interface",
        ],
        learnings: [
            "Fundamentals of NLP and text processing",
            "Importance of structured response design for chatbots",
            "Applied Python for natural language application development",
        ],
    },
];

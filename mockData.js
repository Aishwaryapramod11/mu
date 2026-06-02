// Mock data for Internship Portal
const INITIAL_INTERNSHIPS = [
    {
        id: "int-001",
        title: "Frontend Developer Intern",
        company: "PixelCraft Studios",
        logo: "💼",
        category: "Tech",
        location: "Remote",
        city: "Bangalore",
        country: "India",
        duration: "6 Months",
        stipend: "₹30,000 / month",
        description: "Join our core UI engineering team to build premium web applications. You will be coding interactive user experiences using React, HTML5, and vanilla CSS.",
        responsibilities: [
            "Translate Figma mockups into pixel-perfect responsive web pages.",
            "Collaborate with backend engineers to integrate APIs.",
            "Write clean, documented, and modular Javascript.",
            "Optimize application performance and page-load times."
        ],
        eligibility: {
            education: "Bachelor's",
            gpa: 7.5, // out of 10 or 75%
            skills: ["JavaScript", "React", "CSS"],
            gradYear: [2026, 2027]
        },
        postedDate: "1 day ago"
    },
    {
        id: "int-002",
        title: "UX/UI Design Intern",
        company: "Nexa Creative Labs",
        logo: "🎨",
        category: "Design",
        location: "Hybrid",
        city: "Mumbai",
        country: "India",
        duration: "3 Months",
        stipend: "₹20,000 / month",
        description: "Help us design the future of fintech. We are looking for a creative design intern who is passionate about user research, wireframing, and interactive design prototypes.",
        responsibilities: [
            "Conduct user interviews and create user personas.",
            "Develop wireframes, user flows, and low-to-high fidelity prototypes in Figma.",
            "Collaborate with developers to ensure design integrity during implementation.",
            "Iterate designs based on feedback from user testing."
        ],
        eligibility: {
            education: "Any",
            gpa: 6.0,
            skills: ["Figma", "UI Design", "User Research"],
            gradYear: [2025, 2026, 2027]
        },
        postedDate: "3 days ago"
    },
    {
        id: "int-003",
        title: "Machine Learning Intern",
        company: "DeepMind Tech Labs",
        logo: "🧠",
        category: "Tech",
        location: "On-site",
        city: "Hyderabad",
        country: "India",
        duration: "6 Months",
        stipend: "₹50,000 / month",
        description: "Work on cutting-edge deep learning models for natural language understanding and image processing. You will assist in training, evaluating, and deploying models to production.",
        responsibilities: [
            "Preprocess large unstructured text and image datasets.",
            "Fine-tune PyTorch/TensorFlow models for specific classifications.",
            "Evaluate model performance metrics and create visualization dashboards.",
            "Optimize inference speeds for cloud deployment."
        ],
        eligibility: {
            education: "Master's",
            gpa: 8.5,
            skills: ["Python", "PyTorch", "SQL"],
            gradYear: [2026]
        },
        postedDate: "Just now"
    },
    {
        id: "int-004",
        title: "Data Analyst Intern",
        company: "Apex Analytics Group",
        logo: "📊",
        category: "Finance",
        location: "Remote",
        city: "New York",
        country: "United States",
        duration: "3 Months",
        stipend: "$3,500 / month",
        description: "Analyze market trends and customer behavior using statistical tools. You'll work closely with financial analysts to construct predictive models.",
        responsibilities: [
            "Query data warehouses using complex SQL logic.",
            "Create interactive dashboards in Tableau or PowerBI for stakeholders.",
            "Perform exploratory data analysis to identify pattern anomalies.",
            "Prepare weekly reports highlighting key operational metrics."
        ],
        eligibility: {
            education: "Bachelor's",
            gpa: 3.2, // out of 4.0 scale for US
            skills: ["Python", "SQL", "Tableau"],
            gradYear: [2026, 2027]
        },
        postedDate: "2 days ago"
    },
    {
        id: "int-005",
        title: "Product Marketing Intern",
        company: "Velo Scaleups",
        logo: "🚀",
        category: "Marketing",
        location: "Hybrid",
        city: "London",
        country: "United Kingdom",
        duration: "6 Months",
        stipend: "£1,800 / month",
        description: "Drive growth for our SaaS productivity tool. We need a creative storyteller to plan social campaigns, manage newsletters, and write compelling blog content.",
        responsibilities: [
            "Manage and curate content schedules for Twitter and LinkedIn.",
            "Conduct competitive analysis reports on rival product messaging.",
            "Assist in writing SEO-optimized blogs and landing page copies.",
            "Track, measure, and report email open-rates and website conversions."
        ],
        eligibility: {
            education: "Bachelor's",
            gpa: 6.5, // 65% equivalent
            skills: ["SEO", "Copywriting", "Marketing Analytics"],
            gradYear: [2025, 2026]
        },
        postedDate: "5 days ago"
    },
    {
        id: "int-006",
        title: "Backend (Node.js) Engineer Intern",
        company: "OctaNode Technologies",
        logo: "⚙️",
        category: "Tech",
        location: "Remote",
        city: "Pune",
        country: "India",
        duration: "6 Months",
        stipend: "₹28,000 / month",
        description: "Design and build microservices for our core API platform. Expect to work with high concurrency, Redis caching, and MongoDB schemas.",
        responsibilities: [
            "Develop secure and scalable RESTful API endpoints.",
            "Optimize MongoDB database queries and pipeline aggregations.",
            "Write robust unit tests to ensure high test coverage.",
            "Collaborate on CI/CD pipeline automations."
        ],
        eligibility: {
            education: "Bachelor's",
            gpa: 7.0,
            skills: ["Node.js", "MongoDB", "JavaScript"],
            gradYear: [2026, 2027]
        },
        postedDate: "1 week ago"
    },
    {
        id: "int-007",
        title: "HR Operations Associate",
        company: "GlobalTalent Co.",
        logo: "👥",
        category: "HR",
        location: "On-site",
        city: "Delhi NCR",
        country: "India",
        duration: "3 Months",
        stipend: "₹15,000 / month",
        description: "Learn candidate sourcing, screening, onboarding, and employee engagement models. Perfect role for HR graduates aiming to build a career in talent acquisition.",
        responsibilities: [
            "Source qualified candidates via job portals and LinkedIn.",
            "Schedule interviews and coordinate calendars for hiring managers.",
            "Help coordinate onboarding paperwork for new recruits.",
            "Draft employee communications and engagement newsletters."
        ],
        eligibility: {
            education: "Bachelor's",
            gpa: 6.0,
            skills: ["Communication", "MS Excel", "Sourcing"],
            gradYear: [2025, 2026]
        },
        postedDate: "4 days ago"
    }
];

const PREDEFINED_COUNTRIES = ["India", "United States", "United Kingdom"];
const PREDEFINED_CATEGORIES = ["Tech", "Design", "Marketing", "Finance", "HR"];
const PREDEFINED_LOCATIONS = ["Remote", "Hybrid", "On-site"];
const PREDEFINED_EDUCATIONS = ["Any", "Bachelor's", "Master's"];

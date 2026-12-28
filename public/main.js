const { createApp, ref, reactive, onMounted, onBeforeUnmount, nextTick } = Vue;

createApp({
    setup() {
        // ---------- Profile / About ----------
        const profile = reactive({
            headline: "Software Engineer · AWS & ITIL Certified",
            tagline: "Software Development graduate specializing in backend engineering, server networks, log analysis, and system administration — working mainly in Linux, Python, SQL, and Java.",
            about: [
                "I'm a Software Engineering graduate from Western Governors University with active AWS Cloud Practitioner and ITIL 4 Foundation certifications. I focus on backend software engineering, server networks, log analysis, and system administration.",
                "I'm proficient at diagnosing complex software issues using Java, Python, and SQL. Years of customer-facing leadership have taught me to stay calm in high-pressure environments, prioritize operational queues, and explain technical solutions clearly to teammates and end-users alike.",
                "Outside of work I run my own home server and Linux setups, and when I'm away from the keyboard you'll find me playing disc golf or games. I'm always eager to learn new things and take on challenging projects."
            ],
            resumeURL: "assets/Knapp%2C%20Parker%20SW.pdf"
        });

        const stats = [
            { value: "B.S.", label: "Software Engineering, WGU" },
            { value: "2", label: "Industry certifications" },
            { value: "7+", label: "Years of customer-facing experience" },
            { value: "7", label: "Featured projects" }
        ];

        // ---------- Experience ----------
        const experience = [
            {
                role: "Server",
                company: "Daniels Restaurant and Catering",
                dates: "Dec 2023 – Present",
                bullets: [
                    "Provide exceptional customer service to ensure a positive dining experience while managing high-volume client requests in a fast-paced environment.",
                    "Collaborate with kitchen staff to ensure accurate and timely order fulfillment, troubleshooting operational bottlenecks in real time.",
                    "Maintain knowledge of menu offerings and specials to assist customers with selections."
                ]
            },
            {
                role: "Service Leader",
                company: "Lowes Foods",
                dates: "Aug 2019 – Oct 2023",
                bullets: [
                    "Resolved customer issues effectively, maintaining high customer satisfaction and acting as the primary escalation point for the shift.",
                    "Managed cash handling responsibilities, ensuring accuracy in daily cash counts and end-of-day reconciliation.",
                    "Provided leadership and guidance to team members during shifts.",
                    "Implemented operational procedures to enhance store efficiency."
                ]
            }
        ];

        // ---------- Projects ----------
        const projects = [
            {
                name: "Home Server & Linux Infrastructure",
                icon: "fas fa-server",
                bullets: [
                    "Architect and maintain local server infrastructure running Home Assistant OS, managing network-attached storage (NAS) and automating local IoT deployments.",
                    "Configured customized Linux environments (Arch Linux, CachyOS) with tiling window managers (Qtile, Hyprland) and custom Bash scripting for optimized performance.",
                    "Built and configured dedicated hardware running Batocera Linux for console emulation."
                ],
                technologies: ["Linux", "Home Assistant OS", "NAS", "Bash", "Hyprland", "Qtile"]
            },
            {
                name: "Data Automation Scripting",
                icon: "fab fa-python",
                bullets: [
                    "Developed a custom Python automation script using ExifTool to batch-process and parse metadata, then chronologically restructure large local data directories based on timestamp attributes."
                ],
                technologies: ["Python", "ExifTool"]
            },
            {
                name: "Blood on the Clocktower Autohost",
                icon: "fas fa-moon",
                bullets: [
                    "Built a real-time multiplayer web application that automates the Storyteller role for the social deduction game Blood on the Clocktower, using Node.js, Express, and Socket.IO to manage game rooms, night order, and player abilities.",
                    "Designed a modular rules engine validated with property-based testing (fast-check) against 27 correctness properties covering role abilities, poisoning, and win conditions."
                ],
                technologies: ["Node.js", "Express", "Socket.IO", "JavaScript", "fast-check", "Tailwind CSS"],
                link: "https://github.com/parkerk23/BOtCTAutohost",
                demo: "https://d17assertqpyoo.cloudfront.net"
            },
            {
                name: "MovieStat",
                icon: "fas fa-film",
                bullets: [
                    "Built a mobile application to rate actors and recommend movies, using Java, SQL, and Spring Boot to query and retrieve user-generated data relationships."
                ],
                technologies: ["Java", "SQL", "Spring Boot"],
                link: "https://github.com/parkerk23/Moviestat"
            },
            {
                name: "Anthesis",
                icon: "fas fa-seedling",
                bullets: [
                    "Developed a social media application for sharing hobbies with an incentivized leveling system."
                ],
                technologies: ["Dart", "Flutter", "Supabase"],
                demo: "https://d1fcywd585eoad.cloudfront.net"
            },
            {
                name: "TipTracker",
                icon: "fas fa-receipt",
                bullets: [
                    "Built a tip tracker for restaurant and bar shifts that logs cash, card, and hours, then shows hourly rates, best days, and slow seasons.",
                    "Runs on AWS with a Cognito login, API Gateway, Lambda, and DynamoDB. The live app is private, so visitors will see the sign-in page."
                ],
                technologies: ["JavaScript", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito"],
                link: "https://github.com/parkerk23/TipTracker",
                demo: "https://d350v64j64q1gt.cloudfront.net"
            },
            {
                name: "parkerkn.app",
                icon: "fas fa-globe",
                bullets: [
                    "Deployed this personal resume web application to showcase technical projects and documentation."
                ],
                technologies: ["Vue.js", "Node.js", "HTML5", "CSS"],
                link: "https://github.com/parkerk23/parkerkn.app",
                demo: "https://parkerkn.app"
            }
        ];

        // ---------- Skills ----------
        const skills = [
            {
                name: "Infrastructure & OS",
                icon: "fas fa-server",
                items: ["Linux (Arch, CachyOS, Batocera)", "AWS", "NAS", "Local Server Administration", "Docker", "Git", "PowerShell"]
            },
            {
                name: "Programming & Scripting",
                icon: "fas fa-code",
                items: ["Python", "Java", "JavaScript", "Bash", "C++", "Lua"]
            },
            {
                name: "Frameworks & Tools",
                icon: "fas fa-layer-group",
                items: ["Spring Boot", "Node.js", "Vue", "React", "Angular", "ExifTool", "Supabase"]
            },
            {
                name: "Databases",
                icon: "fas fa-database",
                items: ["SQL", "MySQL"]
            }
        ];

        // ---------- Certifications & Education ----------
        const certifications = [
            { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "October 2025", icon: "fab fa-aws" },
            { name: "ITIL 4 Foundation", issuer: "PeopleCert", date: "December 2025", icon: "fas fa-certificate" }
        ];

        const education = [
            { school: "Western Governors University", detail: "B.S. Software Engineering", dates: "Completed February 2026" },
            { school: "Wake Technical Community College", detail: "Coursework focusing on software engineering", dates: "2022 – 2024" }
        ];

        // ---------- Contact ----------
        const contact = {
            email: "parkerknappprof@gmail.com",
            phone: "(919)-633-4191",
            linkedin: "https://www.linkedin.com/in/parker-knapp-349b84172/",
            github: "https://github.com/parkerk23"
        };

        // ---------- Quotes ----------
        const quotes = [
            { text: "Victorious warriors win first and then go to war, while defeated warriors go to war first and then seek to win.", author: "Sun Tzu" },
            { text: "Everything we hear is an opinion, not a fact. Everything we see is a perspective, not the truth.", author: "Marcus Aurelius" },
            { text: "In a closed society where everybody's guilty, the only crime is getting caught. In a world of thieves, the only final sin is stupidity.", author: "Hunter S. Thompson" },
            { text: "It's the basic condition of life to be required to violate our own identity.", author: "Philip K. Dick" },
            { text: "Any decent politician is masochistic enough to dream now and then of going down in flames while the angels sing.", author: "Isaac Asimov" },
            { text: "We get into the habit of living before acquiring the habit of thinking.", author: "Albert Camus" },
            { text: "It strikes me profoundly that the world is more often than not a bad and cruel place.", author: "Bret Easton Ellis" }
        ];
        const currentQuote = ref(quotes[Math.floor(Math.random() * quotes.length)]);

        // ---------- Navigation state ----------
        const sections = [
            { id: "about", label: "About" },
            { id: "experience", label: "Experience" },
            { id: "projects", label: "Projects" },
            { id: "skills", label: "Skills" },
            { id: "credentials", label: "Credentials" },
            { id: "contact", label: "Contact" }
        ];
        const activeSection = ref("");
        const scrolled = ref(false);
        const menuOpen = ref(false);
        const year = new Date().getFullYear();

        let quoteTimer, sectionObserver, revealObserver;
        const onScroll = () => { scrolled.value = window.scrollY > 10; };

        onMounted(async () => {
            await nextTick();

            quoteTimer = setInterval(() => {
                let next;
                do { next = quotes[Math.floor(Math.random() * quotes.length)]; }
                while (next.text === currentQuote.value.text);
                currentQuote.value = next;
            }, 10000);

            window.addEventListener("scroll", onScroll, { passive: true });
            onScroll();

            // Highlight the nav link for the section currently in view
            sectionObserver = new IntersectionObserver((entries) => {
                entries.forEach((e) => { if (e.isIntersecting) activeSection.value = e.target.id; });
            }, { rootMargin: "-45% 0px -50% 0px" });
            sections.forEach((s) => {
                const el = document.getElementById(s.id);
                if (el) sectionObserver.observe(el);
            });

            // Fade elements in as they scroll into view
            revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("visible");
                        revealObserver.unobserve(e.target);
                    }
                });
            }, { threshold: 0.12 });
            document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
        });

        onBeforeUnmount(() => {
            clearInterval(quoteTimer);
            window.removeEventListener("scroll", onScroll);
            sectionObserver && sectionObserver.disconnect();
            revealObserver && revealObserver.disconnect();
        });

        return {
            profile, stats, experience, projects, skills, certifications, education,
            contact, currentQuote, sections, activeSection, scrolled, menuOpen, year
        };
    }
}).mount("#app");

export const CONFIG = {
  personal: {
    name: "Sajin MK",
    tagline: "Building ideas. Solving problems. Creating things worth remembering.",
    email: "sajin.mk06@gmail.com",
    githubUsername: "sajinzx",
    linkedinUsername: "sajin-mk",
    about: "I am an Integrated M.Sc. Software Systems student at PSG College of Technology, Coimbatore (8.67 CGPA), and a software systems student who connects dots quickly and applies intuition to turn ambiguous problems into working software. I am strong in C++, Python and Java, with full-stack and data-driven research projects, startup exposure through business and founder's-office roles, and wins in paper and pitch competitions. I currently serve as Secretary of the Computational Sciences Association.",
    resumeUrl: "resume.pdf"
  },
  assets: {
    heroCharacterImage: "assets/characters/michael-corleone.jpg",
    officeBackground: "assets/3d/office.jpg",
    deskForeground: "assets/3d/desk.jpg"
  },
  skills: [
    {
      category: "Languages",
      items: ["C++", "C", "Python", "Java", "JavaScript", "TypeScript", "SQL"]
    },
    {
      category: "Core CS",
      items: ["Data Structures & Algorithms", "OOP", "Operating Systems", "DBMS", "Low-latency C++"]
    },
    {
      category: "Backend & Web",
      items: ["Node.js", "Express.js", "REST APIs", "JWT / OAuth", "React.js", "FastAPI"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB", "OracleDB"]
    },
    {
      category: "Data & ML",
      items: ["NumPy", "Pandas", "SciPy", "scikit-learn", "Matplotlib", "Clustering, PCA, Hypothesis Testing"]
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub Actions (CI)", "VS Code", "Claude Code", "Linux", "Windows"]
    }
  ],
  projects: [
    {
      name: "Hierarchical Clustering for Dimensionality Reduction of the S&P 500",
      category: "ML",
      status: "Research Work",
      tech: "Python / Clustering / Portfolio Optimization",
      highlights: [
        "Reduced a 314-stock S&P 500 universe (2015-2025) to 49 clusters using Ward hierarchical clustering on a correlation distance; the number of clusters was chosen by silhouette score, and the clusters matched industry sectors with no labels supplied.",
        "Built a two-stage minimum variance optimizer (within clusters, then across clusters) so that only small, well-conditioned covariance matrices are inverted; compared two long-only constraint methods (truncation vs. iterative exclusion).",
        "Cut annualized volatility to 13.1-14.0% vs. 18.0% for the index; reached an out-of-sample Sharpe ratio of 1.23; Ward clustering outscored K-Means and DBSCAN on silhouette."
      ],
      liveUrl: null,
      url: null
    },
    {
      name: "ServiGo - Vehicle Service Marketplace",
      category: "Web",
      status: "Live",
      tech: "React, Express, TypeScript, PostgreSQL, FastAPI",
      highlights: [
        "USP: matches a customer's vehicle fault to the best nearby verified workshop, with a price and time estimate, instead of the rating-only matching in v1.",
        "On a simulated week (1,262 bookings, 150 workshops), tuned matching cut mean ETA from 26.9 to 5.1 min, lifted offer acceptance from 31.7% to 76.2% and cut job-share Gini (fairness) from 0.89 to 0.28.",
        "Reliable by design: transactional-outbox queue with retries, a double-entry ledger that balances to zero across 1,000 simulated payments, and 7 ML models, each behind a rule-based fallback."
      ],
      liveUrl: "https://servigo-sajinzxs-projects.vercel.app/",
      url: "https://github.com/sajinzx/Servigo"
    },
    {
      name: "AlmaMatters - Alumni-Student Networking Platform",
      category: "Web",
      status: "Live",
      tech: "React, Node.js, Express, PostgreSQL",
      highlights: [
        "USP: one platform where institutions, alumni and students connect, with mentorship, jobs and messaging in one place.",
        "3 role-based portals (student, alumni, admin) with JWT and Google sign-in.",
        "Backed by 66 REST endpoints across 12 modules and a 35-table PostgreSQL schema, with 15 database triggers keeping like and comment counts consistent."
      ],
      liveUrl: "https://alma-matters-v1.vercel.app/",
      url: "https://github.com/sajinzx/AlmaMatters"
    }
  ],
  experience: [
    {
      role: "Secretary",
      org: "Computational Sciences Association",
      period: "Aug 2026 - Present",
      description: "Serving as Secretary of the Computational Sciences Association."
    },
    {
      role: "Business Strategist",
      org: "Acala Solutions",
      period: "Jun 2026 - Nov 2026",
      description: "Developed business leads and converted 4 clients."
    },
    {
      role: "Founder's Office Intern",
      org: "ZeroMOQ",
      period: "Dec 2025 - Jun 2026",
      description: "Prepared reports and contributed to platform development."
    },
    {
      role: "Marketing Intern",
      org: "Farmley",
      period: "Jul 2025 - Dec 2025",
      description: "Managed the Peelamedu region's go-to-market."
    },
    {
      role: "SEO Analyst",
      org: "GOAT Robotics",
      period: "May 2025 - Jun 2025",
      description: "Optimized pages for search ranking with the founders."
    }
  ],
  interests: [
    { title: "Technology", icon: "laptop" },
    { title: "Artificial Intelligence", icon: "brain" },
    { title: "Startups & Innovation", icon: "rocket" },
    { title: "Books", icon: "book" },
    { title: "Movies / Cinema", icon: "film" },
    { title: "Problem Solving", icon: "puzzle" },
    { title: "Electronics / IoT", icon: "cpu" },
    { title: "Entrepreneurship", icon: "briefcase" }
  ],
  books: [
    {
      title: "Ikigai",
      author: "Héctor García & Francesc Miralles",
      genre: "Self-Help",
      rating: "4.5/5",
      takeaway: "A meaningful life lives where what you love, what you're good at and what the world needs meet.",
      status: "Read"
    },
    {
      title: "The Compounding Effect",
      author: "Darren Hardy",
      genre: "Personal Growth",
      rating: "4/5",
      takeaway: "Small, consistent choices repeated over time quietly produce extraordinary results.",
      status: "Read"
    },
    {
      title: "The Monk Who Sold His Ferrari",
      author: "Robin Sharma",
      genre: "Personal Growth",
      rating: "5/5",
      takeaway: "Live with purpose, discipline and presence - success means little without a balanced life.",
      status: "Read"
    }
  ],
  achievements: [
    {
      year: "Oct 2026",
      title: "Winner - CommitCon, GitHub Club",
      description: "Won CommitCon, the GitHub Club competition (2026-27)."
    },
    {
      year: "2025-26",
      title: "Runner-up - IEEE InnovateX Paper Presentation",
      description: "Runner-up in the IEEE InnovateX paper presentation event."
    },
    {
      year: "2025-26",
      title: "Winner - Kriya Think Build Pitch",
      description: "Won the Think Build Pitch competition at Kriya."
    },
    {
      year: "2024-25",
      title: "Winner - Melinia Pitch-Pit",
      description: "Won the Pitch-Pit pitching competition at Melinia."
    },
    {
      year: "2023-24",
      title: "Student Ambassador",
      description: "Represented the institution as a Student Ambassador."
    }
  ]
};

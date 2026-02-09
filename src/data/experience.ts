// Shashank N U - Professional Experience Data

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  startDate: string;
  endDate: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  color: "green" | "amber" | "blue";
  logo?: string;
}

export const experiences: Experience[] = [
  {
    id: "tcs",
    company: "Tata Consultancy Services",
    role: "Assistant System Engineer",
    duration: "Jun 2025 - Present",
    startDate: "2025-06",
    endDate: "Present",
    location: "Bengaluru, Karnataka",
    responsibilities: [
      "Part of Enterprise Solutions Unit (ESU) in SAP domain",
      "ServiceNow ticketing and enterprise support workflows",
      "Java training and test automation development",
      "Building SDET career path with modern testing frameworks",
    ],
    technologies: ["SAP", "ServiceNow", "Java", "Testing", "Playwright"],
    color: "green",
  },
  {
    id: "infosys",
    company: "Infosys",
    role: "System Associate",
    duration: "Mar 2022 - Jun 2023",
    startDate: "2022-03",
    endDate: "2023-06",
    location: "Bengaluru, Karnataka",
    responsibilities: [
      "QA testing and defect management for enterprise applications",
      "Executed comprehensive test cases across multiple modules",
      "Collaborated with development teams for root cause analysis",
      "Maintained detailed defect documentation and tracking",
    ],
    technologies: ["JIRA", "Manual Testing", "SQL", "Test Case Design"],
    color: "amber",
  },
  {
    id: "codsoft",
    company: "Codsoft",
    role: "Data Science Intern",
    duration: "Jun 2024 - Jul 2024",
    startDate: "2024-06",
    endDate: "2024-07",
    location: "Remote",
    responsibilities: [
      "Developed machine learning models for data analysis",
      "Worked with Python libraries for data visualization",
      "Applied statistical methods to derive insights",
      "Collaborated on data-driven project deliverables",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Jupyter", "Machine Learning"],
    color: "blue",
  },
];

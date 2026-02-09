// Shashank N U - Projects Data

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  impact: string[];
  technologies: string[];
  links: {
    github?: string;
    live?: string;
    caseStudy?: string;
  };
  featured: boolean;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "astratestx",
    title: "AstraTestX",
    tagline: "Scalable Test Automation Framework",
    description: `A production-grade testing framework built with Playwright and TypeScript, designed for end-to-end web flow reliability testing. Features CI/CD integration via GitHub Actions, custom test utilities, dynamic data handling, and comprehensive test report generation. Achieves cross-browser consistency through well-designed abstraction layers.`,
    impact: [
      "100% E2E coverage across critical web flows",
      "40% reduction in regression testing time",
      "Zero-click CI/CD integration with GitHub Actions",
      "Cross-browser compatibility (Chrome, Firefox, Safari)",
    ],
    technologies: [
      "Playwright",
      "TypeScript",
      "GitHub Actions",
      "CI/CD",
      "Node.js",
    ],
    links: {
      github: "https://github.com/shashanknu/astratestx",
    },
    featured: true,
  },
  {
    id: "organico",
    title: "Organico",
    tagline: "E-commerce Testing Suite",
    description: `Comprehensive manual testing project for an organic products e-commerce platform. Developed detailed test cases covering end-to-end workflows including user authentication, product browsing, cart management, and checkout processes.`,
    impact: [
      "Complete test case documentation for all user flows",
      "Identified critical bugs in checkout process",
      "Improved user experience through systematic testing",
    ],
    technologies: [
      "Manual Testing",
      "Test Case Design",
      "Bug Reporting",
      "JIRA",
    ],
    links: {
      github: "https://github.com/shashanknu/organico",
    },
    featured: false,
  },
];

// Shashank N U - Skills Data

export interface Skill {
  name: string;
  level: number; // 0-100
  category: "testing" | "programming" | "tools" | "web";
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "testing",
    title: "Testing Excellence",
    icon: "CheckCircle2",
    skills: [
      { name: "Playwright", level: 90, category: "testing" },
      { name: "Test Automation", level: 85, category: "testing" },
      { name: "SDLC/STLC", level: 90, category: "testing" },
      { name: "Manual Testing", level: 85, category: "testing" },
      { name: "Regression Testing", level: 85, category: "testing" },
      { name: "Defect Management", level: 90, category: "testing" },
    ],
  },
  {
    id: "programming",
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "TypeScript", level: 85, category: "programming" },
      { name: "JavaScript", level: 80, category: "programming" },
      { name: "Python", level: 75, category: "programming" },
      { name: "Java", level: 70, category: "programming" },
      { name: "C++", level: 65, category: "programming" },
      { name: "SQL", level: 80, category: "programming" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "Wrench",
    skills: [
      { name: "Git/GitHub", level: 90, category: "tools" },
      { name: "GitHub Actions", level: 85, category: "tools" },
      { name: "JIRA", level: 85, category: "tools" },
      { name: "VS Code", level: 95, category: "tools" },
      { name: "Figma", level: 60, category: "tools" },
      { name: "Jupyter", level: 70, category: "tools" },
    ],
  },
  {
    id: "web",
    title: "Web Technologies",
    icon: "Globe",
    skills: [
      { name: "HTML", level: 85, category: "web" },
      { name: "CSS", level: 80, category: "web" },
      { name: "React", level: 70, category: "web" },
      { name: "Node.js", level: 75, category: "web" },
      { name: "REST APIs", level: 80, category: "web" },
    ],
  },
];

// Flat list of all skills for filtering
export const allSkills = skillCategories.flatMap((cat) => cat.skills);

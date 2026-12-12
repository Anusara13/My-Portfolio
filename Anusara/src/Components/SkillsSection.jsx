import { useState } from "react";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const skills = [
  {
    name: "HTML/CSS",
    category: "frontend",
    logos: [
      { Icon: SiHtml5, colorClass: "text-[#E34F26]" },
      { Icon: SiCss, colorClass: "text-[#1572B6]" },
    ],
  },
  {
    name: "JavaScript",
    category: "frontend",
    logos: [{ Icon: SiJavascript, colorClass: "text-[#F7DF1E]" }],
  },
  {
    name: "React",
    category: "frontend",
    logos: [{ Icon: SiReact, colorClass: "text-[#61DAFB]" }],
  },
  {
    name: "TypeScript",
    category: "frontend",
    logos: [{ Icon: SiTypescript, colorClass: "text-[#3178C6]" }],
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    logos: [{ Icon: SiTailwindcss, colorClass: "text-[#06B6D4]" }],
  },
  {
    name: "Next.js",
    category: "frontend",
    logos: [{ Icon: SiNextdotjs, colorClass: "text-foreground" }],
  },

  {
    name: "Node.js",
    category: "backend",
    logos: [{ Icon: SiNodedotjs, colorClass: "text-[#339933]" }],
  },
  {
    name: "Express",
    category: "backend",
    logos: [{ Icon: SiExpress, colorClass: "text-foreground" }],
  },
  {
    name: "MongoDB",
    category: "backend",
    logos: [{ Icon: SiMongodb, colorClass: "text-[#47A248]" }],
  },
  {
    name: "PostgreSQL",
    category: "backend",
    logos: [{ Icon: SiPostgresql, colorClass: "text-[#4169E1]" }],
  },
  {
    name: "GraphQL",
    category: "backend",
    logos: [{ Icon: SiGraphql, colorClass: "text-[#E10098]" }],
  },

  {
    name: "Git/GitHub",
    category: "tools",
    logos: [
      { Icon: SiGit, colorClass: "text-[#F05032]" },
      { Icon: SiGithub, colorClass: "text-foreground" },
    ],
  },
  {
    name: "Docker",
    category: "tools",
    logos: [{ Icon: SiDocker, colorClass: "text-[#2496ED]" }],
  },
  {
    name: "Figma",
    category: "tools",
    logos: [{ Icon: SiFigma, colorClass: "text-[#F24E1E]" }],
  },
  {
    name: "VS Code",
    category: "tools",
    logos: [{ Icon: VscVscode, colorClass: "text-[#007ACC]" }],
  },
];

const categories = ["all", "frontend", "backend", "tools"];

export const SkillSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) =>
      activeCategory === "all" ||
      skill.category === activeCategory
  );

  return (
    <section
      id="skills"
      className="py-24 px-16 relative "
    >
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full transition-colors duration-300 capitalize ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary/90"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group bg-card/80 backdrop-blur-sm border border-border/60 p-4 rounded-xl shadow-sm card-hover hover:border-primary/50 transition-all duration-300 flex items-center gap-4 w-full"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/70 flex items-center justify-center gap-1 shrink-0 transition-transform duration-300 group-hover:scale-110">
                {skill.logos.map(({ Icon, colorClass }, index) => (
                  <Icon
                    key={index}
                    aria-hidden="true"
                    className={`${
                      skill.logos.length > 1 ? "text-xl" : "text-2xl"
                    } ${colorClass}`}
                  />
                ))}
              </div>

              <h3 className="font-semibold text-lg text-left">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
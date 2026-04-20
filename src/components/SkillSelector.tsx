import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

const ALL_SKILLS = [
  "C", "C++", "Python", "Java", "JavaScript", "TypeScript", "HTML/CSS",
  "React", "Angular", "Vue.js", "Node.js", "Express.js", "Django", "Flask",
  "Spring Boot", "SQL", "MongoDB", "PostgreSQL", "MySQL", "Firebase",
  "AWS", "Azure", "Docker", "Kubernetes", "Git", "Linux",
  "Data Science", "Machine Learning", "Deep Learning", "NLP",
  "Computer Vision", "TensorFlow", "PyTorch", "Pandas", "NumPy",
  "Full Stack", "DevOps", "Cloud Computing", "Cybersecurity",
  "Blockchain", "IoT", "Android", "iOS", "Flutter", "React Native",
  "Power BI", "Tableau", "R", "MATLAB", "Figma", "UI/UX Design",
];

interface SkillSelectorProps {
  selectedSkills: string[];
  onSkillsChange: (skills: string[]) => void;
}

const SkillSelector = ({ selectedSkills, onSkillsChange }: SkillSelectorProps) => {
  const [search, setSearch] = useState("");

  const filteredSkills = useMemo(
    () => ALL_SKILLS.filter((s) => s.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const toggle = (skill: string) => {
    onSkillsChange(
      selectedSkills.includes(skill)
        ? selectedSkills.filter((s) => s !== skill)
        : [...selectedSkills, skill]
    );
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {selectedSkills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedSkills.map((skill) => (
            <button
              key={skill}
              onClick={() => toggle(skill)}
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
            >
              {skill}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-1">
        {filteredSkills.map((skill) => (
          <button
            key={skill}
            onClick={() => toggle(skill)}
            className={`rounded-lg px-3 py-2 text-sm text-left transition-all ${
              selectedSkills.includes(skill)
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {skill}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SkillSelector;

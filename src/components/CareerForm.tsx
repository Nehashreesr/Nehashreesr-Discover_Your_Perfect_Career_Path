import { useState, useMemo } from "react";
import { Sparkles, Heart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SkillSelector from "./SkillSelector";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";


const SKILL_TO_INTERESTS: Record<string, string[]> = {
  "C": ["Embedded Systems", "Robotics", "IoT", "Game Development"],
  "C++": ["Embedded Systems", "Game Development", "Robotics", "IoT"],
  "Python": ["Data Science", "Machine Learning", "Artificial Intelligence", "Web Development", "DevOps"],
  "Java": ["Web Development", "Mobile Development", "Cloud Computing", "DevOps"],
  "JavaScript": ["Web Development", "Mobile Development", "UI/UX Design", "Game Development"],
  "TypeScript": ["Web Development", "Mobile Development", "UI/UX Design"],
  "HTML/CSS": ["Web Development", "UI/UX Design"],
  "React": ["Web Development", "Mobile Development", "UI/UX Design"],
  "Angular": ["Web Development", "UI/UX Design"],
  "Vue.js": ["Web Development", "UI/UX Design"],
  "Node.js": ["Web Development", "Cloud Computing", "DevOps"],
  "Express.js": ["Web Development", "Cloud Computing"],
  "Django": ["Web Development", "Data Science"],
  "Flask": ["Web Development", "Data Science", "Machine Learning"],
  "Spring Boot": ["Web Development", "Cloud Computing", "DevOps"],
  "SQL": ["Database Administration", "Data Science", "Web Development"],
  "MongoDB": ["Database Administration", "Web Development", "Cloud Computing"],
  "PostgreSQL": ["Database Administration", "Web Development", "Cloud Computing"],
  "MySQL": ["Database Administration", "Web Development"],
  "Firebase": ["Mobile Development", "Web Development", "Cloud Computing"],
  "AWS": ["Cloud Computing", "DevOps", "Cybersecurity"],
  "Azure": ["Cloud Computing", "DevOps", "Cybersecurity"],
  "Docker": ["DevOps", "Cloud Computing"],
  "Kubernetes": ["DevOps", "Cloud Computing"],
  "Git": ["Web Development", "DevOps"],
  "Linux": ["DevOps", "Cybersecurity", "Networking", "Cloud Computing"],
  "Data Science": ["Data Science", "Machine Learning", "Artificial Intelligence"],
  "Machine Learning": ["Machine Learning", "Artificial Intelligence", "Data Science"],
  "Deep Learning": ["Artificial Intelligence", "Machine Learning", "Data Science"],
  "NLP": ["Artificial Intelligence", "Machine Learning", "Data Science"],
  "Computer Vision": ["Artificial Intelligence", "Machine Learning", "Robotics"],
  "TensorFlow": ["Machine Learning", "Artificial Intelligence", "Data Science"],
  "PyTorch": ["Machine Learning", "Artificial Intelligence", "Data Science"],
  "Pandas": ["Data Science", "Machine Learning"],
  "NumPy": ["Data Science", "Machine Learning"],
  "Full Stack": ["Web Development", "Mobile Development", "Cloud Computing", "DevOps"],
  "DevOps": ["DevOps", "Cloud Computing", "Cybersecurity"],
  "Cloud Computing": ["Cloud Computing", "DevOps"],
  "Cybersecurity": ["Cybersecurity", "Networking", "Cloud Computing"],
  "Blockchain": ["Blockchain", "Cybersecurity", "Web Development"],
  "IoT": ["IoT", "Embedded Systems", "Robotics"],
  "Android": ["Mobile Development", "UI/UX Design"],
  "iOS": ["Mobile Development", "UI/UX Design"],
  "Flutter": ["Mobile Development", "UI/UX Design"],
  "React Native": ["Mobile Development", "UI/UX Design"],
  "Power BI": ["Data Science", "Database Administration"],
  "Tableau": ["Data Science", "Database Administration"],
  "R": ["Data Science", "Machine Learning"],
  "MATLAB": ["Data Science", "Embedded Systems", "Robotics"],
  "Figma": ["UI/UX Design", "Web Development"],
  "UI/UX Design": ["UI/UX Design", "Web Development", "Mobile Development"],
};

const INTEREST_TO_CAREERS: Record<string, string[]> = {
  "Web Development": ["Full Stack Developer", "Frontend Engineer", "Backend Developer"],
  "Mobile Development": ["Mobile App Developer", "iOS Developer", "Android Developer"],
  "Data Science": ["Data Scientist", "Data Analyst", "Business Intelligence Analyst"],
  "Machine Learning": ["ML Engineer", "AI Research Scientist", "Data Scientist"],
  "Artificial Intelligence": ["AI Engineer", "NLP Specialist", "Computer Vision Engineer"],
  "Cloud Computing": ["Cloud Architect", "Cloud Engineer", "Solutions Architect"],
  "DevOps": ["DevOps Engineer", "Site Reliability Engineer", "Platform Engineer"],
  "Cybersecurity": ["Security Analyst", "Penetration Tester", "Security Engineer"],
  "UI/UX Design": ["UX Designer", "UI Developer", "Product Designer"],
  "Embedded Systems": ["Embedded Systems Engineer", "Firmware Developer", "Hardware Engineer"],
  "Robotics": ["Robotics Engineer", "Automation Engineer", "Control Systems Engineer"],
  "IoT": ["IoT Developer", "IoT Architect", "Embedded IoT Engineer"],
  "Game Development": ["Game Developer", "Game Designer", "Unity Developer"],
  "Blockchain": ["Blockchain Developer", "Smart Contract Engineer", "Web3 Developer"],
  "Database Administration": ["Database Administrator", "Data Engineer", "Database Developer"],
  "Networking": ["Network Engineer", "Network Administrator", "Systems Administrator"],
};
export interface CareerPath {
  role: string;
  description: string;
  matchPercentage: number;
  salaryRange: string;
  demand: string;
  skillsToLearn: { name: string; importance: string; reason: string }[];
  jobLinks: { platform: string; url: string }[];
}

export interface PredictionResult {
  careers: CareerPath[];
}

interface CareerFormProps {
  onResult: (result: PredictionResult) => void;
}

const CareerForm = ({ onResult }: CareerFormProps) => {
  const [skills, setSkills] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const relevantInterests = useMemo(() => {
    const interestSet = new Set<string>();
    skills.forEach((skill) => {
      const mapped = SKILL_TO_INTERESTS[skill];
      if (mapped) mapped.forEach((i) => interestSet.add(i));
    });
    return Array.from(interestSet).sort();
  }, [skills]);

  // Remove interests that are no longer relevant when skills change
  const filteredInterests = useMemo(
    () => interests.filter((i) => relevantInterests.includes(i)),
    [interests, relevantInterests]
  );

  const previewCareers = useMemo(() => {
    const careerSet = new Set<string>();
    filteredInterests.forEach((interest) => {
      const careers = INTEREST_TO_CAREERS[interest];
      if (careers) careers.forEach((c) => careerSet.add(c));
    });
    return Array.from(careerSet).slice(0, 8);
  }, [filteredInterests]);

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = async () => {
    if (skills.length === 0) return toast.error("Please select at least one skill");
    if (interests.length === 0) return toast.error("Please select at least one interest");

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("career-predict", {
        body: { skills, interests: filteredInterests },
      });

      if (error) throw error;
      console.log("career-predict response:", JSON.stringify(data));
      // Handle both wrapped and unwrapped response formats
      const result: PredictionResult = data?.careers
        ? data
        : { careers: [data] };
      if (!result.careers || result.careers.length === 0) {
        throw new Error("No career predictions returned");
      }
      onResult(result);
    } catch (err: any) {
      console.error(err);
      toast.error("Failed to get prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 space-y-8 pb-12">
      {/* Step 1 */}
      <div className="card-elevated rounded-2xl p-6 md:p-8 transition-shadow">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">1</span>
          <h2 className="font-display text-xl font-bold">Select Your Technical Skills</h2>
        </div>
        <SkillSelector selectedSkills={skills} onSkillsChange={setSkills} />
      </div>

      {/* Step 2 - Areas of Interest (shown after skills selected) */}
      {skills.length > 0 && relevantInterests.length > 0 && (
        <div className="card-elevated rounded-2xl p-6 md:p-8 transition-shadow animate-fade-up">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
            <Heart className="h-5 w-5 text-pink-500" />
            <h2 className="font-display text-xl font-bold">Areas of Interest</h2>
            <span className="text-sm text-muted-foreground">(based on your skills)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {relevantInterests.map((interest) => (
              <button
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  interests.includes(interest)
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>
      )}


      {skills.length > 0 && interests.length > 0 && (
        <div className="text-center animate-fade-in">
          <Button
            variant="gradient"
            size="lg"
            onClick={handleSubmit}
            disabled={loading}
            className="min-w-[240px] h-14 text-base font-semibold rounded-xl"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                Predict My Career Path
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default CareerForm;

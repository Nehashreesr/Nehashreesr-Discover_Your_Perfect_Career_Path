import { useState } from "react";
import { Target, Lightbulb, Building2, ExternalLink, ArrowLeft, Star, TrendingUp, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PredictionResult, CareerPath } from "./CareerForm";

interface ResultsSectionProps {
  result: PredictionResult;
  onReset: () => void;
}

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  LinkedIn: <Building2 className="h-6 w-6" />,
  Indeed: <Building2 className="h-6 w-6" />,
  SimplyHired: <Building2 className="h-6 w-6" />,
  Naukri: <Building2 className="h-6 w-6" />,
};

const ResultsSection = ({ result, onReset }: ResultsSectionProps) => {
  const careers = result?.careers ?? [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected: CareerPath | undefined = careers[selectedIndex];

  return (
    <div className="max-w-5xl mx-auto px-4 pb-16 animate-fade-up">
      {/* Header */}
      <div className="text-center mb-10">
        <Button variant="ghost" onClick={onReset} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Start Over
        </Button>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold mb-2">Your Career Analysis Results</h1>
        <p className="text-muted-foreground">Based on your profile, here are the best matching career paths</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Left: Career Paths */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-5 w-5 text-primary" />
            <h2 className="font-display text-lg font-bold">Predicted Career Paths</h2>
          </div>

          {careers.map((career, i) => (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              className={`w-full text-left rounded-xl border-2 p-5 transition-all ${
                selectedIndex === i
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <div className="flex items-start justify-between mb-1">
                <div className="flex items-center gap-2">
                  {i === 0 && <span className="text-xl">🏆</span>}
                  <h3 className="font-display font-bold text-base">{career.role}</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-primary">{career.matchPercentage}%</span>
                  <p className="text-xs text-muted-foreground">match</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{career.description}</p>
              {/* Progress bar */}
              <div className="w-full h-2 bg-secondary rounded-full mb-3">
                <div
                  className="h-2 bg-primary rounded-full transition-all"
                  style={{ width: `${career.matchPercentage}%` }}
                />
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <DollarSign className="h-3.5 w-3.5" />
                  {career.salaryRange}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 text-accent px-2.5 py-0.5 text-xs font-semibold">
                  <TrendingUp className="h-3 w-3" />
                  {career.demand}
                </span>
              </div>
              {selectedIndex === i && (
                <p className="text-xs text-primary mt-3 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Click to see skill recommendations and job links
                </p>
              )}
            </button>
          ))}
        </div>

        {/* Right: Details for selected career */}
        {selected && (
          <div className="lg:col-span-3 space-y-6">
            {/* Skills to Learn */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <h2 className="font-display text-lg font-bold">Skills to Learn for {selected.role}</h2>
              </div>
              <div className="space-y-3">
                {selected.skillsToLearn.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-secondary/50"
                  >
                    <Star className="h-5 w-5 text-amber-400 mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-sm">{skill.name}</span>
                        <span className="rounded-full bg-amber-100 text-amber-700 px-2.5 py-0.5 text-xs font-semibold">
                          {skill.importance}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{skill.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Job Links */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-5">
                <Building2 className="h-5 w-5 text-primary" />
                <h2 className="font-display text-lg font-bold">Find {selected.role} Jobs</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {selected.jobLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-background p-5 hover:border-primary/40 hover:shadow-sm transition-all group"
                  >
                    {PLATFORM_ICONS[link.platform] || <Building2 className="h-6 w-6" />}
                    <span className="font-semibold text-sm">{link.platform}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center mt-4">
                Links open in a new tab with your predicted role as the search query
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsSection;

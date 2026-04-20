import { useState } from "react";
import { Map } from "lucide-react";
import DomainRoadmap from "@/components/DomainRoadmap";
import Navbar from "@/components/Navbar";

const ALL_DOMAINS = [
  "Web Development",
  "Data Science",
  "Machine Learning",
  "Artificial Intelligence",
  "Cloud Computing",
  "DevOps",
  "Cybersecurity",
  "Mobile Development",
  "UI/UX Design",
  "Blockchain",
  "Embedded Systems",
  "Robotics",
  "IoT",
  "Database Administration",
  "Networking",
  "Game Development",
];

const Roadmap = () => {
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);

  const toggleDomain = (domain: string) => {
    setSelectedDomains((prev) =>
      prev.includes(domain) ? prev.filter((d) => d !== domain) : [...prev, domain]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Header */}
      <section className="hero-gradient py-12 md:py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto animate-fade-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Map className="h-8 w-8 text-primary" />
            <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
              Learning <span className="gradient-text">Roadmaps</span>
            </h1>
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            Select domains to explore step-by-step learning paths from beginner to advanced.
          </p>
        </div>
      </section>

      {/* Domain Selector */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div className="card-elevated rounded-2xl p-6 md:p-8">
          <h2 className="font-display text-xl font-bold mb-4">Choose Domains</h2>
          <div className="flex flex-wrap gap-2">
            {ALL_DOMAINS.map((domain) => (
              <button
                key={domain}
                onClick={() => toggleDomain(domain)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  selectedDomains.includes(domain)
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {domain}
              </button>
            ))}
          </div>
        </div>

        {selectedDomains.length > 0 && (
          <DomainRoadmap selectedInterests={selectedDomains} />
        )}

        {selectedDomains.length === 0 && (
          <p className="text-center text-muted-foreground py-12">
            Select a domain above to see its learning roadmap
          </p>
        )}
      </div>
    </div>
  );
};

export default Roadmap;

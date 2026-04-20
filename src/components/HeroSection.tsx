import { Brain, Rocket, Sparkles, Map } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  { icon: Brain, label: "Smart Analysis", color: "text-primary" },
  { icon: Rocket, label: "Personalized Recommendations", color: "text-pink-500" },
  { icon: Sparkles, label: "Real Job Links", color: "text-accent" },
];

const HeroSection = () => {
  return (
    <section className="hero-gradient py-16 md:py-24 px-4 text-center">
      <div className="max-w-3xl mx-auto animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground mb-6">
          <Sparkles className="h-4 w-4 text-accent" />
          AI-Powered Career Guidance
        </span>

        <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Discover Your{" "}
          <span className="gradient-text">Perfect Career Path</span>
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
          Input your skills, year of study, and interests. Our AI analyzes your profile to
          predict the best job roles, recommend skills to learn, and connect you with real opportunities.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-2 text-sm font-medium">
              <div className={`p-1.5 rounded-lg bg-secondary ${f.color}`}>
                <f.icon className="h-4 w-4" />
              </div>
              {f.label}
            </div>
          ))}
        </div>

        <Link
          to="/roadmap"
          className="inline-flex items-center gap-2 mt-6 rounded-full border bg-card px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
        >
          <Map className="h-4 w-4 text-primary" />
          Explore Learning Roadmaps
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;

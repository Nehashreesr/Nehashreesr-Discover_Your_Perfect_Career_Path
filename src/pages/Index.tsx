import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import CareerForm, { type PredictionResult } from "@/components/CareerForm";
import ResultsSection from "@/components/ResultsSection";
import Navbar from "@/components/Navbar";

const Index = () => {
  const [result, setResult] = useState<PredictionResult | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      {result ? (
        <ResultsSection result={result} onReset={() => setResult(null)} />
      ) : (
        <CareerForm onResult={setResult} />
      )}
    </div>
  );
};

export default Index;

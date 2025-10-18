import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Industries } from "@/components/Industries";
import { Testimonial } from "@/components/Testimonial";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { GetStartedForm } from "@/components/GetStartedForm";

const Index = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleGetStarted = () => {
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Hero onGetStarted={handleGetStarted} />
      <Features />
      <HowItWorks />
      <Industries />
      <Testimonial />
      <FinalCTA onGetStarted={handleGetStarted} />
      <Footer />
      <GetStartedForm open={isFormOpen} onOpenChange={setIsFormOpen} />
    </div>
  );
};

export default Index;

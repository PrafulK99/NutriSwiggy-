import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import Problem from "@/components/landing/Problem";
import HowItWorks from "@/components/landing/HowItWorks";
import NutriLens from "@/components/landing/NutriLens";
import AIAgent from "@/components/landing/AIAgent";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-[#fff8f5] font-sans">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <NutriLens />
      <AIAgent />
      <CTA />
      <Footer />
    </main>
  );
}
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyProgram from "@/components/WhyProgram";
import WhatWeOffer from "@/components/WhatWeOffer";
import AgeGroup from "@/components/AgeGroup";
import FAQ from "@/components/FAQ";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyProgram />
      <WhatWeOffer />
      <AgeGroup />
      <FAQ />
      <RegistrationForm />
      <Footer />
    </>
  );
}

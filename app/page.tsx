import AppShowcase from "@/components/AppShowcase";
import CoreValues from "@/components/CoreValues";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Partner from "@/components/Partner";
import PricingModel from "@/components/PricingModel";
import Problem from "@/components/Problem";
import Quiz from "@/components/Quiz";
import RevealObserver from "@/components/RevealObserver";
import SvgDefs from "@/components/SvgDefs";
import Toast from "@/components/Toast";
import Waitlist from "@/components/Waitlist";

export default function Page() {
  return (
    <>
      <SvgDefs />
      <Nav />
      <Hero />
      <Problem />
      <HowItWorks />
      <AppShowcase />
      <PricingModel />
      <CoreValues />
      <Quiz />
      <Partner />
      <Waitlist />
      <Faq />
      <FinalCta />
      <Footer />
      <Toast />
      <RevealObserver />
    </>
  );
}

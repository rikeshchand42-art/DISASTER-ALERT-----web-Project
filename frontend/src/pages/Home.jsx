import Hero from "../components/landing/Hero";
import AlertTypes from "../components/landing/AlertTypes";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import CallToAction from "../components/landing/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <AlertTypes />
      <Features />
      <HowItWorks />
      <CallToAction />
    </>
  );
}

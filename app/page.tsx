import { AiSpotlight } from "@/components/sections/ai-spotlight";
import { Contact } from "@/components/sections/contact";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Hero } from "@/components/sections/hero";
import { Insights } from "@/components/sections/insights";
import { LogosMarquee } from "@/components/sections/logos-marquee";
import { Portfolio } from "@/components/sections/portfolio";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function Home() {
  return (
    <>
      <Hero />
      <LogosMarquee />
      <Services />
      <WhyChooseUs />
      <Process />
      <Portfolio />
      <AiSpotlight />
      <Testimonials />
      <Insights />
      <CtaBanner />
      <Contact />
    </>
  );
}

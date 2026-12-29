import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import PhishSlayer from "@/components/PhishSlayer";
import Work from "@/components/Work";

export default function Page() {
  return (
    <>
      <Hero />
      <main id="main">
        <PhishSlayer />
        <Work />
        <Experience />
      </main>
      <Contact />
    </>
  );
}

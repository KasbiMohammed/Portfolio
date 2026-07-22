import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SoftwareEngineering from "@/components/SoftwareEngineering";
import DataEngineering from "@/components/DataEngineering";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <SoftwareEngineering />
      <DataEngineering />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

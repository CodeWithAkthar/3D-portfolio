import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />

      {/* Scroll sequence zone */}
      <section className="relative">
        <ScrollyCanvas />
        <Overlay />
      </section>

      {/* Content after scroll zone */}
      <Projects />
      <Footer />
    </main>
  );
}

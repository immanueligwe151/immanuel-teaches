import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Subjects from "@/components/sections/subjects";
import TutoringOptions from "@/components/sections/tutoring-options";
import Faq from "@/components/sections/faq";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Subjects />
        <TutoringOptions />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

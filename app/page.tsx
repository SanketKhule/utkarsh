import { About } from "./components/About";
import { ChatWidget } from "./components/ChatWidget";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Utkarsh Santosh Modhekar",
  email: "mailto:utkarshmodhekar01@gmail.com",
  telephone: "+91-9322998141",
  jobTitle: "BCS Student & Python Developer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "G. Y. Patharikar College of CS & IT, MGM University",
  },
  knowsAbout: [
    "Python",
    "Computer Fundamentals",
    "Data Structures",
    "Problem Solving",
  ],
};

export default function Home() {
  return (
    <>
      <div className="noise-layer" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#09090a]"
      >
        Skip to content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <Header />

      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Process />
        <Services />
        <Projects />
        <Journey />
        <Contact />
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}

import { useState } from "react";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import CodingProfiles from "./components/CodingProfiles";
import GithubStats from "./components/GithubStats";
import Resume from "./components/Resume";
import Certificates from "./components/Certificates";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <Nav />
      <main>
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <CodingProfiles />
        <GithubStats />
        <Resume />
        <Certificates />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

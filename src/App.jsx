import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
function App() {
  return (
    // Removed the restrictive max-width div.
    // The individual sections (Hero, Experience, etc.) now manage their own max-width (max-w-7xl)
    // and margin (mx-auto), allowing the Header and Footer to stretch full width if needed (professional standard).
    // <div className="min-w-screen">
      <div className="min-h-screen bg-white w-full sm:w-10/12 mx-auto">
        <Header />
        <main className="pt-20 md:pt-24 mx-auto">
          <Hero />
          <Experience />
          <Education />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    // </div>
  );
}

export default App;
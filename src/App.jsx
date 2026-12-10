import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Contact from "./components/Contact"
import Education from "./components/Education"

function App() {

  return (
    <> 
    <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Contact />
    </main>
    </>  
  )
}

export default App

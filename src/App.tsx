import Footer from './components/Footer';
import Navbar from './components/Navbar';
import About from './sections/About';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

const App = () => (
    <div id="top">
        <Navbar />
        <main>
            <Hero />
            <Projects />
            <About />
            <Skills />
            <Education />
            <Contact />
        </main>
        <Footer />
    </div>
);

export default App;

import './App.css'
import Navbar from './components/NavBar'
import Hero from './components/Hero'
import Contact from './components/Contact'
import About from './components/About'
import Footer from './components/Footer'
import Services from './components/Services'


function App() {
 
  return (
    <div>
      <Navbar />
      <Hero/>
      <Services />
      <About />
      <Contact />
      <Footer />
    </div>
      )
}
export default App
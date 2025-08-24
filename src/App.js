import Navbar from "./components/navbar"
import Intro from "./components/intro/intro"
import Skill from "./components/skills/skill"
import Folio from "./components/folio/folio"
import Contact from "./components/contact/contact"
import Footer from './components/foooter/footer'

import './styles/animation.css';
function App() {
  return (
    <div>
    <div className="App">
        <Navbar/>
        <Intro/>
        <Skill/>
        <Folio/>
        <Contact/>
        <Footer/>
        
    </div>
    <div className="fade-in">
      
    </div>
    </div>
  );
}



export default App;

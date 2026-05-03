import NavBar from "./components/NavBar";
import Home from "./components/Home";
import SocialLinks from "./components/SocialLinks";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
function App() {
  return (
    <div>
      <NavBar/>
      <Home/>
      <About/>
      <div className='h-10 bg-black'></div>
      <Experience/>
      <div className='h-10 bg-black'></div>
      <Contact/>
      <SocialLinks/>
    </div>
  );
}

export default App;

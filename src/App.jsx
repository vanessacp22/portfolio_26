import Navbar from "./layout/ui/Navbar";
import Hero from "./contact/hero/Hero";
import CurrentlyBuilding from "./sections/CurrentlyBuilding";
import About from "./sections/About";

function App() {
  return (
    <div className="app">
      <div className="hero-wrapper">
        <Navbar />
        <Hero />
      </div>
      <About />
      <CurrentlyBuilding />
    </div>
  );
}

export default App;

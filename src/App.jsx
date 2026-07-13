import Navbar from "./layout/ui/Navbar";
import Hero from "./contact/hero/Hero";
import CurrentlyBuilding from "./sections/CurrentlyBuilding";
import BehindTheScenes from "./sections/BehindTheScenes";
import SelectedWork from "./sections/SelectedWork";
import CuriosityWall from "./sections/CuriosityWall";
import TheDesk from "./sections/TheDesk";
import Continue from "./sections/Continue";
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
      <BehindTheScenes />
      <SelectedWork />
      <CuriosityWall />
      <TheDesk />
      <Continue />
    </div>
  );
}

export default App;

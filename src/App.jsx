import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MicroInteractions from "./components/MicroInteractions";
import ScrollMotion from "./components/ScrollMotion";
import LayoutCards from "./components/LayoutCards";
import Loading from "./components/Loading";
import Physics from "./components/Physics";
import MotionControl from "./components/MotionControl";
import { PageTransitionProvider } from "./context/PageTransition";

export default function App() {
  return (
    <PageTransitionProvider>
      <Navbar />
      <main>
        <Hero />
        <Marquee words={["Spring", "Stagger", "Scroll", "Layout", "Gesture"]} />
        <MicroInteractions />
        <ScrollMotion />
        <LayoutCards />
        <Marquee
          reverse
          words={["Drag", "Morph", "Reveal", "Transition", "Respond"]}
        />
        <Loading />
        <Physics />
        <MotionControl />
      </main>
    </PageTransitionProvider>
  );
}

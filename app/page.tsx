import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import PrivateDining from "./components/PrivateDining";
import About from "./components/About";
import Reviews from "./components/Reviews";
import ReserveForm from "./components/ReserveForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <PrivateDining />
      <About />
      <Reviews />
      <ReserveForm />
      <Footer />
    </>
  );
}

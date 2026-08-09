import useReveal from "./hooks/useReveal";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Products from "./components/Products";
import Benefits from "./components/Benefits";
import Reviews from "./components/Reviews";
import Steps from "./components/Steps";
import CtaFinal from "./components/CtaFinal";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import WhatsFloat from "./components/WhatsFloat";

export default function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <Benefits />
        <Reviews />
        <Steps />
        <CtaFinal />
        <Faq />
      </main>
      <Footer />
      <WhatsFloat />
    </>
  );
}

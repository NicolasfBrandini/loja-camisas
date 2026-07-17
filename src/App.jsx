import { lazy, Suspense } from "react";
import useReveal from "./hooks/useReveal.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import TrustBar from "./components/TrustBar.jsx";
import Products from "./components/Products.jsx";
import Benefits from "./components/Benefits.jsx";
import Steps from "./components/Steps.jsx";
import CtaFinal from "./components/CtaFinal.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";
import WhatsFloat from "./components/WhatsFloat.jsx";
import SeoJsonLd from "./components/SeoJsonLd.jsx";

/* O catálogo para impressão é um chunk separado (code splitting) */
const CatalogPage = lazy(() => import("./components/CatalogPage.jsx"));

function Landing() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <Benefits />
        <Steps />
        <CtaFinal />
        <Faq />
      </main>
      <Footer />
      <WhatsFloat />
      <SeoJsonLd />
    </>
  );
}

export default function App() {
  if (window.location.pathname.replace(/\/+$/, "") === "/catalogo") {
    return (
      <Suspense fallback={null}>
        <CatalogPage />
      </Suspense>
    );
  }
  return <Landing />;
}

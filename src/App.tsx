import { Area } from "./components/Area";
import { EstimateForm } from "./components/EstimateForm";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MobileBar } from "./components/MobileBar";
import { Work } from "./components/Work";

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Area />
        <EstimateForm />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import StoreShowcase from "./components/StoreShowcase";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#fffaf6] font-sans text-stone-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <StoreShowcase />
        <Categories />
        <Products />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

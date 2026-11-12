import { stripLocale } from "./i18n/routing.js";
import PestInfo from "./components/PestInfo";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HomeFieldImages from "./components/HomeFieldImages";
import HomeProductShowcases from "./components/HomeProductShowcases";
import ProductFamilies from "./components/ProductFamilies";
import CompanyPage from "./components/CompanyPage";
import SupportPage from "./components/SupportPage";
import FAQ from "./components/FAQ";
import ContactCTA from "./components/ContactCTA";
import DeliveryRecord from "./components/DeliveryRecord";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import ProductListing from "./components/ProductListing";
import ProductDetail from "./components/ProductDetail";
import { products } from "./data/products";

export default function App() {
  const path = stripLocale(window.location.pathname);
  const productId = path.startsWith("/products/") ? path.split("/")[2] : null;
  const product = productId
    ? products.find((item) => item.id === productId)
    : null;
  const isProductPage = path === "/products" || path.startsWith("/products/");
  const page = path === "/pests" ? (
    <PestInfo />
  ) : path === "/about" ? (
    <CompanyPage />
  ) : path === "/support" ? (
    <SupportPage />
  ) : isProductPage ? (
    product ? <ProductDetail product={product} /> : <ProductListing />
  ) : (
    <main>
      <Hero />
      <HomeFieldImages />
      <HomeProductShowcases />
      <ProductFamilies />
      <Reveal><DeliveryRecord /></Reveal>
      <Reveal><FAQ /></Reveal>
      <Reveal><ContactCTA /></Reveal>
    </main>
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {page}
      <Footer />
    </div>
  );
}

import { useEffect } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import NewsletterSignup from "./components/NewsletterSignup.jsx";
import HomePage from "./pages/HomePage.jsx";
import CollectionPage, { CollectionDetailPage } from "./pages/CollectionPage.jsx";
import TheHousePage from "./pages/TheHousePage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import { HouseArticlePage, ServicePage } from "./pages/ServicePages.jsx";
import AdminPage from "./pages/AdminPage.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

function SegmentAlias() {
  const { category } = useParams();
  const segment = category === "watches" ? "timepieces" : "fine-jewelry";
  return <CollectionPage key={segment} segment={segment} />;
}

function NotFound() {
  return <main className="not-found page-shell"><span className="eyebrow">THE HOUSE OF HARRY WINSTON</span><h1>This page could not be found.</h1><p>Continue exploring exceptional jewels and stories from the House.</p><Link className="hw-button" to="/">Return to the homepage</Link></main>;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const name = pathname === "/" ? "Home" : pathname.split("/").filter(Boolean).at(-1).replaceAll("-", " ");
    document.title = `${name.replace(/\b\w/g, (letter) => letter.toUpperCase())} | The Jewel by Ajay`;
  }, [pathname]);
  if (pathname.startsWith("/admin")) return <AdminPage />;
  return <>
    <ScrollToTop />
    <SiteHeader />
    <main id="main-content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/the-house" element={<TheHousePage />} />
        <Route path="/the-house/:topic" element={<HouseArticlePage />} />
        <Route path="/high-jewelry" element={<CollectionPage />} />
        <Route path="/fine-jewelry" element={<CollectionPage />} />
        <Route path="/engagement-bridal" element={<CollectionPage />} />
        <Route path="/timepieces" element={<CollectionPage />} />
        <Route path="/accessories" element={<CollectionPage />} />
        <Route path="/collections/:slug" element={<CollectionDetailPage />} />
        <Route path="/collection/:slug" element={<CollectionDetailPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/salon-locator" element={<ServicePage type="salons" />} />
        <Route path="/appointment" element={<ServicePage type="appointment" />} />
        <Route path="/assistance" element={<ServicePage type="assistance" />} />
        <Route path="/catalogs" element={<ServicePage type="catalogs" />} />
        <Route path="/services" element={<ServicePage type="services" />} />
        <Route path="/services/:topic" element={<ServicePage type="services" />} />
        <Route path="/category/:category" element={<SegmentAlias />} />
        <Route path="/engagement-bridal/:category" element={<CollectionPage />} />
        <Route path="/timepieces/:category" element={<CollectionPage />} />
        <Route path="/legal/:topic" element={<ServicePage type="legal" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    {pathname !== "/" && <NewsletterSignup />}
    <SiteFooter />
  </>;
}

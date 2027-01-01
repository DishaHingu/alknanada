import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./SearchPage.css";
import { products as localProducts } from "../data/site.js";
import { ProductCard, SectionIntro } from "../components/SiteBlocks.jsx";

export default function SearchPage() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch("/api/products?q=" + encodeURIComponent(query)).then((response) => response.ok ? response.json() : Promise.reject(new Error("Search is unavailable."))).then((data) => setItems(data.items || [])).catch(() => setItems(localProducts.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.collection.toLowerCase().includes(query.toLowerCase()))));
  }, [query]);
  return <div className="search-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><span>Search</span></div><section className="search-results page-shell"><SectionIntro eyebrow="Search" title={query ? "Results for “" + query + "”" : "Search The Jewel by Ajay"} description={items.length + " results"} />{items.length ? <div className="home-product-grid">{items.map((item) => <ProductCard item={item} key={item.slug} />)}</div> : <div className="search-empty"><h2>No results found</h2><p>Try searching for jewelry, a collection or a reference.</p></div>}</section></div>;
}

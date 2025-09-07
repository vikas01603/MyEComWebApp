import React, { useEffect, useMemo, useState } from "react";
import API from "../utils/api";
import ItemCard from "../components/ItemCard";

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMin] = useState("");
  const [maxPrice, setMax] = useState("");

  const categories = useMemo(() => {
    const set = new Set(items.map(i => i.category));
    return ["", ...Array.from(set)];
  }, [items]);

  const fetchItems = async () => {
    try {
      const params = {};
      if (q) params.q = q;
      if (category) params.category = category;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      const { data } = await API.get("/items", { params });
      setItems(data);
    } catch (err) {
      console.error("fetch items error", err);
      alert("Failed to fetch items (check backend)");
    }
  };

  useEffect(() => { fetchItems(); }, []);

  return (
    <div className="container">
      <h2 style={{margin:"12px 0"}}>Discover Products</h2>

      <div className="filters">
        <input className="input" placeholder="Search…" value={q} onChange={e=>setQ(e.target.value)} />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          {categories.map((c,i)=><option key={i} value={c}>{c ? c : "All categories"}</option>)}
        </select>
        <input className="input" placeholder="Min ₹" value={minPrice} onChange={e=>setMin(e.target.value)} />
        <input className="input" placeholder="Max ₹" value={maxPrice} onChange={e=>setMax(e.target.value)} />
      </div>

      <div style={{display:"flex", gap:12, marginBottom:18}}>
        <button className="btn" onClick={fetchItems}>Apply Filters</button>
        <button className="btn" onClick={() => { setQ(""); setCategory(""); setMin(""); setMax(""); fetchItems(); }}>Reset</button>
      </div>

      <div className="grid">
        {items.map((it) => <ItemCard key={it._id} item={it} />)}
      </div>
    </div>
  );
}

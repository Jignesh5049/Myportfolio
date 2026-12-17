import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "./Editorial.jsx";

const sampleItems = [
  { id: 1, name: "Cold brew", stock: 3, cents: 12000 },
  { id: 2, name: "Filter coffee", stock: 2, cents: 8000 },
];
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 2,
});
const money = cents => currency.format(cents / 100);

export default function InventoryDemo() {
  const [items, setItems] = useState(sampleItems);
  const [sales, setSales] = useState(0);
  const [adding, setAdding] = useState(false);
  const [status, setStatus] = useState("Add a product or ring up a sample sale.");
  const nextId = useRef(3);
  const newButton = useRef(null);

  function addProduct(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("product")).trim();
    const cents = Math.round(Number(data.get("price")) * 100);
    if (!name || !Number.isSafeInteger(cents) || cents < 100 || cents > 10000000) {
      setStatus("Enter a product name and a price from ₹1 to ₹1,00,000.");
      return;
    }
    const product = { id: nextId.current++, name, cents, stock: 3 };
    setItems(previous => [product, ...previous]);
    setAdding(false);
    setStatus(`${name} added with 3 in stock. Try selling one.`);
    newButton.current?.focus();
  }

  function sell(item) {
    if (item.stock <= 0) return;
    setItems(previous => previous.map(product => product.id === item.id ? { ...product, stock: product.stock - 1 } : product));
    setSales(previous => previous + item.cents);
    setStatus(`${item.name} sold for ${money(item.cents)}. ${item.stock - 1} left in stock.`);
  }

  function reset() {
    setItems(sampleItems);
    setSales(0);
    setAdding(false);
    setStatus("Demo reset. Add a product or ring up a sample sale.");
  }

  return <section className="arcade-stage" id="demo" aria-labelledby="demo-title" tabIndex={-1}>
    <div className="stage-caption"><span><i aria-hidden="true" /> Playable portfolio</span><span>01 / BizNest</span></div>
    <div className="demo-machine">
      <div className="machine-top"><span>JP<span aria-hidden="true">✳</span> / POCKET SHOP</span><div className="machine-slots" aria-hidden="true"><i/><i/><i/><i/></div></div>
      <div className="machine-bezel">
        <div className="demo-panel">
          <div className="demo-header"><div><p>DEMO STORE</p><h2 id="demo-title">BizNest counter</h2></div><button className="demo-add" type="button" onClick={() => setAdding(!adding)} aria-expanded={adding} aria-controls="add-product" ref={newButton}>{adding ? "Close" : "+ Product"}</button></div>
          <div className="demo-totals"><div><span>Sales</span><strong>{money(sales)}</strong></div><div><span>Units in stock</span><strong>{items.reduce((total, item) => total + item.stock, 0)}</strong></div></div>
          <form id="add-product" className="demo-form" hidden={!adding} onSubmit={addProduct}>
            <label>Name<input name="product" placeholder="e.g. Lemon tea" required maxLength={36} autoComplete="off" /></label>
            <label>Price (₹)<input type="number" name="price" min="1" max="100000" step="0.01" placeholder="60" inputMode="decimal" required /></label>
            <button type="submit">Add</button>
          </form>
          <ul className="demo-items" aria-label="Sample inventory" tabIndex={items.length > 3 ? 0 : undefined}>
            {items.map(item => <li key={item.id}>
              <span><strong>{item.name}</strong><small>{money(item.cents)} · {item.stock} in stock</small></span>
              <button type="button" aria-label={`Sell one ${item.name}`} disabled={item.stock===0} onClick={() => sell(item)}>{item.stock ? "Sell 1" : "Sold out"}</button>
            </li>)}
          </ul>
          <p className="demo-status" role="status">{status}</p>
        </div>
      </div>
      <div className="machine-bottom">
        <button type="button" onClick={reset} className="demo-reset">Reset demo</button>
        <span>SAMPLE DATA ONLY</span>
      </div>
    </div>
    <div className="stage-footnote"><span>No account. No real transactions.</span><Link to="/projects/biznest-business-enablement-platform">Full case study <Arrow /></Link></div>
  </section>;
}

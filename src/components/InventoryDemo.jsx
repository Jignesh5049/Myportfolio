import { useEffect, useReducer, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "./Icons.jsx";

const sampleItems = [
  { id: 1, name: "Cold brew", stock: 3, cents: 12000 },
  { id: 2, name: "Filter coffee", stock: 2, cents: 8000 },
];
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 2,
});
const money = cents => currency.format(cents / 100);

const initialInventory = {
  items: sampleItems,
  sales: 0,
  status: "Add a product or ring up a sample sale.",
};

function inventoryReducer(state, action) {
  switch (action.type) {
    case "add":
      return {
        ...state,
        items: [action.product, ...state.items],
        status: `${action.product.name} added with 3 in stock. Try selling one.`,
      };
    case "sell": {
      const item = state.items.find(product => product.id === action.id);
      if (!item?.stock) return state;
      return {
        items: state.items.map(product => product.id === item.id ? { ...product, stock: product.stock - 1 } : product),
        sales: state.sales + item.cents,
        status: `${item.name} sold for ${money(item.cents)}. ${item.stock - 1} left in stock.`,
      };
    }
    case "reset":
      return { ...initialInventory, status: "Demo reset. Add a product or ring up a sample sale." };
    case "invalid":
      return { ...state, status: "Enter a product name and a price from ₹1 to ₹1,00,000." };
    default:
      return state;
  }
}

export default function InventoryDemo() {
  const [{ items, sales, status }, dispatch] = useReducer(inventoryReducer, initialInventory);
  const [adding, setAdding] = useState(false);
  const nextId = useRef(3);
  const newButton = useRef(null);
  const nameInput = useRef(null);
  const form = useRef(null);
  const inventoryList = useRef(null);

  useEffect(() => {
    if (adding) nameInput.current?.focus();
  }, [adding]);

  function addProduct(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("product")).trim();
    const cents = Math.round(Number(data.get("price")) * 100);
    if (!name || !Number.isSafeInteger(cents) || cents < 100 || cents > 10000000) {
      dispatch({ type: "invalid" });
      return;
    }
    const product = { id: nextId.current++, name, cents, stock: 3 };
    dispatch({ type: "add", product });
    event.currentTarget.reset();
    if (inventoryList.current) inventoryList.current.scrollTop = 0;
    setAdding(false);
    newButton.current?.focus();
  }

  function reset() {
    dispatch({ type: "reset" });
    nextId.current = 3;
    form.current?.reset();
    setAdding(false);
  }

  return <section className="arcade-stage" id="demo" aria-labelledby="demo-title" tabIndex={-1}>
    <div className="stage-caption"><span><i aria-hidden="true" /> Playable portfolio</span><span>01 / BizNest</span></div>
    <div className="demo-machine">
      <div className="machine-top"><span>JP<span aria-hidden="true">✳</span> / POCKET SHOP</span><div className="machine-slots" aria-hidden="true"><i/><i/><i/><i/></div></div>
      <div className="machine-bezel">
        <div className="demo-panel">
          <div className="demo-header"><div><p>DEMO STORE</p><h2 id="demo-title">BizNest counter</h2></div><button className="demo-add" type="button" onClick={() => setAdding(!adding)} aria-expanded={adding} aria-controls="add-product" ref={newButton}>{adding ? "Close" : "+ Product"}</button></div>
          <div className="demo-totals"><div><span>Sales</span><strong>{money(sales)}</strong></div><div><span>Units in stock</span><strong>{items.reduce((total, item) => total + item.stock, 0)}</strong></div></div>
          <form id="add-product" className="demo-form" hidden={!adding} onSubmit={addProduct} ref={form}>
            <label>Name<input ref={nameInput} name="product" placeholder="e.g. Lemon tea" required maxLength={36} autoComplete="off" /></label>
            <label>Price (₹)<input type="number" name="price" min="1" max="100000" step="0.01" placeholder="60" inputMode="decimal" required /></label>
            <button type="submit">Add</button>
          </form>
          <ul ref={inventoryList} className="demo-items" aria-label="Sample inventory" tabIndex={items.length > 3 ? 0 : undefined}>
            {items.map(item => <li key={item.id}>
              <span><strong>{item.name}</strong><small>{money(item.cents)} · {item.stock} in stock</small></span>
              <button type="button" aria-label={`Sell one ${item.name}`} disabled={item.stock===0} onClick={() => dispatch({ type: "sell", id: item.id })}>{item.stock ? "Sell 1" : "Sold out"}</button>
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

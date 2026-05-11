import Link from "next/link";
import products from "../../data/product";

export default function ProductList() {
  return (
    <main className="container">
      <h1>Daftar Produk</h1>

      <div className="grid">
        {products.map((p) => (
          <Link key={p.id} href={`/product/${p.id}`} className="card">
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            <p className="price">
              Rp {p.price.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
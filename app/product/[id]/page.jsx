import products from "../../../data/product";

export async function generateStaticParams() {
  return products.map((p) => ({
    id: p.id.toString(),
  }));
}

export default function ProductDetail({ params }) {
  const product = products.find(
    (p) => p.id.toString() === params.id
  );

  if (!product) {
    return <h1>Produk tidak ditemukan</h1>;
  }

  return (
    <main className="page">
      <div className="card">
        <h1>{product.name}</h1>
        <p className="desc">{product.description}</p>
        <p className="price">
          Rp {product.price.toLocaleString()}
        </p>
        <button className="btn">Beli Sekarang</button>
      </div>
    </main>
  );
}
import Card from "./Card";

export default function ProductList() {
  const products = [
    { id: 1, name: "Widget", price: 10 },
    { id: 2, name: "Gadget", price: 20 },
    { id: 3, name: "Thing", price: 30 }
  ];

  return (
    <>
      {products.map((product) => (
        <Card key={product.id} title={product.name}>
          <p>Price: ${product.price}</p>
        </Card>
      ))}
    </>
  );
}
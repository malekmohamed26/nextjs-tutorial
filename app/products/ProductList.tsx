import ProductItem from "./ProductItem";

interface Product {
  id?: string | number;
  _id?: string; // id may be _id from MongoDB
  image: string;
  name: string;
  price: number;
  description: string;
}

interface ProductListProps {
  products: Product[];
}

const ProductList = ({ products }: ProductListProps) => {
  return (
    <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductItem key={product._id || product.id} product={product} />
      ))}
    </ul>
  );
};

export default ProductList;

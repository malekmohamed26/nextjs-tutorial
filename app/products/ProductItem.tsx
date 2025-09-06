"use client";

import Image from "next/image";
import Card from "../ui/Card";
import { useRouter } from "next/navigation";

interface Product {
  id?: string | number;
  _id?: string; // id may be _id from MongoDB
  image: string;
  name: string;
  price: number;
  description: string;
}

interface ProductItemProps {
  product: Product;
}

const ProductItem = ({ product }: ProductItemProps) => {
  const router = useRouter();

  const handleShowDetails = () => {
    // Logic to show product details
    router.push(`/products/${product.id}`);
    console.log(`Showing details for product ${product.id}`);
  };

  return (
    <li className="my-4">
      <Card>
        <div className="relative w-full h-[20rem]">
          <Image
            src={product.image}
            alt={product.name}
            fill={true}
            className="object-cover"
            priority={false}
          />
        </div>
        <div className="text-center p-4">
          <h3 className="text-[1.25rem] text-[#2c292b]">{product.name}</h3>
          <span>${product.price}</span>
        </div>
        <div className="text-center p-6">
          <button
            onClick={handleShowDetails}
            className="text-#009bff cursor-pointer bg-transparent py-2 px-6 rounded-[4px] border border-[#009bff] transition-colors duration-300 hover:bg-[#1a202d] hover:text-white active-bg-[#1a202ds]"
          >
            Show Details
          </button>
        </div>
      </Card>
    </li>
  );
};

export default ProductItem;

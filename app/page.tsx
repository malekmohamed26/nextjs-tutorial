import Image from "next/image";
import { Fragment } from "react";
import ProductList from "./products/ProductList";
import connectToDatabase from "@/libs/mongodb";
import Product from "@/models/Product";

interface Product {
  id?: string | number;
  _id?: string; // id may be _id from MongoDB
  image: string;
  name: string;
  price: number;
  description: string;
}

export default async function Home() {
  // const products: Product[] = [
  //   {
  //     id: 1,
  //     image:
  //       "https://i5.walmartimages.com/seo/Fresh-Red-Delicious-Apple-Each_7320e63a-de46-4a16-9b8c-526e15219a12_3.e557c1ad9973e1f76f512b34950243a3.jpeg",
  //     name: "Apple",
  //     price: 70,
  //     description: "Fresh Red Delicious Apple",
  //   },
  //   {
  //     id: 2,
  //     image:
  //       "https://media.zid.store/a44a5136-8837-49cc-b57e-bca87eaa69ed/fe0c8658-d63c-4071-9eb0-a7efb89192c7.webp",
  //     name: "Mango Owaisi",
  //     price: 100,
  //     description: "Most Delicious Mango from Ismailia",
  //   },
  // ];

  // const products: Product[] = await fetch(
  //   `${process.env.APP_DEV || process.env.APP_PROD}/api/products`,
  //   { cache: "no-store" }
  // )
  //   .then((res) => res.json())
  //   .catch((err) => {
  //     console.error("Error fetching products:", err);
  //     return [];
  //   });

  //   // then() takes arrow function, and res => res.json() is equivalent to function(res) { return res.json(); }
  //   // and res is the response object from fetch()

  await connectToDatabase(); // Ensure DB connection is established

  // const response = await fetch("http://localhost:3000/api/products", {
  //   cache: "no-store",
  // });

  // if (!response.ok) {
  //   console.error("Error fetching products:", response.statusText);
  //   return <div>Error loading products</div>;
  // }

  // const products: Product[] = await response.json();

  const products = await Product.find().lean();

  const plainProducts: Product[] = products.map((product) => ({
    id: product._id?.toString(),
    image: product.image,
    name: product.name,
    price: product.price,
    description: product.description,
  }));

  return (
    <Fragment>
      <ProductList products={plainProducts} />
    </Fragment>
  );
}

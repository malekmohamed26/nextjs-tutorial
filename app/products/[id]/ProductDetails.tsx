import Card from "@/app/ui/Card";
import Image from "next/image";

interface ProductDetailsProps {
  image: string;
  name: string;
  price: number;
  description: string;
}

const ProductDetails = ({
  image,
  name,
  price,
  description,
}: ProductDetailsProps) => {
  return (
    <section className="text-center">
      <Card>
        <div className="relative w-full h-[20rem] overflow-hidden ">
          <Image src={image} alt={name} fill={true} />
        </div>
        <h1>{name}</h1>
        <span>{price}</span>
        <p className="pb-[30px]">{description}</p>
      </Card>
    </section>
  );
};

export default ProductDetails;

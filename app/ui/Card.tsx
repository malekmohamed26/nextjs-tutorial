"use client";

type CardProps = {
  children: React.ReactNode;
};

const Card = ({ children }: CardProps) => {
  return (
    <div className="bg-white rounded-[6px] shadow-lg relative overflow-hidden">
      {children}
    </div>
  );
};

export default Card;

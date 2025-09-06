import Link from "next/link";

const Navbar = () => {
  return (
    <header className="flex w-[100%] h-[5rem] bg-[#1a202d] items-center justify-between text-white shadow-xl">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-[2rem] font-bold">
          Logo
        </Link>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="hover:text-gray-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gray-300">
                About
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-gray-300">
                Products
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

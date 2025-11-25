import Image from "next/image";
import logo from "../../public/assets/logo.png";
import carrito from "../../public/assets/carrito.png";
import Link from "next/link";
import { User } from "@/components/User";

export default function NavBar() {
  return (
    <div className="flex justify-between items-center bg-[#001f3f] h-[60px] w-screen px-4">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <Link href="/products">
            <Image
              src={logo}
              alt="logo"
              className="w-[50px] h-[50px] sm:w-[60px] sm:h-[60px]"
            />
          </Link>
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-serif text-slate-200">
            Qiwi
          </h1>
        </div>
      </div>
      <div className="hidden sm:block mx-10">
        <User />
      </div>
    </div>
  );
}

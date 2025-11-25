'use client'

import Image from "next/image";
import carrito from "../../public/assets/carrito.png";
import { useContext, useState } from "react";
import { UserContext } from "@/context/userContext";
import Link from "next/link";
import usuario from "../../public/assets/usuario.png"

export const User = () => {
  const { user, logOut } = useContext(UserContext);
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div className="text-slate-200 relative">
      {user ? (
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setMenuAbierto(prev => !prev)}
            className="hover:shadow-md hover:shadow-black rounded-[100%] p-1"
          >
            <Image src={usuario} alt="usuario"
            className="h-[40px] w-[40px]"/>
          </button>
          {menuAbierto && (
            <div className="absolute top-full mt-1 right-0 w-40 bg-[#001F3F] rounded-b-lg shadow-lg shadow-[#001F3F] z-10">
              <ul>
                <li className="border-b border-gray-600">
                  <Link href="/dashboard">
                    <button
                      onClick={() => setMenuAbierto(false)}
                      className="w-full text-left font-normal text-[#E2E8F0] px-4 py-2 hover:font-semibold"
                    >
                      {user.name}
                    </button>
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => { logOut(); setMenuAbierto(false); }}
                    className="w-full text-left text-[#E2E8F0] px-4 py-2 hover:font-semibold"
                  >
                    Cerrar sesión
                  </button>
                </li>
              </ul>
            </div>
          )}
          <Link href="/carrito" className="hover:shadow-md hover:shadow-black rounded-[100%] p-1 ">
            <Image
              src={carrito}
              alt="Carrito de compras"
              className="w-[40px] h-[40px]"
            />
          </Link>
        </div>
      ) : (
        <div>
          <Link href="/login" className="mr-2">Login</Link>
          <Link href="/register" className="ml-2">Register</Link>
        </div>
      )}
    </div>
  );
};

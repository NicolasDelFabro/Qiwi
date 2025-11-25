'use client'

import { useContext } from "react";
import { UserContext } from "@/context/userContext";
import { CarritoContext } from "@/context/carritoContext"
import Link from "next/link"

 const AddToCart = () => {

    const { addToCart } = useContext(CarritoContext)!;
    const user = useContext(UserContext)
    return (
        <div>
            {user ? (
                <button onClick={() => {addToCart}}
                    className="bg-[#608BC1] px-2 py-3 rounded-lg font-semibold bg-opacity-80 hover:bg-opacity-100"
                >
                    Agregar al carrito
                </button>
            ) : (
                <span>
                    <Link
                        href="/login"
                        className="bg-[#608BC1] px-2 py-3 rounded-lg font-semibold bg-opacity-80 hover:bg-opacity-100"
                    >
                        Para comprar un producto debe iniciar sesion
                    </Link>
                </span>
            )}
        </div>
    );
};

export default AddToCart;

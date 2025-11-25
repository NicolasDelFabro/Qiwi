'use client'

import Link from "next/link";
import { useEffect} from "react";
import { useContext } from "react";
import { UserContext } from "@/context/userContext";
import { CarritoContext, IProductCart } from "@/context/carritoContext";
import IProducts from "../interfaces/IProducts";


export const ProductView: React.FC<IProducts> = ({ id, name, image, price, description, stock, categoryId }) => {
    
    const user = useContext(UserContext);
    const carritoContext = useContext(CarritoContext)!;
    
    const handleAddToCart = () => {
        const product: IProductCart = { id, name, image, price, description, stock, categoryId, quantity: 1} 
        if (!carritoContext) throw new Error("El contexto aun no se inicializo")
        const { addToCart } = carritoContext
        addToCart(product);
    }

    useEffect(() => {}, [carritoContext.cart]);

    return (
        <div className="bg-slate-300 min-h-screen w-screen flex flex-col items-center">
            <div className="rounded-b-md grid grid-cols-1 shadow-xl shadow-slate-500 sm:grid-cols-2 items-center justify-items-center w-full max-w-4xl h-auto bg-[#E2E8F0] raounded-b-xl p-6 space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="flex justify-center">
                    <img
                        src={image}
                        alt={name}
                        className="w-[300px] h-[350px] sm:w-[380px] sm:h-[460px] object-contain"
                    />
                </div>

                <div className="flex flex-col items-center justify-center sm:items-start space-y-4 text-center sm:text-left">
                    <h2 className="text-xl font-semibold">{name}</h2>
                    <span className="text-2xl text-[#133E87]">${price}</span>
                    <span className="text-sm text-gray-600">{stock} disponible(s)</span>
                    <div className="py-3">
                    {user ? (
                <button onClick={() => {handleAddToCart()}}
                    className="bg-[#608BC1] px-2 py-3 rounded-lg font-semibold bg-opacity-80 hover:shadow-md hover:shadow-gray-800"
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
                </div>
            </div>

            <div className="text-justify m-6 p-6 bg-[# E2E8F0] rounded-lg mt-6 shadow-xl shadow-slate-500">
                <p>{description}</p>
            </div>
        </div>
    );
};

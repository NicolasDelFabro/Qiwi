'use client'

import { createContext, useContext, useEffect, useState } from "react"
import ICarrito from "@/interfaces/ICarrito";
import IProducts from "@/interfaces/IProducts";
import { UserContext } from "@/context/userContext"
import Swal from "sweetalert2";

export interface IProductCart extends IProducts{
    quantity: number,
    totalPrice: number
}

interface CartContext {
    cart: ICarrito,
    addToCart: (product: IProducts) => void,
    removeProduct: (productId: number) => void,
    clearCart: () => void    
}

export const CarritoContext = createContext<CartContext>({
    cart: { products: [], totalPrice: 0, quantity: 0 },
    addToCart: () => {},
    removeProduct: () => {},
    clearCart: () => {},
});

const CarritoProvider = ({ children }: { children: React.ReactNode}) => {
    
    const { user } = useContext(UserContext)

    const [cart, setCart] = useState<ICarrito>({
        products: [],
        totalPrice: 0,
        quantity: 0
    })

    useEffect(() => {
        const loadCart = localStorage.getItem("cart");
         if (loadCart) {
            setCart(JSON.parse(loadCart))
         }
    }, []);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])


    //+ AGREGAR PRODUCTOS AL CARRITO
    const addToCart = (product: IProducts) => { 
      if(!user) {
        Swal.fire({
          position: "center",
          icon: "error",
          title: "Para agregar un producto debes estar logeado",
          showConfirmButton: true,
          timer: 1500,
        });
        return
      } 
      
      if(cart.products.find(p => p.id === product.id)) {
          Swal.fire({
            position: "center",
            icon: "error",
            title: "Un producto no puede ser agregado dos veces",
            showConfirmButton: true,
            timer: 1500,
          });
          return;
        }
      
        setCart(before => {
          const newProduct: IProductCart = {
            ...product,
            quantity: 1,
            totalPrice: product.price * 1
          };
      
          const addProduct = [...before.products, newProduct];
          const totalPrice = addProduct.reduce((sum, p) => sum + p.price * p.quantity, 0);
          const quantity = addProduct.reduce((sum, p) => sum + p.quantity, 0);
      
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Producto agregado satisfactoriamente",
            showConfirmButton: false,
            timer: 1500,
          });
      
          return {
            products: addProduct,
            totalPrice,
            quantity
          };
        });
      };


      //+ QUITAR PRODUCTO DEL CARRITO
    const removeProduct = (productId: number) => {
        setCart(prev => {
          const filtered = prev.products.filter(p => p.id !== productId);

          return {
            products: filtered,
            totalPrice: filtered.reduce((sum, p) => sum + p.totalPrice, 0),
            quantity: filtered.reduce((sum, p) => sum + p.quantity, 0)
          }
        })
    }


    //+ LIMPIAR CARRITO DE COMPRAS
     const clearCart = () => {
        localStorage.removeItem("cart")
        setCart({ products: [], quantity: 0, totalPrice: 0})
    }

    return(
        <CarritoContext.Provider value={{addToCart, removeProduct, clearCart, cart}}>
            {children}
        </CarritoContext.Provider>
    )
}

export default CarritoProvider;

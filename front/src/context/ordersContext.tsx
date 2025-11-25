'use client'

import { createContext, useState, useEffect, ReactNode, useContext } from "react";
import { CarritoContext } from "./carritoContext";
import { NewOrder, OrderStatus } from "@/interfaces/IOrders";
import Swal from "sweetalert2";

interface OrdersContextType {
    orders: NewOrder[],
    addOrder: (order: NewOrder) => void,
}

export const OrdersContext = createContext<OrdersContextType>({
    orders: [],
    addOrder: () => {},
});

const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const API = process.env.NEXT_PUBLIC_URL_API
    const { clearCart } = useContext(CarritoContext)
  
  const [orders, setOrders] = useState<NewOrder[]>([]);

    useEffect(() => {
        const savedOrders = localStorage.getItem("orders");
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
    }, []);


    //+ REALIZAR COMPRA
    const addOrder = async (order: NewOrder) => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          Swal.fire("Error", "No se encontró token de usuario", "error");
          return;
        }
    
        const response = await fetch(`${API}/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": token,
          },
          body: JSON.stringify(order),
        });
    
        const text = await response.text();
        const data = JSON.parse(text);
    
        if (!response.ok) {
          Swal.fire("Error", data.message || "No se pudo realizar la compra", "error");
          return;
        }
    
        const newOrder = {
          ...data,
          totalPrice: order.totalPrice,
          quantity: order.quantity,
        };
    
        const savedOrders = localStorage.getItem("orders");
        const ordersArray = savedOrders ? JSON.parse(savedOrders) : [];
        const updatedOrders = Array.isArray(ordersArray)
          ? [...ordersArray, newOrder]
          : [ordersArray, newOrder];

        localStorage.setItem("orders", JSON.stringify(updatedOrders));
        setOrders(updatedOrders);
    
        clearCart();
        Swal.fire("Éxito", "Compra realizada con éxito", "success");
    
      } catch (error) {
        Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        console.error("Error de red:", error);
      }
    };
    
    return (
        <OrdersContext.Provider value={{ orders, addOrder }}>
            {children}
        </OrdersContext.Provider>
    )
}

export default OrdersProvider;

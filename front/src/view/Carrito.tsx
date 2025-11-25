'use client'

import { useContext } from "react";
import { CarritoContext, IProductCart } from "@/context/carritoContext";
import { OrdersContext } from "@/context/ordersContext";
import { NewOrder, OrderStatus } from "@/interfaces/IOrders";
import { UserContext } from "@/context/userContext";
import Swal from "sweetalert2";

const Cart = () => {
    
    const carritoContext = useContext(CarritoContext);
    const { cart, removeProduct, clearCart } = carritoContext;
    const orderContext = useContext(OrdersContext);
    if (!orderContext) throw new Error("OrdersContext no encontrado");
    const { addOrder } = orderContext
    const userContext = useContext(UserContext);
    const { user } = userContext
    if (!user || user.id == null) {
        Swal.fire("Debes iniciar sesión para realizar la compra");
        return;
      }

    const realizarCompra = () => {
        const order: NewOrder = {
            products: cart.products.map(p => p.id),
            quantity: cart.quantity,
            totalPrice: cart.totalPrice,
            status: OrderStatus.Pending,
            userId: user.id
        }
        addOrder(order)
    }
    //mostrar alerta "sos un usuario destacado" si el usuario agrego mas de trees productos al carrito

        if(cart.products.length >= 3) {
            Swal.fire({
                position: "center",
                title: "Sos un usuario destacado",
                showConfirmButton: true,
            });
        }
    console.log(cart.products)
    return(
        <div className="flex flex-col items-center w-screen h-full bg-[#CBD5E1] py-5">
            {cart.products.length === 0 ? (
                <h3>Este carrito está vacío</h3> 
            ) : (
                <div className="">
                    <button onClick={() => clearCart()}
                        className="ml-16 font-semibold p-1 rounded-lg text-red-600 hover:bg-red-600 hover:text-[#E2E8F0]">
                        Limpiar carrito
                    </button>
                    <ul>
                        {cart.products.map((product:IProductCart) => (
                            <li key={product.id}>
                                <div className="flex justify-between items-center w-[90vw] h-[150px] bg-[#E2E8F0] mt-5 mb-8 rounded-sm shadow-2xl shadow-slate-400">
                                    <img src={product.image} alt="imagen de producto" 
                                        className="w-[120px] h-[120px]"/>
                                    
                                    <p className="font-bold border-solid border-[1px]">{product.name}</p>

                                    <p className="font-bold">{product.quantity}</p>

                                    <p className="font-bold">${product.price}</p>

                                    <button onClick={() => removeProduct(product.id)}
                                        className="mr-6 font-semibold p-2 rounded-md text-red-600 hover:bg-red-600 hover:text-[#E2E8F0]">
                                        Eliminar producto
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            
            <div className="flex justify-around items-center w-[90vw] bg-[#E2E8F0] mb-5 py-4 rounded-md">
                <button onClick={realizarCompra} className="font-semibold bg-[#608BC1] px-3 py-2 rounded-md hover:shadow-md hover:shadow-gray-800">Comprar</button>
                <p className="font-semibold">Total: ${cart.totalPrice}</p>
            </div>
        </div>
    )
}

export default Cart;

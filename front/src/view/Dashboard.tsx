'use client'

import { UserContext } from "@/context/userContext";
import  { useContext} from "react";
import { useEffect, useState } from "react";
import { NewOrder } from "@/interfaces/IOrders";
import { User } from "@/interfaces/IUser";
import Image from "next/image";
import { usuario } from "../../public/assets/usuario.png"

const DashboardPage = () => {
  const [orders, setOrders] = useState<NewOrder[]>([]);
  const { user } = useContext(UserContext);

  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      const parsed = JSON.parse(savedOrders);
      setOrders(Array.isArray(parsed) ? parsed : [parsed]);
    }
  }, []);

  const cancelOrder = (orderId: number) => {
    const storage = localStorage.getItem("orders");
      if (storage) {
        const orders = JSON.parse(storage);
        const updateOrder = orders.map((order: NewOrder) => order.id === orderId ? {...order, status: "cancelled"} : order);
        localStorage.setItem("order", JSON.stringify(updateOrder));
        setOrders(updateOrder)
      }
  }

  return (
    <div className="p-6 h-full bg-[#CBD5E1]">
      <div className="bg-[#E2E8F0] p-4 rounded-lg shadow-md shadow-gray-800 w-[45%]">
        <div className="flex flex-row items-center">
          <Image src={usuario} alt="foto" className="bg-[#001F3F] p-1 rounded-[100%] h-[50px] w-[50px]"/>
          <h3 className="m-3 font-semibold text-[2rem]">{user?.name}</h3>
        </div>
          <div>
          <p>Email: {user?.email}</p>
          <p>Numero de contacto: {user?.phone}</p>
          <p>Dirección de envios: {user?.address}</p>
        </div>
      </div>

      <div className="bg-[#E2E8F0] p-6 my-12 rounded-lg shadow-md shadow-gray-800">
      <h1 className="text-2xl font-bold mb-4">Historial de compras</h1>
      {orders.length === 0 ? (
        <p>No hay órdenes registradas.</p>
      ) : (
        <table className="min-w-full border border-gray-300">
          <thead className="bg-[#aeb6c0]">
            <tr>
              <th className="border px-4 py-2">Orden n°</th>
              <th className="border px-4 py-2">Productos</th>
              <th className="border px-4 py-2">Fecha</th>
              <th className="border px-4 py-2">Monto Total</th>
              <th className="border px-4 py-2">Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="text-center bg-[#CBD5E1]">
                <td className="border px-4 py-2">{index + 1}</td>
                <td className="border px-4 py-2">
                  {order.products.map((p: any) => p.name || p.id).join(", ")}
                </td>
                <td className="border px-4 py-2">{new Date(order.date).toLocaleDateString()}</td>
                <td className="border px-4 py-2">${order.totalPrice}</td>
                <td className="border px-4 py-2">{order.status}</td>
                <td className="border px-4 py-2 font-semibold text-red-600 hover:bg-red-600 hover:text-white">
                  <button onClick={() => cancelOrder(order.id)}>Cancelar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      </div>
      </div>
  );
};

export default DashboardPage;

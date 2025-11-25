import { User } from "./IUser";
import { IProductCart } from "@/context/carritoContext";

export enum OrderStatus {
    Pending = "pending",
    Completed = "completed",
    Cancelled = "cancelled",
}

export interface NewOrder {
    products: number[],
    quantity: number,
    totalPrice: number,
    status: OrderStatus,
    userId: number,
    date: Date,
    id: number
}

export interface IOrders {
    id: number,
    status: OrderStatus,
    date: Date,
    user: User,
    products: IProductCart[]
}
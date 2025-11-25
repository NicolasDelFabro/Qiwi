import IProducts from "@/interfaces/IProducts";
import { IProductCart } from "@/context/carritoContext"

interface ICarrito {
    products: IProductCart[],
    totalPrice: number,
    quantity: number
}

export default ICarrito;
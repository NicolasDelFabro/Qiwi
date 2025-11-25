import IProducts from "../interfaces/IProducts";

const API = process.env.NEXT_PUBLIC_URL_API;

export async function getProducts(): Promise<IProducts[]> {
        try {
            const response = await fetch(`${API}/products`, {
                next: {revalidate: 600}
            })
            const products: IProducts[] = await response.json();
            return products;
        } catch (error: any) {
            throw new Error(error);
        }
}


export async function getProductById(id: string): Promise<IProducts> {
    try {
        const products: IProducts[] = await getProducts();
        const product = products.find((product) => product.id.toString() === id);
        if(!product) throw new Error("Este producto no se encuentra disponible")
            return product;
    } catch (error: any) {
        throw new Error(error)
    }
}
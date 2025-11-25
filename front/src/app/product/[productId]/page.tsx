import { ProductView } from "@/view/Product"
import { getProductById } from "@/helpers/product.helpers"

const Detail = async ({params}: {params: {productId: string}}) => {
    const product = await getProductById(params.productId)
    return(
        <ProductView {...product} />
    )
}


export default Detail   
import Product from "./product"
import style from './productsList.module.scss'
import { products } from "@/data/data"

function ProductsList () {
    return <div className={style.product_list}>
        { products.map(product => {
            return <Product product={product} key={product.id}/>
        })}
    </div>
    
}

export default ProductsList
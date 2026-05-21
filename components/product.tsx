import style from './product.module.scss'
import Link from 'next/link'

function Product ({product}) {
    return <div className={style.box}>
        <img className={style.box_image}src={'/product.png'} alt='izdelek'/>
        <div className={style.box_card}>
            <h1 className={style.box_title}>{product.title}</h1>
            <h2 className={style.box_subtitle}>{product.subtitle}</h2>
            <p className={style.box_text}>{product.description}</p>
            <Link href={`/izdelek/${product.path}`} className={style.box_button}>+ VEČ O IZDELKU {product.id}</Link>
        </div>
    </div>
}

export default Product
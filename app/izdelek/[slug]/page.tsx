import { getProduct } from "@/data/data";
import { notFound } from 'next/navigation'
import style from './page.module.scss'
import Link from "next/link";
import Menu from "@/components/menu";

interface IProductPage {
  params: Promise<{ slug: string }>;
}

const ProductPage = async ({ params }: IProductPage) => {
  const { slug } = await params;
  const product = getProduct(slug)

  if(!product){
    notFound()
  }

  return <div>
    <main className={style.main}>
        <img className={style.logo} src={'/logo.png'} alt='logo'/>
        <Menu/> 
            <div className={style.box}>
                <img className ={style.box_image} src={'/product.png'} alt='opis-izdeleka'/>
                <div>
                    <h1 className ={style.box_title}>{product.title}</h1>
                    <h2 className ={style.box_subtitle}>{product.subtitle}</h2>
                    <p className ={style.box_text}>{product.description}</p>
                    <Link className={style.box_button} href='/'><i className="fa-solid fa-chevron-left"></i> NAZAJ NA SEZNAM</Link>
                </div>
            </div>
    </main>
    </div>
};

export default ProductPage;
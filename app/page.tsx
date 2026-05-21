import style from "./page.module.scss";
import Menu from "@/components/menu";
import ProductsList from "@/components/productsList";



export default function Home() {
  return (
    <div>
      <main className={style.main}>
        <img className={style.logo} src={'/logo.png'} alt='logo'/>
        <Menu/>
        <ProductsList/>
      </main>
    </div>
  );
}

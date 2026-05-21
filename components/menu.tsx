import Link from 'next/link'
import style from './menu.module.scss'

function Menu () {
    return <div className={style.conteiner}>
        <ul className={style.menu}>
            <li><Link href='/' className={style.homeLink}><i className={`fa-solid fa-house-chimney ${style.homeIcon}`}></i><span>Domov</span></Link></li>
            <li>O nas</li>
            <li>Kontakt</li>
            <li>Pišite nam</li>
            <li>IZDELKI</li>
        </ul>
    </div>
}

export default Menu

import {FaWhatsapp, FaKey, FaInstagram,FaFacebook } from 'react-icons/fa'
import styles from "./Footer.module.css"
const Footer = () => {
  return (
    <div className= {styles.container}>
      <div className = {styles.footer_logo}>
        <FaKey className = {styles.key}/>
        <h2>CHAVEIRO <br/><span className={styles.yellow}>E AMOLADOR</span></h2>
      </div>
      <p>© Chaveiro e Amolador. Todos direitos reservados</p>
      <div className = {styles.icons}>
        <span><FaInstagram className = {styles.insta}/></span>
        <span><FaFacebook className = {styles.face}/></span>
        <span><FaWhatsapp className = {styles.zap}/></span>
      </div>
    </div>
  )
}

export default Footer
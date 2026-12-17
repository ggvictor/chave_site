import { FaWhatsapp,FaClock } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import styles from './Contact.module.css'

const Contact = () => {
  return (
    <div className = {styles.container}>
      <div>
        <span>FALE CONOSCO</span>
        <h1>ESTAMOS PRONTOS PARA TE ATENDER!</h1>
        <div className= {styles.info}>
          <FaWhatsapp className = {styles.icon}/>
          <p>(61) 994545675</p>
          <FaLocationDot className = {styles.icon} />
          <p>QNN 01 Conjunto R lote 5 Ceilandia - Brasilia/Df</p>
          <FaClock className = {styles.icon}/>
          <p>Segunda a Sexta: 08h às 18h<br/>Sábado: 08h às 13h</p>
        </div>
      </div>
      <div>
        <iframe
          src="https://maps.google.com/maps?q=Pra%C3%A7a%20do%20Rel%C3%B3gio%2C%20Taguatinga%2C%20Bras%C3%ADlia&t=&z=15&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          title="Localização do estabelecimento"
        ></iframe>
      </div>
    </div>
  )
}

export default Contact
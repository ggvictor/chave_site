import { PiMedalFill } from "react-icons/pi";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { FaPeopleGroup } from "react-icons/fa6";
import styles from './About.module.css'
import oficina from '../assets/oficina.png'

const About = () => {
  return (
    <section className = {styles.oficina}>
      <div><img src={oficina} alt="fotot de oficina" /></div>
      <div className = {styles.nos}>
        <span>Sobre Nós</span>
        <h2>Tradição, Confiança e Qualidade</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit assumenda, mollitia iusto odit, facilis quia veritatis vero minus tenetur ex delectus. Reiciendis dignissimos sequi necessitatibus atque rerum voluptas praesentium temporibus.</p>

        <div className = {styles.row}>
          <div>
            <PiMedalFill className = {styles.icon} size={20}/>
            <p>EXPERIÊNCIA</p>
          </div>
          <div>
            <MdOutlineVerifiedUser className = {styles.icon} size={20}/>
            <p>CONFIANÇA</p>
          </div>
          <div>
            <FaPeopleGroup className = {styles.icon} size={20}/>
            <p>ATENDIMENTO</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
import Styles from './Header.module.css';
import dundermifflinLogo from "../assets/dundermifflin_logo.png";

const Header = () => {

   return (
      <header className={Styles.header}>
         <img src={dundermifflinLogo} width={60} height={60} alt={"Dunder Mifflin Logo"}/>
         <h1>Dunder Mifflin Sample Dashboard</h1>
      </header>
   );
};

export default Header;

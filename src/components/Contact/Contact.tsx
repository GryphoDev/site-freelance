import Calendly from "./contactComponents/Calendly";
import styles from "./styles.module.css";

export default function Contact() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Contact</h2>
      <Calendly></Calendly>
    </div>
  );
}

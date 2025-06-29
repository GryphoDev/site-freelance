import Image from "next/image";
import styles from "./styles.module.css";

export default function About() {
  return (
    <div id="about" className={styles.about}>
      <h2>Qui suis-je ?</h2>
      <div className={styles.textContainer}>
        <div className={styles.container}>
          <div className={styles.banner}>
            <div className={styles.background}></div>
            <br />
            <br />
            <p>
              Avant de plonger dans le code, j’ai passé plusieurs années
              derrière les fourneaux en tant que <strong>chef cuisinier</strong>
              , où j’ai cultivé le goût de la <strong>précision</strong>, de la{" "}
              <strong>créativité</strong> et du <strong>sens du détail</strong>.
              <br />
              <br />
              Aujourd’hui, ces ingrédients me servent dans le{" "}
              <strong>développement web</strong>, où je compose des projets
              comme des plats : simples en apparence, mais soigneusement pensés.
              <br />
              <br />
              Mes voyages, notamment en <strong>Inde</strong> et au{" "}
              <strong>Mexique</strong>, ont nourri mon univers visuel. Leurs{" "}
              <strong>couleurs</strong>, <strong>textures</strong> et{" "}
              <strong>ambiances</strong> m&#39;inspirent pour créer des{" "}
              <strong>designs uniques</strong> et <strong>harmonieux</strong>.
              <br />
              <br />
              J’aime concevoir des sites <strong>clairs</strong>,{" "}
              <strong>efficaces</strong> et <strong>esthétiques</strong>,
              capables de transmettre une identité forte dès le premier regard.
            </p>
          </div>
          <Image
            src={"/portrait2 copie.png"}
            alt="photo de moi"
            width={350}
            height={0}
          ></Image>
        </div>
      </div>
      <div>
        <blockquote className={styles.citationContainer}>
          <div className={styles.citationWrapper}>
            <span className={styles.citation}>
              “Tout le monde naît artiste, la difficulté, c’est de le rester en
              grandissant.”
            </span>
            <span className={styles.citation}>
              “Tout le monde naît artiste, le problème, c’est de rester artiste
              en grandissant.”
            </span>
          </div>
          <footer className={styles.author}>Pablo Picasso</footer>
        </blockquote>
      </div>
    </div>
  );
}

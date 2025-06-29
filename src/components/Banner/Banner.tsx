"use client";
// import Image from "next/image";
import styles from "./styles.module.css";
import initThreeJs from "../../threeJs/wireframe";
import { useEffect } from "react";

export default function Banner() {
  useEffect(() => {
    const canvas = document.getElementById("webgl");
    if (canvas) {
      initThreeJs(canvas);
    }
  }, []);
  return (
    <div className={styles.container}>
      <canvas id="webgl" className={styles.canvas}></canvas>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>
          <div className={styles.name}>William Mauroux</div>
          <div className={styles.job}> Developpeur WEB Indépendant</div>
        </h1>
        <p className={styles.tagline}>
          <span className={styles.important}>
            Créez votre présence en ligne
          </span>{" "}
          avec un site{" "}
          <span className={styles.important}>qui vous ressemble</span> <br />
          Pensé <span className={styles.important}>pour vos clients</span> et
          conçu pour vous accompagner <br /> à chaque étape de votre activité.
        </p>
        <button className={styles.contactButton}>Et si on en parlait ?</button>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import { useEffect } from "react";
import { applyClassOnVisible } from "@/utils/applyClassOnVisible";

type ProcessProps = {
  title: string;
  description: string;
  img: string;
  className: string;
  number: string;
};

export default function Process({
  title,
  description,
  img,
  className,
  number,
}: ProcessProps) {
  useEffect(() => {
    applyClassOnVisible(".border", "borderAnimation", {
      threshold: 0.5,
      rootMargin: "0px 0px 0px 0px",
    });
    applyClassOnVisible(".stroke", "strokeAnimation", {
      threshold: 0.5,
      rootMargin: "0px 0px 0px 0px",
    });
  }, []);

  return (
    <div className={`${styles.container} ${styles[className]}`}>
      <div className={styles.numberTextContainer}>
        <div className={styles.textContainer}>
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
        <div className={styles.number}>{number}</div>
      </div>
      <div className={`${styles.iconContainer} `}>
        <div className={`${styles.strokeInit} stroke`}></div>
        <div className={styles.borderImage}>
          <div className={`${styles.borderBackground} border`}></div>
        </div>
        <Image
          className={styles.icon}
          src={img}
          alt="process"
          width={100}
          height={100}
        ></Image>
      </div>
    </div>
  );
}

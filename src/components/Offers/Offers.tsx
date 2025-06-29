"use client";

import { useEffect } from "react";
import Card from "./OffersComponent/Card/card";
import Process from "./OffersComponent/Process/Process";
import styles from "./styles.module.css";
import { applyClassOnVisible } from "@/utils/applyClassOnVisible";

export default function Offers() {
  useEffect(() => {
    applyClassOnVisible(".title-hidden", "title-visible", {
      threshold: 0.5,
      rootMargin: "0px 0px -20px 0px",
    });

    applyClassOnVisible(".invisible", "visible", {
      threshold: 0.5,
      rootMargin: "0px 0px 0px 0px",
    });
    applyClassOnVisible(".border", "borderAnimation", {
      threshold: 0.5,
      rootMargin: "0px 0px 0px 0px",
    });
  }, []);

  return (
    <div className={`${styles.offers}`}>
      <h2 className={`${styles.title} title-hidden`}>
        Une offre pour chaque besoin
      </h2>
      <div className={`${styles.description} invisible`}>
        <p className={styles.descriptionIntro}>
          Vous cherchez un site web qui reflète parfaitement{" "}
          <span className={styles.important}>l’identité</span> et les
          <span className={styles.important}> valeurs</span> de votre activité,
          sans les contraintes ni les limites des
          <span className={styles.important}> modèles préfabriqués</span> ?
        </p>
        <br />
        <p className={styles.descriptionContent}>
          Je conçois des sites{" "}
          <span className={styles.important}>100 % sur mesure</span>, pensés
          spécifiquement pour répondre à vos
          <span className={styles.important}> besoins uniques</span>, sans
          recourir aux
          <span className={styles.important}> CMS comme WordPress</span>. Chaque
          ligne de code est soigneusement écrite pour{" "}
          <span className={styles.important}>optimiser les performances</span>,
          garantir une{" "}
          <span className={styles.important}>navigation fluide</span> et offrir
          une
          <span className={styles.important}>
            {" "}
            expérience utilisateur intuitive
          </span>
          . Mon objectif est de vous fournir un{" "}
          <span className={styles.important}>outil digital</span>
          <span className={styles.important}> efficace</span>,{" "}
          <span className={styles.important}>évolutif</span> et
          <span className={styles.important}> durable</span>, qui vous
          accompagne au quotidien tout en vous permettant de garder le
          <span className={styles.important}> contrôle total</span> sur votre
          <span className={styles.important}> présence en ligne</span>.
        </p>
      </div>
      <div className={styles.container}>
        <Card
          className="invisible"
          title="Starter"
          price="499 €"
          description="Idéal pour les indépendants, artisans ou très petites entreprises qui veulent une présence simple mais professionnelle."
          options={[
            "1 à 3 pages (Accueil, Contact, À propos)",
            "Site responsive et performant",
            "Formulaire de contact fonctionnel",
            "SEO de base (balises meta, titres, etc.)",
            "Livraison rapide (5 jours ouvrés)",
            "Tarifs transparents",
          ]}
        />
        <Card
          className="invisible"
          title="Pro"
          price="799 €"
          description="Pour les projets spécifiques : fonctionnalités avancées, espace client, paiement en ligne, etc."
          options={[
            "Création d’un dashboard personnalisé",
            "Système de réservation ou de paiement",
            "Espace administrateur sécurisé",
            "Connexion utilisateur (authentification)",
          ]}
        />
        <Card
          title="Custom"
          price="Sur devis"
          description=""
          options={["Responsive", "One Page", "SEO"]}
          className="invisible"
        />
      </div>
      <div className={styles.process}>
        <h2 className={`${styles.title} title-hidden`}>
          Mon processus de developpement
        </h2>
        <div className={styles.processCard}>
          <Process
            title="Échange & compréhension"
            description="On commence par discuter ensemble de votre activité, vos besoins, vos objectifs et vos préférences. Je vous pose les bonnes questions pour bien cerner votre projet."
            img="/orange.jpg"
            className="right"
            number="1"
          />
          <Process
            title="Proposition & planification"
            description="Je vous propose une solution adaptée, avec un devis clair et un planning réaliste. On valide ensemble les grandes étapes du projet."
            img="/orange.jpg"
            className="left"
            number="2"
          />
          <Process
            title="Maquette & conception"
            description="Je vous propose une maquette ou une direction graphique selon vos attentes. Vous validez avant que l’intégration commence."
            img="/orange.jpg"
            className="right"
            number="3"
          />
          <Process
            title="Développement sur mesure"
            description="Je code chaque page à la main, sans CMS, avec un souci de performance, de sécurité et de responsive. Vous suivez l’avancée en toute transparence."
            img="/orange.jpg"
            className="left"
            number="4"
          />
          <Process
            title="Tests & ajustements"
            description="Je teste le site sur différents supports, corrige les éventuels bugs et j’ajuste les derniers détails selon vos retours."
            img="/orange.jpg"
            className="right"
            number="5"
          />
          <Process
            title="Mise en ligne & accompagnement"
            description="Une fois tout validé, le site est mis en ligne. Je vous guide pour prendre en main votre outil, et reste disponible si vous avez besoin d’évolutions."
            img="/orange.jpg"
            className="left"
            number="6"
          />
        </div>
      </div>
    </div>
  );
}

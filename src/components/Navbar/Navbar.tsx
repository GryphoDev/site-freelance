import styles from "./styles.module.css";

export default function Navbar() {
  const anchors = [
    {
      name: "Acceuil",
      src: "#home",
    },
    {
      name: "À propos",
      src: "#about",
    },
    {
      name: "Mes Offres",
      src: "/",
    },
    {
      name: "Contact",
      src: "/",
    },
    {
      name: "FAQ",
      src: "/",
    },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <nav className={styles.navbar}>
          <ul>
            {anchors.map((anchor) => (
              <li key={anchor.name}>
                <a href={anchor.src}>{anchor.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

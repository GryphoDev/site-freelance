import styles from "./styles.module.css";
import { Rocket, Star, PencilRuler, CircleCheck } from "lucide-react";

type CardProps = {
  title: string;
  price?: string;
  description: string;
  options: string[];
  className?: string;
};

const iconsMap = {
  Starter: Rocket,
  Pro: Star,
  Custom: PencilRuler,
} as const;

export default function Card({
  title,
  price,
  description,
  options,
  className,
}: CardProps) {
  const Icon = iconsMap[title as keyof typeof iconsMap];

  return (
    <div className={` ${styles.container} ${className ?? ""}`}>
      <div className={styles.background}></div>

      <div className={styles.titleContainer}>
        <h3>{title}</h3>
        {Icon && (
          <Icon
            className={styles.icons}
            size={30}
            strokeOpacity={1}
            strokeWidth={0.7}
          />
        )}
      </div>

      <div className={styles.descriptionContainer}>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.optionTitleContainer}>
        <h4 className={styles.optionTitle}>Options</h4>
        <span className={styles.optionBorder}></span>
      </div>

      <ul className={styles.optionsList}>
        {options.map((option, index) => (
          <li className={styles.optionContainer} key={index}>
            <CircleCheck className={styles.iconChecked} size={20} />
            {option}
          </li>
        ))}
      </ul>

      <div className={styles.priceContainer}>
        <span className={styles.price}>{price}</span>
      </div>
    </div>
  );
}

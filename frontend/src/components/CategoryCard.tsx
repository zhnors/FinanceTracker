interface CategoryCardProps {
  title: string;
  percent: string;
  variant: "rent" | "entertainment" | "food" | "transport" | "health";
}

function CategoryCard({ title, percent, variant }: CategoryCardProps) {
  return (
    <li className="category-card">
      <img
        src={`/images/icon-${variant}.svg`}
        alt=""
        className={`category-card__icon category-card__icon--${variant}`}
      />
      <h3 className="category-card__title">{title}</h3>
      <p className="category-card__percent">{percent}</p>
    </li>
  );
}

export default CategoryCard;

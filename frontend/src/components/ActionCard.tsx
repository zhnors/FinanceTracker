interface ActionCardProps {
  title: string;
  description: string;
  icon: string;
  variant: "income" | "expense" | "transfer";
}

function ActionCard({ title, description, icon, variant }: ActionCardProps) {
  return (
    <li className="actions__list-item">
      <button type="button" className="action-card">
        <img
          src={icon}
          alt=""
          className={`action-card__icon action-card__icon--${variant}`}
        />
        <span className="action-card__text">
          <strong className="action-card__title">{title}</strong>
          <span className="action-card__description">{description}</span>
        </span>
      </button>
    </li>
  );
}

export default ActionCard;

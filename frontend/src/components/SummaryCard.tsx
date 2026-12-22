interface SummaryCardProps {
  title: string;
  amount: string;
  change: string;
  trend: "up" | "down";
  isAccent?: boolean;
}

function SummaryCard({
  title,
  amount,
  change,
  trend,
  isAccent,
}: SummaryCardProps) {
  const amountClass = isAccent
    ? "summary-card__amount summary-card__amount--accent"
    : "summary-card__amount";
  const icon =
    trend === "up" ? "/images/icon-increase.svg" : "/images/icon-decrease.svg";
  const iconAlt = trend === "up" ? "Increase" : "Decrease";

  return (
    <article className="summary-card">
      <h2 className="summary-card__title">{title}</h2>
      <div className="summary-card__value">
        <p className={amountClass}>{amount}</p>
        <p className="summary-card__change">
          <img src={icon} alt={iconAlt} className="summary-card__change-icon" />
          {change}
        </p>
      </div>
    </article>
  );
}

export default SummaryCard;

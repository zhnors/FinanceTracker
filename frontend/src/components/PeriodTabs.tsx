function PeriodTabs() {
  return (
    <div className="period-tabs">
      <ul className="period-tabs__list">
        <li className="period-tabs__item">
          <button
            type="button"
            className="period-tabs__button period-tabs__button--active"
            aria-pressed="true"
            data-period="this-month"
          >
            This month
          </button>
        </li>
        <li className="period-tabs__item">
          <button
            type="button"
            className="period-tabs__button"
            aria-pressed="false"
            data-period="last-month"
          >
            Last month
          </button>
        </li>
        <li className="period-tabs__item">
          <button
            type="button"
            className="period-tabs__button"
            aria-pressed="false"
            data-period="this-year"
          >
            This year
          </button>
        </li>
        <li className="period-tabs__item">
          <button
            type="button"
            className="period-tabs__button"
            aria-pressed="false"
            data-period="last-12-months"
          >
            Last 12 months
          </button>
        </li>
      </ul>

      <button type="button" className="period-tabs__select">
        <img
          src="/images/icon-select-period.svg"
          alt=""
          className="period-tabs__select-icon"
        />
        Select period
      </button>
    </div>
  );
}

export default PeriodTabs;

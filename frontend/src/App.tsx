function App() {
  return (
    <>
      <header className="site-header">
        <img
          src="/images/logo.svg"
          alt="Finance Tracker logo"
          className="site-header__logo"
        />
        <nav className="main-nav">
          <ul className="main-nav__list">
            <li className="main-nav__item">
              <a
                href="#"
                className="main-nav__link main-nav__link--active"
                aria-current="page"
              >
                Overview
              </a>
            </li>
            <li className="main-nav__item">
              <a href="#" className="main-nav__link">
                Transactions
              </a>
            </li>
            <li className="main-nav__item">
              <a href="#" className="main-nav__link">
                Analytics
              </a>
            </li>
            <li className="main-nav__item">
              <a href="#" className="main-nav__link">
                Accounts
              </a>
            </li>
            <li className="main-nav__item">
              <a href="#" className="main-nav__link">
                Wallet
              </a>
            </li>
          </ul>
        </nav>
        <div className="site-header__user">
          <button
            type="button"
            aria-label="Settings"
            className="site-header__icon-button"
          >
            <img
              src="/images/icon-settings.svg"
              alt=""
              className="site-header__icon"
            />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="site-header__icon-button"
          >
            <img
              src="/images/icon-notification.svg"
              alt=""
              className="site-header__icon"
            />
          </button>
          <img
            src="/images/avatar.png"
            alt="Avatar"
            className="site-header__avatar"
          />
        </div>
      </header>
      <main>
        <section className="page-title">
          <h1 className="page-title__title">Hello, Mark!</h1>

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
        </section>

        <div className="summary">
          <article className="summary-card">
            <h2 className="summary-card__title">Balance</h2>
            <div className="summary-card__value">
              <p
                className="summary-card__amount summary-card__amount--accent"
                data-summary="balance"
              >
                $5,502.45
              </p>
              <p className="summary-card__change">
                <img
                  src="/images/icon-increase.svg"
                  alt="Increase"
                  className="summary-card__change-icon"
                />
                12.5%
              </p>
            </div>
          </article>

          <article className="summary-card">
            <h2 className="summary-card__title">Incomes</h2>
            <div className="summary-card__value">
              <p className="summary-card__amount" data-summary="incomes">
                $9,450.00
              </p>
              <p className="summary-card__change">
                <img
                  src="/images/icon-increase.svg"
                  alt="Increase"
                  className="summary-card__change-icon"
                />
                27%
              </p>
            </div>
          </article>

          <article className="summary-card">
            <h2 className="summary-card__title">Expenses</h2>
            <div className="summary-card__value">
              <p className="summary-card__amount" data-summary="expenses">
                $3,945.55
              </p>
              <p className="summary-card__change">
                <img
                  src="/images/icon-decrease.svg"
                  alt="Decrease"
                  className="summary-card__change-icon"
                />
                -15%
              </p>
            </div>
          </article>
        </div>

        <div className="actions">
          <ul className="actions__list">
            <li className="actions__list-item">
              <button
                type="button"
                className="action-card"
                data-action="add-income"
              >
                <img
                  src="/images/icon-add-income.svg"
                  alt=""
                  className="action-card__icon action-card__icon--income"
                />
                <span className="action-card__text">
                  <strong className="action-card__title">Add income</strong>
                  <span className="action-card__description">
                    Create an income manually
                  </span>
                </span>
              </button>
            </li>

            <li className="actions__list-item">
              <button
                type="button"
                className="action-card"
                data-action="add-expense"
              >
                <img
                  src="/images/icon-add-expense.svg"
                  alt=""
                  className="action-card__icon action-card__icon--expense"
                />
                <span className="action-card__text">
                  <strong className="action-card__title">Add expense</strong>
                  <span className="action-card__description">
                    Create an expense manually
                  </span>
                </span>
              </button>
            </li>

            <li className="actions__list-item">
              <button type="button" className="action-card">
                <img
                  src="/images/icon-transfer.svg"
                  alt=""
                  className="action-card__icon action-card__icon--transfer"
                />
                <span className="action-card__text">
                  <strong className="action-card__title">Transfer money</strong>
                  <span className="action-card__description">
                    Select the amount and make a transfer
                  </span>
                </span>
              </button>
            </li>
          </ul>
        </div>

        <div className="statistics">
          <section className="categories">
            <h2 className="categories__title">Expenses by category</h2>
            <ul className="categories__list">
              <li className="category-card">
                <img
                  src="/images/icon-rent.svg"
                  alt=""
                  className="category-card__icon category-card__icon--rent"
                />
                <h3 className="category-card__title">Rent</h3>
                <p className="category-card__percent">41.35%</p>
              </li>
              <li className="category-card">
                <img
                  src="/images/icon-entertainment.svg"
                  alt=""
                  className="category-card__icon category-card__icon--entertainment"
                />
                <h3 className="category-card__title">Entertainment</h3>
                <p className="category-card__percent">21.51%</p>
              </li>
              <li className="category-card">
                <img
                  src="/images/icon-food.svg"
                  alt=""
                  className="category-card__icon category-card__icon--food"
                />
                <h3 className="category-card__title">Food</h3>
                <p className="category-card__percent">13.47%</p>
              </li>
              <li className="category-card">
                <img
                  src="/images/icon-transport.svg"
                  alt=""
                  className="category-card__icon category-card__icon--transport"
                />
                <h3 className="category-card__title">Transport</h3>
                <p className="category-card__percent">9.97%</p>
              </li>
              <li className="category-card">
                <img
                  src="/images/icon-health.svg"
                  alt=""
                  className="category-card__icon category-card__icon--health"
                />
                <h3 className="category-card__title">Health</h3>
                <p className="category-card__percent">3.35%</p>
              </li>
            </ul>
          </section>

          <section className="transactions">
            <div className="transactions__text">
              <h2 className="transactions__title">Last transactions</h2>
              <p
                className="transactions__description"
                data-transactions="description"
              >
                Check your last transactions
              </p>
            </div>
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th aria-label="Actions"></th>
                </tr>
              </thead>

              <tbody data-transactions="list"></tbody>
            </table>
          </section>
        </div>

        <dialog data-dialog="transaction">
          <form data-form="transaction" className="add-transaction-form">
            <h2 data-dialog-title="transaction"></h2>

            <label htmlFor="title">Title</label>
            <input
              type="text"
              name="title"
              id="title"
              required
              maxLength={100}
            />

            <label htmlFor="date">Date</label>
            <input type="date" name="date" id="date" required />

            <label htmlFor="category">Category</label>
            <input
              type="text"
              name="category"
              id="category"
              required
              maxLength={150}
            />

            <label htmlFor="amount">Amount</label>
            <input
              type="number"
              name="amount"
              id="amount"
              required
              min="0.01"
              step="0.01"
            />

            <input type="hidden" name="type" />

            <button type="submit">Save</button>
            <button type="button" data-action="cancel">
              Cancel
            </button>
          </form>
        </dialog>
      </main>
      <footer>
        <p>© 2026 FinanceTracker</p>
      </footer>
    </>
  );
}

export default App;

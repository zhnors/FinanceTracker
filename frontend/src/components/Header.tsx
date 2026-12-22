function Header() {
  return (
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
  );
}

export default Header;

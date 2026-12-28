import SummaryCard from "./components/SummaryCard.tsx";
import Header from "./components/Header.tsx";
import ActionCard from "./components/ActionCard.tsx";
import CategoryCard from "./components/CategoryCard.tsx";
import PeriodTabs from "./components/PeriodTabs.tsx";
import Transactions from "./components/Transactions.tsx";
import TransactionDialog from "./components/TransactionDialog.tsx";
import { transactions } from "./data.ts";
import { formatAmount } from "./utils.ts";

function App() {
  const incomes = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = incomes + expenses;

  return (
    <>
      <Header />
      <main>
        <section className="page-title">
          <h1 className="page-title__title">Hello, Mark!</h1>

          <PeriodTabs />
        </section>

        <div className="summary">
          <SummaryCard
            title="Balance"
            amount={formatAmount(balance)}
            change="12.5%"
            trend="up"
            isAccent
          />

          <SummaryCard
            title="Incomes"
            amount={formatAmount(incomes)}
            change="27%"
            trend="up"
          />

          <SummaryCard
            title="Expenses"
            amount={formatAmount(expenses)}
            change="-15%"
            trend="down"
          />
        </div>

        <div className="actions">
          <ul className="actions__list">
            <ActionCard
              title="Add income"
              description="Create an income manually"
              icon="/images/icon-add-income.svg"
              variant="income"
            />

            <ActionCard
              title="Add expense"
              description="Create an expense manually"
              icon="/images/icon-add-expense.svg"
              variant="expense"
            />

            <ActionCard
              title="Transfer money"
              description="Select the amount and make a transfer"
              icon="/images/icon-transfer.svg"
              variant="transfer"
            />
          </ul>
        </div>

        <div className="statistics">
          <section className="categories">
            <h2 className="categories__title">Expenses by category</h2>
            <ul className="categories__list">
              <CategoryCard title="Rent" percent="41.35%" variant="rent" />
              <CategoryCard
                title="Entertainment"
                percent="21.51%"
                variant="entertainment"
              />
              <CategoryCard title="Food" percent="13.47%" variant="food" />
              <CategoryCard
                title="Transport"
                percent="9.97%"
                variant="transport"
              />
              <CategoryCard title="Health" percent="3.35%" variant="health" />
            </ul>
          </section>

          <Transactions transactions={transactions} />
        </div>

        <TransactionDialog />
      </main>
      <footer>
        <p>© 2026 FinanceTracker</p>
      </footer>
    </>
  );
}

export default App;

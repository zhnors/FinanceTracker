import type { Transaction } from "../types";
import TransactionRow from "./TransactionRow";

interface TransactionsProps {
  transactions: Transaction[];
}

function Transactions({ transactions }: TransactionsProps) {
  return (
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

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={5}>No transactions yet</td>
            </tr>
          ) : (
            transactions.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}

export default Transactions;

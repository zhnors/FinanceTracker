import type { Transaction } from "../types.ts";
import { formatAmount } from "../utils.ts";

interface TransactionRowProps {
  transaction: Transaction;
}

function TransactionRow({ transaction }: TransactionRowProps) {
  const amountClass =
    transaction.amount > 0
      ? "transactions-table__amount transactions-table__amount--positive"
      : "transactions-table__amount";

  return (
    <tr className="transactions-table__row">
      <td className="transactions-table__title">{transaction.title}</td>
      <td>{transaction.date}</td>
      <td>{transaction.category}</td>
      <td className={amountClass}>{formatAmount(transaction.amount)}</td>
      <td>
        <button
          type="button"
          aria-label="More actions"
          className="transactions-table__menu-button"
        >
          <img
            src="/images/icon-more.svg"
            alt=""
            className="transactions-table__menu-icon"
          />
        </button>
      </td>
    </tr>
  );
}

export default TransactionRow;

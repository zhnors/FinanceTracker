function TransactionDialog() {
  return (
    <dialog data-dialog="transaction">
      <form data-form="transaction" className="add-transaction-form">
        <h2 data-dialog-title="transaction"></h2>

        <label htmlFor="title">Title</label>
        <input type="text" name="title" id="title" required maxLength={100} />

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
  );
}

export default TransactionDialog;

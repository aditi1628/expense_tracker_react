export const exportCSV = (transactions, filename = "transactions.csv") => {
  const rows = [
    ["Description", "Amount", "Type", "Date"],
    ...transactions.map((t) => [t.text, t.amount, t.type, t.date]),
  ];

  const csv = rows.map((r) => r.join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

type QueryResult = {
  component_id: string;
  component_type: string;
  discipline: string;
  zone: string;
};

const columns = ["component_id", "component_type", "discipline", "zone"] as const;
export const queryResultsFilename = "engineering-query-results.csv";

function encodeCell(value: string): string {
  // Quotes protect the CSV structure; a leading apostrophe tells
  // spreadsheet importers to treat formula-like text as text.
  const trimmed = value.trimStart();
  const formulaLike = /^[=+\-@]/.test(trimmed.normalize("NFKC"));
  const leadingControls = /^[\t\r\n]/.test(value);
  const text = formulaLike || leadingControls ? "'" + value : value;
  return '"' + text.replaceAll('"', '""') + '"';
}

export function queryResultsToCsv(rows: readonly QueryResult[]): string {
  const header = columns.join(",");
  const body = rows.map((row) =>
    columns.map((column) => encodeCell(row[column])).join(",")
  );
  return [header, ...body, ""].join("\r\n");
}

export function downloadQueryResults(rows: readonly QueryResult[]): void {
  if (rows.length === 0) return;

  // A UTF-8 BOM helps desktop spreadsheet apps recognize the encoding.
  const file = new Blob(["\uFEFF", queryResultsToCsv(rows)], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = queryResultsFilename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface TableHeader {
  field: string;
  label: string;
}

export interface TableRow {
  [key: string]: string | number | undefined;
}

export function createRow(
  cells: (string | number)[],
  type: "td" | "th" = "td"
): HTMLTableRowElement {
  const tr = document.createElement("tr");
  cells.forEach((cell) => {
    const el = document.createElement(type);
    el.textContent = String(cell);
    if (type === "th") (el as HTMLTableCellElement).scope = "col";
    tr.appendChild(el);
  });
  return tr;
}

export function generateTable(
  headers: TableHeader[],
  objects: TableRow[]
): HTMLTableElement {
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  thead.appendChild(
    createRow(
      headers.map((h) => h.label),
      "th"
    )
  );
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  objects.forEach((obj) => {
    tbody.appendChild(
      createRow(
        headers.map((h) => (obj[h.field] !== undefined ? obj[h.field]! : "")),
        "td"
      )
    );
  });
  table.appendChild(tbody);
  return table;
}

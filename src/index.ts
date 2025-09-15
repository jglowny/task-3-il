import { generateTable, TableHeader, TableRow } from "./components/Table";

const myHeaders: TableHeader[] = [
  { field: "pk", label: "Klucz główny" },
  { field: "first_name", label: "Imię" },
  { field: "last_name", label: "Nazwisko" },
];

fetch("table-data.json")
  .then((response) => response.json())
  .then((data: { users: TableRow[] }) => {
    const myObjects = data.users;
    const table = generateTable(myHeaders, myObjects);
    table.className =
      "min-w-full divide-y divide-gray-200 border border-gray-300";
    const thead = table.querySelector("thead");
    if (thead) {
      thead.className = "bg-gray-100";
      thead.querySelectorAll("th").forEach((th) => {
        th.className =
          "px-4 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border border-gray-300";
      });
    }
    const tbody = table.querySelector("tbody");
    if (tbody) {
      tbody.querySelectorAll("tr").forEach((tr) => {
        tr.className = "bg-white even:bg-gray-50";
        tr.querySelectorAll("td").forEach((td) => {
          td.className = "px-4 py-2 whitespace-nowrap border border-gray-300";
        });
      });
    }
    document.getElementById("root")?.appendChild(table);
  })
  .catch((error) => {
    document.getElementById("root")!.textContent = "Błąd ładowania danych.";
  });

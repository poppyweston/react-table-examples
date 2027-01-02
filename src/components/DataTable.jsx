export default function DataTable({ columns, rows }) {
  return (
    <table>
      <thead><tr>{columns.map(c => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{columns.map(c => <td key={c}>{r[c]}</td>)}</tr>)}</tbody>
    </table>
  );
}

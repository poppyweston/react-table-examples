const rows = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];

export default function App() {
  return (
    <table>
      <tbody>
        {rows.map(r => <tr key={r.id}><td>{r.id}</td><td>{r.name}</td></tr>)}
      </tbody>
    </table>
  );
}

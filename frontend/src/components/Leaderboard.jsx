import { Table } from "@mantine/core";

export default function Leaderboard() {
  const data = [
    { name: "Rahul", total: 250 },
    { name: "Amit", total: 240 },
    { name: "Sneha", total: 230 },
  ];

  return (
    <Table striped mt="md">
      <thead>
        <tr>
          <th>Name</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {data.map((c, i) => (
          <tr key={i}>
            <td>{c.name}</td>
            <td>{c.total}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

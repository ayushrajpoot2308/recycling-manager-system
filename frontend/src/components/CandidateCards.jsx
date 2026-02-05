import { Card } from "@mantine/core";

export default function CandidateCards() {
  const candidates = [
    { name: "Rahul", exp: 5, skills: "Leadership, Safety" },
    { name: "Amit", exp: 7, skills: "Operations, Recycling" },
  ];

  return candidates.map((c, i) => (
    <Card key={i} shadow="sm" p="md" mt="md">
      <h3>{c.name}</h3>
      <p>Experience: {c.exp}</p>
      <p>Skills: {c.skills}</p>
    </Card>
  ));
}

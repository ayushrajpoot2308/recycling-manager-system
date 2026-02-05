import { Container, Title } from "@mantine/core";
import Leaderboard from "./components/Leaderboard";
import CandidateCards from "./components/CandidateCards";

export default function App() {
  return (
    <Container>
      <Title align="center" mt={20}>
        Recycling Manager Dashboard
      </Title>

      <Leaderboard />
      <CandidateCards />
    </Container>
  );
}

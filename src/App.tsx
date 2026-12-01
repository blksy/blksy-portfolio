import { Gamepad2 } from "lucide-react";
import MainLayout from "./components/layouts/MainLayout";
import Container from "./components/layouts/Container";
import Button from "./components/ui/Button";
import GamingPanel from "./components/ui/GamingPanel";
import SectionHeading from "./components/ui/SectionHeading";

function App() {
  return (
    <MainLayout>
      <section id="home" className="py-16">
        <Container>
          <SectionHeading
            index="00"
            label="System Online"
            title="Welcome, Player"
            description="Developer. Gamer. Problem solver."
            icon={Gamepad2}
          />

          <GamingPanel className="mt-8" glow>
            <p className="mb-6 text-muted">
              Application layout initialized successfully.
            </p>

            <Button>Start Exploring</Button>
          </GamingPanel>
        </Container>
      </section>
      {["about", "tech-stack", "projects", "contact"].map((id, index) => (
        <section
          key={id}
          id={id}
          className="min-h-screen scroll-mt-20 border-t border-border py-16"
        >
          <Container>
            <SectionHeading
              index={`0${index + 1}`}
              title={id.replace("-", " ")}
              label="Temporary section"
            />
          </Container>
        </section>
      ))}
    </MainLayout>
  );
}

export default App;

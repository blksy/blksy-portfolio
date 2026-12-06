import MainLayout from "./components/layouts/MainLayout";
import Container from "./components/layouts/Container";
import SectionHeading from "./components/ui/SectionHeading";
import About from "./components/sections/about/About";
import Hero from "./components/sections/hero/Hero";

function App() {
  return (
    <MainLayout>
      <Hero />
      <About />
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

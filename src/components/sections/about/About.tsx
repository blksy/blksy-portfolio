import { UserRound } from "lucide-react";

import Container from "../../layouts/Container";
import SectionHeading from "../../ui/SectionHeading";

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-border bg-surface py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          index="01"
          label="Character Backstory"
          title="About Me"
          description="Every developer has an origin story."
          icon={UserRound}
          variant="purple"
          align="left"
          id="about-heading"
        />
      </Container>
    </section>
  );
}

export default About;

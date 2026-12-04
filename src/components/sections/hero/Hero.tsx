import { motion, useReducedMotion } from "motion/react";

import Container from "../../layouts/Container";
import HeroContent from "./HeroContent";
import PlayerCard from "./PlayerCard";
import HeroBackground from "./HeroBackground";

import { playerCardVariants } from "./heroAnimations";

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="
        relative isolate flex
        min-h-[calc(100svh-5rem)]
        items-center overflow-hidden
        bg-background py-16
        sm:py-20 lg:py-24
      "
    >
      <HeroBackground />

      <Container className="relative z-10">
        <div
          className="
            grid items-center gap-12
            lg:grid-cols-[1.2fr_1fr]
            lg:gap-16
          "
        >
          <HeroContent />

          <motion.div
            className="mx-auto w-full min-w-0 max-w-lg lg:max-w-none"
            variants={playerCardVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
          >
            <PlayerCard />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;

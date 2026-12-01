import { useEffect, useState } from "react";

function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    function updateActiveSection() {
      const activationPoint = window.innerHeight * 0.4;

      let currentSection = sectionIds[0] ?? "";

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (!section) continue;

        const { top } = section.getBoundingClientRect();

        if (top <= activationPoint) {
          currentSection = id;
        }
      }

      setActiveSection(currentSection);
    }

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sectionIds]);

  return activeSection;
}

export default useActiveSection;

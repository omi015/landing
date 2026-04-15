import React from "react";

interface SectionProps {
  children: React.ReactNode;
}

function Section({ children }: SectionProps) {
  return (
    <section className="w-[1400px] xl:w-[900px] mx-auto flex flex-row justify-between gap-10 py-10">
      {children}
    </section>
  );
}

export default Section;
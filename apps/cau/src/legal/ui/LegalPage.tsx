import type { ReactNode } from "react";

interface LegalPageProps {
  title: string;
  sections: readonly { title: string; text: string }[];
  children?: ReactNode;
}

export function LegalPage({ title, sections, children }: LegalPageProps) {
  return (
    <article className="bg-cream pt-32 pb-24 text-wine-900 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h1 className="display-lg text-tomato">{title}</h1>
        {children}
        {sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="font-display text-3xl font-bold">{section.title}</h2>
            <p className="mt-2 max-w-[62ch] text-lg leading-relaxed">{section.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

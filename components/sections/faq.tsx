import { SectionHeading } from "@/components/ui/reveal";
import { faqs } from "@/lib/content";

/**
 * Plain questions and answers. Uses the native <details> element, so it works
 * without JavaScript and costs nothing on the main thread.
 */
export function Faq() {
  return (
    <section id="faq" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          eyebrow="Common questions"
          title="Straight answers,"
          highlight="no fine print"
          description="Still unsure? Send a WhatsApp message or call us. We will tell you honestly what will help your business and what it costs."
        />

        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
          {faqs.map((item) => (
            <details key={item.question} className="glass group rounded-2xl px-5 py-4 open:border-[var(--border-strong)]">
              <summary className="text-fg flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium marker:hidden">
                {item.question}
                <span className="border-border text-muted grid size-6 shrink-0 place-items-center rounded-full border text-base leading-none transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="text-muted mt-3 text-sm leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

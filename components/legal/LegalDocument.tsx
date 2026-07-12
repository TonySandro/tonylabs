import { Container } from '../ui/container';
import { Section } from '../ui/section';

interface LegalSection {
  title: string;
  body: string;
}

interface LegalDocumentProps {
  title: string;
  introduction: string;
  sections: LegalSection[];
}

export function LegalDocument({ title, introduction, sections }: LegalDocumentProps) {
  return (
    <main className="min-h-screen bg-background pt-20 text-white">
      <Section padding="lg">
        <Container className="max-w-3xl">
          <h1 className="mb-6 text-3xl font-extrabold tracking-tight md:text-5xl">
            {title}
          </h1>
          <p className="mb-10 leading-relaxed text-muted-foreground">{introduction}</p>

          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-bold">{section.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{section.body}</p>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}

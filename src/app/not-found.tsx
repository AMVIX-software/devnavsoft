import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-architectural-grid flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex flex-1 items-center py-24">
        <Container>
          <div className="max-w-xl rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-8 sm:p-12">
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Error 404
            </p>
            <h1 className="mt-3 text-3xl font-normal tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl">
              Page not found.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              The page you requested could not be found or is not currently published.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/" variant="primary">
                Return Home
              </Button>
              <Button href="/services" variant="secondary">
                Explore Services
              </Button>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

import Link from 'next/link';
import { Container, Eyebrow } from '@/components/ui/layout';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center py-section">
      <Container>
        <Eyebrow className="text-primary">404</Eyebrow>
        <h1 className="mt-4 text-display-lg font-medium">Page not found.</h1>
        <p className="mt-5 max-w-md text-lead text-muted-foreground">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link href="/">Back to Arrival</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}

import { site } from '@/lib/site';
import { Container } from '@/components/ui/layout';

export default function Footer() {
  return (
    <footer id="footer" className="relative z-10 border-t border-border">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {site.name}.
        </p>
        <p className="font-mono text-xs text-subtle-foreground">
          {site.role} · {site.status.location}
        </p>
      </Container>
    </footer>
  );
}

import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="flex-1 bg-fd-background text-fd-foreground">{children}</main>

      <footer className="border-t bg-fd-background px-4 py-6 text-center text-sm text-fd-muted-foreground sm:px-6 lg:px-8">
        <p>&copy; 2025 Suvarnam-lang. All rights reserved.</p>
      </footer>
    </HomeLayout>
  );
}

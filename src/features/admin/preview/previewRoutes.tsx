import { publicChildRoutes } from '@/app/publicRoutes';
import { useState, lazy, Suspense } from 'react';
import { Outlet, useLocation, useRoutes } from 'react-router-dom';
import { SiteBrandApplier } from '@/components/layout/SiteBrandApplier';
import { ScrollToTopButton } from '@/components/layout/ScrollToTopButton';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { DevModeContext } from '@/hooks/useDevMode';

export function PreviewRoutes({ terminal }: { terminal: boolean }) {
  return useRoutes([
    {
      element: <PreviewPublicChrome terminal={terminal} />,
      children: publicChildRoutes,
    },
  ]);
}

const CommandTerminal = lazy(() =>
  import('@/components/terminal/CommandTerminal').then((module) => ({
    default: module.CommandTerminal,
  }))
);

function PreviewPublicChrome({ terminal }: { terminal: boolean }) {
  const location = useLocation();
  const [open, setOpen] = useState(terminal);

  return (
    <DevModeContext.Provider value={{ unlocked: false }}>
      <SiteBrandApplier />
      <Navbar onOpenTerminal={() => setOpen(true)} />
      <main className="grid min-h-[70vh] min-w-0 overflow-x-clip">
        <AnimatePresence>
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <ScrollToTopButton />
      {open && (
        <Suspense fallback={null}>
          <CommandTerminal open onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </DevModeContext.Provider>
  );
}

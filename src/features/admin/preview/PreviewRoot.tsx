import { useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { PortfolioContext } from '@/hooks/usePortfolio';
import { PreviewModeContext } from '@/hooks/usePreviewMode';
import { PreviewRoutes } from './previewRoutes';
import type { PreviewFrame, PreviewSession } from './types';
import '@/index.css';

export function FrameRoutes({ session }: { session: PreviewSession }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useLayoutEffect(() => {
    session.navigate = (path) => void navigate(path);
    session.onPath(pathname);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      delete session.navigate;
    };
  }, [session, pathname, navigate]);
  return <PreviewRoutes terminal={session.terminal} />;
}

const session = (window.frameElement as PreviewFrame | null)?.studioSession;
if (session) {
  createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={new QueryClient()}>
      <HelmetProvider>
        <ThemeProvider>
          <PreviewModeContext.Provider value={true}>
            <PortfolioContext.Provider value={session.data}>
              <MemoryRouter initialEntries={[session.initialPath]}>
                <FrameRoutes session={session} />
              </MemoryRouter>
            </PortfolioContext.Provider>
          </PreviewModeContext.Provider>
        </ThemeProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

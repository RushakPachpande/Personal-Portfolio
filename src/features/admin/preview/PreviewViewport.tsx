import { useLayoutEffect, useRef, useState } from 'react';
import type { PreviewFrame, PreviewSession } from './types';

type Props = {
  session: PreviewSession;
  width: number;
  height: number;
  fit: boolean;
};

export function PreviewViewport({ session, width, height, fit }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    host.current?.scrollTo(0, 0);
  }, [width, height, fit]);

  // Scale the already laid-out document, never its CSS layout viewport.
  const scale =
    fit && size.width && size.height
      ? Math.min(1, size.width / width, size.height / height)
      : 1;
  return (
    <div
      ref={host}
      className="preview-well flex min-h-0 flex-1 overflow-auto overscroll-contain sm:p-3"
    >
      <div
        className="relative m-auto shrink-0 overflow-hidden shadow-xl ring-1 ring-border"
        style={{ width: width * scale, height: height * scale }}
      >
        <iframe
          ref={(frame: PreviewFrame | null) => {
            if (frame) frame.studioSession = session;
          }}
          title="Public page preview"
          src={import.meta.env.BASE_URL + 'studio-preview.html'}
          className="absolute top-0 left-0 origin-top-left border-0 bg-background"
          style={{ width, height, transform: 'scale(' + scale + ')' }}
        />
      </div>
    </div>
  );
}

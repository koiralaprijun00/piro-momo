'use client';

import { useEffect, useRef } from 'react';

interface Placement {
  slot: string;
  width: number;
  height: number;
  className: string;
}

// A hidden breakpoint must never request an ad. Queue once even if the
// AdSense script is still loading when the placement approaches the viewport.
function Placement({ slot, width, height, className }: Placement) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    const unit = ref.current;
    if (!unit) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || unit.offsetWidth < width) return;
      observer.disconnect();
      if (unit.dataset.adsbygoogleStatus || unit.dataset.queued) return;
      unit.classList.add('adsbygoogle');
      unit.dataset.queued = 'true';
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        console.error('Riddle ad request failed', error);
      }
    }, { rootMargin: '200px 0px' });
    observer.observe(unit);
    return () => observer.disconnect();
  }, [width]);

  return (
    <aside aria-label="Advertisement" className={className}>
      <p className="mb-2 text-center text-xs text-gray-500">Advertisement</p>
      <ins ref={ref} style={{ display: 'block', width, height }}
        data-ad-client="ca-pub-4708248697764153" data-ad-slot={slot} data-full-width-responsive="false"
        data-adtest={process.env.NODE_ENV === 'development' ? 'on' : undefined}
      />
    </aside>
  );
}

export function RiddleSideAds() {
  return (
    <>
      <Placement slot="6865219846" width={160} height={600}
        className="absolute left-4 top-12 hidden xl:block" />
      <Placement slot="9978468343" width={160} height={600}
        className="absolute right-4 top-12 hidden xl:block" />
    </>
  );
}

export function RiddleMobileAd({ slot }: { slot: string }) {
  return (
    <Placement slot={slot} width={300} height={250}
      className="mx-auto hidden w-[300px] py-10 min-[340px]:block xl:hidden" />
  );
}

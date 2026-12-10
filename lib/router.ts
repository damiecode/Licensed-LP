import { useEffect, useState } from 'react';

// Tiny path router (no dependency). Vercel rewrites every path to index.html (vercel.json).

const NAV_EVENT = 'licensed:navigate';

export const navigate = (to: string) => {
  const [path, hash] = to.split('#');
  if (path && path !== window.location.pathname) {
    window.history.pushState(null, '', to);
    window.dispatchEvent(new Event(NAV_EVENT));
  } else if (!path && hash !== undefined) {
    window.location.hash = hash;
    return;
  }
  if (hash) {
    requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }));
  } else {
    window.scrollTo({ top: 0 });
  }
};

export const usePath = () => {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    window.addEventListener(NAV_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAV_EVENT, update);
    };
  }, []);
  return path;
};

/** Click handler for internal <a href="/..."> links: no full page reload. */
export const linkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  const href = e.currentTarget.getAttribute('href');
  if (!href || !href.startsWith('/') || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  navigate(href);
};

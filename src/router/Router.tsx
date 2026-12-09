import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { APP_ROUTES, LEGACY_HASH_TO_ROUTE } from '../data/routesMeta';

export interface NavigateOptions {
  replace?: boolean;
  state?: unknown;
  scrollBehavior?: 'auto' | 'smooth' | 'preserve';
}

interface RouterContextValue {
  pathname: string;
  search: string;
  hash: string;
  state: unknown;
  navigate: (to: string, options?: NavigateOptions) => void;
  isActivePath: (path: string, exact?: boolean) => boolean;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export const normalizePathname = (rawPath: string): string => {
  if (!rawPath) return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
};

const parseTargetUrl = (to: string): { pathname: string; search: string; hash: string } => {
  try {
    const base = typeof window !== 'undefined' ? window.location.origin : 'https://localhost';
    const url = new URL(to, base);
    return {
      pathname: normalizePathname(url.pathname),
      search: url.search,
      hash: url.hash,
    };
  } catch {
    return { pathname: APP_ROUTES.home, search: '', hash: '' };
  }
};

const resolveInitialLocation = (
  initialPath?: string
): { pathname: string; search: string; hash: string; state: unknown } => {
  if (typeof window === 'undefined') {
    const parsed = parseTargetUrl(initialPath ?? APP_ROUTES.home);
    return { pathname: parsed.pathname, search: parsed.search, hash: parsed.hash, state: null };
  }

  const currentHash = window.location.hash.toLowerCase();
  const currentPath = normalizePathname(window.location.pathname);

  if (currentPath === '/' && currentHash && LEGACY_HASH_TO_ROUTE[currentHash]) {
    const mappedRoute = LEGACY_HASH_TO_ROUTE[currentHash];
    window.history.replaceState(null, '', mappedRoute + window.location.search);
    return {
      pathname: mappedRoute,
      search: window.location.search,
      hash: '',
      state: null,
    };
  }

  return {
    pathname: currentPath,
    search: window.location.search,
    hash: window.location.hash,
    state: window.history.state,
  };
};

export const RouterProvider: React.FC<{ children: React.ReactNode; initialPath?: string }> = ({
  children,
  initialPath,
}) => {
  const [locationState, setLocationState] = useState(() => resolveInitialLocation(initialPath));

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: normalizePathname(window.location.pathname),
        search: window.location.search,
        hash: window.location.hash,
        state: window.history.state,
      });
    };

    const onHashChange = () => {
      const hashKey = window.location.hash.toLowerCase();
      if (LEGACY_HASH_TO_ROUTE[hashKey]) {
        const mapped = LEGACY_HASH_TO_ROUTE[hashKey];
        window.history.replaceState(null, '', mapped);
        setLocationState({
          pathname: mapped,
          search: '',
          hash: '',
          state: null,
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const navigate = useCallback((to: string, options?: NavigateOptions) => {
    const parsed = parseTargetUrl(to);
    const fullUrl = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    const navState = options?.state ?? null;

    if (options?.replace) {
      window.history.replaceState(navState, '', fullUrl);
    } else {
      window.history.pushState(navState, '', fullUrl);
    }

    setLocationState({
      pathname: parsed.pathname,
      search: parsed.search,
      hash: parsed.hash,
      state: navState,
    });

    if (options?.scrollBehavior !== 'preserve') {
      if (parsed.hash) {
        const targetId = parsed.hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: options?.scrollBehavior ?? 'auto' });
      }
    }
  }, []);

  const isActivePath = useCallback(
    (targetPath: string, exact = false) => {
      const normalizedTarget = normalizePathname(targetPath);
      if (exact || normalizedTarget === '/') {
        return locationState.pathname === normalizedTarget;
      }
      return (
        locationState.pathname === normalizedTarget ||
        locationState.pathname.startsWith(`${normalizedTarget}/`)
      );
    },
    [locationState.pathname]
  );

  const value = useMemo<RouterContextValue>(
    () => ({
      pathname: locationState.pathname,
      search: locationState.search,
      hash: locationState.hash,
      state: locationState.state,
      navigate,
      isActivePath,
    }),
    [locationState, navigate, isActivePath]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export const useRouter = (): RouterContextValue => {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter doit être utilisé à l’intérieur de RouterProvider');
  }
  return ctx;
};

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
  navState?: unknown;
  scrollBehavior?: NavigateOptions['scrollBehavior'];
}

export const Link: React.FC<LinkProps> = ({
  to,
  replace,
  navState,
  scrollBehavior,
  onClick,
  target,
  children,
  ...rest
}) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      (target && target !== '_self')
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace, state: navState, scrollBehavior });
  };

  return (
    <a href={to} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

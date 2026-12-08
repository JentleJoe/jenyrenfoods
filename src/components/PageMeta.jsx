import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta, SITE_URL } from '../lib/routeMeta';

const setAttr = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/**
 * Keeps <title>, description and canonical in step with client-side navigation.
 * The prerendered HTML already carries the right values for the first load.
 */
const PageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
    document.title = meta.title;
    setAttr('meta[name="description"]', 'content', meta.description);
    setAttr('meta[name="title"]', 'content', meta.title);
    setAttr('link[rel="canonical"]', 'href', url);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('meta[property="og:title"]', 'content', meta.title);
    setAttr('meta[property="og:description"]', 'content', meta.description);
    setAttr('meta[property="twitter:url"]', 'content', url);
    setAttr('meta[property="twitter:title"]', 'content', meta.title);
    setAttr('meta[property="twitter:description"]', 'content', meta.description);
  }, [pathname]);

  return null;
};

export default PageMeta;

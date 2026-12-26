import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import {
  AboutStoryPage,
  HomePage,
  NotFoundPage,
  ServicesPage,
  WorkPage
} from './pages/SitePages';
import { PROFILE, SEO_PAGES, SITE_URL } from './data/portfolioData';

function PageMetadata() {
  const { pathname } = useLocation();

  const metadata = useMemo(() => {
    const pageKey = {
      '/': 'home',
      '/services': 'services',
      '/projects': 'projects',
      '/about': 'about',
      '/contact': 'contact'
    }[pathname] || 'notFound';
    return SEO_PAGES[pageKey];
  }, [pathname]);

  useEffect(() => {
    document.title = metadata.title;
    const setMeta = (selector, attribute, value, create) => {
      let element = document.querySelector(selector);
      if (!element && create) {
        element = document.createElement('meta');
        Object.entries(create).forEach(([key, item]) => { element.setAttribute(key, item); });
        document.head.appendChild(element);
      }
      if (element) element.setAttribute(attribute, value);
    };
    const canonical =
      document.querySelector('link[rel="canonical"]') ||
      document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'canonical' }));
    canonical.href = `${SITE_URL}${pathname}`;
    setMeta('meta[name="description"]', 'content', metadata.description, { name: 'description' });
    setMeta('meta[property="og:title"]', 'content', metadata.title, { property: 'og:title' });
    setMeta('meta[property="og:description"]', 'content', metadata.description, { property: 'og:description' });
    setMeta('meta[property="og:url"]', 'content', canonical.href, { property: 'og:url' });
    setMeta('meta[property="og:image"]', 'content', `${SITE_URL}/og-image.png`, { property: 'og:image' });
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image', { name: 'twitter:card' });
    setMeta('meta[name="twitter:title"]', 'content', metadata.title, { name: 'twitter:title' });
    setMeta('meta[name="twitter:description"]', 'content', metadata.description, { name: 'twitter:description' });
    setMeta('meta[name="twitter:image"]', 'content', `${SITE_URL}/og-image.png`, { name: 'twitter:image' });

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: PROFILE.name,
      jobTitle: PROFILE.title,
      url: SITE_URL,
      email: PROFILE.email,
      image: `${SITE_URL}${PROFILE.photo}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Islamabad',
        addressCountry: 'PK'
      },
      sameAs: [PROFILE.linkedin, PROFILE.github]
    };

    let jsonLd = document.getElementById('page-json-ld');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.id = 'page-json-ld';
      jsonLd.type = 'application/ld+json';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(structuredData);
  }, [metadata, pathname]);

  return null;
}

function Analytics() {
  useEffect(() => {
    const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN;
    if (!domain || document.querySelector('script[data-plausible]')) return;
    const script = document.createElement('script');
    script.defer = true;
    script.dataset.plausible = 'true';
    script.dataset.domain = domain;
    script.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
  return null;
}

function SiteLayout() {
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="site-layout">
      <PageMetadata />
      <Analytics />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/projects" element={<WorkPage />} />
        <Route path="/about" element={<AboutStoryPage />} />
        <Route path="/founder" element={<Navigate to="/about" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

export default function App() {
  return <BrowserRouter><SiteLayout /></BrowserRouter>;
}
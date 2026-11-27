import React from 'react';
import {RouterProvider, useRouter} from './lib/router.tsx';
import {Layout} from './components/Layout.tsx';
import {HomePage} from './pages/HomePage.tsx';
import {AboutPage} from './pages/AboutPage.tsx';
import {RoomsPage} from './pages/RoomsPage.tsx';
import {RoomDetailPage} from './pages/RoomDetailPage.tsx';
import {AmenitiesPage} from './pages/AmenitiesPage.tsx';
import {DiningPage} from './pages/DiningPage.tsx';
import {ActivitiesPage} from './pages/ActivitiesPage.tsx';
import {AttractionsPage} from './pages/AttractionsPage.tsx';
import {GalleryPage} from './pages/GalleryPage.tsx';
import {OffersPage} from './pages/OffersPage.tsx';
import {ContactPage} from './pages/ContactPage.tsx';
import {
  PrivacyPolicyPage,
  TermsPage,
  CancellationPolicyPage,
} from './pages/PolicyPages.tsx';
import {SitemapPage} from './pages/SitemapPage.tsx';
import {NotFoundPage} from './pages/NotFoundPage.tsx';
import {getRoomBySlug} from './data/rooms.ts';

function PageView() {
  const {pathname} = useRouter();
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') return <HomePage />;
  if (cleanPath === '/about') return <AboutPage />;
  if (cleanPath === '/rooms') return <RoomsPage />;
  if (cleanPath.startsWith('/rooms/')) {
    const slug = cleanPath.replace('/rooms/', '');
    if (getRoomBySlug(slug)) {
      return <RoomDetailPage slug={slug} />;
    }
    return <NotFoundPage />;
  }
  if (cleanPath === '/amenities') return <AmenitiesPage />;
  if (cleanPath === '/dining') return <DiningPage />;
  if (cleanPath === '/activities') return <ActivitiesPage />;
  if (cleanPath === '/attractions') return <AttractionsPage />;
  if (cleanPath === '/gallery') return <GalleryPage />;
  if (cleanPath === '/offers') return <OffersPage />;
  if (cleanPath === '/contact') return <ContactPage />;
  if (cleanPath === '/privacy-policy') return <PrivacyPolicyPage />;
  if (cleanPath === '/terms-and-conditions') return <TermsPage />;
  if (cleanPath === '/cancellation-policy') return <CancellationPolicyPage />;
  if (cleanPath === '/sitemap') return <SitemapPage />;

  return <NotFoundPage />;
}

export default function App({initialPath}: {initialPath?: string}) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Layout>
        <PageView />
      </Layout>
    </RouterProvider>
  );
}

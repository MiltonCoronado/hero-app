import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';

import { HeroPage } from '@/heroes/pages/hero/HeroPage';
import { HomePage } from '@/heroes/pages/home/HomePage';
import { HeroesLayout } from '@/heroes/layouts/HeroesLayout';
import { AdminLayout } from '@/admin/layouts/AdminLayout';
import { SearchPage } from '@/heroes/pages/search/SearchPage';

// la constante se comporta como un nuevo componente de react.
// eslint-disable-next-line react-refresh/only-export-components
const AdminPage = lazy(() => import('@/admin/pages/AdminPage'));

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <HeroesLayout />,
    //cuando son rutas hijas no se coloca el slash inicial por que ya esta atado por el padre.
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'heroes/1',
        element: <HeroPage />,
      },
      {
        path: 'search',
        element: <SearchPage />,
      },
    ],
  },

  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <AdminPage />,
      },
    ],
  },

  {
    path: '*',
    element: <p>Not found</p>,
  },
]);

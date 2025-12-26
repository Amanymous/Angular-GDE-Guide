import { Routes } from '@angular/router';

export const routes: Routes = [
  // {
  //   path: '',
  //   redirectTo: '/shop/home',
  //   pathMatch: 'full',
  // },
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin').then((c) => c.Admin),
  },
  {
    path: 'shop',
    loadComponent: () => import('./ngshop/ngshop').then((c) => c.Ngshop),
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./ngshop/pages/home/home').then((c) => c.Home),
      },
      {
        path: 'product-list',
        loadComponent: () =>
          import('./ngshop/pages/product-list/product-list').then(
            (c) => c.ProductList
          ),
      },
      {
        path: '**',
        redirectTo: 'home', // <-- relative redirect
      },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./notfound/notfound').then((c) => c.Notfound),
  },
];

import { Routes } from '@angular/router';
import { Login } from './routing/pages/login/login';
import { authGuard } from './routing/guards/auth/auth-guard';
import { roleGuard } from './routing/guards/role/role-guard';
import { unsavedChangesGuard } from './routing/guards/unsaved-changes/unsaved-changes-guard';
import { adminsOnlyGuard } from './routing/guards/admins-only/admins-only-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard/reports',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./routing/pages/login/login').then((c) => c.Login),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./routing/pages/dashboard/dashboard').then((c) => c.Dashboard),
    canActivate: [authGuard],
    canActivateChild: [roleGuard],
    children: [
      // {
      //   path: '',
      //   redirectTo: '/dashboard/reports',
      //   pathMatch: 'full',
      // },
      {
        path: 'reports',
        loadComponent: () =>
          import('./routing/pages/dashboard/reports/reports').then(
            (c) => c.Reports
          ),
        data: { role: 'manager' },
      },
      {
        path: 'projects',
        data: { role: 'manager' },
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./routing/pages/dashboard/projects/projects').then(
                (c) => c.Projects
              ),
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              import(
                './routing/pages/dashboard/projects/edit-project/edit-project'
              ).then((c) => c.EditProject),
            canDeactivate: [unsavedChangesGuard],
          },
        ],
      },
    ],
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./routing/pages/settings/settings').then((c) => c.Settings),
    canMatch: [adminsOnlyGuard],
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];

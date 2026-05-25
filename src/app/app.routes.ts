import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'avatar',
    pathMatch: 'full'
  },

  {
    path: 'avatar',
    loadComponent: () =>
      import('./pages/avatar/avatar.page')
        .then(m => m.AvatarPage)
  },

  {
    path: 'button',
    loadComponent: () =>
      import('./pages/button/button.page')
        .then(m => m.ButtonPage)
  }

];

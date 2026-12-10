import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/50c6f735-0d62-47f7-b8fa-d43c07d7b6ed',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];

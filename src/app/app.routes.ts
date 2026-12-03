import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/31c1d7e6-d31b-4754-a33d-31559ca8f4aa',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];

import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/424e35d8-a70e-4d1c-b399-d16916e5f39b',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];

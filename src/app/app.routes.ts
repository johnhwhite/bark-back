import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/62affed2-cf30-4e3c-871b-fd6e895aff8b',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];

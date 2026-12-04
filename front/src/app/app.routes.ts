import { Routes } from '@angular/router';
import { Chamber } from '../pages/chamber/chamber';
import { Space } from '../pages/space/space';
import { Computer } from '../pages/computer/computer';

export const routes: Routes = [
  { path: '', component: Chamber, title: 'La chambre des idées · Nuit de l’Info' },
  { path: 'space', component: Space, title: 'L’observatoire · Nuit de l’Info' },
  { path: 'computer', component: Computer, title: 'Le bureau · Nuit de l’Info' },
  { path: '**', redirectTo: '' },
];

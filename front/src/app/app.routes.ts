import { Routes } from '@angular/router';
import { Chamber } from '../pages/chamber/chamber';
import { Space } from '../pages/space/space';
import { Computer } from '../pages/computer/computer';

export const routes: Routes = [
	{
		path: '',
		component: Chamber
	},
	{
		path: 'space',
		component: Space
	},
	{
		path: 'computer',
		component: Computer
	}
];

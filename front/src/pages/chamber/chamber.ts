import { Component } from '@angular/core';
import { Item } from '../../components/item/item';
import { ItemLink } from '../../components/item-link/item-link';

@Component({
  imports: [ItemLink],
  selector: 'app-chamber',
  styleUrl: './chamber.css',
  templateUrl: './chamber.html',
})
export class Chamber {}

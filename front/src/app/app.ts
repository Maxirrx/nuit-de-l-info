import { Component, signal } from '@angular/core';
import { RouterOutlet, ɵEmptyOutletComponent } from '@angular/router';
import { Button } from '../components/button/button';
import { Item } from '../components/item/item';
import { ItemLink } from '../components/item-link/item-link';

@Component({
  imports: [RouterOutlet, Button, Item, ItemLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  
  protected readonly title = signal('front');
  
}

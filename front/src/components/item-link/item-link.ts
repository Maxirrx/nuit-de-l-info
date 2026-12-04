import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-item-link',
  styleUrl: './item-link.css',
  templateUrl: './item-link.html',
})
export class ItemLink {
  width = '20%';
  height = '20%';
  positionX = '20%';
  positionY = '20%';
  image = 'go.png';
  label = 'goph';
  link = '/';

  getFront(): string {
    return `w-[${this.width}] h-[${this.height}] left-[${this.positionX}] top-[${this.positionY}]`;
  }
}

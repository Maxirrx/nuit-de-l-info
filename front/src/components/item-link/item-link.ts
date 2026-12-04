import { Component } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-item-link',
  styleUrl: './item-link.scss',
  templateUrl: './item-link.html',
})
export class ItemLink {
  width = "10%"
  height = "10%"
  positionX = '20%'
  positionY = '20%'
  image = "go.png"
  label = "goph"
  link = "/"

public getFront(): string {
    return `width: ${this.width}; height: ${this.height}; left: ${this.positionX}; top: ${this.positionY};`
  }
  
}

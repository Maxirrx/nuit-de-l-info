import { Component, input, output } from '@angular/core';
import { SceneItem } from '../../data/scene-data';

@Component({
  selector: 'app-item',
  templateUrl: './item.html',
  styleUrl: './item.css',
  host: {
    '[style.left.%]': 'item().x / sceneWidth() * 100',
    '[style.top.%]': 'item().y / sceneHeight() * 100',
    '[style.width.%]': 'item().width / sceneWidth() * 100',
    '[style.height.%]': 'item().height / sceneHeight() * 100',
    '[class.has-hints]': 'hints()',
    '[class.is-discovered]': 'discovered()',
  },
})
export class Item {
  readonly item = input.required<SceneItem>();
  readonly sceneWidth = input(1200);
  readonly sceneHeight = input(675);
  readonly hints = input(false);
  readonly discovered = input(false);
  readonly activated = output<HTMLElement>();

  activate(event: Event): void {
    this.activated.emit(event.currentTarget as HTMLElement);
  }
}

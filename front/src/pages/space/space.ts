import { Component } from '@angular/core';
import { ExplorationScene } from '../../components/scene/scene';
import { SPACE_SCENE } from '../../data/scene-data';

@Component({
  imports: [ExplorationScene],
  selector: 'app-space',
  templateUrl: './space.html',
  styleUrl: './space.css',
})
export class Space {
  readonly scene = SPACE_SCENE;
}

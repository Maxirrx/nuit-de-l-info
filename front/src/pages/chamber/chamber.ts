import { Component } from '@angular/core';
import { ExplorationScene } from '../../components/scene/scene';
import { CHAMBER_SCENE } from '../../data/scene-data';

@Component({
  imports: [ExplorationScene],
  selector: 'app-chamber',
  templateUrl: './chamber.html',
  styleUrl: './chamber.css',
})
export class Chamber {
  readonly scene = CHAMBER_SCENE;
}

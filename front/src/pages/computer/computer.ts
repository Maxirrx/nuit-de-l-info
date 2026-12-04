import { Component } from '@angular/core';
import { ExplorationScene } from '../../components/scene/scene';
import { COMPUTER_SCENE } from '../../data/scene-data';

@Component({
  imports: [ExplorationScene],
  selector: 'app-computer',
  templateUrl: './computer.html',
  styleUrl: './computer.css',
})
export class Computer {
  readonly scene = COMPUTER_SCENE;
}

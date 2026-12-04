import {
  Component,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ROOM_STORIES } from '../../data/room-content';
import { CHAMBER_SCENE, ROOM_SCENES, RoomScene } from '../../data/scene-data';
import { ExplorationState } from '../../state/exploration-state';
import { Item } from '../item/item';
import { Popup } from '../popup/popup';

@Component({
  selector: 'app-exploration-scene',
  imports: [Item, Popup, RouterLink, RouterLinkActive],
  templateUrl: './scene.html',
  styleUrl: './scene.css',
})
export class ExplorationScene {
  readonly scene = input.required<RoomScene>();
  readonly state = inject(ExplorationState);
  readonly stories = ROOM_STORIES;
  readonly places = ROOM_SCENES;
  readonly hints = signal(false);
  readonly journalOpen = signal(false);
  readonly activeId = signal<string | null>(null);
  readonly activeStory = computed(
    () => ROOM_STORIES.find((story) => story.id === this.activeId()) ?? null,
  );
  readonly activeItem = computed(() =>
    CHAMBER_SCENE.items.find((item) => item.id === this.activeId()),
  );
  readonly journey = computed(() => {
    if (this.activeId() === 'lune' && this.scene().id !== 'space')
      return { route: '/space', label: 'Ouvrir l’observatoire' };
    if (this.activeId() === 'linux' && this.scene().id !== 'computer')
      return { route: '/computer', label: 'Passer derrière l’écran' };
    return null;
  });
  private lastTrigger?: HTMLElement;
  private readonly injector = inject(Injector);

  openStory(id: string, trigger: EventTarget | null): void {
    if (!ROOM_STORIES.some((story) => story.id === id)) return;
    this.lastTrigger = trigger instanceof HTMLElement ? trigger : undefined;
    this.state.discover(id);
    this.activeId.set(id);
  }

  closeStory(): void {
    this.activeId.set(null);
    const trigger = this.lastTrigger;
    afterNextRender(
      () => {
        if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }
}

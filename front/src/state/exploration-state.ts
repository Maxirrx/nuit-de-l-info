import { Injectable, computed, signal } from '@angular/core';
import { ROOM_STORIES } from '../data/room-content';

const STORAGE_KEY = 'nuit-info:discoveries:v1';

@Injectable({ providedIn: 'root' })
export class ExplorationState {
  readonly visited = signal<readonly string[]>(this.restore());
  readonly completed = computed(() => this.visited().length === ROOM_STORIES.length);

  discover(id: string): void {
    if (!ROOM_STORIES.some((story) => story.id === id) || this.visited().includes(id)) return;
    this.save([...this.visited(), id]);
  }

  reset(): void {
    this.save([]);
  }

  private restore(): readonly string[] {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (!Array.isArray(stored)) return [];
      return [
        ...new Set(
          stored.filter(
            (id): id is string =>
              typeof id === 'string' && ROOM_STORIES.some((story) => story.id === id),
          ),
        ),
      ];
    } catch {
      return [];
    }
  }

  private save(ids: readonly string[]): void {
    this.visited.set(ids);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      return;
    }
  }
}

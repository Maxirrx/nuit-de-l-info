import { TestBed } from '@angular/core/testing';
import { ExplorationState } from './exploration-state';

describe('ExplorationState', () => {
  beforeEach(() => {
    localStorage.removeItem('nuit-info:discoveries:v1');
  });
  it('restores valid discoveries and removes unknown or duplicate identifiers', () => {
    localStorage.setItem(
      'nuit-info:discoveries:v1',
      JSON.stringify(['go', 'go', 'unknown', 12, 'rust']),
    );
    expect(TestBed.inject(ExplorationState).visited()).toEqual(['go', 'rust']);
  });
  it('does not crash on corrupted storage', () => {
    localStorage.setItem('nuit-info:discoveries:v1', 'invalid json');
    expect(TestBed.inject(ExplorationState).visited()).toEqual([]);
  });
  it('persists discoveries only once and resets them explicitly', () => {
    const state = TestBed.inject(ExplorationState);
    state.discover('go');
    state.discover('go');
    state.discover('missing');
    expect(state.visited()).toEqual(['go']);
    state.reset();
    expect(state.visited()).toEqual([]);
    expect(localStorage.getItem('nuit-info:discoveries:v1')).toBe('[]');
  });
  it('continues in memory when the browser refuses storage writes', () => {
    const state = TestBed.inject(ExplorationState);
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage denied');
    });
    state.discover('go');
    expect(state.visited()).toEqual(['go']);
    spy.mockRestore();
  });
});

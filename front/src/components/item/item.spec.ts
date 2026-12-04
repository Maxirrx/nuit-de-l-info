import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CHAMBER_SCENE } from '../../data/scene-data';
import { Item } from './item';

describe('Item', () => {
  let fixture: ComponentFixture<Item>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Item] }).compileComponents();
    fixture = TestBed.createComponent(Item);
    fixture.componentRef.setInput('item', CHAMBER_SCENE.items[0]);
    await fixture.whenStable();
  });
  it('renders the supplied sprite as a named keyboard-accessible button', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-label')).toContain('La peluche Go');
    expect(button.querySelector('img')?.getAttribute('src')).toBe('data/go.png');
    expect(button.type).toBe('button');
  });
  it('emits the exact triggering button on activation', () => {
    const listener = vi.fn();
    fixture.componentInstance.activated.subscribe(listener);
    const button = fixture.nativeElement.querySelector('button');
    button.click();
    expect(listener).toHaveBeenCalledWith(button);
  });
  it('announces objects already discovered', async () => {
    fixture.componentRef.setInput('discovered', true);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('button').getAttribute('aria-label')).toContain(
      'déjà découvert',
    );
  });
});

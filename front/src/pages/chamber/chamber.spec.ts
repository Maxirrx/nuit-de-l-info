import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Chamber } from './chamber';
import { provideRouter } from '@angular/router';

describe('Chamber', () => {
  let component: Chamber;
  let fixture: ComponentFixture<Chamber>;

  beforeEach(async () => {
    localStorage.removeItem('nuit-info:discoveries:v1');
    await TestBed.configureTestingModule({
      imports: [Chamber],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Chamber);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('renders the eight interactive objects of the bedroom', () => {
    const buttons = fixture.nativeElement.querySelectorAll('app-item button');
    expect(buttons.length).toBe(8);
  });

  it('opens the Go story and restores the trigger on close', async () => {
    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('[data-item-id="go"]');
    trigger.click();
    await fixture.whenStable();
    const dialog: HTMLDialogElement = fixture.nativeElement.querySelector('dialog');
    expect(dialog.open).toBe(true);
    expect(dialog.getAttribute('data-story-id')).toBe('go');
    const close: HTMLButtonElement = dialog.querySelector('.story__close')!;
    close.click();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('counts repeated visits only once and keeps them after closing a story', async () => {
    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('[data-item-id="go"]');
    for (let visit = 0; visit < 2; visit++) {
      trigger.click();
      await fixture.whenStable();
      fixture.nativeElement.querySelector('.story__close').click();
      await fixture.whenStable();
    }
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toContain('1');
    expect(JSON.parse(localStorage.getItem('nuit-info:discoveries:v1')!)).toEqual(['go']);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

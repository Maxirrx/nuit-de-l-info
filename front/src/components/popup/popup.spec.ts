import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Popup } from './popup';

const story = {
  id: 'go',
  kicker: 'Go',
  title: 'La peluche Go',
  paragraphs: ['Une histoire vérifiée.'],
  takeaway: 'Apprendre ensemble.',
  sources: [{ label: 'Go', url: 'https://go.dev/' }],
};

describe('Popup', () => {
  let fixture: ComponentFixture<Popup>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Popup],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(Popup);
    fixture.componentRef.setInput('story', story);
    await fixture.whenStable();
  });
  it('opens a labelled dialog with the selected story and its sources', () => {
    const dialog: HTMLDialogElement = fixture.nativeElement.querySelector('dialog');
    expect(dialog.open).toBe(true);
    expect(dialog.getAttribute('aria-labelledby')).toBe('story-title');
    expect(dialog.querySelector('h2')?.textContent).toBe('La peluche Go');
    expect(dialog.querySelector('a')?.getAttribute('rel')).toBe('noopener noreferrer');
  });
  it('emits close when the close button is activated', () => {
    const listener = vi.fn();
    fixture.componentInstance.closed.subscribe(listener);
    fixture.nativeElement.querySelector('.story__close').click();
    expect(listener).toHaveBeenCalledOnce();
  });
  it('closes on Escape without leaving an orphaned native dialog', () => {
    const listener = vi.fn();
    fixture.componentInstance.closed.subscribe(listener);
    const event = new Event('cancel', { cancelable: true });
    fixture.nativeElement.querySelector('dialog').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(listener).toHaveBeenCalledOnce();
  });
  it('keeps Tab navigation inside the dialog at the last control', () => {
    const dialog: HTMLDialogElement = fixture.nativeElement.querySelector('dialog');
    const controls = dialog.querySelectorAll<HTMLElement>('button, a[href]');
    controls[controls.length - 1].focus();
    dialog.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }),
    );
    expect(document.activeElement).toBe(controls[0]);
    dialog.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }),
    );
    expect(document.activeElement).toBe(controls[controls.length - 1]);
  });

  it('does not close when clicking inside the story', () => {
    const listener = vi.fn();
    fixture.componentInstance.closed.subscribe(listener);
    fixture.nativeElement.querySelector('h2').click();
    expect(listener).not.toHaveBeenCalled();
    fixture.nativeElement.querySelector('dialog').click();
    expect(listener).toHaveBeenCalledOnce();
  });
});

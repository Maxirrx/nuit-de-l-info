import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  input,
  output,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoomStory } from '../../data/room-content';

@Component({
  selector: 'app-popup',
  imports: [RouterLink],
  templateUrl: './popup.html',
  styleUrl: './popup.css',
})
export class Popup implements AfterViewInit, OnDestroy {
  readonly story = input.required<RoomStory>();
  readonly artwork = input<string | undefined>();
  readonly symbol = input('✦');
  readonly journey = input<{ route: string; label: string } | null>(null);
  readonly closed = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  ngAfterViewInit(): void {
    const dialog = this.dialog().nativeElement;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  dismiss(event?: Event): void {
    event?.preventDefault();
    this.closed.emit();
  }

  backdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.dismiss();
  }

  trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;
    const dialog = this.dialog().nativeElement;
    const controls = dialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    const active = dialog.ownerDocument.activeElement;
    if (!first || !last) return;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || active === dialog)) {
      event.preventDefault();
      first.focus();
    }
  }

  ngOnDestroy(): void {
    const dialog = this.dialog().nativeElement;
    if (dialog.open && typeof dialog.close === 'function') dialog.close();
  }
}

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemLink } from './item-link';

describe('ItemLink', () => {
  let component: ItemLink;
  let fixture: ComponentFixture<ItemLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemLink],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemLink);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

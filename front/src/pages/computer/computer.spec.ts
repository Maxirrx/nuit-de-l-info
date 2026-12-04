import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Computer } from './computer';
import { provideRouter } from '@angular/router';

describe('Computer', () => {
  let component: Computer;
  let fixture: ComponentFixture<Computer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Computer],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Computer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

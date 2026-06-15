import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoxCharacterSlide } from './box-character-slide';

describe('BoxCharacterSlide', () => {
  let component: BoxCharacterSlide;
  let fixture: ComponentFixture<BoxCharacterSlide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoxCharacterSlide],
    }).compileComponents();

    fixture = TestBed.createComponent(BoxCharacterSlide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

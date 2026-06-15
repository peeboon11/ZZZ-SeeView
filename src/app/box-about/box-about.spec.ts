import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoxAbout } from './box-about';

describe('BoxAbout', () => {
  let component: BoxAbout;
  let fixture: ComponentFixture<BoxAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoxAbout],
    }).compileComponents();

    fixture = TestBed.createComponent(BoxAbout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

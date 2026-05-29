import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonacionesInternas } from './donaciones-internas';

describe('DonacionesInternas', () => {
  let component: DonacionesInternas;
  let fixture: ComponentFixture<DonacionesInternas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonacionesInternas],
    }).compileComponents();

    fixture = TestBed.createComponent(DonacionesInternas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

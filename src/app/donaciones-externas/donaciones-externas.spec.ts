import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonacionesExternas } from './donaciones-externas';

describe('DonacionesExternas', () => {
  let component: DonacionesExternas;
  let fixture: ComponentFixture<DonacionesExternas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonacionesExternas],
    }).compileComponents();

    fixture = TestBed.createComponent(DonacionesExternas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

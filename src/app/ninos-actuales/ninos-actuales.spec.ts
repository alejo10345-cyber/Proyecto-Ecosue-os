import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NinosActuales } from './ninos-actuales';

describe('NinosActuales', () => {
  let component: NinosActuales;
  let fixture: ComponentFixture<NinosActuales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NinosActuales],
    }).compileComponents();

    fixture = TestBed.createComponent(NinosActuales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

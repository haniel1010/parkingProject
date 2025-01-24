import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationCarComponent } from './registrationCar.component';

describe('NftComponent', () => {
  let component: RegistrationCarComponent;
  let fixture: ComponentFixture<RegistrationCarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [RegistrationCarComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrationCarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

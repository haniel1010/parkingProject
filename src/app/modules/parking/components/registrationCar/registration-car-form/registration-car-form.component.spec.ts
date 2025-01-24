import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationCarFormComponent } from './registration-car-form.component';

describe('RegistrationCarFormComponent', () => {
  let component: RegistrationCarFormComponent;
  let fixture: ComponentFixture<RegistrationCarFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationCarFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RegistrationCarFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

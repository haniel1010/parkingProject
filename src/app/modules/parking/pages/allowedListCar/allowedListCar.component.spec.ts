import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllowedListCarComponent } from './allowedListCar.component';

describe('AllowedListCarComponent', () => {
  let component: AllowedListCarComponent;
  let fixture: ComponentFixture<AllowedListCarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AllowedListCarComponent]
})
    .compileComponents();

    fixture = TestBed.createComponent(AllowedListCarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

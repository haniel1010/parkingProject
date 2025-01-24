import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllowedListCarListComponent } from './allowedListCar-list.component';

describe('AllowedListCarListComponent', () => {
  let component: AllowedListCarListComponent;
  let fixture: ComponentFixture<AllowedListCarListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AllowedListCarListComponent]
})
    .compileComponents();

    fixture = TestBed.createComponent(AllowedListCarListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

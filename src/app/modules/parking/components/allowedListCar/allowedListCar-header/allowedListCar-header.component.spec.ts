import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllowedListCarHeaderComponent } from './allowedListCar-header.component';

describe('AllowedListCarHeaderComponent', () => {
  let component: AllowedListCarHeaderComponent;
  let fixture: ComponentFixture<AllowedListCarHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AllowedListCarHeaderComponent]
})
    .compileComponents();

    fixture = TestBed.createComponent(AllowedListCarHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

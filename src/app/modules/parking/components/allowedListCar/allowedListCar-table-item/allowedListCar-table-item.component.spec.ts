import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllowedListCarTableItemComponent } from './allowedListCar-item.component';

describe('NftAuctionsTableItemComponent', () => {
  let component: AllowedListCarTableItemComponent;
  let fixture: ComponentFixture<AllowedListCarTableItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AllowedListCarTableItemComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AllowedListCarTableItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

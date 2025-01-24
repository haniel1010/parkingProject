import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllowedListCarTableComponent } from './allowedListCar-table.component';

describe('NftAuctionsTableComponent', () => {
  let component: AllowedListCarTableComponent;
  let fixture: ComponentFixture<AllowedListCarTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AllowedListCarTableComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AllowedListCarTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RgistrationCarHeaderComponent } from './registrationCar-header.component';

describe('NftHeaderComponent', () => {
  let component: RgistrationCarHeaderComponent;
  let fixture: ComponentFixture<RgistrationCarHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [RgistrationCarHeaderComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RgistrationCarHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

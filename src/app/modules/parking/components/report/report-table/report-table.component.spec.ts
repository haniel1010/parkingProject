import { ComponentFixture, TestBed } from '@angular/core/testing';

import { reportTableComponent } from './report-table.component';

describe('NftAuctionsTableComponent', () => {
  let component: reportTableComponent;
  let fixture: ComponentFixture<reportTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [reportTableComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(reportTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportTableItemComponent } from './report-item.component';

describe('NftAuctionsTableItemComponent', () => {
  let component: ReportTableItemComponent;
  let fixture: ComponentFixture<ReportTableItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [ReportTableItemComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportTableItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

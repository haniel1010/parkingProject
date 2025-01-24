import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryHeaderComponent } from './history-header.component';

describe('NftHeaderComponent', () => {
  let component: HistoryHeaderComponent;
  let fixture: ComponentFixture<HistoryHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [HistoryHeaderComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HistoryHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

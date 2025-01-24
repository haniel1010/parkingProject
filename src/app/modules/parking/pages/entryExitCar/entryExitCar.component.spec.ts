import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntryExitCarComponent } from './entryExitCar.component';

describe('NftComponent', () => {
  let component: EntryExitCarComponent;
  let fixture: ComponentFixture<EntryExitCarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [EntryExitCarComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EntryExitCarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

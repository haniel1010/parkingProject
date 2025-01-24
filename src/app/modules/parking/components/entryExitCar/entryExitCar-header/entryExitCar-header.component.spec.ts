import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntryExitCarHeaderComponent } from './entryExitCar-header.component';

describe('NftHeaderComponent', () => {
  let component: EntryExitCarHeaderComponent;
  let fixture: ComponentFixture<EntryExitCarHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [EntryExitCarHeaderComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EntryExitCarHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

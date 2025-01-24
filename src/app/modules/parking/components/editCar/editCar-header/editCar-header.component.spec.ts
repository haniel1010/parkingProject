import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCarHeaderComponent } from './editCar-header.component';

describe('NftHeaderComponent', () => {
  let component: EditCarHeaderComponent;
  let fixture: ComponentFixture<EditCarHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [EditCarHeaderComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditCarHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

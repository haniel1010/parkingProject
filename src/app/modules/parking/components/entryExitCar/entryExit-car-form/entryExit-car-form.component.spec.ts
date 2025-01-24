import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntryExitCarFormComponent } from './entryExit-car-form.component';

describe('RegistrationCarFormComponent', () => {
  let component: EntryExitCarFormComponent;
  let fixture: ComponentFixture<EntryExitCarFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntryExitCarFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EntryExitCarFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

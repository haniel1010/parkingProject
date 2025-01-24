import { Component, OnInit } from '@angular/core';
import { AuthorizedCar } from '../../models/AuthorizedCar';
import { EditCarFormComponent } from '../../components/editCar/edit-car-form/edit-car-form.component';
import { EditCarHeaderComponent } from '../../components/editCar/editCar-header/editCar-header.component';

@Component({
    selector: 'app-editCar',
    templateUrl: './editCar.component.html',
    imports: [
        EditCarHeaderComponent,
        EditCarFormComponent,
    ]
})
export class EditCarComponent implements OnInit {

  constructor() {}

  ngOnInit(): void {}
}

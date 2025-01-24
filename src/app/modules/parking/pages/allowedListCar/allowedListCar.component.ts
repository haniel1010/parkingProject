import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
 import { AllowedListCarListComponent } from '../../components/allowedListCar/allowedListCar-list/allowedListCar-list.component';
import { AllowedListCarHeaderComponent } from '../../components/allowedListCar/allowedListCar-header/allowedListCar-header.component';
import { AllowedListCarTableComponent } from '../../components/allowedListCar/allowedListCar-table/allowedListCar-table.component';

@Component({
    selector: 'allowedListCar',
    templateUrl: './allowedListCar.component.html',
    imports: [
        AllowedListCarHeaderComponent,
        NgFor,
        AllowedListCarListComponent,
        AllowedListCarTableComponent,
    ]
})
export class AllowedListCarComponent {



}

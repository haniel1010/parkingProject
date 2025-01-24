import { Component, OnInit } from '@angular/core';
import { AuthorizedCar } from '../../models/AuthorizedCar';

import { EntryExitCarHeaderComponent } from '../../components/entryExitCar/entryExitCar-header/entryExitCar-header.component';
import { EntryExitCarFormComponent } from '../../components/entryExitCar/entryExit-car-form/entryExit-car-form.component';

@Component({
    selector: 'app-entryExitCar',
    templateUrl: './entryExitCar.component.html',
    imports: [
        EntryExitCarHeaderComponent,
        EntryExitCarFormComponent,
    ]
})
export class EntryExitCarComponent implements OnInit {
  nft: Array<AuthorizedCar>;

  constructor() {
    this.nft = [
      {
        id: 2,
      code: 123,
      plaque: "56د674",
      typeId: 10693,
      typeTitle: "پيکان",
      colorId: 10671,
      colorTitle: "مشکي",
      ownerId: 1,
      ownerName: "nima",
      contractTypeId: "Personel",
      fromDate: "2023-12-01T00:00:00",
     
      cost: 0,
      

      
      },
      // {
      //   id: 34356772,
      //   title: 'Pupaks',
      //   price: 548.79,
      //   last_bid: 0.35,
      //   image: './assets/images/img-02.jpg',
      // },
      // {
      //   id: 34356773,
      //   title: 'Seeing Green collection',
      //   price: 234.88,
      //   last_bid: 0.15,
      //   image: './assets/images/img-03.jpg',
      // },
    ];
  }

  ngOnInit(): void {}
}

import { Component, OnInit } from '@angular/core';
import { AuthorizedCar } from '../../models/AuthorizedCar';
// import { NftAuctionsTableComponent } from '../../components/nft/nft-auctions-table/nft-auctions-table.component';
// import { NftChartCardComponent } from '../../components/nft/nft-chart-card/nft-chart-card.component';
// import { NftSingleCardComponent } from '../../components/nft/nft-single-card/nft-single-card.component';
// import { NftDualCardComponent } from '../../components/nft/nft-dual-card/nft-dual-card.component';
import { RgistrationCarHeaderComponent } from '../../components/registrationCar/registrationCar-header/registrationCar-header.component';
import { RegistrationCarFormComponent } from '../../components/registrationCar/registration-car-form/registration-car-form.component';

@Component({
    selector: 'app-registrationCar',
    templateUrl: './registrationCar.component.html',
    imports: [
        RgistrationCarHeaderComponent,
        RegistrationCarFormComponent,
        // NftDualCardComponent,
        // NftSingleCardComponent,
        // NftChartCardComponent,
        // NftAuctionsTableComponent,
    ]
})
export class RegistrationCarComponent implements OnInit {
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

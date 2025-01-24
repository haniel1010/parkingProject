import { Component, Input, OnInit } from '@angular/core';
import { AuthorizedCar } from '../../../models/AuthorizedCar';
import { CurrencyPipe } from '@angular/common';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { format } from 'date-fns';
import * as moment from 'jalali-moment';

@Component({
    selector: '[allowedListCar-table-item]',
    templateUrl: './allowedListCar-table-item.component.html',
    imports: [AngularSvgIconModule, CurrencyPipe]
})
export class AllowedListCarTableItemComponent implements OnInit {

  convertToPersianDate(date: string |undefined): string {
    if (date) {
      const convertedDate = moment(date, 'YYYY-MM-DD').locale('fa').format('YYYY/MM/DD');
      return convertedDate;
    } else {
      return '';
    }
  }
  @Input() auction = <AuthorizedCar>{};

  constructor() {}

  ngOnInit(): void {}
}

import { Component  ,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import {DataTablesModule} from 'angular-datatables';

import moment from 'jalali-moment';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';

@Component({
    selector: '[history-table]',
    templateUrl: './history-table.component.html',
    imports: [CommonModule, RouterOutlet, DataTablesModule, AngularSvgIconModule, RouterLink]
})
export class HistoryTableComponent implements OnInit {

  data: Array<any> = [];
  selectedFilter: string | null = null;
  isOpen: boolean = false;
  car: any = {
    plaqueS1: 1,
    plaqueS2: '',
    plaqueS3: '',
    plaqueS4: ''
  };
  filterOptions = ['همه', 'داخل پارکینگ', 'خارج پارکینگ'];
 


  constructor(private apiService: ApiService,private route: ActivatedRoute) {}
  ngOnInit() {
   
    this.route.queryParams.subscribe(params => {
      const carData = JSON.parse(params['carData']);
      
      this.data = carData.data;

    
    });
  }

  concat(str1: number, str2: string, str3: string, str4: string): string {
    return str1 + str2 + str3 + str4; // Add space between strings
  }
  //displaye contractType 

  getPersonTypeTitle(contractType: string): string {
    switch (contractType) {
      case "Guest":
        return 'مهمان';
      case "Personel":
        return 'پرسنل';
      case "Contract":
        return 'قراردادی';
      default:
        return '';
    }
  }
  
convertToPersianDate(dateTime: string): string {
  const momentObj = moment(dateTime, 'YYYY-MM-DDTHH:mm:ss.SSS');
  const persianDate = momentObj.locale('fa').format('YYYY-MM-DD HH:mm:ss');
  return persianDate;
}

}

import { Component  ,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import {DataTablesModule} from 'angular-datatables';

import moment from 'jalali-moment';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
    selector: '[history-table]',
    standalone: true,
    templateUrl: './history-table.component.html',
    styleUrls: ['./history-table.component.scss'],
    imports: [CommonModule, RouterOutlet, DataTablesModule, AngularSvgIconModule, RouterLink,  CommonModule,
      MatTableModule,
      MatProgressSpinnerModule,
      MatPaginatorModule,
      MatSortModule]
})
export class HistoryTableComponent implements OnInit {

  data: Array<any> = [];
  isLoading: boolean=false ;
  displayedColumns: string[] = ['index', 'code', 'carPlaque', 'owner', 'fromDate', 'toDate', 'duration', 'cost', 'description']
  dataSource = new MatTableDataSource<any>(); // اضافه کردن dataSource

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
      const carData = params['carData'] ? JSON.parse(params['carData']) : [];
            const carDataArray = Array.isArray(carData) ? carData : [carData];
      // if (carData){
      //   this.fetchHistoryList(carData);
      // }
      // this.data = carData.data;
      // this.dataSource.data = this.data;
      // this.isLoading = false;
      console.log("caparams['carData']rData",params['carData']);
      
      this.dataSource.data = carDataArray;
      console.log("dataSource",this.dataSource.data);
      console.log("Array.isArray(carData",Array.isArray(carDataArray));
      

    
    });
  }
  // fetchHistoryList(carData: Number) {
  //   this.isLoading = true;
  //   this.apiService.getHistoryList(carData).subscribe(
  //     (response: any) => {
  //       this.data = response.data || []; // اگر response.data وجود نداشت، یک آرایه خالی قرار دهید
  //       this.dataSource.data = this.data;
  //     },
  //     (error) => {
  //       console.error('Error fetching history list:', error);
  //     },
  //     () => {
  //       this.isLoading = false; // در هر شرایطی لودینگ غیرفعال می‌شود
  //     }

  //   );
  // }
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
calculateDuration(fromDate: string, toDate: string): number {
  const from = moment(fromDate);
  const to = moment(toDate);
  //اختلاف روزها
  return to.diff(from, 'days'); 
}


}

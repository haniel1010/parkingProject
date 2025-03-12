import { Component  ,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import {DataTablesModule} from 'angular-datatables';
import { FormsModule } from '@angular/forms';
import { Alphabet } from 'src/app/shared/enum/Alghabet.enum';

import moment from 'jalali-moment';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginatorIntl } from '@angular/material/paginator';


@Component({
    selector: '[history-table]',
    standalone: true,
    templateUrl: './history-table.component.html',
    styleUrls: ['./history-table.component.scss'],
    imports: [CommonModule, RouterOutlet, DataTablesModule, AngularSvgIconModule, RouterLink,MatPaginator,  CommonModule,
      FormsModule,
      MatTableModule,
      MatProgressSpinnerModule,
      MatPaginatorModule,
      MatSortModule],
   
})
export class HistoryTableComponent implements OnInit {

  data: Array<any> = [];
  alphabetOptions = Object.values(Alphabet);
  plaqueS1: string = '';
  plaqueS2: string = '';
  plaqueS3: string = '';
  plaqueS4: string = '';
  description: string = '';
  information: string = ''; 
  inputValue: string='';
  isLoading: boolean=false ;
  displayedColumns: string[] = ['fromDate', 'toDate', 'duration', 'cost', 'description']
  dataSource = new MatTableDataSource<any>(); // اضافه کردن dataSource



  persianAlphabetArray: string[] = ['الف', 'ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ه', 'ی'];

  selectedFilter: string | null = null;
  isOpen: boolean = false;
  isReadOnly: boolean = false;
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
      
      
      if (params['carData']) { 
      const carData = params['carData'] ? JSON.parse(params['carData']) : [];

            const carDataArray = Array.isArray(carData) ? carData : [carData];
      if (carData){
        console.log("dd",carData.plaqueS1)
        this.fetchHistoryList(carData.plaqueS1,carData.plaqueS2,carData.plaqueS3,carData.plaqueS4);

        this.dataSource.data = carData;
        
        console.log("dd",carData)
        console.log("bb",carData.Car.id)
      }
      this.dataSource.data = carData;
      this.plaqueS1 = carData.data.plaqueS1;
      console.log("1",this.plaqueS1 )
      this.plaqueS2 = carData.data.plaqueS2;
      console.log("2",this.plaqueS2 )
      this.plaqueS3 = carData.data.plaqueS3;
      console.log("3",this.plaqueS3 )
      this.plaqueS4 = carData.data.plaqueS4;
      console.log("4",this.plaqueS4 )
    
      this.isReadOnly = true;
    }else {
      this.isReadOnly = false;
    }
    
  });

  

    

  }
  fetchHistoryList( plaqueS1:string, plaqueS2:string, plaqueS3:string, plaqueS4:string) {
    this.isLoading = true;
    this.apiService.getHistoryByPlaque( plaqueS1, plaqueS2,plaqueS3, plaqueS4).subscribe(
      (response: any) => {
        this.data = response.data || []; // اگر response.data وجود نداشت، یک آرایه خالی قرار دهید
      
        console.log("fatch",this.data,this.dataSource,this.dataSource.data)
        this.plaqueS1 = response.data.plaqueS1;
        console.log("1",this.plaqueS1 )
        this.plaqueS2 = response.data.plaqueS2;
        console.log("2",this.plaqueS2 )
        this.plaqueS3 = response.data.plaqueS3;
        console.log("3",this.plaqueS3 )
        this.plaqueS4 = response.data.plaqueS4;
        console.log("4",this.plaqueS4 )
        this.information = response.data.info ? response.data.info.split(';').join('\n') : '';
        this.dataSource.data=response.data.history
        this.isReadOnly = true;
         
      },
      (error) => {
        console.error('Error fetching history list:', error);
      },
      () => {
        this.isLoading = false; // در هر شرایطی لودینگ غیرفعال می‌شود
      }

    );

    
  }


  

  checkAndFetchCarData() {
    console.log('checkAndFetchCarData اجرا شد');
    console.log('plaqueS1:', this.plaqueS1);
    console.log('plaqueS2:', this.plaqueS2);
    console.log('plaqueS3:', this.plaqueS3);
    console.log('plaqueS4:', this.plaqueS4);
  
    if (this.plaqueS1 && this.plaqueS2 && this.plaqueS3 && this.plaqueS4) {
      this.apiService.getHistoryByPlaque( this.plaqueS1, this.plaqueS2, this.plaqueS3, this.plaqueS4)
        .subscribe({
          next: (response: any) => {
            console.log('داده‌های دریافت شده:', response);
            if (response && response.data) {
              this.plaqueS1 = response.data.plaqueS1;
              this.plaqueS2 = response.data.plaqueS2;
              this.plaqueS3 = response.data.plaqueS3;
              this.plaqueS4 = response.data.plaqueS4;
              this.information = response.data.info ? response.data.info.split(';').join('\n') : '';
              this.dataSource.data = response.data.history;
             
              this.isReadOnly = true;
            }
            
          },
          error: (error) => {
            console.error('خطا در دریافت اطلاعات خودرو:', error);
            
          }
        });
    } else {
      console.log('مقادیر پلاک ناقص است.');
    }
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
  const persianDate = momentObj.locale('fa').format('YYYY-MM-DD');
  return persianDate;
}
calculateDuration(fromDate: string, toDate: string): number {
  const from = moment(fromDate);
  const to = moment(toDate);
  //اختلاف روزها
  return to.diff(from, 'days'); 
}



moveFocus(currentElement: HTMLInputElement | HTMLSelectElement, nextElement: HTMLElement) {
  if (
    (currentElement instanceof HTMLInputElement && currentElement.value.length === currentElement.maxLength) ||
    (currentElement instanceof HTMLSelectElement && currentElement.value !== '') // Ensure a selection was made
  ) {
    nextElement.focus();
  }
}


onInputChange(currentElement: HTMLInputElement | HTMLSelectElement, nextElement: HTMLElement,event:Event):void{
  const input=event.target as HTMLInputElement;

  let value= input.value.replace(/[^0-9]/g,'')
  if(value.length > 2){
    value = value.slice(0,2)
  }
  input.value = value;
  this.inputValue = value;

  if (
    (currentElement instanceof HTMLInputElement && currentElement.value.length === currentElement.maxLength) ||
    (currentElement instanceof HTMLSelectElement && currentElement.value !== '') // Ensure a selection was made
  ) {
    nextElement.focus();
  }
}

onInputChange2(currentElement: HTMLInputElement | HTMLSelectElement, nextElement: HTMLElement,event:Event):void{
  const input=event.target as HTMLInputElement;

  let value= input.value.replace(/[^0-9]/g,'')
  if(value.length > 3){
    value = value.slice(0,3)
  }
  input.value = value;
  this.inputValue = value;

  
  if (
    (currentElement instanceof HTMLInputElement && currentElement.value.length === currentElement.maxLength) ||
    (currentElement instanceof HTMLSelectElement && currentElement.value !== '') // Ensure a selection was made
  ) {
    nextElement.focus();
  }
}

onInputChange3(event:Event):void{
  const input=event.target as HTMLInputElement;

  let value= input.value.replace(/[^0-9]/g,'')
  if(value.length > 2){
    value = value.slice(0,2)
  }
  input.value = value;
  this.inputValue = value;

}

onModelChange1(){
  this.data1.plaqueS1=this.data1.inputValue
}
data1={
  plaqueS1:'',
  inputValue:''
}


onModelChange2(){
  this.data2.plaqueS2=this.data2.inputValue
}
data2={
  plaqueS2:'',
  inputValue:''
}

onModelChange3(){
  this.data3.plaqueS3=this.data3.inputValue
}
data3={
  plaqueS3:'',
  inputValue:''
}



}





import { Component,AfterViewInit  ,OnInit, ViewChild,ElementRef,ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {DataTablesModule} from 'angular-datatables';
import {} from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { format } from 'date-fns';
import { NgPersianDatepickerModule } from 'ng-persian-datepicker';
import moment from 'jalali-moment';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl,FormsModule } from '@angular/forms';
import { ApiService } from 'src/app/api.service';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginator,MatPaginatorModule } from '@angular/material/paginator';
import { MatSort,MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon'
import { event } from 'jquery';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { PageEvent } from '@angular/material/paginator';
import { map } from 'rxjs/operators';


@Component({
    selector: '[report-table]',
    imports: [CommonModule, RouterOutlet, DataTablesModule, NgPersianDatepickerModule, AngularSvgIconModule,MatIconModule,
        ReactiveFormsModule,FormsModule,
        MatTableModule,
        MatPaginator,
        MatSelectModule,
        MatProgressSpinnerModule,
        MatPaginatorModule,
        MatSortModule,
        MatSort,
        MatFormFieldModule,
        MatInputModule],
    templateUrl: '././report-table.component.html',
    styleUrls: ['./report-table.component.scss'],
    providers: [{ provide: MatPaginatorIntl, useValue: getPersianPaginatorIntl() }],
    encapsulation: ViewEncapsulation.None, 
  
})


export class reportTableComponent   implements OnInit {
  title = 'angular17';
  data:Array<any>=[];
  startDate!: string;
  endDate!: string;
  selectedFilter: string | null = null;
  dateFromValue = new FormControl();
  dateToValue = new FormControl();
  toppings = new FormControl<string[]>([]);;
  toppingList: { value: string, label: string }[] = [
    { label: 'داخل پارکینگ', value: 'InParking' },
    { label: 'خارج پارکینگ', value: 'OutParking' },
    { label: 'مجاز', value: 'Allow' },
    { label: 'غیر مجاز', value: 'DissAllow' }
  ];  
  topping1list:string[]=['InParking','OutParking','Allow','DissAllow']

  totalRecords = 100; // Total records from API
  pageSize = 10; // Default page size
  pageIndex = 1; // Current page index
  pageSizeOptions: number[] = [5, 10, 25, 50, 100 ]; // Page size options
  totalItems = 100;



  car: any = {
    plaqueS1: 1,
    plaqueS2: '',
    plaqueS3: '',
    plaqueS4: ''
  };
  displayedColumns: string[] = ['index', 'code', 'Plaque', 'fromDate', 'toDate', 'parkingUseTime', 'cost', 'typeTitle','ownerName', 'colorTitle','contractTypeId','roomCode','parkingUseCount','status','lastInputDate','lastExitDate','actions']
  dataSource = new MatTableDataSource<any>();
 
 
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('filterSelect') filterSelect!: ElementRef;
  
  constructor(private apiService: ApiService,private router: Router){}
  //get request from web api

  ngOnInit(): void {
    const today = moment(); // Current date
    const lastMonth = moment().subtract(30, 'day'); // Last month
  
   console.log('xx',this.dataSource.data)
  
    
    this.dateFromValue.valueChanges.subscribe(() => this.filterData());
    this.dateToValue.valueChanges.subscribe(() => this.filterData());
   
   
    // const fromDate = this.dateFromValue.value;
    // const toDate = this.dateToValue.value;

     
    const fromDateInEnglish = moment.from(lastMonth.format('jYYYY/jMM/jDD'), 'fa', 'jYYYY/jMM/jDD').format('YYYY-MM-DD');
    const toDateInEnglish = moment.from(today.format('jYYYY/jMM/jDD'), 'fa', 'jYYYY/jMM/jDD').format('YYYY-MM-DD');

    this.dateFromValue.setValue(lastMonth.format('jYYYY/jMM/jDD')); // Set last month's date
    this.dateToValue.setValue(today.format('jYYYY/jMM/jDD')); // Set today's date

    // this.fetchData(); // Fetch data on init
  
   
 
 

    this.apiService.getCarByHistory( fromDateInEnglish, toDateInEnglish, true, true, true, true,1,10).subscribe((response: any) => {
    // this.http.get('https://podschedule.ir/api/v1/calendar').subscribe(response  => {
    
    this.dataSource.data = response.data;
    console.log('oo',this.dataSource.data.length,response.total.length,response.total)

  setTimeout(()=>{   
     $('#carlist').DataTable( {
      pagingType: 'full_numbers',
      pageLength: 5,
      processing: true,
      lengthMenu : [5, 10, 25],
  } );
const filterLabel = $('<label for="filterSelect" class="labelDropdown dark:text-gray-400 ">وضعیت: </label>')
.appendTo('#carlist_wrapper .dataTables_length');

// Add custom filter dropdown
const select = $('<select id="filterSelect" class="customDropdown"></select>')
.appendTo('#carlist_wrapper .dataTables_length');
select.append('<option value="">همه</option>');

// Extract unique values from the 'پلاک' column
const uniquePlaques = Array.from(new Set(this.data.map((car: any) => car.day)));



// Add options to the filter dropdown
uniquePlaques.forEach((day) => {
select.append(`<option value="${day}">${day}</option>`);
});

// Handle filter change event
select.on('change', (event: any) => {
this.selectedFilter = event.target.value;
$('#carlist').DataTable().draw();
});

       // Add custom filtering function
       $.fn.dataTable.ext.search.push((settings: any, data: any, dataIndex: any) => {
        if (!this.selectedFilter || this.selectedFilter === '' || this.selectedFilter === data[2]) {
          return true;
        }
        return false;
      });
  }, 1);
  
}, error => console.error(error));
}


onPageChange(event: any): void {
  const pageSize = event.pageSize;
  const pageIndex = event.pageIndex; 
  console.log('Selected page size:', pageSize);
  console.log('Selected page size:', pageIndex);
  const startIndex = pageIndex * pageSize;
    let endIndex = startIndex + pageSize - 1;

    // Ensure endIndex does not exceed totalItems - 1
    if (endIndex >= this.totalItems) {
      endIndex = this.totalItems - 1;}
  this.filterData(pageSize,pageIndex)
  // Use the pageSize for further logic, such as fetching data
}



filterData(pageSize:number=10,pageNumber:number=0) {
  console.log('filterData() function triggered!');
  
  const fromDate = this.dateFromValue.value;
  const toDate = this.dateToValue.value;
  
  const selectedValues = this.toppings.value || []; // Get selected values
  console.log('Selected Data:', selectedValues);
  const booleanMapping: { [key: string]: boolean } = this.toppingList.reduce<{ [key: string]: boolean }>((acc, item) => {
    acc[item.value] = selectedValues.includes(item.value);  // true if selected, false if unselected
    return acc;
  }, {});
  console.log("aa",booleanMapping['InParking'])
  console.log("aa",booleanMapping['OutParking'])
  console.log("aa",booleanMapping['Allow'])
  console.log("aa",booleanMapping['DissAllow'])

  console.log('Boolean Mapping:', booleanMapping);
  
  
 

  

  console.log('Converted Start Date:', fromDate);
  console.log('Converted End Date:', toDate);


 

 if (!fromDate || !toDate) {
    console.log('Start date or end date is missing.');
    return;
  }

  const fromDateInEnglish = moment(fromDate, 'jYYYY/jMM/jDD').format('YYYY-MM-DD');
  const toDateInEnglish = moment(toDate, 'jYYYY/jMM/jDD').format('YYYY-MM-DD');
  console.log('Converted Start Date:', fromDateInEnglish);
  console.log('Converted End Date:', toDateInEnglish);


  


 
  // API call with converted Gregorian dates
  this.apiService.getCarByHistory(fromDateInEnglish, toDateInEnglish,booleanMapping['Allow'],booleanMapping['DissAllow'],  booleanMapping['InParking'], booleanMapping['OutParking'],  pageNumber+1 , pageSize ).subscribe(
    (response: any) => {
      console.log('API Response:', response);
      console.log('Boolean Mapping:', booleanMapping);
      console.log("ff",response.data.total,response.data.length)
      this.totalItems =(pageNumber+2)*pageSize;
      this.dataSource.data = response.data;
    },
    (error) => {
      console.error('Error fetching data:', error);
    }
  );
}





concat(str1: number, str2: string,str3: string,str4: string): string {
  return str1 +str2+str3+str4; // Add space between strings
}

convertToPersianDate(dateTime: string): string {
  if (!dateTime) return '';
  const dateObj = new Date(dateTime);
  if (isNaN(dateObj.getTime())) return 'نامعتبر';
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'numeric', day: 'numeric' };
  const persianDate = dateObj.toLocaleDateString('fa-IR', options);
  return persianDate;
}

displayHistoryCar( plaqueS1:string, plaqueS2:string, plaqueS3:string, plaqueS4:string): void {
  

    this.apiService.getHistoryByPlaque( plaqueS1, plaqueS2,plaqueS3, plaqueS4).subscribe(
    
      
      (response: any) => {
        console.log("1",plaqueS1)
        console.log("2",plaqueS2)
        console.log("3",plaqueS3)
        console.log("4",plaqueS4)
        this.router.navigate(['/parking/history'], { queryParams: { carData:JSON.stringify(response.data) } });
        console.log("data",response.data);
        
      },
      (error) => {
        console.error('Error fetching car data:', error);
        // Handle error and display a user-friendly message
      }
    );




}
// this.apiService.getCarByHistory('1403-10-14', '1403-11-14', '', true, true, true, true)
// .subscribe(
//     (response:any) => {
//       console.log(response);
//       },
//     (error) => {
//      console.error(error);
//     }
//   );
calculateDuration(fromDate: string, toDate: string): number {
  const from = moment(fromDate);
  const to = moment(toDate);
  //اختلاف روزها
  return to.diff(from, 'days'); 
}


applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
}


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


getStatusTypeTitle(statusType: string): string {
  switch (statusType) {
    case "Outside":
      return 'خارج پارکینگ';
    case "Inside":
      return 'داخل پارکینگ';
    case "Allow":
      return 'مجاز';
    case "DissAllow":
      return 'غیر مجاز';
    default:
      return '';
  }
}
}


function getPersianPaginatorIntl(): MatPaginatorIntl {
  const paginatorIntl = new MatPaginatorIntl();
  
  paginatorIntl.itemsPerPageLabel = 'تعداد در صفحه:';
  paginatorIntl.nextPageLabel = 'صفحه بعدی';
  paginatorIntl.previousPageLabel = 'صفحه قبلی';
  paginatorIntl.firstPageLabel = 'اولین صفحه';
  paginatorIntl.lastPageLabel = 'آخرین صفحه';

  paginatorIntl.getRangeLabel = (page: number, pageSize: number, length: number): string => {
    if (length === 0 || pageSize === 0) {
      return `0 از ${length}`;
    }
    const startIndex = page * pageSize;
    const endIndex = startIndex < length ? Math.min(startIndex + pageSize, length) : startIndex + pageSize;
    return `${startIndex + 1} - ${endIndex} از ${length}`;
  };

  return paginatorIntl;
}


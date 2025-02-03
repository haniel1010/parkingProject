
import { Component  ,OnInit, ViewChild,ElementRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {DataTablesModule} from 'angular-datatables';
import {} from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { format } from 'date-fns';
import { NgPersianDatepickerModule } from 'ng-persian-datepicker';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { ApiService } from 'src/app/api.service';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { Router } from '@angular/router';
@Component({
    selector: '[report-table]',
    imports: [CommonModule, RouterOutlet, DataTablesModule, NgPersianDatepickerModule, AngularSvgIconModule,
        ReactiveFormsModule,],
    templateUrl: '././report-table.component.html'
})
export class reportTableComponent   implements OnInit {
  title = 'angular17';
  data:any;
  selectedFilter: string | null = null;
  dateFromValue = new FormControl();
  dateToValue = new FormControl();
  car: any = {
    plaqueS1: 1,
    plaqueS2: '',
    plaqueS3: '',
    plaqueS4: ''
  };

  
  @ViewChild('filterSelect') filterSelect!: ElementRef;
  
  constructor(private apiService: ApiService,private router: Router){}
  //get request from web api

  ngOnInit(): void {
    console.log("This should always work!");
    this.apiService.getCarByHistory( "2025-01-03", "2025-02-03", "همه", true, true, true, true).subscribe((response: any) => {
    // this.http.get('https://podschedule.ir/api/v1/calendar').subscribe(response  => {
      
    
    this.data = response.data ;
  setTimeout(()=>{   
     $('#carlist').DataTable( {
      pagingType: 'full_numbers',
      pageLength: 5,
      processing: true,
      lengthMenu : [5, 10, 25],
  } );
    console.log("data=>",this.data);
const filterLabel = $('<label for="filterSelect" class="labelDropdown dark:text-gray-400 ">وضعیت: </label>')
.appendTo('#carlist_wrapper .dataTables_length');

// Add custom filter dropdown
const select = $('<select id="filterSelect" class="customDropdown  "></select>')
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
concat(str1: number, str2: string,str3: string,str4: string): string {
  return str1 +str2+str3+str4; // Add space between strings
}

convertToPersianDate(dateTime: string): string {
  const dateObj = new Date(dateTime);
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'numeric', day: 'numeric' };
  const persianDate = dateObj.toLocaleDateString('fa-IR', options) + ' ' + dateObj.toLocaleTimeString('fa-IR');
  return persianDate;
}

displayHistoryCar(carId: string): void {
  this.apiService.getCarHistoryById(carId).subscribe(
      (response: any) => {
        this.router.navigate(['/parking/history'], { queryParams: { carData: JSON.stringify(response.data) } });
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


}



import { Component  ,OnInit, ViewChild,ElementRef,HostListener} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {DataTablesModule} from 'angular-datatables';

import moment from 'jalali-moment';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';


@Component({
    selector: '[allowedListCar-table]',
    imports: [CommonModule, RouterOutlet, DataTablesModule, AngularSvgIconModule, RouterLink,],
    templateUrl: './allowedListCar-table.component.html',
    styleUrls: ['./allowedListCar-table.component.scss'],

})
export class AllowedListCarTableComponent   implements OnInit {
  title = 'angular17';
  data:any;
  selectedFilter: string | null = null;
  isOpen: boolean = false;
  car: any = {
    plaqueS1: 1,
    plaqueS2: '',
    plaqueS3: '',
    plaqueS4: ''
  };
  filterOptions = ['همه', 'داخل پارکینگ', 'خارج پارکینگ']; 
  //function concat for plaque
  concat(str1: number, str2: string,str3: string,str4: string): string {
    return str1 +str2+str3+str4; // Add space between strings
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


  @ViewChild('filterSelect') filterSelect!: ElementRef;
  
  constructor(private apiService: ApiService,private router: Router){}
  //get request from web api

  ngOnInit(): void {

    this.apiService.getCarList().subscribe((response: any) => {
    // this.http.get('https://podschedule.ir/api/v1/calendar').subscribe(response  => {
    

    this.data = response.data ;
    setTimeout(() => {
      let table = $('#carlist').DataTable({
        pagingType: 'full_numbers',
        pageLength: 5,
        processing: true,
        lengthMenu: [5, 10, 25],
        language: {
          paginate: {
            first: "ابتدا",
            last: "انتها",
            next: "بعدی",
            previous: "قبلی"
          }
        }
      });
      table.on('order.dt search.dt', function () {
        table
          .column(0, { search: 'applied', order: 'applied' }) 
          .nodes()
          .each((cell: any, index?: number) => {
            if (cell && index !== undefined) {
              cell.innerHTML = (index + 1).toString();
            }
          });
      });
    
      table.draw(); 
  
    
     
    
const filterLabel = $('<label for="filterSelect" class="labelDropdown dark:text-gray-400 ">وضعیت: </label>')
.appendTo('#carlist_wrapper .dataTables_length');

// Add custom filter dropdown
const select = $('<select id="filterSelect" class="customDropdown"></select>').appendTo(
  '#carlist_wrapper .dataTables_length'
);
// اضافه کردن تمام گزینه های فیلتر
this.filterOptions.forEach((option) => {
  select.append(`<option value="${option}">${option}</option>`);
});
// مدیریت رویداد تغییر فیلتر
select.on('change', (event: any) => {
  this.selectedFilter = event.target.value;
  $('#carlist').DataTable().draw();
});
// تابع فیلتر کردن سفارشی بر اساس ستون 'وضعیت' (با فرض اینکه پاسخ API شما دارای ویژگی 'وضعیت' باشد)
$.fn.dataTable.ext.search.push((settings: any, data: any, dataIndex: any) => {
  const status = data[2]; // با فرض اینکه 'وضعیت' در ستون سوم (شاخص 2) قرار دارد
  // const status = Array.from(new Set(this.data.map((car: any) => car.status))); // با فرض اینکه 'وضعیت' در ستون سوم (شاخص 2) قرار دارد
  
  if (!this.selectedFilter || this.selectedFilter === 'همه') {
    return true;
  } else if (this.selectedFilter === 'داخل پارکینگ' && status === 'Inside') {
    return true;
  } else if (this.selectedFilter === 'خارج پارکینگ' && status === 'Outside') {
    return true;
  }
  return false;
});
}, 1);
}, error => console.error(error));

}

 //change date to jalali

convertToPersianDate(dateTime: string): string {
  
  const momentObj = moment(dateTime, 'YYYY-MM-DDTHH:mm:ss.SSS');
  const persianDate = momentObj.locale('fa').format('YYYY-MM-DD');
  return persianDate;
}
//function redirect to page edit
editCar(carId: string): void {
  this.apiService.getCarById(carId).subscribe(
      (response: any) => {
        // this.router.navigate(['/parking/editCar'], { queryParams: { carData: JSON.stringify(response) } });
        this.apiService.setCarData(response); // ذخیره داده‌ها در سرویس
        this.router.navigate(['/parking/editCar']); // ریدایرکت به صفحه ویرایش
      },
      (error) => {
        console.error('Error fetching car data:', error);
        // Handle error and display a user-friendly message
      }
    );
}


//function redirect to page exit & entry
handleExitClick(car: any) {
  console.log("car",car);
  
  this.apiService.getCarByPlaque(car.plaqueS1, car.plaqueS2, car.plaqueS3, car.plaqueS4)  .subscribe((response: any) => {
    // Handle successful response
    this.router.navigate(['/parking/entryexit'], { queryParams: { carData: JSON.stringify(response) } });
  }, error => {
    // Handle error
  });
}


}
import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/api.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Alphabet } from 'src/app/shared/enum/Alghabet.enum';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PersonType } from 'src/app/shared/enum/PersonType.enum';
import { CustomDropdownComponent } from "../../../../../shared/components/custom-dropdown/custom-dropdown.component";
import { forkJoin } from 'rxjs';
import { FormControl } from '@angular/forms';
import { NgPersianDatepickerModule } from 'ng-persian-datepicker';
import moment from 'jalali-moment';
import { toDate } from 'date-fns';

// تعریف اینترفیس‌های داده‌ها
interface ApiResponse<T> {
  data: T;
}
interface LocalCarType {
  id: number;
  title: string;
}
interface Color {
  id: number;
  title: string;
}
interface Contractor {
  id: number;
  title: string;
}
interface Room {
  roomTypeId: number;
  code: number;
}

@Component({
  selector: 'app-edit-car-form',
  imports: [CommonModule, ReactiveFormsModule, CustomDropdownComponent,NgPersianDatepickerModule],
  templateUrl: './edit-car-form.component.html',
  styleUrls: ['./edit-car-form.component.scss']
})
export class EditCarFormComponent implements OnInit {
  // داده‌های فرم
  carTypes: { value: number; text: string }[] = [];
  colors: { value: number; text: string }[] = [];
  contracts: { value: number; text: string }[] = [];
  rooms: { value: number; text: number }[] = [];
  

  // متغیرهای انتخاب شده
  selectedCarTypeText: string = '';
  selectedColorsText: string = '';
  selectedContactsText: string = '';
  selectedContractType: string | null = null;
  selectedContractor: number | null = null;
  selectedRoomNumber: number | null = null;
  inputValue: string='';
  editCarForm: FormGroup;
  dateFromValue = new FormControl();
  dateToValue = new FormControl();
  alphabetOptions = Object.values(Alphabet);
  personTypeOptions = Object.entries(PersonType).map(([key, value]) => ({ key, value }));

  constructor(
    private apiService: ApiService,
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) {
    this.editCarForm = this.fb.group({
      id: [''],
      codeInput: [''],
      colorTitle: [''],
      typeTitle: [''],
      ownerName: [''],
      contractTypeInput: [''],
      contractorName: [''],
      roomCode: [''],
      description: [''],
      fromDate: [''],
      toDate: [''],
      plaqueS1: [''],
      plaqueS2: [''],
      plaqueS3: [''],
      plaqueS4: ['']
    });
  }

  // اجرای متدهای مورد نیاز هنگام لود شدن کامپوننت
  async ngOnInit(): Promise<void> {
    await this.loadInitialData();
    const carData = this.apiService.getCarData();
    console.log('Car data in form:', carData); // برای دیباگ
    
    if (carData && carData.data) {
      this.populateFormData(carData);
    } else {
      console.error('No car data available');
    }
  }

  // دریافت داده‌های اولیه
  private async loadInitialData(): Promise<void> {
    try {
      const { carTypes, colors, contractors, rooms } = await forkJoin({
        carTypes: this.apiService.getCarTypes(),
        colors: this.apiService.getColors(),
        contractors: this.apiService.getContractors(),
        rooms: this.apiService.getRooms()
      }).toPromise() as any;

      console.log('Loaded data:', { carTypes, colors, contractors, rooms });

      // تبدیل داده‌ها به فرمت مناسب فرم
      this.carTypes = (carTypes as ApiResponse<LocalCarType[]>).data.map((item: LocalCarType) => ({
        value: item.id,
        text: item.title
      }));

      this.colors = (colors as ApiResponse<Color[]>).data.map((item: Color) => ({
        value: item.id,
        text: item.title
      }));

      this.contracts = contractors.data.map((item: Contractor) => ({ value: item.id, text: item.title }));

      this.rooms = (rooms as ApiResponse<Room[]>).data.map((item: Room) => ({
        value: item.roomTypeId,
        text: item.code
      }));

      console.log("Rooms data after processing:", this.rooms);
    } catch (err) {
      console.error('Error loading data:', err);
    }
  }

  // مقداردهی فرم با داده‌های دریافت‌شده
  private populateFormData(carData: any): void {
    try {
      const data = carData.data;
      
      // تنظیم مقادیر پایه فرم
      const formData = {
        id: data.id,
        codeInput: data.code,
        colorTitle: data.colorId,    // استفاده از colorId
        typeTitle: data.typeId,      // استفاده از typeId
        ownerName: data.ownerName,
        contractTypeInput: data.contractTypeId,
        description: data.description || '',
        plaqueS1: data.plaqueS1,
        plaqueS2: data.plaqueS2,
        plaqueS3: data.plaqueS3,
        plaqueS4: data.plaqueS4,
        fromDate: this.convertToPersianDate(data.fromDate),
        toDate: this.convertToPersianDate(data.toDate)
      };

      // اعمال مقادیر پایه به فرم
      this.editCarForm.patchValue(formData);

      // تنظیم مقادیر وابسته به نوع قرارداد
      switch (data.contractTypeId) {
        case 'Guest':
          this.editCarForm.patchValue({
            roomCode: data.roomId
          });
          this.selectedRoomNumber = data.roomId;
          break;

        case 'Contract':
          this.editCarForm.patchValue({
            contractorName: data.contractorId
          });
          this.selectedContractor = data.contractorId;
          break;
      }

      // تنظیم مقادیر dropdown ها
      this.selectedCarTypeText = data.typeTitle;
      this.selectedColorsText = data.colorTitle;
      this.selectedContractType = data.contractTypeId;

    } catch (error) {
      console.error('Error in populateFormData:', error);
    }
  }

  // تغییر اتاق انتخاب شده
  onRoomChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedRoomNumber = Number(select.value);
    console.log("Selected Room:", this.selectedRoomNumber);
  }

  // تغییر طرف قرارداد
  onContactChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedContractor = Number(select.value);
    console.log("Selected Contractor:", this.selectedContractor);
  }

  // تغییر نوع قرارداد
  onContractTypeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedContractType = target.value;
    
    // ریست کردن مقادیر قبلی
    this.selectedRoomNumber = null;
    this.selectedContractor = null;
    
    this.editCarForm.patchValue({
      contractorName: null,
      roomCode: null
    });

    console.log('Contract type changed to:', this.selectedContractType);
  }

  // ارسال فرم
  onSubmit(): void {
    if (this.editCarForm.valid) {
      const formValue = this.editCarForm.value;
      
      // تبدیل تاریخ‌های شمسی به میلادی
      const fromDate = formValue.fromDate ? 
        moment(formValue.fromDate, 'jYYYY/jMM/jDD')
          .locale('en')
          .format('YYYY-MM-DDTHH:mm:ss.SSSZ') : null;
      
      const toDate = formValue.toDate ? 
        moment(formValue.toDate, 'jYYYY/jMM/jDD')
          .locale('en')
          .format('YYYY-MM-DDTHH:mm:ss.SSSZ') : null;

      // ساخت آبجکت با فرمت مورد نظر API
      const updateData = {
        id: formValue.id,
        code: Number(formValue.codeInput),
        plaqueS1: Number(formValue.plaqueS1),
        plaqueS2: formValue.plaqueS2,
        plaqueS3: Number(formValue.plaqueS3),
        plaqueS4: Number(formValue.plaqueS4),
        typeId: Number(formValue.typeTitle),
        colorId: Number(formValue.colorTitle),
        ownerName: formValue.ownerName,
        contractTypeId: formValue.contractTypeInput,
        roomId: formValue.contractTypeInput === 'Guest' ? 
          Number(formValue.roomCode) : null,
        contractorId: formValue.contractTypeInput === 'Contract' ? 
          Number(formValue.contractorName) : null,
        fromDate: fromDate,
        toDate: toDate,
        description: formValue.description || '',
        cost: 0 // مقدار پیش‌فرض
      };

      console.log('Sending update data:', updateData);

      this.apiService.updateCar(formValue.id, updateData).subscribe({
        next: (response) => {
          console.log('Car updated successfully:', response);
          // اینجا می‌توانید پیام موفقیت نمایش دهید
        },
        error: (error) => {
          console.error('Error updating car:', error);
          // اینجا می‌توانید پیام خطا نمایش دهید
        }
      });
    } else {
      console.warn('Form is invalid');
    }
  }
  onInputChange(event:Event):void{
    const input=event.target as HTMLInputElement;

    let value= input.value.replace(/[^0-9]/g,'')
    if(value.length > 2){
      value = value.slice(0,2)
    }
    input.value = value;
    this.inputValue = value;
  }

  onInputChange2(event:Event):void{
    const input=event.target as HTMLInputElement;

    let value= input.value.replace(/[^0-9]/g,'')
    if(value.length > 3){
      value = value.slice(0,3)
    }
    input.value = value;
    this.inputValue = value;
  }
  convertToPersianDate(dateTime: string): string {
    if (!dateTime || dateTime === '0001-01-01T00:00:00') return '';
    
    try {
      const momentObj = moment(dateTime, 'YYYY-MM-DDTHH:mm:ss.SSS');
      if (!momentObj.isValid()) return '';
      
      const persianDate = momentObj.locale('fa').format('YYYY/MM/DD');
      return persianDate;
    } catch (error) {
      console.warn('Error converting date:', dateTime);
      return '';
    }
  }

  //  onSubmit1() {
  //     const currentDate = new Date().toISOString(); // تاریخ فعلی سیستم
  //     // تبدیل تاریخ‌های شمسی به میلادی
  //     const fromDate = this.dateFromValue.value
  //       ? moment(this.dateFromValue.value, 'jYYYY/jMM/jDD').locale('en').format('YYYY-MM-DD')
  //       : currentDate;
  //     const toDate = this.dateToValue.value
  //       ? moment(this.dateToValue.value, 'jYYYY/jMM/jDD').locale('en').format('YYYY-MM-DD')
  //       : currentDate;
  
  //     const formData = {
  //       // مثال از ارسال داده‌ها
  //       code: this.code,
  //       plaqueS1: this.plaqueS1,
  //       plaqueS2: this.plaqueS2,
  //       plaqueS3: this.plaqueS3,
  //       plaqueS4: this.plaqueS4,
  //       typeId: this.typeId,
  //       colorId: this.selectedColor,
  //       ownerName: this.selectedOwner,
  //       contractTypeId: this.selectedContractType,
  //       contractorId: this.selectedContractor,
  //       roomId: this.selectedRoomNumber,
  //       description: this.description,
  //       fromDate: fromDate,
  //       toDate: toDate
  //       // fromDate: this.fromDate ? this.fromDate : currentDate // انتخاب تاریخ ورودی یا تاریخ سیستم
  
  //     };
  
  //     this.apiService.submitCarRegistration(formData).subscribe(response => {
  //        // اگر ثبت موفقیت‌آمیز بود
  //        this.showModalSuccess();
  //        this.resetForm(); // پاک کردن فرم
  //     }, error => {
  //       this.showModaUnlSuccess();
  //     });
  //   }



    // showModalSuccess() {
    //   const modal = document.getElementById('popup-modal');
    //   if (modal) {
    //     modal.classList.remove('hidden');
    //      // اضافه کردن رویداد برای بستن مودال
    //   modal.querySelectorAll('[data-modal-hide="popup-modal"]').forEach(element => {
    //     element.addEventListener('click', () => {
    //       modal.classList.add('hidden');
    //     });
    //   });
    //   }
    // }
    // showModaUnlSuccess() {
    //   const modal = document.getElementById('error-modal');
    //   if (modal) {
    //     modal.classList.remove('hidden');
    //      // اضافه کردن رویداد برای بستن مودال
    //   modal.querySelectorAll('[data-modal-hide="error-modal"]').forEach(element => {
    //     element.addEventListener('click', () => {
    //       modal.classList.add('hidden');
    //     });
    //   });
    //   }
    // }
    // // متد برای پاک کردن فرم
    // resetForm() {
    //   this.code = null;
    //   this.plaqueS1 = null;
    //   this.plaqueS2 = '';
    //   this.plaqueS3 = null;
    //   this.plaqueS4 = null;
    //   this.typeId = null;
    //   this.selectedColor = null;
    //   this.selectedOwner = null;
    //   this.selectedContractType = null;
    //   this.selectedContractor = null;
    //   this.selectedRoomNumber = null;
    //   this.description = '';
    //   this.dateFromValue.reset();
    //   this.dateToValue.reset();
    //   // this.fromDate = null;
      
    // }
  


    
}

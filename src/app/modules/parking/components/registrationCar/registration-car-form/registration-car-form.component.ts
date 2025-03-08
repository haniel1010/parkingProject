import { Component,OnInit ,HostListener, ViewChild, ElementRef  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarType } from '../../../models/CarType ';
import { ApiService } from 'src/app/api.service';
import { FormsModule } from '@angular/forms';
import { Alphabet } from 'src/app/shared/enum/Alghabet.enum';
import { NgPersianDatepickerModule } from 'ng-persian-datepicker';
import  moment from 'jalali-moment';
import { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import{CustomDropdownComponent } from 'src/app/shared/components/custom-dropdown/custom-dropdown.component'

@Component({
    selector: 'app-registration-car-form',
    imports: [CommonModule, FormsModule, NgPersianDatepickerModule, ReactiveFormsModule, CustomDropdownComponent],
    templateUrl: './registration-car-form.component.html',
    styleUrl: './registration-car-form.component.scss'
})
export class RegistrationCarFormComponent implements OnInit {
  alphabetOptions = Object.values(Alphabet);
  carTypes: CarType[] = [];
 
  selectedCarTypeText: string = '';
  selectedColorsText: string = '';
  selectedRoomssText: string = '';
  selectedContactsText: string = '';
  inputValue: string='';
 
  colors: { value: number; text: string }[] = [];
  persones: { value: number; text: string }[] = [];
  rooms: { value: number; text: number }[] = [];
  contracts: { value: number; text: string }[] = [];
  // متغیرهای جدید برای ذخیره مقادیر انتخابی
  
  code:number|null=null;
  plaqueS1:number|null=null;
  plaqueS2: string = '';
  plaqueS3:number|null=null;
  plaqueS4:number|null=null;
  typeId: number | null = null;
  selectedColor: number | null = null;
  selectedOwner: number | null = null;
  selectedContractType: string | null = "Guest";
  selectedContractor: number | null = null;
  selectedRoomNumber: number | null = null;
  description: string = '';
 
  dateFromValue = new FormControl();
  dateToValue = new FormControl();
  datePickerConfig = {
    format: 'jYYYY/jMM/jDD',
    showTodayButton: true,
    enableTimePicker: false,
  };
  
  constructor( private apiService: ApiService) { }

  ngOnInit() {
    this.apiService.getCarTypes().subscribe((data: any) => {
      this.carTypes = data.data.map((item: CarType) => {
        return {
          value: item.id,
          text: item.title
        };
      });
    });

    this.apiService.getColors().subscribe((data: any) => {
      this.colors = data.data.map((item: any) => {
        return {
          value: item.id,
          text: item.title
        };
      });
    });

   

    this.apiService.getContractors().subscribe((data: any) => {
      this.contracts = data.data.map((item: any) => {
        return {
          value: item.id,
          text: item.title
        };
      });
    });

    this.apiService.getRooms().subscribe((data: any) => {
      this.rooms = data.data.map((item: any) => {
        return {
          value: item.roomTypeId,
          text: item.code
        };
      });
    });
  }
  onSubmit() {
    const currentDate = new Date().toISOString(); // تاریخ فعلی سیستم
    // تبدیل تاریخ‌های شمسی به میلادی
    const fromDate = this.dateFromValue.value
      ? moment(this.dateFromValue.value, 'jYYYY/jMM/jDD').locale('en').format('YYYY-MM-DD')
      : currentDate;
    const toDate = this.dateToValue.value
      ? moment(this.dateToValue.value, 'jYYYY/jMM/jDD').locale('en').format('YYYY-MM-DD')
      : currentDate;

    const formData = {
      // مثال از ارسال داده‌ها
      code: this.code,
      plaqueS1: this.plaqueS1,
      plaqueS2: this.plaqueS2,
      plaqueS3: this.plaqueS3,
      plaqueS4: this.plaqueS4,
      typeId: this.typeId,
      colorId: this.selectedColor,
      ownerName: this.selectedOwner,
      contractTypeId: this.selectedContractType,
      contractorId: this.selectedContractor,
      roomId: this.selectedRoomNumber,
      description: this.description,
      fromDate: fromDate,
      toDate: toDate
      // fromDate: this.fromDate ? this.fromDate : currentDate // انتخاب تاریخ ورودی یا تاریخ سیستم

    };

    this.apiService.submitCarRegistration(formData).subscribe(response => {
       // اگر ثبت موفقیت‌آمیز بود
       this.showModalSuccess();
       this.resetForm(); // پاک کردن فرم
    }, error => {
      this.showModaUnlSuccess();
    });
  }
  showModalSuccess() {
    const modal = document.getElementById('popup-modal');
    if (modal) {
      modal.classList.remove('hidden');
       // اضافه کردن رویداد برای بستن مودال
    modal.querySelectorAll('[data-modal-hide="popup-modal"]').forEach(element => {
      element.addEventListener('click', () => {
        modal.classList.add('hidden');
      });
    });
    }
  }
  showModaUnlSuccess() {
    const modal = document.getElementById('error-modal');
    if (modal) {
      modal.classList.remove('hidden');
       // اضافه کردن رویداد برای بستن مودال
    modal.querySelectorAll('[data-modal-hide="error-modal"]').forEach(element => {
      element.addEventListener('click', () => {
        modal.classList.add('hidden');
      });
    });
    }
  }
  // متد برای پاک کردن فرم
  resetForm() {
    this.code = null;
    this.plaqueS1 = null;
    this.plaqueS2 = '';
    this.plaqueS3 = null;
    this.plaqueS4 = null;
    this.typeId = null;
    this.selectedColor = null;
    this.selectedOwner = null;
    this.selectedContractType = null;
    this.selectedContractor = null;
    this.selectedRoomNumber = null;
    this.description = '';
    this.dateFromValue.reset();
    this.dateToValue.reset();
    // this.fromDate = null;
    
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

  moveFocus(currentElement: HTMLInputElement | HTMLSelectElement, nextElement: HTMLElement) {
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

  moveBack(currentElement: HTMLElement, previousElement: HTMLElement) {
    previousElement.focus();
  }

  // validateInput1():void{
  //   if (this.inputValue.length < 2){
  //     alert('لطفا دو عدد وارد کنید')
  //   }
  // }
  // validateInput2():void{
  //   if (this.inputValue.length < 3){
  //     alert('لطفا سه عدد وارد کنید')
  //   }
  // }

  onModelChange1(){
    this.data.plaqueS1=this.data.inputValue
  }
  data={
    plaqueS1:'',
    inputValue:''
  }


  onModelChange2(){
    this.data2.plaqueS3=this.data2.inputValue
  }
  data2={
    plaqueS3:'',
    inputValue:''
  }

  onModelChange3(){
    this.data3.plaqueS3=this.data3.inputValue
  }
  data3={
    plaqueS3:'',
    inputValue:''
  }
  
  // @HostListener('document:click', ['$event'])
  // closeDropdown(event: MouseEvent) {
  //   const target = event.target as HTMLElement;
  //   if (!target.closest('.relative')) {
  //     this.dropdownOpen = null;
  //   }
  // }
  onCarTypeChange(selectedCarType: any) {
    this.selectedCarTypeText = selectedCarType.text;
    this.typeId = selectedCarType.value; // افزودن این خط برای تنظیم مقدار typeId
  }
  
  onColorChange(selectedColor: any) {
    this.selectedColorsText = selectedColor.text;
    this.selectedColor = selectedColor.value; // افزودن این خط برای تنظیم مقدار selectedColor
  }
  onRoomChange(selectedRoom: any) {
    this.selectedColorsText = selectedRoom.text;
    this.selectedRoomNumber = selectedRoom.value; // افزودن این خط برای تنظیم مقدار selectedColor
  }
  onContactChange(contract: any) {
    this.selectedContactsText = contract.text;
    this.selectedContractor = contract.value; // افزودن این خط برای تنظیم مقدار selectedColor
  }


  }
  




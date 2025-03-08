import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute,Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { FormsModule } from '@angular/forms';
import { Alphabet } from 'src/app/shared/enum/Alghabet.enum';


@Component({
    selector: 'app-entryExit-car-form',
    imports: [CommonModule, FormsModule],
    templateUrl: './entryExit-car-form.component.html',
    styleUrl: './entryExit-car-form.component.scss'
})

export class EntryExitCarFormComponent {
  alphabetOptions = Object.values(Alphabet);
  code: string = '';
  plaqueS1: string = '';
  plaqueS2: string = '';
  plaqueS3: string = '';
  plaqueS4: string = '';
  description: string = '';
  information: string = '';  // اضافه کردن فیلد information
  status: string = '';
  inputValue: string='';
  
  persianAlphabetArray: string[] = ['الف', 'ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ه', 'ی']; // این مقادیر به عنوان نمونه هستند.
  isReadOnly: boolean = false;  // متغیر کنترلی برای readonly بودن توضیحات
  constructor(private route: ActivatedRoute,private apiService: ApiService,private router: Router) {}
  ngOnInit() {
   

      this.route.queryParams.subscribe(params => {
        if (params['carData']) {
        const carData = JSON.parse(params['carData']);
        this.code = carData.data.code;
        this.plaqueS1 = carData.data.plaqueS1;
        this.plaqueS2 = carData.data.plaqueS2;
        this.plaqueS3 = carData.data.plaqueS3;
        this.plaqueS4 = carData.data.plaqueS4;
        this.status = carData.data.status;
      
        
        
    const infoLines = carData.data.info.split(';');

   
    this.information = infoLines.join('\n');

    this.isReadOnly = true;
      } else {
        this.isReadOnly = false;
      }
    });
  }
  submitForm() {

    
    const requestBody = {
      plaqueS1: this.plaqueS1,
      plaqueS2: this.plaqueS2,
      plaqueS3: this.plaqueS3,
      plaqueS4: this.plaqueS4,
      description: this.description,
      id: 0
    };
    this.apiService.sendRequest(requestBody).subscribe({
      next: (response) => {
        console.log('موفقیت:', response);
        this.status = this.status === 'Outside' ? 'Inside' : 'Outside';
        // alert(`ثبت ${this.status === 'Outside' ? 'ورود' : 'خروج'} خودرو انجام شد`);
        this.showModalSuccess();
        // this.router.navigate(['/parking/allowedListCar']);
        
      }
      ,
      // this.status = this.status === 'outside' ? 'Inside' : 'outside';
      error: (error) => console.error('خطا:', error),
      complete: () => console.log('درخواست کامل شد')
    }
      
      
      );
  }
  getButtonClass() {
  
    
    
    return this.status === 'Outside' ? 'bg-green-700 hover:bg-green-800' : 'bg-red-700 hover:bg-red-800';
  }

  getButtonText() {
    return this.status === 'Outside' ? 'ثبت ورود خودرو' : 'ثبت خروج خودرو';
  }
  showModalSuccess() {
    const modal = document.getElementById('popup-modal');
    if (modal) {
      modal.classList.remove('hidden');
       // اضافه کردن رویداد برای بستن مودال
    modal.querySelectorAll('[data-modal-hide="popup-modal"]').forEach(element => {
      element.addEventListener('click', () => {
        modal.classList.add('hidden');
        this.router.navigate(['/parking/allowedListCar']); // تغییر مسیر بعد از بسته شدن مودال

      });
    });
    }
  }
  
  checkAndFetchCarData() {
    console.log('checkAndFetchCarData اجرا شد');
    console.log('plaqueS1:', this.plaqueS1);
    console.log('plaqueS2:', this.plaqueS2);
    console.log('plaqueS3:', this.plaqueS3);
    console.log('plaqueS4:', this.plaqueS4);
  
    if (this.plaqueS1 && this.plaqueS2 && this.plaqueS3 && this.plaqueS4) {
      this.apiService.getCarByPlaque(this.plaqueS1, this.plaqueS2, this.plaqueS3, this.plaqueS4)
        .subscribe({
          next: (response: any) => {
            console.log('داده‌های دریافت شده:', response);
            if (response && response.data) {
              this.code = response.data.code;
              this.plaqueS1 = response.data.plaqueS1;
              this.plaqueS2 = response.data.plaqueS2;
              this.plaqueS3 = response.data.plaqueS3;
              this.plaqueS4 = response.data.plaqueS4;
              this.status = response.data.status;
              this.information = response.data.info ? response.data.info.split(';').join('\n') : '';
              this.isReadOnly = true;
            }
          },
          error: (error) => {
            console.error('خطا در دریافت اطلاعات خودرو:', error);
            this.showErrorModal();
          }
        });
    } else {
      console.log('مقادیر پلاک ناقص است.');
    }
  }
  
  showErrorModal() {
    const modal = document.getElementById('error-modal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.querySelectorAll('[data-modal-hide="error-modal"]').forEach(element => {
        element.addEventListener('click', () => {
          modal.classList.add('hidden');
        });
      });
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
  
}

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
      id:[''],
      codeInput: [''],
      colorTitle: [''],
      typeTitle: [''],
      ownerName: [''],
      contractTypeInput: [''],
      roomCode: [''],
      description: [''],
      fromDate:[''],
      toDate:[''],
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
    if (carData) {
      this.populateFormData(carData);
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
    console.log("Rooms list:", this.rooms);
    console.log("Ro",this.contracts.find(contract => contract.text === carData.data.contractTypeId) );


    const colorTitle = this.colors.find(color => color.text === carData.data.colorTitle);
    const typeTitle = this.carTypes.find(carType => carType.text === carData.data.typeTitle);
    
    const contractType = carData.data.contractTypeId;
    
    const contractTitleRoom = this.rooms.find(room => room.text === Number(carData.data.contractTitle));


    console.log('this',this.convertToPersianDate(carData.data.fromDate))
    console.log('this',this.convertToPersianDate(carData.data.toDate))

    console.log('thas',carData.data)
  
  
    


    console.log("Room matched:", contractTitleRoom);

    this.editCarForm.patchValue({
      id: carData.data.id,
      codeInput: carData.data.code,
      colorTitle: colorTitle?.value || '',
      typeTitle: typeTitle?.value || '',
      // contractorName: this.selectedContractType,
      roomCode: contractTitleRoom?.value || '',
      contractorName: contractType === 'Contract' ? typeTitle?.value || '' : '',
      ownerName: carData.data.ownerName,
      description: carData.data.description,
      fromDate:this.convertToPersianDate(carData.data.fromDate),
      toDate:this.convertToPersianDate(carData.data.toDate),
      plaqueS1: carData.data.plaqueS1,
      plaqueS2: carData.data.plaqueS2,
      plaqueS3: carData.data.plaqueS3,
      plaqueS4: carData.data.plaqueS4
      
      
    });

    this.selectedColorsText = colorTitle?.text || '';
    this.selectedCarTypeText = typeTitle?.text || '';
   this.selectedContractType = contractType;
    this.selectedRoomNumber = contractTitleRoom?.value || null;

    console.log("roomCode after form patch:", this.editCarForm.get('roomCode')?.value);

    // if (this.selectedContractType === 'Contract') {
    //   this.selectedContractor = contractTypeId?.value || null;
    // } else if (this.selectedContractType === 'Guest') {
    //   this.selectedRoomNumber = contractTitleRoom?.value || null;
    // }
  }

  // تغییر اتاق انتخاب شده
  onRoomChange(selectedRoom: any): void {
    console.log("Selected Room:", selectedRoom);
    this.selectedRoomNumber = selectedRoom.value;
    this.editCarForm.patchValue({
      roomCode: selectedRoom.value
    });
    console.log("roomCode after room change:", this.editCarForm.get('roomCode')?.value);
  }

  // تغییر طرف قرارداد
  onContactChange(contract: any): void {
     this.selectedContractor = contract.value;
    this.editCarForm.patchValue({ contractorName: contract.value });
  }

  // تغییر نوع قرارداد
  onContractTypeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedContractType = target.value;
    this.editCarForm.patchValue({
      contractorName: target.value === 'Contract' ? this.selectedContractor || '' : '',
      roomCode: target.value === 'Guest' ? this.selectedRoomNumber || '' : ''
    });
    // this.cdr.detectChanges();
  }

  // ارسال فرم
  onSubmit(): void {
    if (this.editCarForm.valid) {
      const carId = this.editCarForm.value.id;
      console.log("jj",this.editCarForm.value.id)
      console.log("kk",this.editCarForm.value)
      this.apiService.updateCar(carId, this.editCarForm.value).subscribe({
        next: (response) => {
          console.log('Car updated successfully:', response);
        },
        error: (error) => {
          console.error('Error updating car:', error);
        }
      });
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
  if(!dateTime) return ''
  const momentObj = moment(dateTime, 'YYYY/MM/DDTHH:mm:ss.SSS');
  const persianDate = momentObj.locale('fa').format('YYYY/MM/DD');
  return persianDate;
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

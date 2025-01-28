import { Component ,OnInit } from '@angular/core';
import { ApiService } from 'src/app/api.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Alphabet } from 'src/app/shared/enum/Alghabet.enum';
import {FormBuilder, FormGroup,ReactiveFormsModule } from '@angular/forms';
import { PersonType } from 'src/app/shared/enum/PersonType.enum';
import { CarType } from '../../../models/CarType ';
import { CustomDropdownComponent } from "../../../../../shared/components/custom-dropdown/custom-dropdown.component";

@Component({
    selector: 'app-edit-car-form',
    imports: [CommonModule, ReactiveFormsModule, CustomDropdownComponent],
    templateUrl: './edit-car-form.component.html',
    styleUrl: './edit-car-form.component.scss'
})
export class EditCarFormComponent implements OnInit {
  [x: string]: any;
  carTypes: CarType[] = [];
  
  selectedCarTypeText: string = '';
  selectedColorsText: string = '';
  selectedRoomssText: string = '';
  selectedContactsText: string = '';


  colors: { value: number; text: string }[] = [];
  persones: { value: number; text: string }[] = [];
  rooms: { value: number; text: number }[] = [];
  contracts: { value: number; text: string }[] = [];

  selectedContractType: string | null = "Guest";
  selectedContractor: number | null = null;
  selectedRoomNumber: number | null = null;

  editCarForm:FormGroup;
  alphabetOptions=Object.values(Alphabet)
  personTypeOptions = Object.entries(PersonType).map(([key, value]) => ({ key, value }));
  constructor(
    private apiService: ApiService,
    private fb: FormBuilder,
     
    private route: ActivatedRoute) {
      this.editCarForm = this.fb.group({
        codeInput: [''],
        colorTitle: [''],
        typeTitle: [''],
        ownerName: [''],
        contractTypeInput: [''],
        contractorName:[''],
        roomCode:[''],
        description:[''],
        plaqueS1: [''],
        plaqueS2: [''],
        plaqueS3: [''],
        plaqueS4: ['']
      });
    }
  ngOnInit():void {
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

    this.apiService.getPeople().subscribe((data: any) => {
      this.persones = data.data.map((item: any) => {
        return {
          value: item.id,
          text: item.name + " " + item.lastName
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
    this.route.queryParams.subscribe(params => {
      const carData = JSON.parse(params['carData']);
      // this.editCarForm.patchValue(carData.data);
      this.editCarForm.patchValue({
        codeInput: carData.data.code,
        colorTitle: this.colors.find(colors => colors.text === carData.data.colorTitle)?.value || '',  // تطبیق مقدار دریافتی

        typeTitle: this.carTypes.find(carType => carType.text === carData.data.typeTitle)?.value || '',  // تطبیق مقدار دریافتی
        ownerName: carData.data.ownerName, 
       
        
         // تطبیق مقدار دریافتی

        
       
        contractorName: this.contracts.find(contracts => contracts.text === carData.data.contractorName)?.value || '',  // تطبیق مقدار دریافتی

        roomCode: this.rooms.find(rooms => rooms.text === carData.data.roomCode)?.value || '',  // تطبیق مقدار دریافتی
        description: carData.data.description,
        plaqueS1: carData.data.plaqueS1,
        plaqueS2: carData.data.plaqueS2,
        plaqueS3: carData.data.plaqueS3,
        plaqueS4: carData.data.plaqueS4
      });
      
    });
  }
  onSubmit() {
    if (this.editCarForm.valid) {
      const carId = '7'; // یا ID را از یک متغیر دیگر بگیرید.
      this.apiService.updateCar(carId, this.editCarForm.value).subscribe(
        (response) => {
          console.log('Car updated successfully:', response);
          // نمایش پیام موفقیت یا تغییر مسیر به صفحه دیگر
        },
        (error) => {
          console.error('Error updating car:', error);
          // نمایش پیام خطا
        }
      );
    }

    const formData = {
      roomId: this.selectedRoomNumber
    }
  }

  onRoomChange(selectedRoom: any) {
    this.selectedColorsText = selectedRoom.text;
    this.selectedRoomNumber = selectedRoom.value;
  }

  onContactChange(contract: any) {
    this.selectedContactsText = contract.text;
    this.selectedContractor = contract.value; // افزودن این خط برای تنظیم مقدار selectedColor
  }
  // getDisplayText(value: string): string {
  //   return PersonType[value as keyof typeof PersonType] || '';
  // }
  onContractTypeChange(event: Event): void {
    const target = event.target as HTMLSelectElement; // تبدیل به HTMLSelectElement
    const value = target.value; // دسترسی به مقدار
    console.log(value);
    this.selectedContractType = value; // ذخیره مقدار در متغیر
  }
  }


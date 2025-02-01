
  import { Component, OnInit } from '@angular/core';
  import { ApiService } from 'src/app/api.service';
  import { CommonModule } from '@angular/common';
  import { ActivatedRoute } from '@angular/router';
  import { Alphabet } from 'src/app/shared/enum/Alghabet.enum';
  import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
  import { PersonType } from 'src/app/shared/enum/PersonType.enum';
  import { CarType } from '../../../models/CarType ';
  import { CustomDropdownComponent } from "../../../../../shared/components/custom-dropdown/custom-dropdown.component";
  import { forkJoin } from 'rxjs';
  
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
  
  interface Person {
    id: number;
    name: string;
    lastName: string;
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
    imports: [CommonModule, ReactiveFormsModule, CustomDropdownComponent],
    templateUrl: './edit-car-form.component.html',
    styleUrls: ['./edit-car-form.component.scss']
  })
  export class EditCarFormComponent implements OnInit {
    carTypes: { value: number; text: string }[] = [];
    colors: { value: number; text: string }[] = [];
    persones: { value: number; text: string }[] = [];
    rooms: { value: number; text: number }[] = [];
    contracts: { value: number; text: string }[] = [];
    inputValue: string='';
  
    selectedCarTypeText: string = '';
    selectedColorsText: string = '';
    selectedContactsText: string = '';
    selectedContractType: string | null = 'Guest';
    selectedContractor: number | null = null;
    selectedRoomNumber: number | null = null;
  
    editCarForm: FormGroup;
    alphabetOptions = Object.values(Alphabet);
    personTypeOptions = Object.entries(PersonType).map(([key, value]) => ({ key, value }));
  
    constructor(
      private apiService: ApiService,
      private fb: FormBuilder,
      private route: ActivatedRoute
    ) {
      this.editCarForm = this.fb.group({
        codeInput: [''],
        colorTitle: [''],
        typeTitle: [''],
        ownerName: [''],
        contractTypeInput: [''],
        contractorName: [''],
        roomCode: [''],
        description: [''],
        plaqueS1: [''],
        plaqueS2: [''],
        plaqueS3: [''],
        plaqueS4: ['']
      });
    }
  
    // تبدیل ngOnInit به async و بارگذاری داده‌ها به صورت Promise
    async ngOnInit(): Promise<void> {
      await this.loadInitialData();
      this.route.queryParams.subscribe(params => {
        if (params['carData']) {
          const carData = JSON.parse(params['carData']);
          this.populateFormData(carData);
          console.log("carData",carData);
          
        }
      });
    }
  
    // بارگذاری داده‌ها به صورت Promise
    private async loadInitialData(): Promise<void> {
      try {
        const { carTypes, colors, people, contractors, rooms } = await forkJoin({
          carTypes: this.apiService.getCarTypes(),
          colors: this.apiService.getColors(),
          // people: this.apiService.getPeople(),
          contractors: this.apiService.getContractors(),
          rooms: this.apiService.getRooms()
        }).toPromise() as any;
  
        console.log('Loaded data:', { carTypes, colors, people, contractors, rooms });
  
        // تبدیل داده‌ها به فرمت قابل استفاده در فرم
        this.carTypes = (carTypes as ApiResponse<LocalCarType[]>).data.map((item: LocalCarType) => ({
          value: item.id,
          text: item.title
        }));
  
        this.colors = (colors as ApiResponse<Color[]>).data.map((item: Color) => ({
          value: item.id,
          text: item.title
        }));
  
        // this.persones = (people as ApiResponse<Person[]>).data.map((item: Person) => ({
        //   value: item.id,
        //   text: `${item.name} ${item.lastName}`
        // }));
  
        this.contracts = (contractors as ApiResponse<Contractor[]>).data.map((item: Contractor) => ({
          value: item.id,
          text: item.title
        }));
  
        this.rooms = (rooms as ApiResponse<Room[]>).data.map((item: Room) => ({
          value: item.roomTypeId,
          text: item.code
        }));
  
        console.log("this.colors after loading:", this.colors);
      } catch (err) {
        console.error('Error loading data:', err);
      }
    }
  
    // پر کردن فرم با داده‌های ماشین
    private populateFormData(carData: any): void {
      console.log("this.roomst", this.rooms);
  
      const colorMatch = this.colors.find(color => color.text === carData.data.colorTitle);
      const carTypeMatch = this.carTypes.find(carType => carType.text === carData.data.contractTypeId);
      const contractMatch = this.contracts.find(contract => contract.text === carData.data.contractorName);
      const roomMatch = this.rooms.find(room => room.text === carData.data.contractTitle);
  
      this.editCarForm.patchValue({
        codeInput: carData.data.code,
        colorTitle: colorMatch?.value || '',
        typeTitle: carTypeMatch?.value || '',
        contractorName: contractMatch?.value || '',
        roomCode: roomMatch?.value || '',
        ownerName: carData.data.ownerName,
        description: carData.data.description,
        plaqueS1: carData.data.plaqueS1,
        plaqueS2: carData.data.plaqueS2,
        plaqueS3: carData.data.plaqueS3,
        plaqueS4: carData.data.plaqueS4
      });
  
      this.selectedColorsText = colorMatch?.text || '';
      this.selectedCarTypeText = carTypeMatch?.text || '';
      this.selectedContactsText = contractMatch?.text || '';
    }
  
    // ارسال فرم
    onSubmit(): void {
      if (this.editCarForm.valid) {
        const carId = '7'; // یا مقدار ID را به صورت پویا بگیرید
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
  
    onRoomChange(selectedRoom: any): void {
      this.selectedColorsText = selectedRoom.text;
      this.selectedRoomNumber = selectedRoom.value;
    }
  
    onContactChange(contract: any): void {
      this.selectedContactsText = contract.text;
      this.selectedContractor = contract.value;
    }
  
    onContractTypeChange(event: Event): void {
      const target = event.target as HTMLSelectElement;
      this.selectedContractType = target.value;
    }

    // onModelChange1(){
    //   this.data.plaqueS1=this.data.inputValue
    // }
    // data={
    //   plaqueS1:'',
    //   inputValue:''
    // }
  
  
    // onModelChange2(){
    //   this.data2.plaqueS3=this.data2.inputValue
    // }
    // data2={
    //   plaqueS3:'',
    //   inputValue:''
    // }
  
    // onModelChange3(){
    //   this.data3.plaqueS3=this.data3.inputValue
    // }
    // data3={
    //   plaqueS3:'',
    //   inputValue:''
    // }
    
  }
  

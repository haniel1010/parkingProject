import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment'
import { Observable } from 'rxjs';
import { CheckPlaqueResponse } from './modules/parking/components/registrationCar/registration-car-form/check-plaque-response.model';
import { ApiResponse } from './shared/interfaces/api-response.interface';


@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl: string = environment.apiBaseUrl;
  private carData: any = null;


  constructor(private http: HttpClient) { }

  getCarTypes() {
    const url = `${this.baseUrl}/BaseInfo/GetItems?EnumId=522`;
    return this.http.get(url);
  }
  getColors(){
    const url = `${this.baseUrl}/BaseInfo/GetItems?EnumId=521`;
    return this.http.get(url);
  }
  getPeople(){
    const url = `${this.baseUrl}/People`;
    return this.http.get(url);
  }
  getContractors(){
    const url = `${this.baseUrl}/Contractor`;
    return this.http.get(url);
  }
  getRooms(){
    const url = `${this.baseUrl}/Room`;
    return this.http.get(url);
  }
  getCarList(){
    const url = `${this.baseUrl}/Car`;
    return this.http.get(url);
  }
  getCarById(carId: string): Observable<any> {
    const url = `${this.baseUrl}/Car/${carId}`;
    return this.http.get(url);
  }
  getCarByPlaque(plaqueS1: string, plaqueS2: string, plaqueS3: string, plaqueS4: string){
    const url = `${this.baseUrl}/Car/GetByPlaque?PlaqueS1=${plaqueS1}&PlaqueS2=${plaqueS2}&PlaqueS3=${plaqueS3}&PlaqueS4=${plaqueS4}`;
    return this.http.get(url);
  }
  
  
  getCarHistoryById(carId: number){
    const url = `${this.baseUrl}/Parking/${carId}`;
    return this.http.get(url);
  }
  updateCar(id: number, data: any): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(`${this.baseUrl}/Car/Update?id=${id}`, data);
  }

  //api entry& exit form
  sendRequest(data: any) {
    const url = `${this.baseUrl}/Parking`;
    return this.http.post(url, data);
  }
//api check plaque

checkPlaqueExists(plaqueS1:Number , plaqueS2: string, plaqueS3: Number, plaqueS4: Number): Observable<CheckPlaqueResponse> {
  return this.http.get<CheckPlaqueResponse>(`${this.baseUrl}/Car/HasActivePlaque?PlaqueS1=${plaqueS1}&PlaqueS2=${plaqueS2}&PlaqueS3=${plaqueS3}&PlaqueS4=${plaqueS4}`);
}


  //api create care
  submitCarRegistration(data: any) {
    return this.http.post(`${this.baseUrl}/Car`, data);
  }
  //تاریخجه
getHistoryList(carId: Number) {
  const url = `${this.baseUrl}/Car/GetHistoryList?CarId=${carId}`;
  return this.http.get(url);
}

getCarByHistory(fromDate: string, toDate: string, Allow: boolean, DissAllow: boolean, InParking: boolean, OutParking: boolean, pageNumber: number, pageSize: number){
  const url = `${this.baseUrl}/Car/GetReport?FromDate=${fromDate}&ToDate=${toDate}&Allow=${Allow}&DissAllow=${DissAllow}&InParking=${InParking}&OutParking=${OutParking}&pageNumber=${pageNumber}&pageSize=${pageSize}`;
  return this.http.get(url);
}



 // متد برای ذخیره کردن داده‌ها
 setCarData(data: any): void {
  console.log('Setting car data:', data);
  this.carData = data;
}

// متد برای گرفتن داده‌ها
getCarData(): any {
  console.log('Getting car data:', this.carData);
  return this.carData;
}

getHistoryByPlaque(PlaqueS1:string,PlaqueS2:string,PlaqueS3:string,PlaqueS4:string){
  const url=`${this.baseUrl}/Car/GetHistoryListByPlaque?PlaqueS1=${PlaqueS1}&PlaqueS2=${PlaqueS2}&PlaqueS3=${PlaqueS3}&PlaqueS4=${PlaqueS4}`;
  return this.http.get(url);
}
}










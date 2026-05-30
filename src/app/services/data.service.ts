import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IVehicle } from '../models/vehicle.interface';
import { VehicleFactory } from '../models/vehicle-factory';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataUrl = 'https://api.jsonbin.io/v3/b/6a1b091c21f9ee59d29e26b4'; 
  
  
  constructor(private http: HttpClient) {}

  getVehicles(): Observable<IVehicle[]> {
    let headers = new HttpHeaders();

    return this.http.get<any>(this.dataUrl, { headers }).pipe(
      map(response => {
        const dataArray = response.record || response; 
        
        return dataArray.map((item: any) => VehicleFactory.createVehicle(item));
      })
    );
  }
}
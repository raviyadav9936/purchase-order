// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class HttpService {

//   constructor() { }
// }


import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment'; 


@Injectable({
  providedIn: 'root'
})
export class HttpService {
  toast: any;
  patch(arg0: string, selectedUser: any) {
    throw new Error('Method not implemented.');
  }

  constructor(private http: HttpClient) { }

  get(fullUrl: string, queryParams?: any): Observable<any> {
    return this.http.get(fullUrl, { params: queryParams });
  }

  post(endpoint: string, data: any) {
    return this.http.post(`${endpoint}`, data);
  }
}

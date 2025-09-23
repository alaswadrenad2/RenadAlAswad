/**import { HttpClient } from '@angular/common/http'; 
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Shop } from './shop';

@Injectable({
  providedIn: 'root'
})
export class BackendService {
  baseUrl = 'http://localhost:3000/shop'

  constructor(private http: HttpClient) { } 

  getAll(): Observable<Shop[]>
  { return this.http.get<Shop[]>(this.baseUrl);

  }

  getOne(id: string): Observable<Shop>{
    return this.http.get<Shop>(this.baseUrl + '/' + id);
  }

  create(shop: Shop): Observable<Shop> {
    let endpoint = '/';
    return this.http.post<Shop>(this.baseUrl + endpoint, shop );
  }

  update(_id: string, data: Shop): Observable<Shop> {
    return this.http.patch<Shop>(this.baseUrl + '/' + _id, data);
  }

  delete(id: string): Observable<any>{
    return this.http.delete<string>(this.baseUrl + '/' + id, {observe: 'response'});
  }   
}
*/

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Shop } from './shop';

@Injectable({ providedIn: 'root' })
export class BackendService {
  // انتبهي لحروف صغيرة + بدون سلاش إضافي في النهاية
  private baseUrl = 'http://localhost:3000/shop';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Shop[]> {
    return this.http.get<Shop[]>(this.baseUrl);
  }

  getOne(id: string): Observable<Shop> {
    return this.http.get<Shop>(`${this.baseUrl}/${id}`);
  }

  create(shop: Shop): Observable<Shop> {
    // POST مباشرة على /shop
    return this.http.post<Shop>(this.baseUrl, shop);
  }

  update(id: string, data: Shop): Observable<Shop> {
    return this.http.patch<Shop>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { observe: 'response' });
  }
}

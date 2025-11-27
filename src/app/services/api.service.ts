import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http : HttpClient) { }


  getAll(url : string){
    return  this.http.get(url)
  }

  postData(url : string, obj : any){
        return  this.http.post(url, obj)
  }

  updateData(url : string, obj : any){
    return this.http.put(url, obj
    )
  }
  deleteData(url : string){
     return this.http.delete(url)
  }
}

import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Category, Product } from '../models/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menue',
  imports: [CommonModule],
  templateUrl: './menue.component.html',
  styleUrl: './menue.component.scss'
})
export class MenueComponent {
  constructor(private api : ApiService){

  }

  ngOnInit(){
    this.api.getAll("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .subscribe( (resp:any) => {
      console.log( resp)
      this.productArr = resp
    })
    this.api.getAll("https://restaurant.stepprojects.ge/api/Categories/GetAll")
    .subscribe( (resp:any) => {
      console.log( resp)
      this.categoryArr = resp
    })
  }

  productArr : Product[] =[]

  categoryArr : Category[] = []


  getAll(){
    this.api.getAll("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
    .subscribe( (resp:any) => {
      console.log( resp)
      this.productArr = resp
    })
  }

  getFilterByCat(id :number){
     this.api.getAll(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`)
    .subscribe( (resp:any) => {
      console.log( resp)
      this.productArr = resp.products
    })

  }


  add(price : number, id : number){
    this.api.postData("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
      quantity : 1,
      price : price,
      productId : id
    }).subscribe((resp:any) => {
      console.log(
        resp
      );
      
    })
  }

}



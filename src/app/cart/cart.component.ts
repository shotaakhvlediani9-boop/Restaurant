import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  constructor(private api : ApiService){

  }

  ngOnInit(){
    this.api.getAll("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
    .subscribe((resp:any) => {
      console.log(resp);
      this.cartArr = resp
      
    })
  }

  cartArr : any

  up(id: number, price : number, quantity : number ){
    this.api.updateData("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
       quantity: quantity+1,
       price: (quantity+1) * price,
       productId: id

    }).subscribe(resp => {
     console.log(resp);
     this.api.getAll("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
       .subscribe((resp2:any) => {
         console.log(resp2);
         this.cartArr = resp2

       })
     
    })

  }

  down(id: number, price : number, quantity : number ){
    if(quantity == 1){

     this.deleteProduct(id)

    }else{
      this.api.updateData("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
       quantity: quantity-1,
       price: (quantity-1) * price,
       productId: id

    }).subscribe(resp => {
         console.log(resp)
      this.api.getAll("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
       .subscribe((resp2:any) => {
         console.log(resp2);
         this.cartArr = resp2

       })
    })
    }
  }

  deleteProduct(id : number){
    this.api.deleteData(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`)
    .subscribe(resp => {
      console.log(resp);
      this.api.getAll("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
       .subscribe((resp2:any) => {
         console.log(resp2);
         this.cartArr = resp2

       })
    })

  }


  // https://restaurant.stepprojects.ge/api/Baskets/GetAll

}

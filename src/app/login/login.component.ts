import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

    constructor(private fb : FormBuilder, private api : ApiService, private router : Router){
     
  }


  ngOnInit(){
    this.registerForm = this.fb.group({
      phoneNumber : ["", [Validators.required]],
      password : ["", [Validators.required]]
     })
  }



  registerForm!: FormGroup


  login(){
      console.log(this.registerForm.controls["phoneNumber"].value);
      this.api.postData("https://rentcar.stepprojects.ge/api/Users/login", {
        phoneNumber : this.registerForm.controls["phoneNumber"].value,
        password :  this.registerForm.controls["password"].value
      }).subscribe((resp:any) => {

        console.log(resp)
        this.router.navigateByUrl("/menu")
        localStorage.setItem("token", resp.token )
      })
      
  }

}

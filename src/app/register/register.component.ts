import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  constructor(private fb : FormBuilder, private api : ApiService, private router : Router){
     
  }

  ngOnInit(){
    this.registerForm = this.fb.group({
      phoneNumber : ["", [Validators.required]],
      password : ["", [Validators.required]]
     })
  }



  registerForm!: FormGroup


  reg(){
      console.log(this.registerForm.controls["phoneNumber"].value);


      this.api.postData("https://rentcar.stepprojects.ge/api/Users/register", {
        phoneNumber : this.registerForm.controls["phoneNumber"].value,
        password :  this.registerForm.controls["password"].value
      }).subscribe(resp => {

        console.log(resp)
        this.router.navigateByUrl("/login")
      })
      
  }

}

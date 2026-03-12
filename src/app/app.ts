import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {
  genders = ['Male', 'Female', 'Not to mention'];
  signupForm!: FormGroup;
  forbiddenUsername = ['Chris', 'Enna'];

  submittedData!: {
    userData:{
      username:string;
      email:string;
    };
    gender:string;
  };

  ngOnInit(): void {
    this.signupForm = new FormGroup({
      userData: new FormGroup({
        username: new FormControl(null, [Validators.required, this.forbiddenNames.bind(this)]),
        email: new FormControl(null, [Validators.required, Validators.email]),
      }),
      gender: new FormControl('Male'),
    });
  }

  OnSubmit() {
    // console.log(this.signupForm);
    this.submittedData = this.signupForm.value;
  }

  forbiddenNames(control:FormControl):{[s:string]:boolean} | null{
    if(control.value && this.forbiddenUsername.indexOf(control.value) !== -1){
      return {nameIsForbidden: true};
  }
  return null;
}
}


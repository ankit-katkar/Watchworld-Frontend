import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';

@Component({
  selector: 'app-register-user',
  templateUrl: './register-user.component.html',
  styleUrls: ['./register-user.component.scss'],
})
export class RegisterUserComponent implements OnInit {
  registrationForm: FormGroup = new FormGroup({});
  formSubmitted: boolean = false;
  isSeller: any;

  constructor(private router: Router, private fb: FormBuilder, private httpService: HttpService, private config: Config,
    private activatedRoute: ActivatedRoute
  ) {
    this.registrationForm = fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/)]],
      contactNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    }, { validators: this.passwordMatchValidator() })
  }

  passwordMatchValidator(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const password = group.get('password')?.value;
      const confirmPassword = group.get('confirmPassword')?.value;
      return password === confirmPassword ? null : { passwordMismatch: true };
    };
  }

  ngOnInit() {
    this.activatedRoute.queryParamMap.subscribe(params => {
      const isSellerStr = params.get('isSeller');
      this.isSeller = isSellerStr === 'true';
    });
  }

  onClickBackToLogin() {
    this.router.navigate(['login']);
  }

  submitRegisterForm() {
    this.formSubmitted = true;

    if (this.registrationForm.valid) {
      this.formSubmitted = false

      const payload = {
        "firstName": this.registrationForm.value.firstName,
        "lastName": this.registrationForm.value.lastName,
        "email": this.registrationForm.value.email,
        "mobileNumber": this.registrationForm.value.contactNumber,
        "password": this.registrationForm.value.password,
        "confirmPassword": this.registrationForm.value.confirmPassword,
        "isSeller": this.isSeller
      }
      this.httpService.callPostServiceForLogin(this.config.registerUser, payload).subscribe((result) => {
        this.router.navigate(['login']);
      })
    }
  }
}

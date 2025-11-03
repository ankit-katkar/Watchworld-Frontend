import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  isShowNumberVerification: boolean = true;
  isShowVerifyOtpVerification: boolean = false;
  isSeller: any = false
  userContactNumber: any;
  isValidCantactNumber: any = '';
  getContactNumber: any;

  constructor(private router: Router, private httpService: HttpService, private config: Config,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.activatedRoute.queryParamMap.subscribe(params => {
      const isSeller = params.get('isSeller');
      if (isSeller === 'true') {
        this.isSeller = true
      } else {
        this.isSeller = false;
      }
    });
  }

  otpDigits = new Array(4);  // 4-digit OTP
  otp: string[] = ['', '', '', ''];

  onInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.otp[index] = input.value;
    if (input.value.length === 1) {
      const nextInput = document.querySelector(`input[name=otp${index + 1}]`) as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
  }

  onClickCreateAccount() {
    this.router.navigate(['login/registerUser'], { queryParams: { isSeller: this.isSeller } })
  }

  isCheckValidContactNumber() {
    if (this.userContactNumber === null || this.userContactNumber === undefined) {
      this.isValidCantactNumber = "Enter contact number";
    } else {
      if (this.userContactNumber.toString().trim().length !== 10) {
        this.isValidCantactNumber = "Enter 10 digit contact number";
      } else {
        this.isValidCantactNumber = '';
      }
    }
  }

  onClickRequestOTP() {
    const request = {
      mobileNumber: this.userContactNumber.toString()
    };
    this.httpService.callPostServiceForLogin(this.config.sendOTP, request).subscribe((result: any) => {
      if (result || result.data) {
        this.getContactNumber = result.data.mobileNumber
        this.isShowNumberVerification = false;
        this.isShowVerifyOtpVerification = true;
      }
    });
  }

  Login() {
    const formtaOTP = this.otp.toString();
    const getOTP = formtaOTP.replace(/,/g, '')

    const payload = {
      mobileNumber: this.getContactNumber,
      otp: getOTP
    }
    this.httpService.callPostServiceForLogin(this.config.login, payload).subscribe((result: any) => {
      if (result || result.data) {
        localStorage.setItem('firstName', result.data.firstName);
        localStorage.setItem('lastName', result.data.lastName);
        localStorage.setItem('userEmail', result.data.email);
        localStorage.setItem('loggedInUserId', result.data.id);
        localStorage.setItem('isSeller', result.data.isSeller);
        localStorage.setItem('userContactNumber', result.data.mobileNumber);
        localStorage.setItem('currentToken', result.token);

        const getLocalCartData: any = localStorage.getItem('localWatchWordCartData')
        const cartData = JSON.parse(getLocalCartData)
        if (cartData) {
          let modifyData: any
          modifyData = cartData.map((ele: any) => ({
            "userId": result.data.id,
            "productId": ele._id,
            "imageUrl": ele.imageUrl,
            "productBrandName": ele.brandName,
            "productName": ele.productName,
            "productPrice": ele.productPrice,
            "productColor": ele.strapColor,
            "productQuantity": 1
          }))
          this.sendLocalCartData(modifyData)
        } else {
          if (result.data.isSeller == true) {
            this.router.navigate(['/seller/dashboard'])
            setTimeout(() => {
              window.location.reload();
            },
              50);
          } else {
            this.router.navigate(['/home'])
            setTimeout(() => {
              window.location.reload();
            },
              50);
          }
        }
      }

    })
  }

  sendLocalCartData(localCartData: any) {
    this.httpService.callPostService(this.config.addProductToCart, localCartData).subscribe((result: any) => {
      if (result.data) {
        const isSeller: any = localStorage.getItem('isSeller')
        if (isSeller == true) {
          this.router.navigate(['/seller/dashboard'])
          setTimeout(() => {
            window.location.reload();
          },
            50);
        } else {
          this.router.navigate(['/home'])
          setTimeout(() => {
            window.location.reload();
          },
            50);
        }
        localStorage.removeItem('localWatchWordCartData')
      }
    })
  }

}


// modifyData = getModifyData.map((ele: any) => ({
//   "userId": result.data.id,
//   "productId": ele._id,
//   "imageUrl": ele.imageUrl,
//   "productBrandName": ele.brandName,
//   "productName": ele.productName,
//   "productPrice": ele.productPrice,
//   "productColor": ele.strapColor,
//   "productQuantity": 1
// })).

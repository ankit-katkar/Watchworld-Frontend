import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from 'src/app/services/product/product.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent implements OnInit {
  loggedInUserName: any;
  loggedInUserId: any;
  loggedInUserContactNumber: any;
  checkAddress: any = false;
  checkPayment: any = false;
  selectedPaymentMethod: any = 'checkUPI';
  selectedBankName: any;

  paymentMethods = [
    {
      value: 'checkUPI',
      icon: 'upi_pay',
      name: 'UPI',
      description: 'Pay by any UPI app'
    },
    {
      value: 'checkCreditCard',
      icon: 'credit_card',
      name: 'Credit / Debit / ATM Card',
      description: 'Add and secure card as per RBI guidelines'
    },
    {
      value: 'checkNetBanking',
      icon: 'account_balance',
      name: 'Net Banking',
      description: 'Pay secure amount'
    },
    {
      value: 'checkCashOnDelivery',
      icon: 'wallet',
      name: 'Cash On Delivery',
      description: ''
    }
  ];

  bankDetailsData: any = [
    {
      bankName: 'State Bank Of India',
      icon: ''
    },
    {
      bankName: 'HDFC Bank',
      icon: ''
    },
    {
      bankName: 'ICICI Bank',
      icon: ''
    },
    {
      bankName: 'Kotak Mahindra Bank',
      icon: ''
    },
    {
      bankName: 'Axis Bank',
      icon: ''
    }
  ]

  setUserAddressForm: FormGroup = new FormGroup({});
  formSubmitted: boolean = false;
  isDisabledPlaceOrderBtn: any = true;
  cehckUpi: any
  isCheckValidUpiId: any = false;
  cardNumber: any;
  validToDate: any;
  cardCvvCode: any;
  checkValidCardNumber: any;
  isCheckCardValidToDate: any;
  isCheckValidCardCvv: any
  getProductIds:any = []

  constructor(private fb: FormBuilder, private _product:ProductService) {
    this.setUserAddressForm = fb.group({
      firstName: ['',],
      lastName: ['',],
      userContactNumber: ['',],
      userAlternateContactNumber: [''],
      pincode: ['',],
      state: ['',],
      userAddress: ['',],
      city: ['',],
      landmark: ['',]
    });
  }

  ngOnInit() {
    const firstName = localStorage.getItem('firstName') ?? '';
    const lastName = localStorage.getItem('lastName') ?? '';
    this.loggedInUserName = `${firstName} ${lastName}`.trim();
    const contactNumber = localStorage.getItem('userContactNumber');
    this.loggedInUserContactNumber = Number(contactNumber);
    this.loggedInUserId = localStorage.getItem('loggedInUserId');

    this._product.getProductIdForCehckout.subscribe((data:any)=>{
      this.getProductIds = data;
    })
  }

  procceedToPayment() {
    this.formSubmitted = true;
    if (this.setUserAddressForm.valid) {
      this.formSubmitted = false;
      this.checkAddress = true;

    }
  }

  goToAddAddressPage() {
    this.checkAddress = false;
  }

  onCheckPaymentMethod() {
    console.warn('selectedPaymentMethod', this.selectedPaymentMethod);

  }

  checkUpiIdValid(event: any) {
    if (!event.data) {
      this.isCheckValidUpiId = true;
      this.isDisabledPlaceOrderBtn = true;
    } else {
      this.isCheckValidUpiId = false;
    }
  }
  isCheckValidUpi(data: any) {
    if (!data) {
      this.isCheckValidUpiId = true;
      this.isDisabledPlaceOrderBtn = true;
    } else {
      this.isCheckValidUpiId = false;
      this.isDisabledPlaceOrderBtn = false;
    }
  }

  isCheckValidCardNumber(event: any) {
    if (!event.data) {
      this.checkValidCardNumber = true;
      this.isDisabledPlaceOrderBtn = true;
    } else {
      this.checkValidCardNumber = false;
    }
  }

  isCheckCardValidTo(event: any) {
let input = event.target.value;
  input = input.replace(/\D/g, '');
  if (input.length > 4) {
    input = input.substring(0, 4);
  }

  let formatted = '';
  const month = input.substring(0, 2);
  const year = input.substring(2, 4);

  if (input.length >= 2) {
    formatted = month + ' / ';
  } else {
    formatted = month;
  }

  if (input.length > 2) {
    formatted += year;
  }

  this.validToDate = formatted;

  const monthNum = parseInt(month, 10);
  if (month.length === 2 && (monthNum < 0 || monthNum > 12)) {
    this.validToDate = '12'
    return;
  }

  if (this.validToDate.length === 7) {
    this.isCheckCardValidToDate = false;
    this.isDisabledPlaceOrderBtn = false;
  } else {
    this.isCheckCardValidToDate = true;
    this.isDisabledPlaceOrderBtn = true;
  }
  }
  
  isCheckValidCardCvvCode(event: any) {
    if (!event.data) {
      this.isCheckValidCardCvv = true;
      this.isDisabledPlaceOrderBtn = true;
    } else {
      this.isCheckValidCardCvv = false;
    }
  }

  isVerifyBankCard() {
    if (!this.cardNumber || !this.validToDate || !this.cardCvvCode) {
      if (!this.cardNumber) this.checkValidCardNumber = true
      if (!this.validToDate) this.isCheckCardValidToDate = true
      if (!this.cardCvvCode) this.isCheckValidCardCvv = true
      this.isDisabledPlaceOrderBtn = true;
    } else {
      this.isDisabledPlaceOrderBtn = false;
    }
  }

  isVerifyNetBanking(){
    console.warn(this.selectedBankName);
    
    if(!this.selectedBankName){
      this.isDisabledPlaceOrderBtn = true
      window.alert("Select your Bank")
    }else{
      this.isDisabledPlaceOrderBtn = false
    }
  }
}

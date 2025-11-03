import { Component, ElementRef, EventEmitter, HostListener, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';
import { ProductService } from 'src/app/services/product/product.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  menuType: string = '';
  userName: any;
  checkIsSeller: any;
  cardCountItem = 0;
  scarchResult: undefined | any;
  cartItemCount: any = 0;
  isShowNotificaionPopup: any;
  loggedInUserId: any;
  hideContentForSeller:boolean = false;

  constructor(private elementRef: ElementRef, private router: Router, private productService: ProductService,
    private httpService: HttpService, private config: Config) { }

  ngOnInit(): void {
 this.router.events
    .pipe(filter(event => event instanceof NavigationEnd))
    .subscribe(event => {
      const currentUrl = this.router.url.startsWith('/seller');
      if(!currentUrl){
        this.hideContentForSeller = true;
      }else{
        this.hideContentForSeller = false;
      }
    });
    
    this.loggedInUserId = localStorage.getItem('loggedInUserId')
    const cartData = localStorage.getItem('localWatchWordCartData')

    if (cartData) {
      this.cartItemCount = JSON.parse(cartData).length
    } else {
      this.cartItemCount = 0
    }
    this.productService.CartData.subscribe((item: any) => {
      this.cartItemCount = item.length
    })

    if (this.loggedInUserId) {
      this.getCartItems();
    }
    this.getLocalData();
  }

  getLocalData() {
    setTimeout(() => {
      this.userName = localStorage.getItem('firstName')
      this.checkIsSeller = localStorage.getItem('isSeller');
    }, 500);
  }

  Logout() {
    localStorage.removeItem('firstName');
    localStorage.removeItem('lastName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('isSeller');
    localStorage.removeItem('userContactNumber');
    localStorage.removeItem('currentToken');
    localStorage.removeItem('loggedInUserId');
    setTimeout(() => {
      this.userName = localStorage.getItem('firstName')
      this.checkIsSeller = localStorage.getItem('isSeller');
      this.router.navigate(['/login'])
    },);
  }

  searchProduct(data: KeyboardEvent) { }

  onClickShowProfilePopup() {
    this.isShowNotificaionPopup = !this.isShowNotificaionPopup;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    if (this.isShowNotificaionPopup && !this.elementRef.nativeElement.contains(event.target)) {
      this.isShowNotificaionPopup = false;
    }
  }

  isSellerLogin() {
    if (this.checkIsSeller) {
      this.router.navigate(['/seller/dashboard'])
    } else {
      this.router.navigate(['/login'], {
        queryParams: { isSeller: true }
      })
    }
  }

  isUserLogin() {
    this.router.navigate(['/login'], {
      queryParams: { isSeller: false }
    })
  }

  goToHome() {
    this.router.navigate(['']);
  }

  getCartItems() {
    this.httpService.callGetService(this.config.getProductFromCart + '?userId=' + this.loggedInUserId).subscribe((result: any) => {
      if (result.data) {
        this.cartItemCount = result.data.totalItems
      }
    })
  }

  onClickRedirectToCart() {
    this.router.navigate(['/home/cart']);
  }

  onClickRedirectToWishlist() {
    if(this.loggedInUserId){
    this.router.navigate(['/home/wishlist']);
    }else{
    this.router.navigate(['/login']);
    }
  }

  onClickRedirectToHome(){
    this.router.navigate(['/home'])
  }
}

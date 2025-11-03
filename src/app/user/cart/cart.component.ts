import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';
import { ProductService } from 'src/app/services/product/product.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent implements OnInit {
  cartData: any = []
  loggedInUserId: any;
  totalQuantityItem: any = 1;
  orderValue: any
  orderShippingPrice: any
  grandTotalPrice: any;
  totalProductItems: any

  constructor(private httpService: HttpService, private config: Config, private productService: ProductService,
    private route:Router
  ) { }

  ngOnInit() {
    this.loggedInUserId = localStorage.getItem('loggedInUserId')

    this.getCartData();
  }


  getCartData() {
    this.httpService.callGetService(this.config.getProductFromCart + '?userId=' + this.loggedInUserId).subscribe((result: any) => {
      if (result.data) {
        this.cartData = result.data.cartProductList;
        this.orderValue = result.data.totalProductPrice;
        this.orderShippingPrice = result.data.shipping;
        this.grandTotalPrice = result.data.totalPrice;
        this.totalProductItems = result.data.totalItems;
      }
      this.productService.localAddToCart(this.cartData)
    })
  }

  decreaseQuantity(index: any) {
    const item = this.cartData[index];

    if (item.productQuantity > 1) {
      item.productQuantity -= 1;

      const payload = {
        "userId": this.loggedInUserId,
        "productId": item.productId,
        "productQuantity": this.totalQuantityItem
      }
      this.httpService.callPutService(this.config.updateCartProductById, payload).subscribe((result: any) => {
        if (result) {
          this.getCartData();
        }
      })
    }
  }

  increaseQuantity(index: any) {
    const item = this.cartData[index];
    item.productQuantity += 1;

    const payload = {
      userId: this.loggedInUserId,
      productId: item.productId,
      productQuantity: item.productQuantity
    };
    this.httpService.callPutService(this.config.updateCartProductById, payload).subscribe((result: any) => {
      if (result) {
        this.getCartData();
      }
    })
  }

  removeCartItem(id: any) {
    this.httpService.callDeleteService(this.config.deleteCartProductById + '?userId=' + this.loggedInUserId + '&productId=' + id)
      .subscribe((result: any) => {
        if (result) {
          this.getCartData();
        }
      })
  }

  onClickRedirectToCehckout(){
    const cartData = this.cartData.map((ele:any)=> ({
      id:ele.productId
    }));
    if(cartData){
    this.productService.getProductIdForCehckout.next(cartData)
    this.route.navigate(['/home/checkout']);
    }
  }

    onClickViewProductDetails(id: any) {
    this.route.navigate(['home/product-detail'], { queryParams: { id: id } })
  }

}

import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';
import { ProductService } from 'src/app/services/product/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss'],
})
export class ProductDetailsComponent implements OnInit {
  @ViewChild('thumbnailContainer') thumbnailContainer!: ElementRef;

  productId: any;
  productData: any = [];
  loggedInUserName: any;
  loggedInUserId: any;
  isShowRemoveToCartBtn: boolean = false;
  activeImageUrl: any;
  showUpArrow: boolean = false;
  showDownArrow: boolean = true;

  constructor(private route: Router, private activatedRoute: ActivatedRoute, private httpService: HttpService,
    private config: Config, private productService: ProductService
  ) { }

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.activatedRoute.queryParamMap.subscribe((route: any) => { this.productId = route.get('id') })
    const firstName = localStorage.getItem('firstName') ?? '';
    const lastName = localStorage.getItem('lastName') ?? '';
    this.loggedInUserName = `${firstName} ${lastName}`.trim();
    this.loggedInUserId = localStorage.getItem('loggedInUserId');
    const cartData = localStorage.getItem('localWatchWordCartData')

    if (this.productId && cartData) {
      let cartItem = JSON.parse(cartData);
      let data = cartItem.filter((ele: any) => this.productId === ele._id);
      if (data.length !== 0) {
        this.isShowRemoveToCartBtn = true;
      } else {
        this.isShowRemoveToCartBtn = false;
      }

    }
    this.getProductDataById();
    if (this.loggedInUserId) this.getCartItems();
    this.checkScroll();

  }

  getProductDataById() {
    this.httpService.callGetService(this.config.getProductById + this.productId).subscribe((result: any) => {
      this.productData = result.data;
      this.activeImageUrl = result.data?.productImages[0].imageUrl
    })
  }

  onClickAddToCartBtn() {
    if (this.loggedInUserName) {
      const payload = [
        {
          "userId": this.loggedInUserId,
          "productId": this.productData._id,
          "imageUrl": this.productData?.productImages[0].imageUrl,
          "productBrandName": this.productData.brandName,
          "productName": this.productData.productName,
          "productPrice": Number(this.productData.productPrice),
          "productColor": this.productData.strapColor,
          "productQuantity": 1
        }
      ]
      this.httpService.callPostService(this.config.addProductToCart, payload).subscribe((result: any) => {
        this.getCartItems();
      })
    } else {
      this.productService.localAddToCart(this.productData)
      this.isShowRemoveToCartBtn = true;
    }
  }

  onClickRemoveToCartBtn() {
    if (this.loggedInUserName) {
      this.httpService.callDeleteService(this.config.deleteCartProductById + '?userId=' + this.loggedInUserId + '&productId=' + this.productId)
        .subscribe((result: any) => {
          if (result) {
            this.isShowRemoveToCartBtn = false;
            this.getCartItems();
          }
        })
    } else {
      this.productService.localRemoveToCart(this.productId)
      this.isShowRemoveToCartBtn = false;
    }
  }

  getCartItems() {
    this.httpService.callGetService(this.config.getProductFromCart + '?userId=' + this.loggedInUserId).subscribe((result: any) => {
      if (result.data || result.data.cartProductList) {
        const checkId = result.data.cartProductList.filter((ele: any) => this.productId == ele.productId);
        if (checkId.length !== 0) {
          this.isShowRemoveToCartBtn = true;
        } else {
          this.isShowRemoveToCartBtn = false;
        }

        this.productService.localAddToCart(result.data.cartProductList)
      }
    })
  }

  buyProduct() {
    this.productService.getProductIdForCehckout.next([{ id: this.productId }]);
    this.route.navigate(['home/checkout'])
  }

  changeMainImage(url: string) {
    this.activeImageUrl = url;
  }

  scrollThumbnails(direction: 'up' | 'down') {
    const container = this.thumbnailContainer.nativeElement;
    const scrollAmount = 100;

    if (direction === 'down') {
      container.scrollTop += scrollAmount;
    } else {
      container.scrollTop -= scrollAmount;
    }
    setTimeout(() => this.checkScroll(), 100);
  }

  checkScroll() {
    const container = this.thumbnailContainer.nativeElement;

    const scrollTop = container.scrollTop;
    const scrollHeight = container.scrollHeight;
    const clientHeight = container.clientHeight;

    this.showUpArrow = scrollTop > 0;
    this.showDownArrow = scrollTop + clientHeight < scrollHeight;
  }
}

import { Config } from 'src/app/app-constant';
import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/services/http/http.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss'],
})
export class WishlistComponent implements OnInit {
  loggedInUserName: any;
  loggedInUserId: any
  getProductsData: any = [];

  constructor(private httpService: HttpService, private config: Config, private route: Router) { }

  ngOnInit() {
    const firstName = localStorage.getItem('firstName') ?? '';
    const lastName = localStorage.getItem('lastName') ?? '';
    this.loggedInUserName = `${firstName} ${lastName}`.trim();
    this.loggedInUserId = localStorage.getItem('loggedInUserId')

    this.getWishlistProducts();
  }

  getWishlistProducts() {
    this.httpService.callGetService(this.config.getWishlistProduct + '?userId=' + this.loggedInUserId).subscribe((result: any) => {
      this.getProductsData = result.data;
    })
  }

  onClickViewProductDetails(id: any) {
    this.route.navigate(['home/product-detail'], { queryParams: { id: id } })
  }

  onClickRemoveItemById(id: any) {
    this.httpService.callDeleteService(this.config.deleteWishlistProductById + '?userId=' + this.loggedInUserId + '&productId=' + id)
    .subscribe((result)=>{
      if(result){
        this.getWishlistProducts();
      }
    })
  }
}

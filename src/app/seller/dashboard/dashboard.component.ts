import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';
import { ProductService } from 'src/app/services/product/product.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  currentPage: any = 1;
  totalPages: any
  totalNoOfPages: any;
  selectAllChecked: any;
  searchInput: any;
  allowNextPage: boolean = false;
  allowPrevPage: boolean = false;
  getProductsData: any = [];
  searchString: any = null;
  loggedInUserId: any;

  constructor(private httpservice: HttpService, private config: Config, private route: Router,
    private productService: ProductService
  ) { }

  ngOnInit() {
    this.loggedInUserId = localStorage.getItem('loggedInUserId');
    this.getProductData();
  }

  selectALLRecords(event: any) {
    this.getProductsData.forEach((product: any) => {
      product.selected = this.selectAllChecked;
    });
  }

  selectSingleRecords() {
    const total = this.getProductsData.length;
    const selected = this.getProductsData.filter((p: any) => p.selected).length;

    this.selectAllChecked = total === selected;
  }

  isAnyProductSelected(): boolean {
    return this.getProductsData.some((product: any) => product.selected);
  }

  getProductData() {
    this.httpservice.callGetService(this.config.getProduct + '?page=' + this.currentPage + '&limit=' + 25 + '&sortBy=' + 'createdAt' + '&sortOn=' + 'desc' + '&searchProduct=' + this.searchString).subscribe((result: any) => {
      this.totalPages = result.data.totalPages;
      this.allowNextPage = result.data.hasNextPage;
      this.allowPrevPage = result.data.hasPrevPage;
      this.getProductsData = result.data.productData;
    })
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage -= 1;
      this.getProductData();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalNoOfPages) {
      this.currentPage += 1;
      this.getProductData();
    }
  }

  editProduct(id: any) {
    this.route.navigate(['/seller/add-product'],
      { queryParams: { id: id } }
    )
  }

  deleteProducts() {
    const selectedProducts = this.getProductsData.filter((product: any) => product.selected);
    const productId = selectedProducts.map((product: any) => product._id);
    const payload = {
      productId: productId
    }
    if (productId) {
      this.httpservice.callDeleteServiceWithPayload(this.config.deleteProduct, payload).subscribe((result: any) => {
        this.selectAllChecked = false;
        this.getProductData();
        this.getCartItems();
      })
    }
  }

  getCartItems() {
    this.httpservice.callGetService(this.config.getProductFromCart + '?userId=' + this.loggedInUserId).subscribe((result: any) => {
      this.productService.localAddToCart(result.data.cartProductList)

    })
  }

  searchData(data: any) {
    this.currentPage = 0;
    this.searchString = data;
    if (data == '') {
      this.searchString = null;
      this.getProductData();
      return;
    }
    if (data.length > 0) {
      setTimeout(() => {
        if (this.searchString.length == data.length) {
          setTimeout(() => {
            this.getProductData();
          }, 500);
        }
      }, 1500);
    }
  }
}

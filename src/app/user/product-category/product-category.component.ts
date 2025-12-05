import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';

@Component({
  selector: 'app-product-category',
  templateUrl: './product-category.component.html',
  styleUrls: ['./product-category.component.scss'],
})
export class ProductCategoryComponent implements OnInit, AfterViewInit {
  routeName: any;
  getProductsData: any = [];

  getGenderFilterList: any = [];
  getStrapMaterialFilterList: any = [];
  getGlassMaterialFilteList: any = [];
  getBrandFilterList: any = [];
  getStrapColorFilterList: any = [];
  getDialColorFilterList: any = [];
  getFunctionFilterList: any = [];
  getCollectionFilterList: any = [];
  getDialShapeFilterList: any = [];
  getWarrantyPeriodFilterList: any = [];

  sortBy: any = null;
  minPrice: any = 0;
  maxPrice: any = 50000;
  gender: any = null;
  strapMaterial: any = null;
  glassMaterial: any = null;
  brand: any = null;
  strapColor: any = null;
  dialColor: any = null;
  functions: any = null;
  colection: any = null;
  dialShape: any = null;
  warrantyPeriod: any = null;
  loggedInUserId: any

  constructor(private route: Router, private activatedRoute: ActivatedRoute, private httpService: HttpService,
    private config: Config) { }

  ngOnInit() {
    this.loggedInUserId = localStorage.getItem('loggedInUserId')

    this.getRouteName();
    this.filterData();
    this.getfilterDataByCategory();
  }

  ngAfterViewInit() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

  getRouteName() {
    const routeName = this.activatedRoute.snapshot.params['category'];
    switch (routeName) {
      case 'luxuryWatches':
        this.routeName = 'Luxury Watches'
        break;

      case 'smartWatches':
        this.routeName = 'Smart Watches'
        break;

      case 'casualWatches':
        this.routeName = 'Casual Watches'
        break

      case 'sportsWatches':
        this.routeName = 'Sports Watches'
        break

      case 'analogWatches':
        this.routeName = 'Analog Watches'
        break

      case 'digitalWatches':
        this.routeName = 'Digital Watches'
        break

      default:
        this.routeName = ''
        break;
    }
  }

  filterData() {
    this.httpService.callGetService(this.config.getDataForFilters).subscribe((result:any)=>{
      this.getGenderFilterList = result.data?.genderFilterData;
      this.getStrapMaterialFilterList = result.data?.strapMaterialFilterData;
      this.getGlassMaterialFilteList = result.data?.glassMaterialFilterData;
      this.getBrandFilterList = result.data?.brandNameFilterData;
      this.getStrapColorFilterList = result.data?.strapColorFilterData;
      this.getDialColorFilterList = result.data?.dialColorFilterData;
      this.getFunctionFilterList = result.data?.productFunctionFilterData;
      this.getCollectionFilterList = result.data?.collectionFilterData;
      this.getDialShapeFilterList = result.data?.dialShapeFilterData;
      this.getWarrantyPeriodFilterList = result.data?.warrantyPeriodFilterData;
    })
  }


getfilterDataByCategory() {
  const routeName = this.activatedRoute.snapshot.params['category'];
  let categoryName: string;

  switch (routeName) {
    case 'luxuryWatches':
      categoryName = 'luxury';
      break;
    case 'smartWatches':
      categoryName = 'smart';
      break;
    case 'casualWatches':
      categoryName = 'casual';
      break;
    case 'sportsWatches':
      categoryName = 'sports';
      break;
    case 'analogWatches':
      categoryName = 'analog';
      break;
    case 'digitalWatches':
      categoryName = 'digital';
      break;
    default:
      categoryName = '';
      break;
  }

  console.log('brand', this.brand);
  
  let url = this.config.getProductDataByCategory + '?userId=' + this.loggedInUserId + '&categoryName=' + categoryName;
  if(this.minPrice) url += `&minPrice=${this.minPrice}`;
  if (this.maxPrice != null && this.maxPrice < 50000) { url += `&maxPrice=${this.maxPrice}` }
  if (this.sortBy) url += `&sortBy=${this.sortBy}`;
  if (this.gender) url += `&gender=${this.gender}`;
  if (this.strapMaterial) url += `&strapMaterial=${this.strapMaterial}`;
  if (this.glassMaterial) url += `&glassMaterial=${this.glassMaterial}`;
  if (this.brand) url += `&brandName=${encodeURIComponent(this.brand)}`;
  if (this.strapColor) url += `&strapColor=${this.strapColor}`;
  if (this.dialColor) url += `&dialColor=${this.dialColor}`;
  if (this.functions) url += `&productFunction=${this.functions}`;
  if (this.colection) url += `&collection=${this.colection}`;
  if (this.dialShape) url += `&dialShape=${this.dialShape}`;
  if (this.warrantyPeriod) url += `&warrantyPeriod=${this.warrantyPeriod}`;
  this.httpService.callGetService(url).subscribe((result: any) => {
    if (result && result.data) {
      this.getProductsData = result.data;
    }
  });
}

  onSelectSorting(data: any) {
    this.sortBy = data;

    this.getfilterDataByCategory();
  }

  onChangeMinPrice(price: number) {
    this.minPrice = price;
  }

  onChangeMaxPrice(price: number) {
    this.maxPrice = price;
  }
    formatLabel(value: number): string {
    return value >= 50000 ? '₹50000+' : `₹${value}`;
  }

  onSelectGender() {
    const selectedData = this.getGenderFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.gender)
    this.gender = getData.toString();
  }

  onSelectStrapMaterial() {
    const selectedData = this.getStrapMaterialFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.strapMaterial)
    this.strapMaterial = getData.toString();
  }

  onSelectGlassMaterial() {
    const selectedData = this.getGlassMaterialFilteList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.glassMaterial)
    this.glassMaterial = getData.toString();
  }

  onSelectBrand() {
    const selectedData = this.getBrandFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.brandName)
    this.brand = getData.toString();
  }

  onSelectedStrapColor() {
    const selectedData = this.getStrapColorFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.strapColor)
    this.strapColor = getData.toString();
  }

  onSelectedDialColor() {
    const selectedData = this.getDialColorFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.dialColor)
    this.dialColor = getData.toString();
  }

  onSelectedFunction() {
    const selectedData = this.getFunctionFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.productFunction)
    this.functions = getData.toString();
  }

  onSelectedCollection() {
    const selectedData = this.getCollectionFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.productCollectionName)
    this.colection = getData.toString();
  }

  onSelectedDialShape() {
    const selectedData = this.getDialShapeFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.caseShape)
    this.dialShape = getData.toString();
  }

  onSelectedWarrantyPeriod() {
    const selectedData = this.getWarrantyPeriodFilterList.filter((item: any) => item.selected);
    const getData = selectedData.map((ele: any) => ele.productWarrantyPeriod)
    this.warrantyPeriod = getData.toString();
  }

  onClickViewProductDetails(id: any) {
    this.route.navigate(['home/product-detail'], { queryParams: { id: id } })
  }

  onClickAddWishlist(id: any, imageUrl: any, imageName: any, brandName: any, productName: any, productPrice: any) {
    if(this.loggedInUserId){
    const payload = {
      "userId": this.loggedInUserId,
      "productId": id,
      "imageUrl": imageUrl,
      "imageName": imageName,
      "productBrandName": brandName,
      "productName": productName,
      "productPrice": productPrice
    }
    this.httpService.callPostService(this.config.addWishlistProduct, payload).subscribe((result) => { 
      this.getfilterDataByCategory();
    })
    }else{
      this.route.navigate(['/login'])
    }

  }

  clearAllFilter() {
    this.sortBy = null;
    this.minPrice = null;
    this.maxPrice = null;
    this.gender = null;
    this.strapMaterial = null;
    this.glassMaterial = null;
    this.brand = null;
    this.strapColor = null;
    this.dialColor = null;
    this.functions = null;
    this.colection = null;
    this.dialShape = null;
    this.warrantyPeriod = null;

    this.filterData();
  }

  removeProductFromWishlist(id:any){
    this.httpService.callDeleteService(this.config.deleteWishlistProductById + '?userId=' + this.loggedInUserId + '&productId=' + id)
    .subscribe((result)=>{
      if(result){
        this.getfilterDataByCategory();
      }
    })
  }
}



import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Config } from 'src/app/app-constant';
import { HttpService } from 'src/app/services/http/http.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss'],
})
export class AddProductComponent implements OnInit {
  addProductForm: FormGroup = new FormGroup({});
  formSubmitted: boolean = false;
  showBrowseBtn: any = false;
  fileName: any = null;
  allUploadedImages: any = [];
  formData: any = new FormData();
  productId: any;
  isShowUpdateBtn: boolean = false;
  uploadImageErr: boolean = false;

  constructor(private httpService: HttpService, private config: Config, private fb: FormBuilder,
    private route: Router, private activatedRoute: ActivatedRoute
  ) {
    this.addProductForm = fb.group({
      productName: ['', Validators.required],
      productPrice: ['', Validators.required],
      brandName: ['', Validators.required],
      glassMaterial: ['', Validators.required],
      strapMaterial: ['', Validators.required],
      dialColor: ['', Validators.required],
      strapColor: ['', Validators.required],
      category: ['', Validators.required],
      gender: ['', Validators.required],
      productFunction: ['', Validators.required],
      collection: ['', Validators.required],
      caseShape: ['', Validators.required],
      caseMaterial: ['', Validators.required],
      caseLength: ['', Validators.required],
      caseWidth: ['', Validators.required],
      caseThikeness: ['', Validators.required],
      productWarrantyPeriod: ['', Validators.required],
      productDescription: [''],
      productWarrantyDetails: ['', Validators.required],
    })
  }

  ngOnInit() {
    this.activatedRoute.queryParamMap.subscribe((params: any) => {
      this.productId = params.get('id')
    })

    if (this.productId) {
      this.getProductById();
    }

  }

  goToHomePage() {
    this.route.navigate(['/seller/dashboard']);
  }

  triggerFileInput() {
    const fileInput: any = document.getElementById('fileInput') as HTMLInputElement;
    fileInput.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/svg'];
      if (!allowedTypes.includes(file.type)) {
        alert('Only image files (JPG, JPEG, PNG, SVG) are allowed');
        return;
      }else{
      this.showBrowseBtn = true;
      }

      const maxSizeInMB = 10;
      if (file.size > maxSizeInMB * 1024 * 1024) {
        alert('File size should be less than 10MB');
        return;
      }

      const formData = new FormData();
      formData.append('imageName', file);
      this.httpService.submitFormService(this.config.uploadImage, formData).subscribe((result: any) => {
        this.allUploadedImages.push(result.data);
        this.uploadImageErr = false;
      })
    }
  }

  closeIcon() {
    this.showBrowseBtn = false;
    this.fileName = null;
    // this.fileUrl = null;
  }

  addProduct() {
    this.formSubmitted = true;
    this.uploadImageErr = true;
    if (this.addProductForm.valid && this.allUploadedImages.length !== 0) {
      this.formSubmitted = false;
      this.uploadImageErr = false;
      const payload = {
        'productImages': this.allUploadedImages,
        'imageName': this.fileName,
        'productName': this.addProductForm.value.productName,
        'productPrice': this.addProductForm.value.productPrice,
        'brandName': this.addProductForm.value.brandName,
        'glassMaterial': this.addProductForm.value.glassMaterial,
        'strapMaterial': this.addProductForm.value.strapMaterial,
        'dialColor': this.addProductForm.value.dialColor,
        'strapColor': this.addProductForm.value.strapColor,
        'category': this.addProductForm.value.category,
        'gender': this.addProductForm.value.gender,
        'productFunction': this.addProductForm.value.productFunction,
        'productCollectionName': this.addProductForm.value.collection,
        'caseShape': this.addProductForm.value.caseShape,
        'caseMaterial': this.addProductForm.value.caseMaterial,
        'caseLength': this.addProductForm.value.caseLength,
        'caseWidth': this.addProductForm.value.caseWidth,
        'caseThikeness': this.addProductForm.value.caseThikeness,
        'productWarrantyPeriod': this.addProductForm.value.productWarrantyPeriod,
        'productDescription': this.addProductForm.value.productDescription,
        'productWarrantyDetails': this.addProductForm.value.productWarrantyDetails
      }
      this.httpService.callPostService(this.config.addProduct, payload).subscribe((result: any) => {
        if (result || result.data) {
          this.showBrowseBtn = false;
          this.fileName = null;
          this.addProductForm.reset();
          this.route.navigate(['/seller/dashboard']);
        }
      })
    }
  }

  getProductById() {
    this.httpService.callGetService(this.config.getProductById + this.productId).subscribe((result: any) => {
      this.addProductForm.get('productName')?.setValue(result.data?.productName);
      this.addProductForm.get('productPrice')?.setValue(result.data?.productPrice);
      this.addProductForm.get('brandName')?.setValue(result.data?.brandName);
      this.addProductForm.get('glassMaterial')?.setValue(result.data?.glassMaterial);
      this.addProductForm.get('strapMaterial')?.setValue(result.data?.strapMaterial);
      this.addProductForm.get('dialColor')?.setValue(result.data?.dialColor);
      this.addProductForm.get('strapColor')?.setValue(result.data?.strapColor);
      this.addProductForm.get('productFunction')?.setValue(result.data?.productFunction);
      this.addProductForm.get('collection')?.setValue(result.data?.productCollectionName);
      this.addProductForm.get('category')?.setValue(result.data?.category);
      this.addProductForm.get('gender')?.setValue(result.data?.gender);
      this.addProductForm.get('caseShape')?.setValue(result.data?.caseShape);
      this.addProductForm.get('caseMaterial')?.setValue(result.data?.caseMaterial);
      this.addProductForm.get('caseLength')?.setValue(result.data?.caseLength);
      this.addProductForm.get('caseWidth')?.setValue(result.data?.caseWidth);
      this.addProductForm.get('caseThikeness')?.setValue(result.data?.caseThikeness);
      this.addProductForm.get('productWarrantyPeriod')?.setValue(result.data?.productWarrantyPeriod);
      this.addProductForm.get('productDescription')?.setValue(result.data?.productDescription);
      this.addProductForm.get('productWarrantyDetails')?.setValue(result.data?.productWarrantyDetails);
      this.allUploadedImages = result.data?.productImages
      this.showBrowseBtn = true;
      this.isShowUpdateBtn = true;
    })
  }

  updateProduct() {
    console.warn('upload images', this.allUploadedImages);
    
    const payload = {
      'productImages': this.allUploadedImages,
        'imageName': this.fileName,
        'productName': this.addProductForm.value.productName,
        'productPrice': this.addProductForm.value.productPrice,
        'brandName': this.addProductForm.value.brandName,
        'glassMaterial': this.addProductForm.value.glassMaterial,
        'strapMaterial': this.addProductForm.value.strapMaterial,
        'dialColor': this.addProductForm.value.dialColor,
        'strapColor': this.addProductForm.value.strapColor,
        'category': this.addProductForm.value.category,
        'gender': this.addProductForm.value.gender,
        'productFunction': this.addProductForm.value.productFunction,
        'productCollectionName': this.addProductForm.value.collection,
        'caseShape': this.addProductForm.value.caseShape,
        'caseMaterial': this.addProductForm.value.caseMaterial,
        'caseLength': this.addProductForm.value.caseLength,
        'caseWidth': this.addProductForm.value.caseWidth,
        'caseThikeness': this.addProductForm.value.caseThikeness,
        'productWarrantyPeriod': this.addProductForm.value.productWarrantyPeriod,
        'productDescription': this.addProductForm.value.productDescription,
        'productWarrantyDetails': this.addProductForm.value.productWarrantyDetails
    }
    this.httpService.callPutService(this.config.updateProduct + this.productId, payload).subscribe((result) => {
      this.showBrowseBtn = false;
      this.fileName = null;
      this.addProductForm.reset();
      this.route.navigate(['/seller/dashboard']);
    })
  }

removeImage(id: number) {
  this.allUploadedImages.splice(id, 1);
  if(this.allUploadedImages.length === 0){
    this.uploadImageErr = true;
  }else{
    this.uploadImageErr = false;
  }
}

}

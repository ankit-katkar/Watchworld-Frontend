import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class Config {
    baseUrl = 'http://localhost:3000/api/v1/';
    
    //  auth API
    public sendOTP: string = this.baseUrl + "auth/send-otp";
    public login: string = this.baseUrl + "auth/verify-otp";
    public registerUser: string = this.baseUrl + "auth/register";

    // seller controller 
    public uploadImage: string = this.baseUrl + "products/upload";
    public addProduct: string = this.baseUrl + "products/add-prodcut";
    public getProduct: string = this.baseUrl + "products/get-product";
    public getProductById: string = this.baseUrl + "products/get-product-by-id/";
    public updateProduct: string = this.baseUrl + "products/update-product/";
    public deleteProduct: string = this.baseUrl + "products/delete-product/";

    // user controller
    public getDataForFilters: string = this.baseUrl + "user/get-data-for-filter";
    public getProductDataByCategory: string = this.baseUrl + "user/get-product-by-category";

    // cart controller 
    public addProductToCart: string = this.baseUrl + "user/add-to-cart";
    public getProductFromCart: string = this.baseUrl + "user/get-to-cart";
    public deleteCartProductById: string = this.baseUrl + "user/delete-cart-item-by-id";
    public updateCartProductById: string = this.baseUrl + "user/update-cart-product";

    // favorit controller 
    public addWishlistProduct: string = this.baseUrl + "wishlistProducts/addWishlistProduct";
    public getWishlistProduct: string = this.baseUrl + "wishlistProducts/getWishlistProduct";
    public deleteWishlistProductById: string = this.baseUrl + "wishlistProducts/deleteWishlistProduct";


    
}
import { EventEmitter, Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  CartData = new EventEmitter<any>();
  getProductIdForCehckout = new Subject<any[]>();

  constructor() { 
    console.warn('getProductIdForCehckout', this.getProductIdForCehckout);
    
  }

  localAddToCart(data: any) {
    const loggedInUserId = localStorage.getItem('loggedInUserId');
    if (loggedInUserId) {
      this.CartData.emit(data)
    } else {
      let cartData: any = [];
      const localCartData = localStorage.getItem('localWatchWordCartData')
      if (localCartData) {
        cartData = JSON.parse(localCartData);
        cartData.push(data)
        localStorage.setItem('localWatchWordCartData', JSON.stringify(cartData))
      } else {
        cartData.push(data)
        localStorage.setItem('localWatchWordCartData', JSON.stringify(cartData))
      }
      this.CartData.emit(cartData)
    }

  }

  localRemoveToCart(productId: any) {
    const localCartData = localStorage.getItem('localWatchWordCartData');
    if (localCartData) {
      let items = JSON.parse(localCartData)
      items = items.filter((ele: any) => productId !== ele._id);
      localStorage.setItem('localWatchWordCartData', JSON.stringify(items))
      this.CartData.emit(items)
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  userName: any;
  checkIsSeller: any;

  constructor(private route: Router) { }

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.getLocalData();
  }

  getLocalData() {
    setTimeout(() => {
      this.userName = localStorage.getItem('firstName')
      this.checkIsSeller = localStorage.getItem('isSeller');
    }, 500);
  }

  onClickGoToProductCategoryPage(route: string) {
    this.route.navigate(['home/product-category', route]);;
  }


}

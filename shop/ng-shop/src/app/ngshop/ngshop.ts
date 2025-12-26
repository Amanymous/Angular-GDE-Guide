import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { ProductList } from './pages/product-list/product-list';

@Component({
  selector: 'app-ngshop',
  imports: [Home, ProductList],
  templateUrl: './ngshop.html',
  styleUrl: './ngshop.scss',
})
export class Ngshop {}

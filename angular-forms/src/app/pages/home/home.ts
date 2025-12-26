import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm } from '@angular/forms';
// import { Example1 } from '../../template-driven-forms/example1/example1';
// import { Example2 } from '../../template-driven-forms/example2/example2';
import { Example1 } from '../../reactive-forms/example1/example1';
import { Example2 } from '../../reactive-forms/example2/example2';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    // Example1,
    Example2,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}

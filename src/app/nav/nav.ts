import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [ReactiveFormsModule , RouterLink],
  templateUrl: './nav.html',
  styleUrls:[ './nav.css']
})
export class NavComponent {

}

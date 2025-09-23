// src/app/table/table.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { BackendService } from '../shared/backend';
import { Shop } from '../shared/shop';
import { Header } from '../header/header';

@Component({
  selector: 'app-table',
  standalone: true,
  templateUrl: './table.html',
  styleUrls: ['./table.css'],                       
  imports: [CommonModule, RouterLink, ReactiveFormsModule, Header],
})
export class Table implements OnInit {
  private bs = inject(BackendService);
  private router = inject(Router);

  // ✅ اسم موحّد للمصفوفة
  shops: Shop[] = [];
  shop! : Shop[];
  deleted = false;

  newShop: Shop = { _id: '', Art: '', Preis: 0, Marke: '' };

  ngOnInit(): void {
    this.readAll();
  }

  readAll(): void {
    this.bs.getAll().subscribe({
      next: (res) => {
        this.shops = res;
        console.log(this.shops);
      },
      error: (err) => console.error(err),
      complete: () => console.log('getAll() completed'),
    });
  }

  create(): void {
    this.bs.create(this.newShop).subscribe({
      next: () => {
        this.newShop = { _id: '', Art: '', Preis: 0, Marke: '' };
        this.reload(false);
      },
      error: (err) => console.error(err),
      complete: () => console.log('create() completed'),
    });
  }

  delete(id: string): void {
    this.bs.delete(id).subscribe({
      next: () => this.reload(true),                // ✅ لا تعتمد على response.status
      error: (err) => { console.error(err); this.reload(false); },
      complete: () => console.log('delete() completed'),
    });
  }

  reload(deleted: boolean): void {
    this.deleted = deleted;
    this.readAll();
    this.router.navigateByUrl('/');                 // عدّلي المسار إذا لزم
  }
}
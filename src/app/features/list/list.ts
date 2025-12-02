import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Product } from '../../shared/interfaces/product.interface'; // Interface
import { ProductService } from '../../shared/services/products'; // Service
import { Card } from './components/card/card';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from "@angular/router";
import { MatAnchor, MatButton, MatButtonModule } from "@angular/material/button";
import { MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogModule, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { filter } from 'rxjs';
import { ConfirmationDialog, ConfirmationDialogComponent } from '../../shared/services/confirmation-dialog';

@Component({
  selector: 'app-list',
  imports: [Card, CommonModule, RouterLink, MatAnchor, MatButtonModule],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List {
  products: Product[] = [];

  productService = inject(ProductService);
  router = inject(Router);
  confirmationDialogService = inject(ConfirmationDialog)

  ngOnInit() {
    this.productService.getAll().subscribe((products) => {
      this.products = products;
    });
  }

  onEdit(product: Product) {
    this.router.navigate(['edit-product', product.id])
  }

  onDelete(product: Product) {
    this.confirmationDialogService.openDialog()
      .pipe(filter((answer) => answer === true))
      .subscribe(() => {
        this.productService.delete(product.id).subscribe(() => {
          this.productService.getAll().subscribe((products) => {
            this.products = products;
          })
        })
      })
  }
}
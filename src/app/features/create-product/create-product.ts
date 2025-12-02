import { Component, inject } from '@angular/core';
import { ProductService } from '../../shared/services/products';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Form } from '../../shared/components/form/form';
import { Product } from '../../shared/interfaces/product.interface';

@Component({
  selector: 'app-create-product',
  imports: [Form],
  templateUrl: './create-product.html',
  styleUrl: './create-product.scss',
})
export class CreateProduct {
  //inject 7 min
  productsService = inject(ProductService);
  matSnackBar = inject(MatSnackBar);
  router = inject(Router);

  onSubmit(produto: Product) {

    this.productsService.post(produto)
      .subscribe(() => {
        this.matSnackBar.open('Produto criado com sucesso!', 'Ok');
      })
    this.router.navigateByUrl('/').catch(console.log)
  }
}

import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../shared/services/products';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../shared/interfaces/product.interface';
import { Form } from '../../shared/components/form/form';

@Component({
  selector: 'app-edit',
  imports: [Form],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {

  productsService = inject(ProductService);
  matSnackBar = inject(MatSnackBar);
  router = inject(Router)

  product: Product = inject(ActivatedRoute).snapshot.data['product'];

  form = new FormGroup({ //classe q gera uma instancia de um forms
    title: new FormControl<string>(this.product.title, {
      nonNullable: true,
      validators: Validators.required
    }),
  })

  onSubmit(product: Product) {
    debugger
    this.productsService.put(this.product.id, product).subscribe(() => {
      this.matSnackBar.open('Produto editado com sucesso!', 'Ok');
    })
    this.router.navigateByUrl('/').catch(console.log)
  }

}

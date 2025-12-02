import { Component, EventEmitter, input, Output } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormField, MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { Product } from '../../interfaces/product.interface';
import { MatAnchor, MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-form',
  imports: [MatFormField, MatLabel, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatAnchor, MatButtonModule],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form {

  product = input<Product | null>(null); //para this.product lê o valor atual

  form!: FormGroup; //declara o form group mas indica que só será atribuida mais tarde (na inicializacao)

  @Output() done = new EventEmitter<Product>(); //emite um produto ao submeter

  ngOnInit(): void { //qnd inicializa o componente
    this.form = new FormGroup({ //classe q gera uma instancia de um forms
      title: new FormControl<string>(this.product()?.title ?? '', {
        nonNullable: true,
        validators: Validators.required
      }),
    })
  }

  onSubmit() {
    const product = this.form.value as Product;
    this.done.emit(product) //emite o objeto para o pai
  }

}

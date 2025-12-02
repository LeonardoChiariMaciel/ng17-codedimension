import { ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { List } from './features/list/list'
import { ProductService } from './shared/services/products';
import { inject } from '@angular/core';

export const routes: Routes = [
    { path: '', component: List },
    {
        path: 'create-product',
        loadComponent: () =>
            import('./features/create-product/create-product').then(
                (m) => m.CreateProduct
            ),
    },
    {
        path: 'edit-product/:id',
        resolve: { //isso serve para capturar as informações do produto antes do componente de edição abrir
            product: (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
                const productsService = inject(ProductService) //comunicação angular->fonte
                return productsService.get(route.paramMap.get('id') as string)
            },
        },
        loadComponent: () =>
            import('./features/edit/edit').then((m) => m.Edit), //m de módulo
    },
];

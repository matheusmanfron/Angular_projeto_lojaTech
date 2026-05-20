import { Routes } from '@angular/router';
import { Vitrine } from '../app//pages/vitrine/vitrine';
import { Carrinho } from '../app//pages/carrinho/carrinho';
import { ProdutoDetalhe } from '../app//pages/produto-detalhe/produto-detalhe';
import { NaoEncontrada } from '../app//pages/nao-encontrada/nao-encontrada';

export const routes: Routes = [
    {path: '', redirectTo: 'vitrine', pathMatch: 'full'},

    { path: 'vitrine', component: Vitrine},
    { path: 'carrinho', component: Carrinho},

    { path: 'produto/:id', component: ProdutoDetalhe},

    { path: '**', component: NaoEncontrada }
];

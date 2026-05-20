import { Component, Inject, Input, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css',
})
export class ProdutoDetalhe {
    @Input() id!: string;
    private router = Inject(Router)

    adicionarAoCarrinho(){
      alert(`Produto ${this.id} adicionado`);
      this.router.navigate(['/carrinho']);

    }

    voltar(){
      this.router.navigate(['/vitrine'])
    }
}

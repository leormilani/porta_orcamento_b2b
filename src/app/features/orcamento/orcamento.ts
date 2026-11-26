import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrcamentoService } from '../../core/services/orcamento.service';

@Component({
  selector: 'app-orcamento',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './orcamento.html',
  styleUrl: './orcamento.css',
})
export class Orcamento {
  private readonly fb = inject(FormBuilder);
  protected readonly orcamentoService = inject(OrcamentoService);

  readonly enviadoComSucesso = signal(false);
  readonly protocoloGerado = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    empresa: ['', [Validators.required, Validators.minLength(2)]],
    cnpj: ['', [Validators.required, Validators.minLength(14)]],
    responsavel: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    telefone: ['', [Validators.required, Validators.minLength(8)]],
    prazoDesejado: [''],
    observacoesGerais: [''],
  });

  enviarSolicitacao(): void {
    if (this.orcamentoService.itens().length === 0) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const numeroProtocolo = `ORC-${Math.floor(100000 + Math.random() * 900000)}`;
    this.protocoloGerado.set(numeroProtocolo);
    this.enviadoComSucesso.set(true);
    this.orcamentoService.limparOrcamento();
    this.form.reset();
  }

  novoOrcamento(): void {
    this.enviadoComSucesso.set(false);
    this.protocoloGerado.set(null);
  }
}

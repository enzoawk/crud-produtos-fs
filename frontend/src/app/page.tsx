'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Column } from 'primereact/column';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { Toast } from 'primereact/toast';

import {
  atualizarProduto,
  criarProduto,
  excluirProduto,
  listarProdutos,
  Produto,
} from './services/produtos';

const produtoSchema = z.object({
  nome: z.string().min(1, 'O nome é obrigatório.'),
  preco: z
    .number({ message: 'O preço é obrigatório.' })
    .positive('O preço deve ser maior que zero.'),
  quantidade: z
    .number({ message: 'A quantidade é obrigatória.' })
    .int('A quantidade deve ser um número inteiro.')
    .min(0, 'A quantidade deve ser maior ou igual a zero.'),
});

type ProdutoFormData = z.infer<typeof produtoSchema>;

export default function Home() {
  const toast = useRef<Toast>(null);
  const queryClient = useQueryClient();

  const [modalAberto, setModalAberto] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(
    null,
  );

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProdutoFormData>({
    resolver: zodResolver(produtoSchema),
    defaultValues: {
      nome: '',
      preco: 0,
      quantidade: 0,
    },
  });

  const {
    data: produtos = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['produtos'],
    queryFn: listarProdutos,
  });

  const criarProdutoMutation = useMutation({
    mutationFn: criarProduto,
    onSuccess: () => {
      // Depois de criar, a listagem é buscada novamente para atualizar a tabela.
      queryClient.invalidateQueries({ queryKey: ['produtos'] });

      reset({
        nome: '',
        preco: 0,
        quantidade: 0,
      });

      setModalAberto(false);

      toast.current?.show({
        severity: 'success',
        summary: 'Produto cadastrado',
        detail: 'O produto foi criado com sucesso.',
        life: 3000,
      });
    },
    onError: () => {
      toast.current?.show({
        severity: 'error',
        summary: 'Erro ao cadastrar',
        detail: 'Não foi possível criar o produto.',
        life: 3000,
      });
    },
  });

  const atualizarProdutoMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProdutoFormData }) =>
      atualizarProduto(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['produtos'] });

      reset({
        nome: '',
        preco: 0,
        quantidade: 0,
      });

      setProdutoSelecionado(null);
      setModalAberto(false);

      toast.current?.show({
        severity: 'success',
        summary: 'Produto atualizado',
        detail: 'As informações foram salvas com sucesso.',
        life: 3000,
      });
    },
    onError: () => {
      toast.current?.show({
        severity: 'error',
        summary: 'Erro ao atualizar',
        detail: 'Não foi possível editar o produto.',
        life: 3000,
      });
    },
  });

  const excluirProdutoMutation = useMutation({
    mutationFn: excluirProduto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['produtos'] });

      toast.current?.show({
        severity: 'success',
        summary: 'Produto excluído',
        detail: 'O produto foi removido com sucesso.',
        life: 3000,
      });
    },
    onError: () => {
      toast.current?.show({
        severity: 'error',
        summary: 'Erro ao excluir',
        detail: 'Não foi possível excluir o produto.',
        life: 3000,
      });
    },
  });

  const salvando =
    criarProdutoMutation.isPending || atualizarProdutoMutation.isPending;

  function abrirModalNovoProduto() {
    setProdutoSelecionado(null);

    reset({
      nome: '',
      preco: 0,
      quantidade: 0,
    });

    setModalAberto(true);
  }

  function abrirModalEdicao(produto: Produto) {
    setProdutoSelecionado(produto);

    reset({
      nome: produto.nome,
      preco: Number(produto.preco),
      quantidade: produto.quantidade,
    });

    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
    setProdutoSelecionado(null);
  }

  function salvarProduto(data: ProdutoFormData) {
    if (produtoSelecionado) {
      atualizarProdutoMutation.mutate({
        id: produtoSelecionado.id,
        data,
      });

      return;
    }

    criarProdutoMutation.mutate(data);
  }

  function confirmarExclusao(produto: Produto) {
    confirmDialog({
      message: `Deseja realmente excluir o produto "${produto.nome}"?`,
      header: 'Confirmar exclusão',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptClassName: 'p-button-danger',
      accept: () => excluirProdutoMutation.mutate(produto.id),
    });
  }

  function formatarPreco(produto: Produto) {
    const preco = Number(produto.preco);

    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(preco);
  }

  function acoesTemplate(produto: Produto) {
    return (
      <div className="table-actions">
        <Button
          icon="pi pi-pencil"
          label="Editar"
          severity="info"
          size="small"
          outlined
          onClick={() => abrirModalEdicao(produto)}
        />

        <Button
          icon="pi pi-trash"
          label="Excluir"
          severity="danger"
          size="small"
          outlined
          loading={excluirProdutoMutation.isPending}
          onClick={() => confirmarExclusao(produto)}
        />
      </div>
    );
  }

  return (
    <main className="page-container">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="page-header">
        <div>
          <h1 className="page-title">Produtos</h1>
          <p className="page-subtitle">
            Cadastro, edição, listagem e exclusão de produtos.
          </p>
        </div>

        <Button
          icon="pi pi-plus"
          label="Novo Produto"
          onClick={abrirModalNovoProduto}
        />
      </div>

      <Card>
        {isError && (
          <div style={{ marginBottom: '1rem' }}>
            <p className="error-message">
              Não foi possível carregar os produtos.
            </p>

            <small>
              {error instanceof Error
                ? error.message
                : 'Erro desconhecido ao buscar produtos.'}
            </small>

            <div style={{ marginTop: '1rem' }}>
              <Button
                label="Tentar novamente"
                icon="pi pi-refresh"
                onClick={() => refetch()}
                outlined
              />
            </div>
          </div>
        )}

        <DataTable
          value={produtos}
          loading={isLoading}
          emptyMessage="Nenhum produto cadastrado."
          stripedRows
          paginator
          rows={5}
          rowsPerPageOptions={[5, 10, 20]}
          responsiveLayout="scroll"
        >
          <Column field="id" header="ID" style={{ width: '80px' }} />
          <Column field="nome" header="Nome" />
          <Column body={formatarPreco} header="Preço" />
          <Column field="quantidade" header="Quantidade" />
          <Column body={acoesTemplate} header="Ações" />
        </DataTable>
      </Card>

      <Dialog
        header={produtoSelecionado ? 'Editar Produto' : 'Novo Produto'}
        visible={modalAberto}
        style={{ width: 'min(520px, 95vw)' }}
        onHide={fecharModal}
        modal
      >
        <form className="form-grid" onSubmit={handleSubmit(salvarProduto)}>
          <div className="form-field">
            <label htmlFor="nome">Nome</label>

            <Controller
              name="nome"
              control={control}
              render={({ field }) => (
                <InputText
                  id="nome"
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Ex: Mouse Gamer"
                  invalid={!!errors.nome}
                />
              )}
            />

            {errors.nome && (
              <small className="error-message">{errors.nome.message}</small>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="preco">Preço</label>

            <Controller
              name="preco"
              control={control}
              render={({ field }) => (
                <InputNumber
                  id="preco"
                  value={field.value}
                  onValueChange={(event) => field.onChange(event.value ?? 0)}
                  mode="currency"
                  currency="BRL"
                  locale="pt-BR"
                  minFractionDigits={2}
                  maxFractionDigits={2}
                  invalid={!!errors.preco}
                />
              )}
            />

            {errors.preco && (
              <small className="error-message">{errors.preco.message}</small>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="quantidade">Quantidade</label>

            <Controller
              name="quantidade"
              control={control}
              render={({ field }) => (
                <InputNumber
                  id="quantidade"
                  value={field.value}
                  onValueChange={(event) => field.onChange(event.value ?? 0)}
                  min={0}
                  useGrouping={false}
                  invalid={!!errors.quantidade}
                />
              )}
            />

            {errors.quantidade && (
              <small className="error-message">
                {errors.quantidade.message}
              </small>
            )}
          </div>

          <div className="form-actions">
            <Button
              type="button"
              label="Cancelar"
              severity="secondary"
              outlined
              onClick={fecharModal}
              disabled={salvando}
            />

            <Button
              type="submit"
              label="Salvar"
              icon="pi pi-check"
              loading={salvando}
            />
          </div>
        </form>
      </Dialog>
    </main>
  );
}
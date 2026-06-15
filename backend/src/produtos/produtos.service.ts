import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';

@Injectable()
export class ProdutosService {
  constructor(private readonly prisma: PrismaService) {}
  // Isso injeta o Prisma dentro do serviço

  async create(createProdutoDto: CreateProdutoDto) {
    const produto = await this.prisma.produto.create({
      data: {
        nome: createProdutoDto.nome,
        preco: new Prisma.Decimal(createProdutoDto.preco),
        quantidade: createProdutoDto.quantidade,
      },
    });

    return produto;
  }

  async findAll() {
    return this.prisma.produto.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const produto = await this.prisma.produto.findUnique({
      where: { id },
    });

    if (!produto) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado.`);
    }

    return produto;
  }

  async update(id: number, updateProdutoDto: UpdateProdutoDto) {
    await this.findOne(id);

    const data: Prisma.ProdutoUpdateInput = {};

    if (updateProdutoDto.nome !== undefined) {
      data.nome = updateProdutoDto.nome;
    }

    if (updateProdutoDto.preco !== undefined) {
      data.preco = new Prisma.Decimal(updateProdutoDto.preco);
    }

    if (updateProdutoDto.quantidade !== undefined) {
      data.quantidade = updateProdutoDto.quantidade;
    }

    return this.prisma.produto.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.produto.delete({
      where: { id },
    });

    return {
      message: `Produto com ID ${id} excluído com sucesso.`,
    };
  }
}

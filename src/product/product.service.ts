import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductService {

    constructor(private prisma: PrismaService) { }

    async create(data: any) {
        return this.prisma.product.create({ data })
    }
   
  async get(){
    return this.prisma.product.findMany();
  }
 
async update(id: number, data: any) {
  return this.prisma.product.update({
    where: { id },
    data: data
  });
}

async delete(id:number){
  return this.prisma.product.delete({
    where:{id}
  })
}
}

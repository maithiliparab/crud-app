import { Controller, Post, Body, UseGuards, Get, Param, Put, Delete } from '@nestjs/common';
import { ProductService } from './product.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('product')
export class ProductController {
    constructor(private service: ProductService) { }

    @Post()
    async createProduct(@Body() data: any) {
        return this.service.create(data);
    }

    @Get()
    async getProduct() {
        return this.service.get();
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() data: any) {
        return this.service.update(Number(id), data);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.service.delete(Number(id));
    }
}

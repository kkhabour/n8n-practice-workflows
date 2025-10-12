import { Controller, Get, Param, Query } from "@nestjs/common";
import { ProductsService } from "./products.service";

@Controller("products")
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  // ❌ Issue 1: No pagination (could return huge dataset)
  @Get()
  async findAll() {
    return this.productsService.findAll();
  }

  // ❌ Issue 2: No validation on ID parameter
  @Get(":id")
  async findOne(@Param("id") id: string) {
    // ❌ Issue 3: Blocking synchronous operation
    const product = this.productsService.findOneSync(id);
    return product;
  }

  // ❌ Issue 4: Missing input validation
  @Get("search")
  async search(@Query("q") query: string) {
    return this.productsService.search(query);
  }
}

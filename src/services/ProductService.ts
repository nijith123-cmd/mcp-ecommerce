import { ProductRepository } from "../repo/ProductRepository";


export class ProductService {
  #repo = new ProductRepository();

  async getnonEcoFeeContact(): Promise<string | null> {
    return this.#repo.getnonEcoFeeContact();
  }
}

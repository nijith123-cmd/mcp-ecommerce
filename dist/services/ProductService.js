import { ProductRepository } from "../repo/ProductRepository";
export class ProductService {
    #repo = new ProductRepository();
    async getnonEcoFeeContact() {
        return this.#repo.getnonEcoFeeContact();
    }
}

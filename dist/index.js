// Export main library components
export { ProductService } from "./services/ProductService.js";
console.log("Start method ");
async function runDemo() {
    //const svc = new ProductService();
    // Demo flow (no HTTP): add → list → read → update → delete
    // const created = await svc.addProduct({
    //   sku: 'DEMO-001',
    //   name: 'Demo Product',
    //   description: 'Just a demo product for tutorial',
    //   price: 9.99,
    //   quantity: 5,
    // });
    console.log('Started demo...');
    console.log('Created:');
    // const one = await svc.getProductById(created.id!);
    console.log('Read back:');
    // const updated = await svc.updateProduct({ id: created.id!, price: 12.49, quantity: 7 });
    console.log('Updated:');
    // const results = await svc.listProducts(10, 0);
    console.log('List:');
    // const ok = await svc.deleteProduct(created.id!);
    console.log('Deleted?');
}
// Run demo if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    runDemo().catch((err) => {
        console.error(err);
        process.exit(1);
    });
}

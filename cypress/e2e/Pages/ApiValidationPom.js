class ProductsAPI {

  getProducts() {
    return cy.request("GET", "https://dummyjson.com/products")
      .then((res) => {
        expect(res.status).to.eq(200);
        return res.body.products; 
      });
  }

  validateProductStructure(product) {
    expect(product).to.have.property("id");
    expect(product).to.have.property("title");
    expect(product).to.have.property("price");
    expect(product).to.have.property("rating");
  }

}

export default ProductsAPI;

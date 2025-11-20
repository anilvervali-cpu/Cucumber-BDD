class TablePage {
  elements = {
    
    price: () => cy.get('.table-display tr td:nth-child(3)'),
  };

  priceList() {
    return this.elements.price();
  }
}

export default TablePage;

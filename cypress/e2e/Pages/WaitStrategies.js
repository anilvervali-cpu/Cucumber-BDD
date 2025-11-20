class AmazonPage {
  
  elements = {
    searchBox: () => cy.get('#twotabsearchtextbox'),
    searchButton: () => cy.get('#nav-search-submit-button'),
    resultsGrid: () => cy.get('[data-component-type="s-search-result"]')
  };

  openHomePage() {
    cy.visit("https://www.amazon.in");
    cy.get('#nav-logo').should('be.visible');
  }

  searchForItem(item) {
    this.elements.searchBox().should('be.visible').type(item);
    this.elements.searchButton().click();
  }

  waitForDynamicResults() {
    
   cy.intercept('GET', '**/s**').as('searchPage');
cy.wait('@searchPage');



    this.elements.resultsGrid()
      .should('have.length.greaterThan', 5) 
      .first().should('be.visible');
  }
}

export default  AmazonPage

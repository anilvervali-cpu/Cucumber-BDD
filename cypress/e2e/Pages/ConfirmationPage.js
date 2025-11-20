class ConfirmationPage {
   purchaseButton = '[value="Purchase"]'

elements = 
{
    checkoutButton: ()=>cy.contains("Checkout"),
    countryInput: ()=>cy.get("#country",{timeout:10000}),
    suggestionLink: ()=>cy.get(".suggestions ul li a"),
    
}

  submitFormDetails() {
    this.elements.checkoutButton().click();
    this.elements.countryInput().type("India");
    cy.wait(4000)
    this.elements.suggestionLink().click();
    cy.get(this.purchaseButton).click();
  }

  getAlertMessage() {
    return cy.get(".alert.alert-success.alert-dismissible");
  }
}

export default ConfirmationPage;
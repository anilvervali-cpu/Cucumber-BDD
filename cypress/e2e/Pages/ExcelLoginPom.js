class ExcelLoginPom {
  elements = {
    username: () => cy.get('#username'),
    password: () => cy.get('#password'),
    signInBtn: () => cy.get('#signInBtn'),
    Message: () => cy.get('.alert-danger')
  }

  open() {
    cy.visit('/loginpagePractise/');
  }

  login(username, password) {
    this.elements.username().type(username);
    this.elements.password().type(password);
    this.elements.signInBtn().click();
  }
}

export default ExcelLoginPom;

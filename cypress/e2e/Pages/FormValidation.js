class FormValidation {
  elements = {
    usernameInput: () => cy.get('#username'),
    passwordInput: () => cy.get('#password'),
    signInButton:   () => cy.get("#signInBtn"),
    errorAlert:     () => cy.get(".alert.alert-danger.col-md-12"),         
    successLabel:   () => cy.get('.container h1')      
  };

  openLoginPage() {
    cy.visit('https://rahulshettyacademy.com/loginpagePractise/');
  }

  enterUsername(username) {
    this.elements.usernameInput().clear().type(username);
  }

  enterPassword(password) {
    this.elements.passwordInput().clear().type(password);
  }

  clickLoginButton() {
    this.elements.signInButton().click();
  }

  verifyErrorMessage(expectedMessage) {
    this.elements.errorAlert()
      .should('be.visible')
      .and('contain.text', expectedMessage);
  }

  verifySuccessMessage() {
    this.elements.successLabel()
      .should('be.visible')
      
  }
}

export default new FormValidation();

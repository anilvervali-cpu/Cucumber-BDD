class OrangeLoginPage {

  open() {
   cy.visit(Cypress.env("url"))

  }

  elements = {
    username: () => cy.get('input[name="username"]'),
    password: () => cy.get('input[name="password"]'),
    loginBtn: () => cy.get('button[type="submit"]'),
    dashboard: () => cy.get('h6.oxd-topbar-header-breadcrumb-module')
  };

  login(username, password) {
    this.elements.username().clear().type(username);
    this.elements.password().clear().type(password);
    this.elements.loginBtn().click();
  }
}

export default OrangeLoginPage;

class RSPage {

  openPracticePage() {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    cy.get("h1").should("be.visible");
  }

  scrollToCheckbox() {
    cy.get('#checkbox-example').scrollIntoView().should("be.visible");
  }

  scrollToDropdown() {
    cy.get('#dropdown-class-example').scrollIntoView().should("be.visible");
  }

}

export default RSPage

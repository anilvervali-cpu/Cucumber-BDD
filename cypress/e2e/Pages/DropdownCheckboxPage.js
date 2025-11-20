class DropdownCheckboxPage{

elements = {

dropdown: () => cy.get('#dropdown-class-example'),
checkbox: (value) => cy.get(`input[type='checkbox'][value='${value.toLowerCase()}']`),



};

 openPage() {
    cy.visit('/AutomationPractice/');
  }

    selectDropdown(option) {
    this.elements.dropdown().select(option);
  }

   checkOptions(...options) {
    options.forEach(option => {
      this.elements.checkbox(option).check().should('be.checked');
    });
  }

    uncheckOptions(...options) {
    options.forEach(option => {
      this.elements.checkbox(option).uncheck().should('not.be.checked');
    });
  }


}
 

export default DropdownCheckboxPage
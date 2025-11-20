import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Cypress.on("uncaught:exception", () => {
  return false;
});

Given("I open the multiple windows demo page", () => {
  cy.visit("https://vinothqaacademy.com/multiple-windows/");

  cy.window().then((win) => {
    win.eval(`setTimeout(() => {
      throw new Error(" AUT ERROR (this should be caught by handler)");
    }, 50);`);

  });
});




When("I remove target attribute from the new-window link and click it", () => {
  cy.get('a[target="_blank"]', { timeout: 10000 })                                            // pick the first matching link
    .should('exist')                                 
    .invoke('removeAttr', 'target')                  
        .click();                                        
}); 


Then("I should stay in the same browser tab and load the new page", () => {
  // Verify we have navigated (URL changed) and we are still in same tab
  cy.url().should('not.include', '/multiple-windows');
  cy.title().should('exist');
});

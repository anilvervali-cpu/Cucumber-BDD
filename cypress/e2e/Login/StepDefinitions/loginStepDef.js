const { Given, When,Then } = require("@badeball/cypress-cucumber-preprocessor");

Given('user is on the OrangeHRM login page',()=>{
    cy.visit("https://opensource-demo.orangehrmlive.com/");
})

When('user enters valid username and password',()=>{
    cy.get("input[name='username']").type('Admin');
    cy.get("input[name='password']").type('admin123');
})

Then('clicks on login button',()=>{
    cy.get("button[type='submit']").click();
})

Then('user should see the dashboard page',()=>
{
    cy.url().should("include", "/dashboard");

})
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../Pages/Homepage";
import ProductPage from "../../Pages/Productpage";
import CartPage from "../../Pages/CartPage";
import ConfirmationPage from "../../Pages/ConfirmationPage";


const homePage =new HomePage();
const productPage = new ProductPage
const cartPage = new CartPage

before(function(){
  
    cy.fixture("Homepage").then((data)=>{

   login = data;

    })



})

Given ('i am on login page',function(){

    

    cy.visit("https://rahulshettyacademy.com/loginpagePractise/");

});

When ('login the application',function(){

  cy.loginSession(login.username, login.password);

  cy.visit("https://rahulshettyacademy.com/angularpractice/shop");

  //homePage.login(login.username, login.password);
  //cy.wait(4000);
   productPage.pageValidation();
   productPage.verifyCardLimit();
});

When ('add items to cart',function(){


    productPage.selectProduct(login.productName);
    productPage.selectFirstProduct();
});

 Then ('Validate the total Price limit',function(){

 const cartpage = productPage.goToCart();
  cartpage.verifyCartTotal(200000);


 });

 Then ('sumbit and Verify Thank you',function(){

 const confirmationPage = new ConfirmationPage();
  confirmationPage.submitFormDetails();
  confirmationPage.getAlertMessage().should("contain", "Success");



 });

class EmailPage {
  openSignup() {
    cy.visit("http://localhost:4000");
  }

  clickSend() {
    cy.contains("Send Verification Email").click();
  }

  openVerificationFromMailhog() {
    cy.request("http://localhost:8025/api/v2/messages")
      .then((res) => {
        const link = res.body[0].Content.Body
          .match(/http:\/\/localhost:3000\/verify\.html/)[0];

        cy.visit(link);
      });
  }
}

export default new EmailPage();

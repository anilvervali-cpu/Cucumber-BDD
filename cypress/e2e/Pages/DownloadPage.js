class DownloadPage {

  openDownloadPage() {
    cy.visit("https://people.sc.fsu.edu/~jburkardt/data/csv/");
  }

  clickDownloadCSV() {
    cy.contains("addresses.csv").click();
  }

}

export default DownloadPage;

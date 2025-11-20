class DynamicTablePage {
  elements = {
    username: () => cy.get("#input-username"),
    password: () => cy.get("#input-password"),
    loginBtn: () => cy.get(".btn.btn-primary"),
    customerMenu: () => cy.get("#menu-customer>a"),
    customersSubmenu: () => cy.get("#menu-customer>ul>li:first-child"),
    tableRows: () => cy.get("table.table.table-bordered.table-hover > tbody > tr"),
    tableColumns: () => cy.get("table.table.table-bordered.table-hover > thead > tr > td"),
    paginationText: () => cy.get("div.col-sm-6.text-right"),
  };

   openCustomerPage() {
    cy.visit("https://demo3x.opencartreports.com/admin/");
    this.elements.username().type("demo");
    this.elements.password().type("demo");
    this.elements.loginBtn().click();
    this.elements.customerMenu().click();
    this.elements.customersSubmenu().click();
  }

   countRows() {
    return this.elements.tableRows().then(($rows) => $rows.length);
  }

   countColumns() {
    return this.elements.tableColumns().then(($cols) => $cols.length);
  }

  
  readAllTableData() {
    cy.log("Reading all table data..");
    this.elements.tableRows().each(($row, index) => {
      cy.wrap($row)
        .find("td")
        .each(($col) => {
          cy.log(`Row ${index + 1}: ${$col.text()}`);
        });
    });
  }



 getTotalPages() {
  this.elements.paginationText()
    .invoke("text")
    .then((text) => {
      const totalPages = text.substring(
        text.indexOf("(") + 1,
        text.indexOf("Pages") - 1
      );
      cy.log("Total Pages: " + totalPages);
      Cypress.env("totalPages", Number(totalPages));
    });
}



}

export default DynamicTablePage
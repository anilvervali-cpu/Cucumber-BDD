   class PaginationPage {
   elements = {
      tableRows: () => cy.get("#example tbody tr"),
      nextButton:() => cy.get('button[data-dt-idx="1"]'),
      previousButton: () => cy.get('button[data-dt-idx="0"]'),
      activePage: () => cy.get(".paginate_button.current"),

      };

     
      visit(){
   
         cy.visit("https://datatables.net/examples/basic_init/zero_configuration.html")

      }
      getRowData(){

   const data =[];
   this.elements.tableRows().each(($row)=>{

   const rowText = $row.text().trim();
   data.push(rowText);



   });

   return cy.wrap(data)

      }
   
      clickNextPage(){
   
         this.elements.nextButton().click();
      }

      clickPreviousPage(){

         this.elements.previousButton().click();

      }

      
  verifyRowsCount(expectedCount) {
    this.elements.tableRows().should("have.length", expectedCount);
  }

  verifyPageChanged(previousData) {
    this.getRowData().then((newData) => {
      expect(newData).not.to.deep.equal(previousData);
    });
  }
}

// module.exports = new PaginationPage;
export default PaginationPage
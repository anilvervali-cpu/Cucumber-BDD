class DatePickerPage {
  elements = {
    input: () => cy.get("#datePickerMonthYearInput"),
    monthDropdown: () => cy.get(".react-datepicker__month-select"),
    yearDropdown: () => cy.get(".react-datepicker__year-select"),
    day: (day) => cy.contains(".react-datepicker__day", new RegExp(`^${day}$`))
  };

  openDatePicker() {
    this.elements.input().click();
  }

  selectMonth(month) {
    this.elements.monthDropdown().select(month);
  }

  selectYear(year) {
    this.elements.yearDropdown().select(year);
  }

  selectDay(day) {
    this.elements.day(day).click();
  }

  getInput() {
    return this.elements.input();
  }
}

export default DatePickerPage;

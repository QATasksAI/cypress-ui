describe("Add Customer flow", () => {
  const additionalCustomerNumber = "000713";
  const merchantTestId =
    "merchant-search-result-lennard-&-söhne-gmbh-kottbusser-damm-berlin";

  before(() => {
    cy.login();
  });

  it("Navigates to the merchant search page", () => {
    cy.get('[data-testid="arrow-right-right"]').click();
    cy.url().should("include", "/customers-with-merchants/search");
  });

  it("Searches for and selects the merchant 'Lennard & Söhne GmbH'", () => {
    cy.get('[data-testid="merchant-search-form"]').type("lennard");
    cy.get(`[data-testid="${merchantTestId}"]`).should("be.visible");
    cy.get(`[data-testid="${merchantTestId}"]`).click();
  });

  it("Verifies navigation to the customer-merchant linking page", () => {
    cy.get('[data-testid="screen-header"]').should("be.visible");
    cy.url().should("include", "customers-with-merchants/");
  });

  it("Fills in an additional customer number", () => {
    cy.get("#newCustomerNumber-0").type(additionalCustomerNumber);
    cy.url().should("include", "customers-with-merchants/");
    cy.get("#newCustomerNumber-0").should(
      "have.value",
      additionalCustomerNumber,
    );
  });

  it("Clicks 'Add Merchant' to send form", () => {
    //TODO
    // Can't finish due to unable to remove selected merchant and repeat steps
  });
});

describe("Add Customer flow", () => {
  const additionalCustomerNumber = "000713";
  const merchantTestId =
    "merchant-search-result-lennard-&-söhne-gmbh-kottbusser-damm-berlin";

  before(() => {
    cy.login();
  });

  it("Should navigate to the merchant search page", () => {
    cy.get('[data-testid="arrow-right-right"]').click();
    cy.url().should("include", "/customers-with-merchants/search");
  });

  it("Should display the selected merchant details", () => {
    cy.get('[data-testid="merchant-search-form"]').type("lennard");
    cy.get(`[data-testid="${merchantTestId}"]`).should("be.visible");
    cy.get(`[data-testid="${merchantTestId}"]`).click();
  });

  it("Should navigate to the customer-merchant linking page", () => {
    cy.get('[data-testid="screen-header"]').should("be.visible");
    cy.url().should("include", "customers-with-merchants/");
  });

  it("Should fill in the additional customer number and click the Add button", () => {
    cy.get("#newCustomerNumber-0").type(additionalCustomerNumber);
    cy.url().should("include", "customers-with-merchants/");
    cy.get("#newCustomerNumber-0").should(
      "have.value",
      additionalCustomerNumber,
    );
    cy.get('[data-testid="confirm-new-customer-number"]').click();
  });

  it("Should submit the activation request from the confirmation popup", () => {
    cy.get('[data-testid="customer-number-send-request"]').should('be.visible');
    cy.get('[data-testid="customer-number-send-request"]').click();
  });

  it("Should confirm that the merchant was successfully added", () => {
    cy.get('[data-testid="alert-success"]').eq(0).should('be.visible');
    cy.get('[data-testid="alert-success"]').eq(1).should('be.visible');
    cy.get('[data-testid="circle-close-left"]').should('be.visible');
    cy.get('[data-testid="text-right"]').should('be.visible');
  });
});

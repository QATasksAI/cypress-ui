Cypress.Commands.add("login", () => {
  cy.visit("/login");
  cy.fixture("users").then(({ validUser }) => {
    cy.get("#login-form-email").type(validUser.email);
    cy.get("#login-form-password").type(validUser.password);
  });
  cy.get('[data-testid="login-button"]').click();
  cy.get(".icon--cross").eq(0).click();
});

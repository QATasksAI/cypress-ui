import { productsPage } from "../pages/productsPage";
import { productDetailPage } from "../pages/productDetailPage";
import { cartPage } from "../pages/cartPage";
import { orderConfirmationPage } from "../pages/orderConfirmationPage";

describe("Place an order flow", () => {
  const orderMessage =
    "Please deliver by tomorrow 🚚📦🙏 Thank you, you're the best! 😄✨";

  before(() => {
    cy.login();
    cy.visit("/"); // Workaround to avoid error page
  });

  it("Selects a product and adds it to the cart", () => {
    cy.intercept("POST", "**/items/directSku/**").as("addItem");

    cy.get(productsPage.categoriesButton).click();
    cy.url().should("include", "/products");

    cy.get(productsPage.firstProductCard).first().click();

    cy.get(productDetailPage.incrementButton).filter(":visible").click();
    cy.wait("@addItem").its("response.statusCode").should("eq", 200);

    cy.get(productDetailPage.amountInput).should("have.value", "1");
    cy.get(productDetailPage.cartCount)
      .filter(":visible")
      .should("have.text", "1");
  });

  it("Places an order and verifies it", () => {
    cy.intercept("POST", "**/orders").as("createOrder");

    cy.get(cartPage.cartIcon).filter(":visible").click();
    cy.url().should("include", "/cart-details");

    cy.get(cartPage.orderMessageInput).type(orderMessage);
    cy.contains(cartPage.placeOrderButton).click();

    cy.contains(orderConfirmationPage.orderHistoryLink).click();

    cy.wait("@createOrder").then(({ request }) => {
      const data = request.body.data;
      expect(data.attributes.comment).to.eq(orderMessage);
    });
  });
});

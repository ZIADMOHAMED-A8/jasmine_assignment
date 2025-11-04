// spec/order.spec.js
import { Order } from "../src/order.js";

describe("Order", () => {
  let order;

  beforeEach(() => {
    order = new Order(null, [
      { name: "Book", price: 10 },
      { name: "Pen", price: 5 }
    ]);
  });

  it("should calculate total price", () => {
    expect(order.getTotalPrice()).toBe(15);
  });

  it("should change status when completed", () => {
    order.completeOrder();
    expect(order.status).toBe("completed");
  });

  it("should throw if completed twice", () => {
    order.completeOrder();
    expect(() => order.completeOrder()).toThrowError();
  });
});

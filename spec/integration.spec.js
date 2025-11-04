// spec/integration.spec.js
import { Customer } from "../src/customer.js";
import { Order } from "../src/order.js";

describe("Integration: Customer and Order", () => {
  it("should link customer and order correctly", () => {
    const customer = new Customer("Alice", "alice@example.com");
    const order = customer.placeOrder([
      { name: "Laptop", price: 1000 },
      { name: "Mouse", price: 50 }
    ]);

    expect(order.customer).toBe(customer);
    expect(customer.orders.includes(order)).toBeTrue();
    expect(customer.getTotalSpent()).toBe(1050);
  });
});

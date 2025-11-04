// spec/customer.spec.js
import { Customer } from "../src/customer.js";

describe("Customer", () => {
  let customer;

  beforeEach(() => {
    customer = new Customer("John Doe", "john@example.com");
  });

  it("should initialize with name and email", () => {
    expect(customer.name).toBe("John Doe");
    expect(customer.email).toBe("john@example.com");
  });

  it("should allow placing an order", () => {
    const order = customer.placeOrder([{ name: "Book", price: 10 }]);
    expect(customer.orders.length).toBe(1);
    expect(order.items[0].name).toBe("Book");
  });

  it("should throw if order items are invalid", () => {
    expect(() => customer.placeOrder([])).toThrowError();
  });

  it("should calculate total spent", () => {
    customer.placeOrder([{ name: "Book", price: 10 }]);
    customer.placeOrder([{ name: "Pen", price: 2 }]);
    expect(customer.getTotalSpent()).toBe(12);
  });

  it("should get active (pending) orders", () => {
    const order1 = customer.placeOrder([{ name: "Book", price: 10 }]);
    const order2 = customer.placeOrder([{ name: "Pen", price: 2 }]);
    order1.completeOrder();
    expect(customer.getActiveOrders().length).toBe(1);
    expect(customer.getActiveOrders()[0]).toBe(order2);
  });
});

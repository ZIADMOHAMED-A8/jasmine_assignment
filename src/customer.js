// src/customer.js
import { Order } from "./order.js";

export class Customer {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.orders = [];
  }

  placeOrder(items) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Order must have at least one item");
    }

    const order = new Order(this, items);
    this.orders.push(order);
    return order;
  }

  getTotalSpent() {
    return this.orders.reduce((sum, order) => sum + order.getTotalPrice(), 0);
  }

  getActiveOrders() {
    return this.orders.filter(order => order.status === "pending");
  }
}

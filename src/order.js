// src/order.js
export class Order {
    constructor(customer, items) {
      this.customer = customer;
      this.items = items; // array of { name, price }
      this.status = "pending";
    }
  
    getTotalPrice() {
      return this.items.reduce((sum, item) => sum + item.price, 0);
    }
  
    completeOrder() {
      if (this.status === "completed") {
        throw new Error("Order already completed");
      }
      this.status = "completed";
    }
  }
  
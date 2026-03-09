import products from "../products";
describe("Products Data Module", () => {
  test("should export an array", () => {
    expect(Array.isArray(products)).toBe(true);
  });
  test("should contain exactly 3 products", () => {
    expect(products).toHaveLength(3);
  });
  test("should have valid structure for each product", () => {
    products.forEach((product) => {
      expect(product).toHaveProperty("id");
      expect(product).toHaveProperty("name");
      expect(product).toHaveProperty("price");
      expect(product).toHaveProperty("description");
    });
  });
  test("should match the expected data content", () => {
    expect(products).toEqual([
      { id: 1, name: "Wireless Earbuds", price: 59.99, description: "High-quality sound without the wires." },
      { id: 2, name: "Smart Watch", price: 129.99, description: "Keep track of your fitness and notifications." },
      { id: 3, name: "Portable Charger", price: 24.99, description: "Charge your devices on the go." },
    ]);
  });
});
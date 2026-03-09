import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductList from "../ProductList";
jest.mock('../Product', () => {
  return ({ product, onAddToCart }) => (
    <div data-testid="product-component">
      <span>{product.name}</span>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
});
jest.mock('../data/products', () => [
  { id: 1, name: 'Test Product 1' },
  { id: 2, name: 'Test Product 2' }
]);
describe('ProductList', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  test('renders Products heading and initial cart count', () => {
    render(<ProductList />);
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Cart (0)')).toBeInTheDocument();
  });
  test('renders products from data', () => {
    render(<ProductList />);
    expect(screen.getByText('Test Product 1')).toBeInTheDocument();
    expect(screen.getByText('Test Product 2')).toBeInTheDocument();
  });
  test('adds product to cart when button is clicked', () => {
    render(<ProductList />);
    const buttons = screen.getAllByText('Add to Cart');
    fireEvent.click(buttons[0]);
    expect(screen.getByText('Cart (1)')).toBeInTheDocument();
    expect(screen.getByText('Test Product 1')).toBeInTheDocument();
  });
});
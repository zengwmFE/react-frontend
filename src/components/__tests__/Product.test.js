import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Product from "../Product";
describe('Product', () => {
  const mockProduct = {
    id: 1,
    name: 'Test Product',
    description: 'This is a test product description',
    price: 19.99,
  };
  const mockOnAddToCart = jest.fn();
  beforeEach(() => {
    mockOnAddToCart.mockClear();
  });
  it('renders product name, description, and formatted price', () => {
    render(<Product product={mockProduct} onAddToCart={mockOnAddToCart} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('This is a test product description')).toBeInTheDocument();
    expect(screen.getByText('$19.99')).toBeInTheDocument();
  });
  it('renders the add to cart button', () => {
    render(<Product product={mockProduct} onAddToCart={mockOnAddToCart} />);
    expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument();
  });
  it('calls onAddToCart with the product object when button is clicked', () => {
    render(<Product product={mockProduct} onAddToCart={mockOnAddToCart} />);
    const button = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(button);
    expect(mockOnAddToCart).toHaveBeenCalledTimes(1);
    expect(mockOnAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
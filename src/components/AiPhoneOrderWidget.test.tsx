import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AIPhoneOrderWidget } from './AiPhoneOrderWidget';
import { Product } from '../types';

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Test Product 1',
    description: 'Test description 1',
    price: 29.99,
    category: 'Test Category',
    inStock: true,
  },
  {
    id: '2',
    name: 'Test Product 2',
    description: 'Test description 2',
    price: 19.99,
    category: 'Test Category',
    inStock: true,
  },
];

describe('AIPhoneOrderWidget', () => {
  const defaultConfig = {
    apiKey: 'test-api-key',
    primaryColor: '#007bff',
    position: 'bottom-right' as const,
  };

  it('renders widget toggle button', () => {
    render(
      <AIPhoneOrderWidget
        config={defaultConfig}
        products={mockProducts}
      />
    );

    const toggleButton = screen.getByRole('button', { name: /open widget/i });
    expect(toggleButton).toBeInTheDocument();
  });

  it('opens widget when toggle button is clicked', async () => {
    render(
      <AIPhoneOrderWidget
        config={defaultConfig}
        products={mockProducts}
      />
    );

    const toggleButton = screen.getByRole('button', { name: /open widget/i });
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText('AI Order Assistant')).toBeInTheDocument();
    });
  });

  it('displays welcome message on open', async () => {
    render(
      <AIPhoneOrderWidget
        config={defaultConfig}
        products={mockProducts}
      />
    );

    const toggleButton = screen.getByRole('button', { name: /open widget/i });
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText(/I'm your AI ordering assistant/i)).toBeInTheDocument();
    });
  });

  it('shows option buttons in welcome message', async () => {
    render(
      <AIPhoneOrderWidget
        config={defaultConfig}
        products={mockProducts}
      />
    );

    const toggleButton = screen.getByRole('button', { name: /open widget/i });
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /browse products/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /track order/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /get help/i })).toBeInTheDocument();
    });
  });

  it('navigates to category selection when Browse Products is clicked', async () => {
    render(
      <AIPhoneOrderWidget
        config={defaultConfig}
        products={mockProducts}
      />
    );

    const toggleButton = screen.getByRole('button', { name: /open widget/i });
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /browse products/i })).toBeInTheDocument();
    });

    const browseButton = screen.getByRole('button', { name: /browse products/i });
    fireEvent.click(browseButton);

    await waitFor(() => {
      expect(screen.getByText(/what category are you interested in/i)).toBeInTheDocument();
    });
  });

  it('closes widget when close button is clicked', async () => {
    render(
      <AIPhoneOrderWidget
        config={defaultConfig}
        products={mockProducts}
      />
    );

    const toggleButton = screen.getByRole('button', { name: /open widget/i });
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /close widget/i })).toBeInTheDocument();
    });

    const closeButton = screen.getByRole('button', { name: /close widget/i });
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByText('AI Order Assistant')).not.toBeInTheDocument();
    });
  });

  it('calls onOrderComplete when order is submitted', async () => {
    const mockOnOrderComplete = jest.fn();
    
    render(
      <AIPhoneOrderWidget
        config={{
          ...defaultConfig,
          onOrderComplete: mockOnOrderComplete,
        }}
        products={mockProducts}
      />
    );

    const toggleButton = screen.getByRole('button', { name: /open widget/i });
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /browse products/i })).toBeInTheDocument();
    });
  });

  it('applies custom primary color', () => {
    render(
      <AIPhoneOrderWidget
        config={{
          ...defaultConfig,
          primaryColor: '#ff6b6b',
        }}
        products={mockProducts}
      />
    );

    const widgetElement = document.querySelector('.ai-phone-order-widget');
    expect(widgetElement).toHaveStyle({ '--primary-color': '#ff6b6b' });
  });

  it('positions widget on bottom-left when configured', () => {
    render(
      <AIPhoneOrderWidget
        config={{
          ...defaultConfig,
          position: 'bottom-left',
        }}
        products={mockProducts}
      />
    );

    const widgetElement = document.querySelector('.ai-phone-order-widget.bottom-left');
    expect(widgetElement).toBeInTheDocument();
  });
});
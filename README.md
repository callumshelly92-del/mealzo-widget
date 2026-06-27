# @mealzoailab/react

**Mealzo AI Lab** - AI-powered phone ordering widget for React websites

![React](https://img.shields.io/badge/React-16.8%2B-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![npm](https://img.shields.io/npm/v/@mealzoailab/react)

## ✨ Features

- 🤖 **AI-Powered Chat Interface** - Intuitive conversational UI that guides customers through ordering
- 🛒 **Smart Cart Management** - Real-time cart updates with quantity controls and total calculations
- 📦 **Product Catalog** - Beautiful grid layout with categories, images, and stock indicators
- ✅ **Complete Order Flow** - From product selection to order confirmation in seamless steps
- 🎨 **Fully Customizable** - Match your brand with custom colors, positioning, and messages
- 📱 **Responsive Design** - Perfect experience on desktop, tablet, and mobile devices
- 🔌 **Easy Integration** - Install and configure in minutes with React
- ⚡ **TypeScript Support** - Full type safety and excellent IDE support

## 📦 Installation

```bash
npm install @mealzoailab/react
```

or

```bash
yarn add @mealzoailab/react
```

## 🚀 Quick Start

### Basic Usage

```tsx
import React from 'react';
import { AIPhoneOrderWidget, Product } from '@mealzoailab/react';

const products: Product[] = [
  {
    id: '1',
    name: 'Premium Widget',
    description: 'High-quality widget for all your needs',
    price: 29.99,
    category: 'Widgets',
    inStock: true,
  },
  {
    id: '2',
    name: 'Basic Gadget',
    description: 'Essential gadget for everyday use',
    price: 19.99,
    category: 'Gadgets',
    inStock: true,
  },
];

function App() {
  const handleOrderSubmit = async (order) => {
    console.log('Order submitted:', order);
    // Send order to your backend API
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    return response.json();
  };

  return (
    <div className="App">
      <h1>My Store</h1>
      
      <AIPhoneOrderWidget
        config={{
          apiKey: 'your-api-key',
          primaryColor: '#007bff',
          secondaryColor: '#6c757d',
          position: 'bottom-right',
          title: 'Order Assistant',
          subtitle: 'How can I help you today?',
          welcomeMessage: 'Hi! 👋 I\'m your AI ordering assistant. How can I help you today?',
          placeholder: 'Type your message...',
          onOrderComplete: (order) => {
            console.log('Order completed:', order);
            // Track order completion in analytics
          },
          onError: (error) => {
            console.error('Widget error:', error);
          },
        }}
        products={products}
        onOrderSubmit={handleOrderSubmit}
      />
    </div>
  );
}

export default App;
```

## ⚙️ Configuration Options

The `config` prop accepts the following options:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `apiKey` | `string` | **Required** | Your API key for the widget |
| `primaryColor` | `string` | `'#007bff'` | Primary brand color (hex) |
| `secondaryColor` | `string` | `'#6c757d'` | Secondary brand color (hex) |
| `position` | `string` | `'bottom-right'` | Widget position: `'bottom-right'` or `'bottom-left'` |
| `title` | `string` | `'AI Order Assistant'` | Widget header title |
| `subtitle` | `string` | `'How can I help you today?'` | Widget header subtitle |
| `welcomeMessage` | `string` | *See below* | Initial bot message |
| `placeholder` | `string` | `'Type your message...'` | Input field placeholder |
| `onOrderComplete` | `function` | `undefined` | Callback when order is completed |
| `onError` | `function` | `undefined` | Callback for error handling |

### Default Welcome Message

```
Hi! 👋 I'm your AI ordering assistant. How can I help you today?
```

## 📋 Product Structure

Products should follow this structure:

```typescript
interface Product {
  id: string;              // Unique identifier
  name: string;            // Product name
  description: string;     // Product description
  price: number;           // Price in USD
  image?: string;          // Optional image URL
  category: string;        // Product category
  inStock: boolean;        // Stock availability
}
```

## 🎯 Order Flow

The widget guides customers through a complete ordering process:

1. **Welcome** - Initial greeting with quick action options
2. **Category Selection** - Browse products by category
3. **Product Selection** - View and select products
4. **Cart Review** - Review items, adjust quantities
5. **Customer Info** - Collect contact and delivery information
6. **Order Confirmation** - Review order summary
7. **Order Complete** - Confirmation and next steps

## 🎨 Customization

### Custom Colors

Match your brand colors:

```tsx
<AIPhoneOrderWidget
  config={{
    primaryColor: '#ff6b6b',    // Your brand color
    secondaryColor: '#4ecdc4',  // Accent color
  }}
  {...otherProps}
/>
```

### Custom Position

Place the widget on either side:

```tsx
<AIPhoneOrderWidget
  config={{
    position: 'bottom-left',  // or 'bottom-right'
  }}
  {...otherProps}
/>
```

### Custom Messages

Personalize the conversation:

```tsx
<AIPhoneOrderWidget
  config={{
    welcomeMessage: 'Welcome to our store! 🎉 How may I assist you today?',
    title: 'Your Store Name',
    subtitle: 'We\'re here to help!',
  }}
  {...otherProps}
/>
```

## 🔌 Advanced Usage

### Handling Orders

Implement order submission with your backend:

```tsx
const handleOrderSubmit = async (order) => {
  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${yourAuthToken}`,
      },
      body: JSON.stringify({
        items: order.items,
        customerInfo: order.customerInfo,
        total: order.total,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to submit order');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Order submission failed:', error);
    throw error;
  }
};
```

### Order Callbacks

Track order lifecycle events:

```tsx
<AIPhoneOrderWidget
  config={{
    onOrderComplete: (order) => {
      // Track in analytics
      analytics.track('order_completed', {
        orderId: order.id,
        total: order.total,
        itemCount: order.items.length,
      });
      
      // Show confirmation to user
      showNotification(`Order ${order.id} confirmed!`);
    },
    onError: (error) => {
      // Log errors to monitoring service
      Sentry.captureException(error);
      
      // Show user-friendly error message
      showError('Something went wrong. Please try again.');
    },
  }}
/>
```

### Dynamic Products

Load products from your API:

```tsx
function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <AIPhoneOrderWidget
      config={config}
      products={products}
      onOrderSubmit={handleOrderSubmit}
    />
  );
}
```

## 🧩 Components

The library exports individual components for advanced customization:

```tsx
import {
  AIPhoneOrderWidget,
  ChatInterface,
  ProductList,
  Cart,
  CustomerInfo,
  OrderConfirmation,
  useWidgetState,
} from '@mealzoailab/react';
```

### Using Individual Components

Build custom flows with individual components:

```tsx
import { ChatInterface, useWidgetState } from '@mealzoailab/react';

function CustomWidget() {
  const widget = useWidgetState(config);
  
  return (
    <ChatInterface
      messages={widget.state.messages}
      onOptionClick={handleOption}
      onSendMessage={handleSend}
      isLoading={widget.state.isLoading}
    />
  );
}
```

## 📱 Responsive Behavior

The widget automatically adapts to different screen sizes:

- **Desktop (1200px+)** - Full widget experience with side panel
- **Tablet (768px - 1199px)** - Optimized layout with adjusted spacing
- **Mobile (< 768px)** - Full-screen overlay for better usability

## 🎯 TypeScript Support

Full TypeScript support with exported types:

```typescript
import {
  Product,
  CartItem,
  Order,
  CustomerInfo,
  WidgetConfig,
  WidgetState,
  OrderStep,
  Message,
} from '@mealzoailab/react';
```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

## 🏗️ Building

Build the library for production:

```bash
npm run build
```

## 📦 Publishing

Publish to npm:

```bash
npm run prepublishOnly
npm publish
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with modern CSS
- Bundled with [Rollup](https://rollupjs.org/)

## 📞 Support

- 📧 Email: support@example.com
- 💬 Discord: [Join our community](https://discord.gg/example)
- 📖 Documentation: [https://docs.example.com](https://docs.example.com)

## 🗺️ Roadmap

- [ ] AI-powered product recommendations
- [ ] Multi-language support
- [ ] Payment gateway integrations
- [ ] Order tracking and notifications
- [ ] Analytics dashboard
- [ ] Custom widget themes
- [ ] Voice ordering support

---

Made with ❤️ for better customer experiences
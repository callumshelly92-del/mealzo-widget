export interface Message {
  id: string;
  type: 'user' | 'bot' | 'system';
  content: string;
  timestamp: Date;
  options?: MessageOption[];
  metadata?: Record<string, any>;
}

export interface MessageOption {
  id: string;
  label: string;
  value: string;
  icon?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerInfo: CustomerInfo;
  status: 'pending' | 'confirmed' | 'processing' | 'delivered';
  createdAt: Date;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  email?: string;
  address?: string;
}

export interface WidgetConfig {
  apiKey: string;
  primaryColor?: string;
  secondaryColor?: string;
  position?: 'bottom-right' | 'bottom-left';
  title?: string;
  subtitle?: string;
  placeholder?: string;
  welcomeMessage?: string;
  onOrderComplete?: (order: Order) => void;
  onError?: (error: Error) => void;
}

export interface WidgetState {
  isOpen: boolean;
  messages: Message[];
  currentStep: OrderStep;
  cart: CartItem[];
  customerInfo: Partial<CustomerInfo>;
  selectedCategory?: string;
  isLoading: boolean;
}

export type OrderStep =
  | 'welcome'
  | 'category_selection'
  | 'product_selection'
  | 'quantity_selection'
  | 'customer_info'
  | 'order_confirmation'
  | 'order_complete';
class ApiConfig {
  // Change this to your backend URL
  // For Android emulator: use 10.0.2.2 instead of localhost
  // For iOS simulator: use localhost
  // For physical device: use your computer's IP address
  static const String baseUrl = 'http://10.0.2.2:8080';
  
  // API endpoints
  static const String productsEndpoint = '/api/products';
  static const String categoriesEndpoint = '/api/categories';
  static const String authLoginEndpoint = '/api/auth/login';
  static const String authRegisterEndpoint = '/api/auth/register';
  static const String cartEndpoint = '/api/cart';
  static const String ordersEndpoint = '/api/orders';
}

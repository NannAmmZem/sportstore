// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for English (`en`).
class AppLocalizationsEn extends AppLocalizations {
  AppLocalizationsEn([String locale = 'en']) : super(locale);

  @override
  String get appName => 'SportStore';

  @override
  String get home => 'Home';

  @override
  String get products => 'Products';

  @override
  String get categories => 'Categories';

  @override
  String get cart => 'Cart';

  @override
  String get profile => 'Profile';

  @override
  String get login => 'Login';

  @override
  String get logout => 'Logout';

  @override
  String get register => 'Register';

  @override
  String get email => 'Email';

  @override
  String get password => 'Password';

  @override
  String get confirmPassword => 'Confirm Password';

  @override
  String get fullName => 'Full Name';

  @override
  String get phoneNumber => 'Phone Number';

  @override
  String get forgotPassword => 'Forgot Password?';

  @override
  String get dontHaveAccount => 'Don\'t have an account?';

  @override
  String get alreadyHaveAccount => 'Already have an account?';

  @override
  String get signUp => 'Sign Up';

  @override
  String get signIn => 'Sign In';

  @override
  String get search => 'Search';

  @override
  String get searchProducts => 'Search products...';

  @override
  String get allCategories => 'All Categories';

  @override
  String get featuredProducts => 'Featured Products';

  @override
  String get newArrivals => 'New Arrivals';

  @override
  String get bestSellers => 'Best Sellers';

  @override
  String get viewAll => 'View All';

  @override
  String get addToCart => 'Add to Cart';

  @override
  String get buyNow => 'Buy Now';

  @override
  String get productDetails => 'Product Details';

  @override
  String get description => 'Description';

  @override
  String get specifications => 'Specifications';

  @override
  String get reviews => 'Reviews';

  @override
  String get relatedProducts => 'Related Products';

  @override
  String get price => 'Price';

  @override
  String get quantity => 'Quantity';

  @override
  String get size => 'Size';

  @override
  String get color => 'Color';

  @override
  String get selectSize => 'Select Size';

  @override
  String get selectColor => 'Select Color';

  @override
  String get inStock => 'In Stock';

  @override
  String get outOfStock => 'Out of Stock';

  @override
  String get cartEmpty => 'Your cart is empty';

  @override
  String get continueShopping => 'Continue Shopping';

  @override
  String get subtotal => 'Subtotal';

  @override
  String get shipping => 'Shipping';

  @override
  String get tax => 'Tax';

  @override
  String get total => 'Total';

  @override
  String get checkout => 'Checkout';

  @override
  String get proceedToCheckout => 'Proceed to Checkout';

  @override
  String get shippingAddress => 'Shipping Address';

  @override
  String get billingAddress => 'Billing Address';

  @override
  String get paymentMethod => 'Payment Method';

  @override
  String get placeOrder => 'Place Order';

  @override
  String get orderSummary => 'Order Summary';

  @override
  String get myOrders => 'My Orders';

  @override
  String get orderHistory => 'Order History';

  @override
  String get orderDetails => 'Order Details';

  @override
  String get trackOrder => 'Track Order';

  @override
  String get orderNumber => 'Order Number';

  @override
  String get orderDate => 'Order Date';

  @override
  String get orderStatus => 'Order Status';

  @override
  String get pending => 'Pending';

  @override
  String get processing => 'Processing';

  @override
  String get shipped => 'Shipped';

  @override
  String get delivered => 'Delivered';

  @override
  String get cancelled => 'Cancelled';

  @override
  String get myAccount => 'My Account';

  @override
  String get editProfile => 'Edit Profile';

  @override
  String get changePassword => 'Change Password';

  @override
  String get addresses => 'Addresses';

  @override
  String get wishlist => 'Wishlist';

  @override
  String get settings => 'Settings';

  @override
  String get language => 'Language';

  @override
  String get currency => 'Currency';

  @override
  String get notifications => 'Notifications';

  @override
  String get helpCenter => 'Help Center';

  @override
  String get contactUs => 'Contact Us';

  @override
  String get about => 'About';

  @override
  String get termsConditions => 'Terms & Conditions';

  @override
  String get privacyPolicy => 'Privacy Policy';

  @override
  String get returnPolicy => 'Return Policy';

  @override
  String get faq => 'FAQ';

  @override
  String get customerSupport => 'Customer Support';

  @override
  String get save => 'Save';

  @override
  String get cancel => 'Cancel';

  @override
  String get delete => 'Delete';

  @override
  String get edit => 'Edit';

  @override
  String get update => 'Update';

  @override
  String get apply => 'Apply';

  @override
  String get clear => 'Clear';

  @override
  String get filter => 'Filter';

  @override
  String get sortBy => 'Sort By';

  @override
  String get priceHighToLow => 'Price: High to Low';

  @override
  String get priceLowToHigh => 'Price: Low to High';

  @override
  String get newest => 'Newest';

  @override
  String get popular => 'Popular';

  @override
  String get rating => 'Rating';

  @override
  String get discount => 'Discount';

  @override
  String get sale => 'Sale';

  @override
  String get free => 'Free';

  @override
  String get selectAll => 'Select All';

  @override
  String get deselectAll => 'Deselect All';

  @override
  String itemsInCart(int count) {
    return '$count items in cart';
  }

  @override
  String priceAmount(String amount) {
    return '\$$amount';
  }

  @override
  String get invalidEmail => 'Please enter a valid email';

  @override
  String get passwordTooShort => 'Password must be at least 6 characters';

  @override
  String get passwordsDoNotMatch => 'Passwords do not match';

  @override
  String get fieldRequired => 'This field is required';

  @override
  String get loginSuccess => 'Login successful';

  @override
  String get loginFailed => 'Login failed. Please check your credentials';

  @override
  String get registrationSuccess => 'Registration successful';

  @override
  String get registrationFailed => 'Registration failed. Please try again';

  @override
  String get addedToCart => 'Added to cart';

  @override
  String get removedFromCart => 'Removed from cart';

  @override
  String get errorOccurred => 'An error occurred. Please try again';

  @override
  String get noInternetConnection => 'No internet connection';

  @override
  String get loadingProducts => 'Loading products...';

  @override
  String get noProductsFound => 'No products found';

  @override
  String get tryAgain => 'Try Again';

  @override
  String get refresh => 'Refresh';

  @override
  String get men => 'Men';

  @override
  String get women => 'Women';

  @override
  String get kids => 'Kids';

  @override
  String get accessories => 'Accessories';

  @override
  String get shoes => 'Shoes';

  @override
  String get clothing => 'Clothing';

  @override
  String get equipment => 'Equipment';

  @override
  String get brands => 'Brands';

  @override
  String get shopByCategory => 'Shop by Category';

  @override
  String get shopByBrand => 'Shop by Brand';

  @override
  String get topRated => 'Top Rated';

  @override
  String get trending => 'Trending';

  @override
  String get deals => 'Deals';

  @override
  String get clearance => 'Clearance';
}

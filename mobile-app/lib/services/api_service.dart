import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../config/api_config.dart';
import '../models/product.dart';

class ApiService {
  static String? _token;

  static Future<void> loadToken() async {
    final prefs = await SharedPreferences.getInstance();
    _token = prefs.getString('auth_token');
  }

  static Future<void> saveToken(String token) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('auth_token', token);
    _token = token;
  }

  static Future<void> clearToken() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('auth_token');
    _token = null;
  }

  static Map<String, String> _getHeaders({bool includeAuth = false}) {
    final headers = {
      'Content-Type': 'application/json',
    };
    if (includeAuth && _token != null) {
      headers['Authorization'] = 'Bearer $_token';
    }
    return headers;
  }

  // Products API
  static Future<List<Product>> getProducts({
    String? category,
    String? gender,
    bool? featured,
  }) async {
    var url = '${ApiConfig.baseUrl}${ApiConfig.productsEndpoint}?';
    if (category != null) url += 'category=$category&';
    if (gender != null) url += 'gender=$gender&';
    if (featured != null) url += 'featured=$featured&';

    final response = await http.get(
      Uri.parse(url),
      headers: _getHeaders(),
    );

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((json) => Product.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load products');
    }
  }

  static Future<Product> getProduct(String slugOrId) async {
    final url = '${ApiConfig.baseUrl}${ApiConfig.productsEndpoint}/$slugOrId';
    final response = await http.get(
      Uri.parse(url),
      headers: _getHeaders(),
    );

    if (response.statusCode == 200) {
      return Product.fromJson(json.decode(response.body));
    } else {
      throw Exception('Failed to load product');
    }
  }

  // Categories API
  static Future<List<Category>> getCategories() async {
    final url = '${ApiConfig.baseUrl}${ApiConfig.categoriesEndpoint}';
    final response = await http.get(
      Uri.parse(url),
      headers: _getHeaders(),
    );

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((json) => Category.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load categories');
    }
  }

  // Auth API
  static Future<Map<String, dynamic>> login(String email, String password) async {
    final url = '${ApiConfig.baseUrl}${ApiConfig.authLoginEndpoint}';
    final response = await http.post(
      Uri.parse(url),
      headers: _getHeaders(),
      body: json.encode({
        'email': email,
        'password': password,
      }),
    );

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      await saveToken(data['token']);
      return data;
    } else {
      throw Exception('Login failed');
    }
  }

  static Future<Map<String, dynamic>> register({
    required String email,
    required String password,
    required String fullName,
  }) async {
    final url = '${ApiConfig.baseUrl}${ApiConfig.authRegisterEndpoint}';
    final response = await http.post(
      Uri.parse(url),
      headers: _getHeaders(),
      body: json.encode({
        'email': email,
        'password': password,
        'fullName': fullName,
      }),
    );

    if (response.statusCode == 200 || response.statusCode == 201) {
      final data = json.decode(response.body);
      await saveToken(data['token']);
      return data;
    } else {
      throw Exception('Registration failed');
    }
  }

  static Future<void> logout() async {
    await clearToken();
  }
}

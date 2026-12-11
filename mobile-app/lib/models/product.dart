class Product {
  final int id;
  final String name;
  final String slug;
  final String description;
  final double price;
  final String? imageUrl;
  final bool featured;
  final bool active;
  final String? gender;
  final Category? category;
  final List<ProductVariant> variants;

  Product({
    required this.id,
    required this.name,
    required this.slug,
    required this.description,
    required this.price,
    this.imageUrl,
    required this.featured,
    required this.active,
    this.gender,
    this.category,
    this.variants = const [],
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['id'] as int,
      name: json['name'] as String,
      slug: json['slug'] as String,
      description: json['description'] as String? ?? '',
      price: (json['price'] as num).toDouble(),
      imageUrl: json['imageUrl'] as String?,
      featured: json['featured'] as bool? ?? false,
      active: json['active'] as bool? ?? true,
      gender: json['gender'] as String?,
      category: json['category'] != null 
          ? Category.fromJson(json['category'] as Map<String, dynamic>)
          : null,
      variants: (json['variants'] as List<dynamic>?)
              ?.map((v) => ProductVariant.fromJson(v as Map<String, dynamic>))
              .toList() ??
          [],
    );
  }
}

class Category {
  final int id;
  final String name;
  final String slug;
  final String? description;

  Category({
    required this.id,
    required this.name,
    required this.slug,
    this.description,
  });

  factory Category.fromJson(Map<String, dynamic> json) {
    return Category(
      id: json['id'] as int,
      name: json['name'] as String,
      slug: json['slug'] as String,
      description: json['description'] as String?,
    );
  }
}

class ProductVariant {
  final int id;
  final String size;
  final String color;
  final int stock;

  ProductVariant({
    required this.id,
    required this.size,
    required this.color,
    required this.stock,
  });

  factory ProductVariant.fromJson(Map<String, dynamic> json) {
    return ProductVariant(
      id: json['id'] as int,
      size: json['size'] as String,
      color: json['color'] as String,
      stock: json['stock'] as int,
    );
  }
}

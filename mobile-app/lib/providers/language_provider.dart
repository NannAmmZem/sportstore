import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class LanguageProvider with ChangeNotifier {
  Locale _currentLocale = const Locale('en');
  
  Locale get currentLocale => _currentLocale;

  static const List<Locale> supportedLocales = [
    Locale('en'), // English
    Locale('km'), // Khmer
    Locale('zh'), // Chinese
  ];

  static const Map<String, String> languageNames = {
    'en': 'English',
    'km': 'ខ្មែរ',
    'zh': '中文',
  };

  static const Map<String, String> languageFlags = {
    'en': '🇺🇸',
    'km': '🇰🇭',
    'zh': '🇨🇳',
  };

  LanguageProvider() {
    _loadLanguage();
  }

  Future<void> _loadLanguage() async {
    final prefs = await SharedPreferences.getInstance();
    final languageCode = prefs.getString('language_code') ?? 'en';
    _currentLocale = Locale(languageCode);
    notifyListeners();
  }

  Future<void> setLanguage(Locale locale) async {
    if (!supportedLocales.contains(locale)) return;
    
    _currentLocale = locale;
    notifyListeners();

    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('language_code', locale.languageCode);
  }

  String getLanguageName(String languageCode) {
    return languageNames[languageCode] ?? languageCode;
  }

  String getLanguageFlag(String languageCode) {
    return languageFlags[languageCode] ?? '🌐';
  }
}

# SportStore Mobile - Internationalization (i18n)

## Overview
The SportStore mobile app supports multiple languages out of the box, allowing users to switch between languages dynamically within the app.

## Supported Languages

| Language | Code | Flag | Native Name |
|----------|------|------|-------------|
| English | `en` | 🇺🇸 | English |
| Khmer | `km` | 🇰🇭 | ខ្មែរ |
| Chinese (Simplified) | `zh` | 🇨🇳 | 中文 |

## How to Use

### For Users
1. Open the app
2. Tap the menu icon (☰) in the top left
3. Tap "Language" / "ភាសា" / "语言"
4. Select your preferred language
5. The app will instantly switch to the selected language

The selected language is saved and will be remembered when you restart the app.

### For Developers

#### Using Translations in Code

1. Import the localization package:
```dart
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
```

2. Access translations in your widget:
```dart
@override
Widget build(BuildContext context) {
  final l10n = AppLocalizations.of(context)!;
  
  return Text(l10n.products); // Displays "Products", "ផលិតផល", or "产品"
}
```

#### Available Translation Keys

The following keys are available in all languages:

**Navigation & UI**
- `appName`, `home`, `products`, `categories`, `cart`, `profile`
- `login`, `logout`, `register`, `search`

**Product Browsing**
- `featuredProducts`, `newArrivals`, `bestSellers`, `viewAll`
- `addToCart`, `buyNow`, `productDetails`
- `price`, `quantity`, `size`, `color`, `inStock`, `outOfStock`

**Shopping Cart & Checkout**
- `cartEmpty`, `continueShopping`, `subtotal`, `shipping`, `tax`, `total`
- `checkout`, `proceedToCheckout`, `placeOrder`

**User Account**
- `email`, `password`, `confirmPassword`, `fullName`, `phoneNumber`
- `myAccount`, `editProfile`, `changePassword`, `myOrders`

**Messages & Validation**
- `invalidEmail`, `passwordTooShort`, `passwordsDoNotMatch`, `fieldRequired`
- `loginSuccess`, `loginFailed`, `addedToCart`, `errorOccurred`

**Categories**
- `men`, `women`, `kids`, `accessories`, `shoes`, `clothing`, `equipment`

**Actions**
- `save`, `cancel`, `delete`, `edit`, `update`, `apply`, `clear`, `filter`

...and 100+ more keys! See `lib/l10n/app_en.arb` for the complete list.

## Adding a New Language

### Step 1: Create Translation File

Create a new ARB file in `lib/l10n/`:
```
lib/l10n/app_[language_code].arb
```

For example, for French:
```
lib/l10n/app_fr.arb
```

### Step 2: Add Translations

Copy the structure from `app_en.arb` and translate all values:

```json
{
  "@@locale": "fr",
  "appName": "SportStore",
  "home": "Accueil",
  "products": "Produits",
  "categories": "Catégories",
  ...
}
```

### Step 3: Update Language Provider

Edit `lib/providers/language_provider.dart`:

```dart
static const List<Locale> supportedLocales = [
  Locale('en'),
  Locale('km'),
  Locale('zh'),
  Locale('fr'), // Add your language
];

static const Map<String, String> languageNames = {
  'en': 'English',
  'km': 'ខ្មែរ',
  'zh': '中文',
  'fr': 'Français', // Add native name
};

static const Map<String, String> languageFlags = {
  'en': '🇺🇸',
  'km': '🇰🇭',
  'zh': '🇨🇳',
  'fr': '🇫🇷', // Add flag emoji
};
```

### Step 4: Generate Localization Files

Run:
```bash
flutter gen-l10n
```

Or simply run:
```bash
flutter pub get
```

The localization files will be automatically generated.

## Localization with Parameters

Some translations support dynamic parameters:

### In ARB file:
```json
{
  "itemsInCart": "{count} items in cart",
  "@itemsInCart": {
    "placeholders": {
      "count": {
        "type": "int"
      }
    }
  }
}
```

### In Code:
```dart
Text(l10n.itemsInCart(5)) // Displays "5 items in cart"
```

## Right-to-Left (RTL) Languages

To add support for RTL languages (Arabic, Hebrew, etc.):

1. Add the language in language_provider.dart
2. Flutter automatically handles RTL layout when the locale is RTL
3. No additional code changes needed!

## Testing Different Languages

### In Development

1. **Hot Reload Method:**
   - Change language in the app
   - See changes instantly

2. **Force a Specific Locale:**
   ```dart
   MaterialApp(
     locale: Locale('km'), // Force Khmer
     ...
   )
   ```

3. **Device Settings:**
   - Change your device/emulator language
   - App will use device language by default

## File Structure

```
mobile-app/
├── l10n.yaml                           # Localization config
├── lib/
│   ├── l10n/
│   │   ├── app_en.arb                 # English translations
│   │   ├── app_km.arb                 # Khmer translations
│   │   └── app_zh.arb                 # Chinese translations
│   ├── providers/
│   │   └── language_provider.dart      # Language state management
│   └── screens/
│       └── language_screen.dart        # Language selector UI
└── .dart_tool/
    └── flutter_gen/
        └── gen_l10n/
            ├── app_localizations.dart  # Generated (do not edit)
            ├── app_localizations_en.dart
            ├── app_localizations_km.dart
            └── app_localizations_zh.dart
```

## Best Practices

### DO ✅
- Always use `l10n` keys instead of hardcoded strings
- Keep translation keys descriptive and consistent
- Add `@` metadata for parameters in ARB files
- Test with long text (German, Finnish) to check UI overflow
- Use `const` for widgets when translations aren't needed

### DON'T ❌
- Don't hardcode user-visible text
- Don't forget to translate error messages
- Don't use English text as fallback in code
- Don't concatenate translated strings (use parameters instead)

### Example - Wrong ❌
```dart
Text('Welcome, ' + userName) // Hard to translate
```

### Example - Correct ✅
```dart
Text(l10n.welcomeUser(userName)) // Translatable with parameters
```

## Common Issues & Solutions

### Issue: "AppLocalizations is null"
**Solution:** Make sure you're accessing it inside a widget with BuildContext:
```dart
final l10n = AppLocalizations.of(context)!;
```

### Issue: "Unsupported locale"
**Solution:** Run `flutter gen-l10n` and restart the app.

### Issue: "Missing translation"
**Solution:** Add the key to all ARB files and regenerate.

### Issue: Text overflow in certain languages
**Solution:** Use flexible widgets:
```dart
Flexible(child: Text(l10n.longText))
```

## Contributing Translations

We welcome contributions for new languages! To contribute:

1. Fork the repository
2. Create a new ARB file for your language
3. Translate all keys (maintain JSON structure)
4. Update language_provider.dart
5. Test thoroughly
6. Submit a pull request

## Resources

- [Flutter Internationalization Guide](https://docs.flutter.dev/ui/accessibility-and-internationalization/internationalization)
- [ARB File Format](https://github.com/google/app-resource-bundle/wiki/ApplicationResourceBundleSpecification)
- [Locale Codes (ISO 639-1)](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)
- [Unicode CLDR](https://cldr.unicode.org/) - For number, date, currency formatting

## Support

For translation questions or issues, please open an issue on GitHub.

---

**Current Translation Coverage:** 120+ keys across 3 languages (100% coverage)

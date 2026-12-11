# SportStore Mobile App

Flutter mobile application for the SportStore e-commerce platform.

## Features

- 🌍 **Multi-language Support** - English, Khmer (ខ្មែរ), Chinese (中文)
- Browse products by category (Women, Men, Kids)
- View featured products on the homepage
- Product details with variants (size, color, stock)
- Shopping cart functionality
- User authentication (login/register)
- Product search and filtering
- Responsive design for all screen sizes
- Dynamic language switching

## Requirements

- Flutter 3.14 or higher
- Dart 3.14 or higher
- Android Studio / VS Code with Flutter extension
- SportStore Backend API running

## Setup

1. Install dependencies:
```bash
flutter pub get
```

2. Configure the API endpoint in `lib/config/api_config.dart`:
   - For Android emulator: `http://10.0.2.2:8080`
   - For iOS simulator: `http://localhost:8080`
   - For physical device: `http://YOUR_COMPUTER_IP:8080`

3. Make sure the backend API is running on port 8080

## Run

### Android
```bash
flutter run
```

### iOS
```bash
flutter run
```

### Web (optional)
```bash
flutter run -d chrome
```

## Build

### Android APK
```bash
flutter build apk --release
```

### iOS
```bash
flutter build ios --release
```

## Project Structure

```
lib/
├── config/          # API configuration
├── models/          # Data models
├── providers/       # State management (Provider)
├── screens/         # UI screens
├── services/        # API services
├── widgets/         # Reusable widgets
└── main.dart        # App entry point
```

## API Integration

The app connects to the SportStore backend API:
- Products: `/api/products`
- Categories: `/api/categories`
- Authentication: `/api/auth/login`, `/api/auth/register`
- Cart: `/api/cart`
- Orders: `/api/orders`

## Dependencies

- `http`: HTTP client for API calls
- `provider`: State management
- `shared_preferences`: Local storage for auth tokens and language preference
- `cached_network_image`: Image caching
- `intl`: Internationalization and number/date formatting
- `flutter_localizations`: Flutter's built-in localization support

## Admin Credentials (Dev Only)

- Email: `admin@sportstore.com`
- Password: `Admin123!`

## Notes

- Change the API endpoint before deploying to production
- Update app icons and splash screen for branding
- Configure Firebase for push notifications (optional)
- See [LOCALIZATION.md](LOCALIZATION.md) for multi-language documentation

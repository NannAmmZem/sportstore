import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import '../providers/language_provider.dart';

class LanguageScreen extends StatelessWidget {
  const LanguageScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final languageProvider = Provider.of<LanguageProvider>(context);

    return Scaffold(
      appBar: AppBar(
        title: Text(l10n.language),
      ),
      body: ListView.builder(
        itemCount: LanguageProvider.supportedLocales.length,
        itemBuilder: (context, index) {
          final locale = LanguageProvider.supportedLocales[index];
          final languageCode = locale.languageCode;
          final isSelected = languageProvider.currentLocale.languageCode == languageCode;

          return ListTile(
            leading: Text(
              languageProvider.getLanguageFlag(languageCode),
              style: const TextStyle(fontSize: 32),
            ),
            title: Text(
              languageProvider.getLanguageName(languageCode),
              style: TextStyle(
                fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
              ),
            ),
            trailing: isSelected
                ? const Icon(Icons.check_circle, color: Colors.black)
                : null,
            onTap: () {
              languageProvider.setLanguage(locale);
              Navigator.pop(context);
            },
          );
        },
      ),
    );
  }
}

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// Copies [text] to the clipboard and confirms with a snack bar:
/// "Copied to clipboard!", or a polite error if the browser refuses
/// clipboard access (e.g. insecure context or denied permission).
Future<void> copyToClipboard(BuildContext context, String text) async {
  var ok = true;
  try {
    await Clipboard.setData(ClipboardData(text: text));
  } catch (_) {
    ok = false;
  }
  if (!context.mounted) return;
  ScaffoldMessenger.maybeOf(context)
    ?..hideCurrentSnackBar()
    ..showSnackBar(
      SnackBar(
        key: Key(ok ? 'copy-success' : 'copy-failed'),
        content: Text(
          ok
              ? CopyButton.successMessage
              : 'Could not copy. Please select the text and copy it manually.',
        ),
        duration: const Duration(seconds: 2),
      ),
    );
}

/// Small copy icon shown next to a contact value (address, email, phone,
/// GSTIN). Same look everywhere; colour follows the surrounding section.
class CopyButton extends StatelessWidget {
  const CopyButton({
    super.key,
    required this.text,
    required this.label,
    required this.color,
    this.compact = false,
  });

  static const successMessage = 'Copied to clipboard!';

  /// The full text copied.
  final String text;

  /// What is copied, for the tooltip / screen readers ("Copy email").
  final String label;
  final Color color;

  /// Smaller hit area for the footer.
  final bool compact;

  @override
  Widget build(BuildContext context) {
    return IconButton(
      tooltip: 'Copy $label',
      visualDensity: VisualDensity.compact,
      padding: compact ? EdgeInsets.zero : null,
      constraints: compact
          ? const BoxConstraints.tightFor(width: 28, height: 24)
          : null,
      iconSize: compact ? 16 : 18,
      color: color,
      icon: const Icon(Icons.content_copy_rounded),
      onPressed: () => copyToClipboard(context, text),
    );
  }
}

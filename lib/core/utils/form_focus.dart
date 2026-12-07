import 'package:flutter/widgets.dart';

/// Validates [form] like [FormState.validate] and, when a field is invalid,
/// moves keyboard focus to the first invalid field (in form order) and
/// scrolls it into view, so keyboard and screen-reader users land on the
/// error instead of staying on the submit button.
///
/// Returns true when every field is valid.
bool validateAndFocusFirstError(FormState form) {
  final invalid = form.validateGranularly();
  if (invalid.isEmpty) return true;
  final field = invalid.first;
  final node = _firstFocusNode(field.context);
  if (node != null) {
    node.requestFocus();
    Scrollable.ensureVisible(
      field.context,
      alignment: 0.3,
      duration: const Duration(milliseconds: 250),
    );
  }
  return false;
}

/// The first focusable node inside [context] (a text field's or a
/// dropdown's own focus node).
FocusNode? _firstFocusNode(BuildContext context) {
  FocusNode? found;
  void visit(Element element) {
    if (found != null) return;
    final widget = element.widget;
    if (widget is EditableText) {
      found = widget.focusNode;
      return;
    }
    if (widget is Focus) {
      // The Focus widget's node is the one its children see.
      Element? child;
      element.visitChildren((c) => child ??= c);
      final node = child == null ? null : Focus.maybeOf(child!);
      if (node != null && node.canRequestFocus && !node.skipTraversal) {
        found = node;
        return;
      }
    }
    element.visitChildren(visit);
  }

  (context as Element).visitChildren(visit);
  return found;
}

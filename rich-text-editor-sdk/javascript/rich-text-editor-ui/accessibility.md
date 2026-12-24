---
layout: post
title: Accessibility in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn about keyboard navigation, WAI-ARIA support and screen reader support in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Accessibility in JavaScript Modern Rich Text Editor

The Modern Rich Text Editor is designed to be used with a keyboard and with assistive technologies such as screen readers.

The accessibility compliance for the Modern Rich Text Editor control is outlined below.

| Accessibility Criteria | Compatibility |
| -- | -- |
| [WCAG 2.2 Support](https://ej2.syncfusion.com/documentation/common/accessibility#accessibility-standards) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Section 508 Support](https://ej2.syncfusion.com/documentation/common/accessibility#accessibility-standards) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Screen Reader Support](https://ej2.syncfusion.com/documentation/common/accessibility#screen-reader-support) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Right-To-Left Support](https://ej2.syncfusion.com/documentation/common/accessibility#right-to-left-support) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Color Contrast](https://ej2.syncfusion.com/documentation/common/accessibility#color-contrast) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Mobile Device Support](https://ej2.syncfusion.com/documentation/common/accessibility#mobile-device-support) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Keyboard Navigation Support](https://ej2.syncfusion.com/documentation/common/accessibility#keyboard-navigation-support) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Accessibility Checker Validation](https://ej2.syncfusion.com/documentation/common/accessibility#ensuring-accessibility) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |
| [Axe-core Accessibility Validation](https://ej2.syncfusion.com/documentation/common/accessibility#ensuring-accessibility) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> |

The emoji picker (`#editor_emoji_picker`) is the gap found by automated testing. With the Standard extension set, it uses an ARIA attribute that its element does not allow, and it sits outside any landmark. Screen reader testing, a full keyboard pass, and contrast checks for each theme are not complete.

<style>
    .post .post-content img {
        display: inline-block;
        margin: 0.5em 0;
    }
</style>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/full.png" alt="Yes"> - All features of the component meet the requirement.</div>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> - Some features of the component do not meet the requirement.</div>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/not-supported.png" alt="No"> - The component does not meet the requirement.</div>

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Keyboard navigation

* Every toolbar action has a keyboard shortcut or can be reached from the toolbar. Press Alt + F10 to move focus to the toolbar.
* Dialogs, dropdowns, the quick toolbar, the slash command popup, the emoji picker and the sidebar panels can be used with the arrow keys, Tab, Enter and Esc.
* Find and replace options have their own shortcuts (Alt + C, Alt + W, Alt + L).
* The History panel of version history supports the arrow keys, Home, End, Enter, F2 to rename, Delete and Shift + F10 for the menu.

See [Keyboard shortcuts](./keyboard-shortcuts) for the full list, and change any shortcut with [`keyBindings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#keybindings).

## WAI-ARIA support

The editor uses WAI-ARIA roles and attributes so assistive technologies can describe it:

* Toolbar items have accessible names from their localized tooltip text, and toggle items report their pressed state.
* Dialogs have the dialog role and a label.
* Checklist checkboxes report their checked state.
* Live regions announce results, for example the number of matches in find and replace.

## Screen reader support

Use [`htmlAttributes`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#htmlattributes) to give the editor an accessible name that describes its purpose.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/accessibility-screen-reader-support/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/accessibility-screen-reader-support/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/accessibility-screen-reader-support" %}

Add alternative text to images with the `AltText` item of the image quick toolbar so screen reader users get the same information.

## Right-to-left and localization

Set [`enableRtl`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#enablertl) and [`locale`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#locale) to support users who read right to left or in other languages. See [Globalization](./globalization).

## See also

* [Keyboard shortcuts](./keyboard-shortcuts)
* [Globalization](./globalization)

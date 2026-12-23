---
layout: post
title: Keyboard Shortcuts in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn the default keyboard shortcuts of the JavaScript Modern Rich Text Editor and how to change or remove them with the keyBindings property.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Keyboard Navigation in JavaScript Modern Rich Text Editor

The Modern Rich Text Editor supports keyboard shortcuts for formatting, inserting content and opening tools. A shortcut works only when its extension is loaded. For macOS, see [Keyboard shortcuts on macOS](#keyboard-shortcuts-on-macos).

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Default keyboard shortcuts

| Action ([`keyBindings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#keybindings) key) | Default | Description |
| --- | --- | --- |
| `toolbar-focus` | Alt + F10 | Moves focus to the toolbar |
| `undo` | Ctrl + Z | Undo |
| `redo` | Ctrl + Shift + Z | Redo |
| `bold` | Ctrl + B | Bold |
| `italic` | Ctrl + I | Italic |
| `underline` | Ctrl + U | Underline |
| `strikethrough` | Ctrl + Shift + S | Strikethrough |
| `subscript` | Ctrl + = | Subscript |
| `superscript` | Ctrl + Shift + = | Superscript |
| `inlinecode` | Ctrl + E | Inline code |
| `uppercase` | Ctrl + Shift + U | Uppercase |
| `lowercase` | Ctrl + Shift + L | Lowercase |
| `clear-format` | Ctrl + Shift + R | Clear formatting |
| `ordered-list` | Ctrl + Shift + O | Numbered list |
| `unordered-list` | Ctrl + Alt + O | Bulleted list |
| `indents` | Tab | Indent |
| `outdents` | Shift + Tab | Outdent |
| `code-block` | Ctrl + Shift + B | Code block |
| `link` | Ctrl + K | Insert or edit a link |
| `image` | Ctrl + Shift + I | Insert image |
| `video` | Ctrl + Alt + V | Insert video |
| `audio` | Ctrl + Shift + A | Insert audio |
| `table` | Ctrl + Shift + E | Insert table |
| `comment` | Ctrl + Alt + M | Add a comment |
| `track-changes` | Ctrl + Shift + Y | Turn track changes on or off |
| `source-code` | Ctrl + Shift + H | Source code view |
| `full-screen` | Ctrl + Shift + F | Full screen |
| `find` | Ctrl + F | Find |
| `replace` | Ctrl + H | Find and replace |

Other keys:

| Keys | Action |
| --- | --- |
| Esc | Leaves full screen, closes dialogs and popups |
| Ctrl + Shift + V | Pastes as plain text |
| Alt + Shift + C / Alt + Shift + V | Copies / applies formatting (format painter) |

Toolbar tooltips show the shortcut of each item.

## Change keyboard shortcuts

Set `keyBindings` to an object of actions and key combinations. Keys are separated by `+` and are not case-sensitive. The rest of the defaults stay as they are.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/keyboard-shortcuts-change-keyboard-shortcuts/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/keyboard-shortcuts-change-keyboard-shortcuts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/keyboard-shortcuts-change-keyboard-shortcuts" %}

## Remove a keyboard shortcut

Set an action to an empty string to remove its shortcut.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/keyboard-shortcuts-remove-keyboard-shortcut/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/keyboard-shortcuts-remove-keyboard-shortcut/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/keyboard-shortcuts-remove-keyboard-shortcut" %}

## Keyboard shortcuts on macOS

You don't need separate bindings for macOS. The editor maps `ctrl` in a binding to the Cmd key on Mac. You can also write `cmd` in a binding.

## See also

* [Accessibility](./accessibility)
* [Toolbar](./toolbar/toolbar)

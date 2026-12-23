---
layout: post
title: Inline Format Commands in Modern Rich Text Editor | Syncfusion
description: Learn how to invoke inline format commands programmatically in the JavaScript Modern Rich Text Editor using the fluent commands builder.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Inline Format Commands in JavaScript Modern Rich Text Editor

The Modern Rich Text Editor exposes every inline format through two equivalent surfaces — a toolbar click and the fluent `editor.commands().<builder>().<setter>().apply()` chain. Both routes converge on the same `actionBegin` / `actionComplete` pipeline and share identical cancellation and history semantics.

The set of available inline formats is on [Supported Formats](supported-formats). The configuration surface ([`fontSize`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/fontsize), [`fontFamily`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/fontfamily), [`fontColor`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/fontcolor), [`backgroundColor`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/backgroundcolor)) is on [Options](options).

## Toggle text-style commands

Toggle commands carry no payload. They flip the mark for the selection or set the active typing mark for a collapsed caret.

## Fluent builder

```javascript
editor.commands().bold().apply();
editor.commands().italic().apply();
editor.commands().underline().apply();
editor.commands().strikethrough().apply();
editor.commands().subscript().apply();
editor.commands().superscript().apply();
editor.commands().inlineCode().apply();
editor.commands().clearFormat().apply();
editor.commands().uppercase().apply();
editor.commands().lowercase().apply();
```

## Color commands

Both color commands share the [`ColorCommand { color: string }`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/colorcommandbuilder) payload. An empty string removes the corresponding mark from the selection.

### Apply a color

```javascript
editor.commands().fontColor().color('#DC2626').apply();
editor.commands().backgroundColor().color('rgba(255, 247, 199, 1)').apply();
```

### Remove a color

```javascript
editor.commands().fontColor().color('').apply();
editor.commands().backgroundColor().color('').apply();
```

The empty-string signal is the documented convention for removing a color mark. Any other "no color" string is treated as a literal color.

## Typography commands

### Font size

```javascript
editor.commands().fontSize().size('16px').apply();
editor.commands().fontSize().size('').apply(); // remove the font size
```

`size` accepts any CSS size string — `'12px'`, `'1.5em'`, `'small'`, `'120%'`. The default dropdown item sends `{ size: 'Default' }`, which is treated as remove the font size.

### Font family

```javascript
editor.commands().fontName().family('Georgia, serif').apply();
editor.commands().fontName().family('').apply(); // remove the font family
```

The toolbar item label is `FontName`, but the command name and mark type are both `fontFamily`. The fluent builder is exposed as `.fontName()` to match the toolbar label.

## Programmatic end-to-end example

{% tabs %}

{% highlight js tabtitle="index.js" %}

{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/Inlineformats-commands1/index.js %}

{% endhighlight %}

{% highlight html tabtitle="index.html" %}

{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/Inlineformats-commands1/index.html %}

{% endhighlight %}

{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/Inlineformats-commands1/" %}

## See also

* [Supported Formats](supported-formats) — the inventory of marks and serialization shapes.
* [Options](options) — `fontSize`, `fontFamily`, `fontColor`, `backgroundColor` configuration, including the full color picker reference.

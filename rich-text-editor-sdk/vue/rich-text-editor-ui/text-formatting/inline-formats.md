---
layout: post
title: Inline Text Formatting in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to apply bold, italic, underline, strikethrough, subscript, superscript, inline code and text case in the Vue Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Inline Text Formatting in Vue Modern Rich Text Editor

Inline formats change the look of selected text within a paragraph. Users apply them from the toolbar, the quick toolbar or the keyboard, and you can apply them from code.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Format | Toolbar item | Extension | Shortcut (Windows) |
| --- | --- | --- | --- |
| Bold | `Bold` | `boldExtension` (basic) | Ctrl + B |
| Italic | `Italic` | `italicExtension` (basic) | Ctrl + I |
| Underline | `Underline` | `underlineExtension` (basic) | Ctrl + U |
| Strikethrough | `Strikethrough` | `strikeThroughExtension` (basic) | Ctrl + Shift + S |
| Inline code | `InlineCode` | `inlineCodeExtension` (basic) | Ctrl + E |
| Subscript | `Subscript` | `subscriptExtension` (standard) | Ctrl + = |
| Superscript | `Superscript` | `superscriptExtension` (standard) | Ctrl + Shift + = |
| Uppercase | `UpperCase` | `toUpperCaseExtension` (standard) | Ctrl + Shift + U |
| Lowercase | `LowerCase` | `toLowerCaseExtension` (standard) | Ctrl + Shift + L |

On macOS, use Cmd in place of Ctrl.

## Apply bold, italic, underline and strikethrough

These formats are part of the basic preset, so the default editor already has them.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-apply-bold-italic-underline-strik/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-apply-bold-italic-underline-strik/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-apply-bold-italic-underline-strik" %}

## Apply subscript and superscript

Load `subscriptExtension` and `superscriptExtension`, and add the `Subscript` and `Superscript` toolbar items. Select text and click an item to lower or raise it, as in H₂O or x².

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-apply-subscript-superscript/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-apply-subscript-superscript/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-apply-subscript-superscript" %}

## Format text as inline code

`InlineCode` shows the selected text in a monospace font, for short code fragments inside a sentence. For multi-line code, use a [code block](../block-formatting/code-block).

## Change text case to uppercase or lowercase

`UpperCase` and `LowerCase` change the letters of the selected text. Unlike a style, the change is made to the text itself. These commands come from `toUpperCaseExtension` and `toLowerCaseExtension`, which are included in `standardExtension`. To load them on their own, add them to the `extensions` array.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-change-text-case-uppercase-lowerc/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-change-text-case-uppercase-lowerc/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/inline-formats-change-text-case-uppercase-lowerc" %}

## Apply inline formats programmatically

Use `commands()` to apply a format to the current selection. Each command returns a promise that resolves when the command finishes.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().bold().apply();
editor.commands().italic().apply();
editor.commands().superscript().apply();
editor.commands().uppercase().apply();
editor.commands().inlineCode().apply();
```

## Apply inline formats with Markdown shortcuts

With auto-format on (the default), typing Markdown syntax applies the format, for example `**text**` for bold. See [Interaction settings](../editor-configuration/interaction-settings).

## See also

* [Font and color](./font-and-color)
* [Clear formatting](./clear-format)
* [Keyboard shortcuts](../keyboard-shortcuts)

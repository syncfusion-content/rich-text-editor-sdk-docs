---
layout: post
title: Format Painter in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to copy formatting from one part of the content and apply it to another with the format painter in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Format Painter in ASP.NET Core Modern Rich Text Editor

The format painter copies the formatting of the text at the cursor and applies it to other text. Load `EditorExtension.FormatPainter`, which is also part of `EditorExtension.Standard`, and add the `FormatPainter` toolbar item.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Copy and apply formatting with the format painter

The format painter is part of `EditorExtension.Standard`. Add the `FormatPainter` item to the toolbar to let users copy formatting from one piece of text and apply it to another.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/format-painter-copy-apply-formatting-format-pain/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/format-painter-copy-apply-formatting-format-pain/controller.cs %}
{% endhighlight %}
{% endtabs %}

1. Place the cursor in text that has the formatting you want.
2. Click **Format Painter**.
3. Select the text to format. The formatting is applied, and the format painter turns off.

## Apply copied formatting multiple times

Double-click **Format Painter** to keep it on (sticky mode). You can then apply the formatting to several selections. Click the item again to turn it off. While the format painter is on, the toolbar item shows as pressed and the editor uses a brush cursor.

## Copy and apply formatting with the keyboard

| Shortcut | Action |
| --- | --- |
| Alt + Shift + C | Copies the formatting at the cursor without turning on paint mode |
| Alt + Shift + V | Applies the copied formatting to the selection |

## Choose which formats the format painter copies

[FormatPainterSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIFormatPainterSettingsBuilder.html) sets which marks, blocks and attributes are copied, with `Include` and `Exclude` lists. The settings are read when the editor is created.

| Field | Description |
| --- | --- |
| `marks` | Mark names, such as `bold` or `textStyle` |
| `blocks` | Block names, such as `heading` or `blockquote`. `'*'` matches every block |
| `attributes` | Attribute names per mark or block, such as `{ textStyle: ['color'] }` |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/format-painter-choose-which-formats-format-paint/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/format-painter-choose-which-formats-format-paint/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> Links, comments and tracked deletions are never copied.

## Use format painter commands

Use the format painter commands to copy and apply formatting from code.

| Command | Description |
| --- | --- |
| `copyFormat(mode)` | Copies the formatting at the cursor. `Mode` is `'once'` (default) or `'sticky'` |
| `pasteFormat()` | Applies the copied formatting to the selection |
| `stopFormatPainter()` | Turns the format painter off |
| `clearCopiedFormat()` | Discards the copied formatting |

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().copyFormat('sticky').apply();
editor.commands().pasteFormat().apply();
editor.commands().stopFormatPainter().apply();
```

## Handle format painter events

Use the format painter events to track its mode and react when formatting is applied. The following sample logs each mode change.

| Event | Raised | Arguments |
| --- | --- | --- |
| [FormatPainterStateChange](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FormatPainterStateChange) | When the mode changes between `idle`, `once` and `sticky` | `previousMode`, `mode`, `hasCopiedFormat` |
| [FormatPainted](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FormatPainted) | After the copied formatting is applied | `ranges`, `marks`, `blockApplied`, `mode` |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/format-painter-handle-format-painter-events/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/format-painter-handle-format-painter-events/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Clear formatting](./clear-format)
* [Font and color](./font-and-color)

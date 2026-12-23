---
layout: post
title: Clear Formatting in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to remove inline and block formatting from selected content in the ASP.NET Core Modern Rich Text Editor and configure what clear format removes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Clear Formatting in ASP.NET Core Modern Rich Text Editor

The `ClearFormat` toolbar item removes formatting from the selected content. Load `EditorExtension.ClearFormat`, which is also part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Clear formatting from selected text

Load `EditorExtension.ClearFormat` and add the `ClearFormat` toolbar item. Select formatted text and click **Clear Format** to remove its formatting.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/clear-format-clear-formatting-selected-text/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/clear-format-clear-formatting-selected-text/controller.cs %}
{% endhighlight %}
{% endtabs %}

The keyboard shortcut is Ctrl + Shift + R (Cmd + Shift + R on macOS). To clear formatting from code, call:

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().clearFormat().apply();
```

## Configure what clear format removes

[ClearFormatSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIClearFormatSettingsBuilder.html) controls which formatting is removed. The editor reads it each time the command runs, so changes apply at once.

| Property | Default | Removes |
| --- | --- | --- |
| `ClearInlineFormat` | `true` | Inline formatting such as bold, italic, underline, strikethrough, fonts and colors |
| `ClearBlockFormat` | `false` | Block formatting such as headings, blockquotes, alignment, indentation and lists, turning the blocks back into paragraphs |
| `ClearProtectedFormat` | `false` | Formatting that is normally kept, such as hyperlinks |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/clear-format-configure-what-clear-format-removes/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/clear-format-configure-what-clear-format-removes/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Inline text formatting](./inline-formats)
* [Format painter](./format-painter)
* [Paste cleanup](../paste-cleanup)

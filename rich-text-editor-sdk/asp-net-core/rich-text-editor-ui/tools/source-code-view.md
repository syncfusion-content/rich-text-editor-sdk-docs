---
layout: post
title: Source Code View in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to view and edit the underlying JSON, HTML or Markdown source of content in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Source Code View in ASP.NET Core Modern Rich Text Editor

The source code view replaces the editing area with the source of the content, so users can inspect or edit it directly. Load `EditorExtension.SourceCode`, which is also part of `EditorExtension.Standard`, and add the `SourceCode` toolbar item.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Open the source code view

Load `EditorExtension.SourceCode` and add the `SourceCode` item to the toolbar to let users view and edit the content as HTML.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/source-code-view-open-source-code-view/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/source-code-view-open-source-code-view/controller.cs %}
{% endhighlight %}
{% endtabs %}

Click **Source Code** or press Ctrl + Shift + H (Cmd + Shift + H on macOS) to open the view, and do the same to return to the editor.

## Source format follows the value format

The view shows the source in the format set by [ValueFormat](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ValueFormat):

| `ValueFormat` | Source shown |
| --- | --- |
| `json` (default) | Formatted JSON of the document |
| `html` | Formatted HTML |
| `markdown` | Markdown. Requires `EditorExtension.Markdown`; without it, the view shows HTML |

## Apply source changes

When the user closes the view, the editor reads the edited source and updates the content. Undo reverts the whole edit in one step.

* Unsupported or unsafe content, such as `<script>` tags, `on*` event attributes and `javascript:` links, is removed, and the user sees a notice.
* If the source is not valid, for example a JSON syntax error, the view stays open and shows the error with its location. The content is not changed.

In a read-only editor, the view opens in read-only mode.

## Show, hide and toggle the source code view programmatically

Use the methods of `editor.ui.sourceCode` to switch between the editor and the source code view from code.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.ui.sourceCode.show();
editor.ui.sourceCode.hide();
editor.ui.sourceCode.toggle();
```

`editor.ui.sourceCode` is `undefined` when `EditorExtension.SourceCode` is not loaded. Opening and closing the view run the `showSourceCode` and `hideSourceCode` commands, so you can cancel them in `BeforeCommandExecute`.

## See also

* [Editor value](../editor-value)
* [Security](../security)

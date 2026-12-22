---
layout: post
title: Source Code View in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to view and edit the underlying JSON, HTML or Markdown source of content in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Source Code View in JavaScript Modern Rich Text Editor

The source code view replaces the editing area with the source of the content, so users can inspect or edit it directly. Load `sourceCodeExtension`, which is also part of `standardExtension`, and add the `SourceCode` toolbar item.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Open the source code view

Load `sourceCodeExtension` and add the `SourceCode` item to the toolbar to let users view and edit the content as HTML.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/source-code-view-open-source-code-view/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/source-code-view-open-source-code-view/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/source-code-view-open-source-code-view" %}

Click **Source Code** or press Ctrl + Shift + H (Cmd + Shift + H on macOS) to open the view, and do the same to return to the editor.

## Source format follows the value format

The view shows the source in the format set by [`valueFormat`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#valueformat):

| `valueFormat` | Source shown |
| --- | --- |
| `json` (default) | Formatted JSON of the document |
| `html` | Formatted HTML |
| `markdown` | Markdown. Requires `markdownExtension`; without it, the view shows HTML |

## Apply source changes

When the user closes the view, the editor reads the edited source and updates the content. Undo reverts the whole edit in one step.

* Unsupported or unsafe content, such as `<script>` tags, `on*` event attributes and `javascript:` links, is removed, and the user sees a notice.
* If the source is not valid, for example a JSON syntax error, the view stays open and shows the error with its location. The content is not changed.

In a read-only editor, the view opens in read-only mode.

## Show, hide and toggle the source code view programmatically

Use the methods of `editor.ui.sourceCode` to switch between the editor and the source code view from code.

```javascript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.ui.sourceCode.show();
editor.ui.sourceCode.hide();
editor.ui.sourceCode.toggle();
```

`editor.ui.sourceCode` is `undefined` when `sourceCodeExtension` is not loaded. Opening and closing the view run the `showSourceCode` and `hideSourceCode` commands, so you can cancel them in [`beforeCommandExecute`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforecommandexecute).

## See also

* [Editor value](../editor-value)
* [Security](../security)

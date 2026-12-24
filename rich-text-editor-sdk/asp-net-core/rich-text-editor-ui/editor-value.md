---
layout: post
title: Editor Value in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to set, get and track content in the ASP.NET Core Modern Rich Text Editor using JSON, HTML or Markdown, change events and form support.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Editor Value in ASP.NET Core Modern Rich Text Editor

The Modern Rich Text Editor keeps its content in a structured document. You can load and read that content as JSON, HTML or Markdown, listen for content and selection changes, and submit the content with an HTML form.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Choose a value format

The [ValueFormat](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ValueFormat) property sets the format of the [Value](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Value) property and of the `value` field in the [Change](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Change) event. The default format is `json`.

| `ValueFormat` | Type of `Value` | Requirement |
| --- | --- | --- |
| `json` (default) | `EditorDocument` object | None |
| `html` | HTML string | None |
| `markdown` | Markdown string | `EditorExtension.Markdown`, which is also part of `EditorExtension.Standard` |

When `ValueFormat` changes at runtime, the editor converts `Value` to the new format.

### Load content as JSON

A JSON value is an `EditorDocument` object. Its `children` array holds the block nodes, and each text node can carry marks such as `bold`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-load-content-as-json/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-load-content-as-json/controller.cs %}
{% endhighlight %}
{% endtabs %}

T> To get a valid JSON document for your own content, load it once as HTML and read it back with `getDocument()`.

### Load content as HTML

Set `ValueFormat` to `'html'` to load and save content as an HTML string. The following sample loads a heading and a paragraph from HTML. The editor parses the HTML into its own document and does not render it directly. See [Content is limited to the editor schema](./security#content-is-limited-to-the-editor-schema).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-load-content-as-html/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-load-content-as-html/controller.cs %}
{% endhighlight %}
{% endtabs %}

### Load content as Markdown

Load `EditorExtension.Markdown` before you set `ValueFormat` to `markdown`. When you set the [Extensions](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Extensions) property, list every extension you need: the example adds `EditorExtension.Basic` so the default formatting tools stay available.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-load-content-as-markdown/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-load-content-as-markdown/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Set the editor value

Set the initial content with the `Value` property, in the format that `ValueFormat` names. To replace the content later, assign a new value. The editor replaces the whole document.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.value = '<p>New content loaded from the server.</p>';
```

## Get the editor content

The editor exposes one method per output format. Each method reads the current document, so the result does not depend on `ValueFormat` and includes edits that have not raised `Change` yet.

| Method | Returns |
| --- | --- |
| `getDocument()` | The content as an `EditorDocument` object, or `null` before the editor is rendered |
| `getHtml()` | The content as an HTML string |
| `getText()` | The plain text of the content, without markup |
| `getMarkdown()` | The content as a Markdown string. Requires `EditorExtension.Markdown` |

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
// Needs a <button id="getContent"></button> element on the page.
document.getElementById('getContent').addEventListener('click', function () {
    console.log(editor.getHtml());
    console.log(editor.getText());
    console.log(editor.getDocument());
});
```

## Update the value property with the save method

The `Value` property is updated when the `Change` event fires. To update `Value` immediately, call `save()`. The method writes the current content to `Value` in the configured format and does not raise `Change`.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.save();
console.log(editor.value);
```

## Show placeholder text

Use the [Placeholder](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Placeholder) property to show hint text while the editor is empty. The text disappears when the user starts typing.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-show-placeholder-text/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-show-placeholder-text/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Detect content changes with the change event

The `Change` event fires after the user stops editing for the time set in [SaveInterval](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_SaveInterval). The default interval is `10000` milliseconds. Each new edit restarts the timer, so a burst of typing raises one event. When the editor loses focus, pending changes are raised at once.

| Argument | Description |
| --- | --- |
| `name` | Always `change` |
| `value` | The current content in the configured format. It is the same as `editor.value` when the event fires |
| `action` | The kind of change: `Insertion`, `Deletion`, `Moved`, `Replaced`, `Update` or `Unknown` |
| `affectedNodes` | The document nodes touched by the latest change |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-detect-content-changes-change-event/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-detect-content-changes-change-event/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> A `SaveInterval` of zero, a negative number or `null` falls back to `10000` milliseconds. A new interval applies from the next edit.

## Track selection changes with the selectionChanged event

The [SelectionChanged](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_SelectionChanged) event fires every time the selection moves, including caret moves that do not change the content. It also fires in read-only mode.

| Argument | Description |
| --- | --- |
| `from`, `to` | Start and end offsets of the selection in the document |
| `empty` | `true` when the selection is a caret with no selected text |
| `text` | The selected text, or an empty string for a caret |
| `selection` | The full selection object. Check `selection.type` before using the offsets, because a selection can also be a node, table cell or whole-document selection |
| `docChanged` | `true` when the same change also edited the document |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-track-selection-changes-selectionch/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-track-selection-changes-selectionch/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Submit editor content with an HTML form

Set [EnableFormSupport](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_EnableFormSupport) to `true` to submit the editor content with a native HTML form. The editor then adds a hidden `<textarea>` that holds the content and updates it with every `Change` event. Clicking a submit button moves focus out of the editor, so pending changes are written before the form is sent.

The textarea takes its `name` from `HtmlAttributes.name`, then from the `name` attribute of the host element, then from the host element's `id`. In JSON format, the textarea holds the document as a JSON string.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-submit-editor-content-html-form/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-submit-editor-content-html-form/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Reset the editor content

With form support on, a form reset restores the editor to its initial `Value`. To do the same from code, call `reset()`. It also works when form support is off. When no initial value was set, `reset()` clears the editor.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
// Needs a <button id="resetContent"></button> element on the page.
document.getElementById('resetContent').addEventListener('click', function () {
    editor.reset();
});
```

## Keep content across page reloads

Set [EnablePersistence](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_EnablePersistence) to `true` to save the editor content in the browser's local storage and restore it when the page reloads. Give each editor host element a unique `id`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-keep-content-across-page-reloads/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/editor-value-keep-content-across-page-reloads/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Extensions](./extensions)
* [Events](./events)
* [Methods](./methods)

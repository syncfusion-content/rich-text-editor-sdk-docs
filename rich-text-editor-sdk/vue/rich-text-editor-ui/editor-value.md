---
layout: post
title: Editor Value in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to set, get and track content in the Vue Modern Rich Text Editor using JSON, HTML or Markdown, change events and form support.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Editor Value in Vue Modern Rich Text Editor

The Modern Rich Text Editor keeps its content in a structured document. You can load and read that content as JSON, HTML or Markdown, listen for content and selection changes, and submit the content with an HTML form.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Choose a value format

The `valueFormat` property sets the format of the `value` property and of the `value` field in the `change` event. The default format is `json`.

| `valueFormat` | Type of `value` | Requirement |
| --- | --- | --- |
| `json` (default) | `EditorDocument` object | None |
| `html` | HTML string | None |
| `markdown` | Markdown string | `markdownExtension`, which is also part of `standardExtension` |

When `valueFormat` changes at runtime, the editor converts `value` to the new format.

### Load content as JSON

A JSON value is an `EditorDocument` object. Its `children` array holds the block nodes, and each text node can carry marks such as `bold`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-json/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-json/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-json" %}

T> To get a valid JSON document for your own content, load it once as HTML and read it back with `getDocument()`.

### Load content as HTML

Set `valueFormat` to `'html'` to load and save content as an HTML string. The following sample loads a heading and a paragraph from HTML. The editor parses the HTML into its own document and does not render it directly. See [Content is limited to the editor schema](./security#content-is-limited-to-the-editor-schema).

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-html/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-html/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-html" %}

### Load content as Markdown

Load `markdownExtension` before you set `valueFormat` to `markdown`. When you set the `extensions` property, list every extension you need: the example adds `basicExtension` so the default formatting tools stay available.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-markdown/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-markdown/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-load-content-as-markdown" %}

## Set the editor value

Set the initial content with the `value` property, in the format that `valueFormat` names. To replace the content later, assign a new value. The editor replaces the whole document.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.value = '<p>New content loaded from the server.</p>';
```

## Get the editor content

The editor exposes one method per output format. Each method reads the current document, so the result does not depend on `valueFormat` and includes edits that have not raised `change` yet.

| Method | Returns |
| --- | --- |
| `getDocument()` | The content as an `EditorDocument` object, or `null` before the editor is rendered |
| `getHtml()` | The content as an HTML string |
| `getText()` | The plain text of the content, without markup |
| `getMarkdown()` | The content as a Markdown string. Requires `markdownExtension` |

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
// Template: <button @click="getContent">Get content</button>
getContent() {
    console.log(editor.getHtml());
    console.log(editor.getText());
    console.log(editor.getDocument());
}
```

## Update the value property with the save method

The `value` property is updated when the `change` event fires. To update `value` immediately, call `save()`. The method writes the current content to `value` in the configured format and does not raise `change`.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.save();
console.log(editor.value);
```

## Show placeholder text

Use the `placeholder` property to show hint text while the editor is empty. The text disappears when the user starts typing.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-show-placeholder-text/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-show-placeholder-text/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-show-placeholder-text" %}

## Detect content changes with the change event

The `change` event fires after the user stops editing for the time set in `saveInterval`. The default interval is `10000` milliseconds. Each new edit restarts the timer, so a burst of typing raises one event. When the editor loses focus, pending changes are raised at once.

| Argument | Description |
| --- | --- |
| `name` | Always `change` |
| `value` | The current content in the configured format. It is the same as `editor.value` when the event fires |
| `action` | The kind of change: `Insertion`, `Deletion`, `Moved`, `Replaced`, `Update` or `Unknown` |
| `affectedNodes` | The document nodes touched by the latest change |

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-detect-content-changes-change-event/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-detect-content-changes-change-event/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-detect-content-changes-change-event" %}

N> A `saveInterval` of zero, a negative number or `null` falls back to `10000` milliseconds. A new interval applies from the next edit.

## Track selection changes with the selectionChanged event

The `selectionChanged` event fires every time the selection moves, including caret moves that do not change the content. It also fires in read-only mode.

| Argument | Description |
| --- | --- |
| `from`, `to` | Start and end offsets of the selection in the document |
| `empty` | `true` when the selection is a caret with no selected text |
| `text` | The selected text, or an empty string for a caret |
| `selection` | The full selection object. Check `selection.type` before using the offsets, because a selection can also be a node, table cell or whole-document selection |
| `docChanged` | `true` when the same change also edited the document |

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-track-selection-changes-selectionch/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-track-selection-changes-selectionch/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-track-selection-changes-selectionch" %}

## Submit editor content with an HTML form

Set `enableFormSupport` to `true` to submit the editor content with a native HTML form. The editor then adds a hidden `<textarea>` that holds the content and updates it with every `change` event. Clicking a submit button moves focus out of the editor, so pending changes are written before the form is sent.

The textarea takes its `name` from `htmlAttributes.name`, then from the `name` attribute of the host element, then from the host element's `id`. In JSON format, the textarea holds the document as a JSON string.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-submit-editor-content-html-form/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-submit-editor-content-html-form/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-submit-editor-content-html-form" %}

## Reset the editor content

With form support on, a form reset restores the editor to its initial `value`. To do the same from code, call `reset()`. It also works when form support is off. When no initial value was set, `reset()` clears the editor.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
// Template: <button @click="resetContent">Reset</button>
resetContent() {
    editor.reset();
}
```

## Keep content across page reloads

Set `enablePersistence` to `true` to save the editor content in the browser's local storage and restore it when the page reloads. Give each editor host element a unique `id`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-keep-content-across-page-reloads/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-keep-content-across-page-reloads/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/editor-value-keep-content-across-page-reloads" %}

## See also

* [Extensions](./extensions)
* [Events](./events)
* [Methods](./methods)

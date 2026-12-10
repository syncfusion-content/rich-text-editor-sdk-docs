---
layout: post
title: Print in React Modern Rich Text Editor | Syncfusion
description: Learn how to print the content of the React Modern Rich Text Editor from the toolbar or from code, and how to cancel printing.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Print in React Modern Rich Text Editor

Load `printExtension`, which is also part of `standardExtension`, to print the editor content.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add the print toolbar item

Load `printExtension` and add the `Print` item to the toolbar. Clicking it opens the browser's print dialog with the editor content.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/print-add-print-toolbar-item/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/print-add-print-toolbar-item/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/print-add-print-toolbar-item" %}

## Print editor content programmatically

Call `editor.ui.print()` from a click or another user action. It works in read-only and disabled editors too.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
<button onClick={() => editor.ui.print()}>Print</button>
```

N> Browsers open the print window only in response to a user action. The editor can't tell whether the user printed or canceled in the browser's print dialog.

## Cancel printing

Printing runs the `print` command. Cancel it in `beforeCommandExecute`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/print-cancel-printing/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/print-cancel-printing/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/print-cancel-printing" %}

## See also

* [Import and export](../import-and-export)
* [Events](../events)

---
layout: post
title: Print in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to print the content of the JavaScript Modern Rich Text Editor from the toolbar or from code, and how to cancel printing.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Print in JavaScript Modern Rich Text Editor

Load `printExtension`, which is also part of `standardExtension`, to print the editor content.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add the print toolbar item

Load `printExtension` and add the `Print` item to the toolbar. Clicking it opens the browser's print dialog with the editor content.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/print-add-print-toolbar-item/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/print-add-print-toolbar-item/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/print-add-print-toolbar-item" %}

## Print editor content programmatically

Call `editor.ui.print()` from a click or another user action. It works in read-only and disabled editors too.

```javascript
// `editor` is the RichTextEditorUI instance created earlier on this page.
// Needs a <button id="printButton"></button> element on the page.
document.getElementById('printButton').addEventListener('click', function () {
    editor.ui.print();
});
```

N> Browsers open the print window only in response to a user action. The editor can't tell whether the user printed or canceled in the browser's print dialog.

## Cancel printing

Printing runs the `print` command. Cancel it in [`beforeCommandExecute`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforecommandexecute).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/print-cancel-printing/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/print-cancel-printing/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/print-cancel-printing" %}

## See also

* [Import and export](../import-and-export)
* [Events](../events)

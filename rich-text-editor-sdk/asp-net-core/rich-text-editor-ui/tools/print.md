---
layout: post
title: Print in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to print the content of the ASP.NET Core Modern Rich Text Editor from the toolbar or from code, and how to cancel printing.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Print in ASP.NET Core Modern Rich Text Editor

Load `EditorExtension.Print`, which is also part of `EditorExtension.Standard`, to print the editor content.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add the print toolbar item

Load `EditorExtension.Print` and add the `Print` item to the toolbar. Clicking it opens the browser's print dialog with the editor content.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/print-add-print-toolbar-item/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/print-add-print-toolbar-item/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Print editor content programmatically

Call `editor.ui.print()` from a click or another user action. It works in read-only and disabled editors too.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
// Needs a <button id="printButton"></button> element on the page.
document.getElementById('printButton').addEventListener('click', function () {
    editor.ui.print();
});
```

N> Browsers open the print window only in response to a user action. The editor can't tell whether the user printed or canceled in the browser's print dialog.

## Cancel printing

Printing runs the `print` command. Cancel it in `BeforeCommandExecute`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/print-cancel-printing/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/print-cancel-printing/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Import and export](../import-and-export)
* [Events](../events)

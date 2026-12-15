---
layout: post
title: Print in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to print the content of the Angular Modern Rich Text Editor from the toolbar or from code, and how to cancel printing.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Print in Angular Modern Rich Text Editor

Load `printExtension`, which is also part of `standardExtension`, to print the editor content.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add the print toolbar item

Load `printExtension` and add the `Print` item to the toolbar. Clicking it opens the browser's print dialog with the editor content.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/print-add-print-toolbar-item/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/print-add-print-toolbar-item/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/print-add-print-toolbar-item" %}

## Print editor content programmatically

Call `editor.ui.print()` from a click or another user action. It works in read-only and disabled editors too.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
// Template: <button (click)="printContent()">Print</button>
public printContent(): void {
    editor.ui.print();
}
```

N> Browsers open the print window only in response to a user action. The editor can't tell whether the user printed or canceled in the browser's print dialog.

## Cancel printing

Printing runs the `print` command. Cancel it in `beforeCommandExecute`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/print-cancel-printing/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/print-cancel-printing/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/print-cancel-printing" %}

## See also

* [Import and export](../import-and-export)
* [Events](../events)

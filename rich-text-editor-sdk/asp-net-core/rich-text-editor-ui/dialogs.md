---
layout: post
title: Dialogs in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to set the container, modal mode and z-index of dialogs and handle dialog events in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Dialogs in ASP.NET Core Modern Rich Text Editor

The editor opens dialogs for links, images, video, audio, tables, find and replace, and paste options. [DialogSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIDialogSettingsBuilder.html) controls where they appear and how they behave.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Property | Default | Description |
| --- | --- | --- |
| `Target` | `null` | Where dialogs are placed. `null` keeps them in the editor; `'body'` places them on the page body, centered in the window. Also accepts a CSS selector or an element |
| `ModalMode` | `'Auto'` | `'Auto'` is modal on mobile and non-modal on desktop; `'Modal'` always shows an overlay; `'NonModal'` never does |
| `ZIndex` | `1005` | Stacking order of dialogs. The overlay of a modal dialog is one level below |

## Set the dialog container

When the editor is small or inside a scrolling container, place dialogs on the page body so they are not clipped.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/dialogs-set-dialog-container/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/dialogs-set-dialog-container/controller.cs %}
{% endhighlight %}
{% endtabs %}

A selector that doesn't match an element falls back to the editor.

## Prevent a dialog from opening or closing

[BeforeDialogOpen](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeDialogOpen) and [BeforeDialogClose](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeDialogClose) fire before a dialog opens or closes. `args.source` names the feature, such as `Link`, `Image` or `Table`. Set `args.cancel` to `true` to stop the action.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/dialogs-prevent-dialog-opening-closing/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/dialogs-prevent-dialog-opening-closing/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Close a dialog programmatically

`closeDialog()` closes an open insert dialog. Pass `InsertLink`, `InsertImage`, `InsertVideo`, `InsertAudio` or `InsertTable`.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.closeDialog(ej.richtexteditorui.DialogType.InsertLink);
```

## See also

* [Events](./events)
* [Methods](./methods)

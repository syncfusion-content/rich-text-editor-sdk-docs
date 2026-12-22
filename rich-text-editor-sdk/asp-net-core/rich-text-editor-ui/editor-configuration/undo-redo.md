---
layout: post
title: Undo and Redo in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how undo and redo work in the ASP.NET Core Modern Rich Text Editor and how to set the history limit and the grouping interval of changes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Undo and Redo in ASP.NET Core Modern Rich Text Editor

Undo and redo are part of every Modern Rich Text Editor; you don't need to load an extension for them. Add the `Undo` and `Redo` items to the toolbar, or use the keyboard shortcuts.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

## Undo and redo changes

Undo and redo are part of the basic extension, so they work without extra configuration. Add the `Undo` and `Redo` toolbar items to show buttons for them, or use the keyboard shortcuts below.

| Action | Toolbar item | Windows and Linux | macOS |
| --- | --- | --- | --- |
| Undo | `Undo` | Ctrl + Z | Cmd + Z |
| Redo | `Redo` | Ctrl + Shift + Z | Cmd + Shift + Z |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-undo-redo-changes/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-undo-redo-changes/controller.cs %}
{% endhighlight %}
{% endtabs %}

To undo or redo from code, use the command API:

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().undo().apply();
editor.commands().redo().apply();
```

## Set the undo history limit

[UndoRedoSteps](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_UndoRedoSteps) sets how many undo steps the editor keeps. The default is `30`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-set-undo-history-limit/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-set-undo-history-limit/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Group quick changes into one undo step

[UndoRedoTimer](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_UndoRedoTimer) sets the time, in milliseconds, within which adjacent changes of the same kind are grouped into one undo step. The default is `300`. A larger value groups more typing into each step.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Change the undo and redo shortcuts

Use [KeyBindings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_KeyBindings) to replace the default shortcuts.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Methods](../methods)

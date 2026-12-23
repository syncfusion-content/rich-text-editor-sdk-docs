---
layout: post
title: Resizable Editor in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to let users resize the ASP.NET Core Modern Rich Text Editor, set the resize direction and size limits, and handle resize events.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Resizable Editor in ASP.NET Core Modern Rich Text Editor

Load `EditorExtension.Resize` to show a resize handle that lets users drag the editor to a new size. The extension is part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

## Enable editor resizing

The following sample loads `EditorExtension.Resize`. Drag the resize handle to change the editor's height; vertical is the default direction.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-enable-editor-resizing/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-enable-editor-resizing/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Set the resize direction

`ResizeSettings.Direction` sets which way the editor can be resized: `'vertical'` (default), `'horizontal'` or `'both'`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-set-resize-direction/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-set-resize-direction/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Set the minimum and maximum editor size

Use `MinWidth`, `MaxWidth`, `MinHeight` and `MaxHeight` to limit how far the editor can be resized. Each accepts a number in pixels or a CSS size string.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-set-minimum-maximum-editor-size/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-set-minimum-maximum-editor-size/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Handle editor resize events

| Event | Raised | Arguments |
| --- | --- | --- |
| [ResizeStart](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ResizeStart) | When the user starts resizing. Set `args.cancel` to `true` to stop the resize | `element`, `width`, `height`, `cancel` |
| [Resizing](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Resizing) | Continuously while the user drags | `element`, `width`, `height`, `originalWidth`, `originalHeight` |
| [ResizeStop](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ResizeStop) | After the user finishes resizing | `element`, `width`, `height`, `originalWidth`, `originalHeight` |

[Width](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Width) and [Height](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Height) are the current size in pixels; `originalWidth` and `originalHeight` are the size when the resize started.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-handle-editor-resize-events/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/resizable-editor-handle-editor-resize-events/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> The same events are raised when the user resizes an image or a video in the editor.

## See also

* [Full-screen mode](./full-screen)
* [Basic setup](./basic-setup)

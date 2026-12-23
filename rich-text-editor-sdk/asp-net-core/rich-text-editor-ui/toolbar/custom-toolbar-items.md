---
layout: post
title: Custom Toolbar Items in Modern Rich Text Editor | Syncfusion
description: Learn how to add custom buttons to the ASP.NET Core Modern Rich Text Editor toolbar and quick toolbars and handle their clicks with itemClicked.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Custom Toolbar Items in ASP.NET Core Modern Rich Text Editor

You can add your own items to the toolbar next to the built-in ones. A custom item is a toolbar item object with an `actionId` that identifies it.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add a custom toolbar item

Add an object to `ToolbarSettings.Items` with an `actionId` and the usual toolbar item fields, such as `tooltipText`, `prefixIcon` or `text`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/custom-toolbar-items-add-custom-toolbar-item/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/custom-toolbar-items-add-custom-toolbar-item/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Handle custom toolbar item clicks

The `ToolbarSettings.ItemClicked` event fires when the user clicks any toolbar item. Check the item's `id` to run your action. The editor gives a custom item the `actionId` as its `id` when you don't set one.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/custom-toolbar-items-handle-custom-toolbar-item/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/custom-toolbar-items-handle-custom-toolbar-item/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> [ItemClicked](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIToolbarSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIToolbarSettingsBuilder_ItemClicked_) reports the click; it cannot cancel built-in items. To stop a built-in action, cancel its command in `BeforeCommandExecute`.

## Add custom items to quick toolbars

The quick toolbars accept custom items in the same way. Add an object with an `actionId` to `QuickToolbarSettings.Text`, `Image`, `Link`, `Table`, `Video` or `Audio`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/custom-toolbar-items-add-custom-items-quick-tool/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/custom-toolbar-items-add-custom-items-quick-tool/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Toolbar](./toolbar)
* [Quick toolbar](../quick-toolbar)
* [Methods](../methods)

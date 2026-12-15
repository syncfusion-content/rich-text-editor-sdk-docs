---
layout: post
title: Toolbar Types in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn about the Auto, Expanded, MultiRow and Scrollable toolbar types in the ASP.NET Core Modern Rich Text Editor and how each handles overflow items.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Toolbar Types in ASP.NET Core Modern Rich Text Editor

The `ToolbarSettings.Type` property sets how the toolbar shows items that don't fit in one row.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Type | Behavior |
| --- | --- |
| `Auto` (default) | Uses `Scrollable` on touch devices and `Expanded` on desktop |
| `Expanded` | Moves overflow items into a panel that opens below the toolbar |
| `MultiRow` | Wraps the items onto as many rows as needed |
| `Scrollable` | Keeps one row and lets the user scroll it horizontally |

## Auto toolbar

Set `Type` to `'Auto'`, the default, to let the editor choose the layout for the device: `Scrollable` on touch devices and `Expanded` on desktop.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-auto-toolbar/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-auto-toolbar/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Expanded toolbar

Set `Type` to `'Expanded'` to show the items that fit in the toolbar and move the rest into a panel that opens below it from the overflow button.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-expanded-toolbar/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-expanded-toolbar/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Multi-row toolbar

Set `Type` to `'MultiRow'` to wrap items onto as many rows as needed, so every item stays visible.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-multi-row-toolbar/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-multi-row-toolbar/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Scrollable toolbar

Set `Type` to `'Scrollable'` to keep all items in one row and let users scroll the row horizontally.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-scrollable-toolbar/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/toolbar-types-scrollable-toolbar/controller.cs %}
{% endhighlight %}
{% endtabs %}

You can change `Type` at runtime; the toolbar re-renders with the new layout.

## See also

* [Toolbar](./toolbar)

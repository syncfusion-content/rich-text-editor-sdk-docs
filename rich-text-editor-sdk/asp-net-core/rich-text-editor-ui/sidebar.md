---
layout: post
title: Sidebar in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to configure the position, layout, size and responsive behavior of the sidebar in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Sidebar in ASP.NET Core Modern Rich Text Editor

The sidebar is a panel at the side of the editor that hosts features such as AI Assist, comments, track changes and version history. The editor creates it when one of these features opens a panel; you configure its layout with [SidebarSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISidebarSettingsBuilder.html). Only one panel shows at a time, and the header shows the panel's title, a view menu and a close button.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Configure sidebar settings

Use `SidebarSettings` to set where the sidebar opens, how it is laid out and how wide it is. The sidebar hosts panels such as Comments, Changes and History.

| Property | Default | Description |
| --- | --- | --- |
| `Position` | `'Right'` | Shows the sidebar on the `'Left'` or `'Right'` |
| `Type` | `'Push'` | Layout of the sidebar. See below |
| `IsOpen` | `false` | Opens the sidebar when the first panel is added |
| `Width` | `'360px'` | Width of the sidebar |
| `MinHeight` | `'360px'` | Smallest height of the editor while the sidebar is open, when `Height` is `'auto'` |
| `ZIndex` | `1000` | Stacking order when the sidebar overlaps the content |
| `DockBreakpoint` | `'960px'` | In `'Auto'` layout, editor width from which the sidebar is placed beside the content |
| `OverlayBreakpoint` | `'600px'` | In `'Auto'` layout, editor width below which the sidebar covers the content |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/sidebar-configure-sidebar-settings/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/sidebar-configure-sidebar-settings/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Choose a sidebar layout

| `Type` | Layout |
| --- | --- |
| `'Push'` | Places the sidebar beside the content and narrows the content |
| `'Over'` | Shows the sidebar over the content, with a shadow |
| `'Floating'` | Shows the sidebar as a card over the content, with a gap around it |
| `'Auto'` | Picks the layout from the editor's width: beside the content from `DockBreakpoint`, over it between `OverlayBreakpoint` and `DockBreakpoint`, and covering it below `OverlayBreakpoint` |

Users can also switch between the docked and floating views from the view menu in the sidebar header.

## Prevent the sidebar from opening or closing

The [BeforeSidebarOpen](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeSidebarOpen) and [BeforeSidebarClose](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeSidebarClose) events are raised before a panel opens or closes. Set `args.cancel` to `true` to stop it. The following sample logs which panel is opening and in which layout.

| Event | Arguments |
| --- | --- |
| `BeforeSidebarOpen` | `panelId`, `mode`, `cancel` |
| `BeforeSidebarClose` | `panelId`, `mode`, `cancel` |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/sidebar-prevent-sidebar-opening-closing/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/sidebar-prevent-sidebar-opening-closing/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [AI Assist](./ai-assist)
* [Comments](./collaboration/comments)
* [Version history](./collaboration/version-history)

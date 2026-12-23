---
layout: post
title: Sidebar in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to configure the position, layout, size and responsive behavior of the sidebar in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Sidebar in JavaScript Modern Rich Text Editor

The sidebar is a panel at the side of the editor that hosts features such as AI Assist, comments, track changes and version history. The editor creates it when one of these features opens a panel; you configure its layout with [`sidebarSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#sidebarsettings). Only one panel shows at a time, and the header shows the panel's title, a view menu and a close button.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Configure sidebar settings

Use `sidebarSettings` to set where the sidebar opens, how it is laid out and how wide it is. The sidebar hosts panels such as Comments, Changes and History.

| Property | Default | Description |
| --- | --- | --- |
| `position` | `'Right'` | Shows the sidebar on the `'Left'` or `'Right'` |
| `type` | `'Push'` | Layout of the sidebar. See below |
| `isOpen` | `false` | Opens the sidebar when the first panel is added |
| `width` | `'360px'` | Width of the sidebar |
| `minHeight` | `'360px'` | Smallest height of the editor while the sidebar is open, when `height` is `'auto'` |
| `zIndex` | `1000` | Stacking order when the sidebar overlaps the content |
| `dockBreakpoint` | `'960px'` | In `'Auto'` layout, editor width from which the sidebar is placed beside the content |
| `overlayBreakpoint` | `'600px'` | In `'Auto'` layout, editor width below which the sidebar covers the content |

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/sidebar-configure-sidebar-settings/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/sidebar-configure-sidebar-settings/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/sidebar-configure-sidebar-settings" %}

## Choose a sidebar layout

| `type` | Layout |
| --- | --- |
| `'Push'` | Places the sidebar beside the content and narrows the content |
| `'Over'` | Shows the sidebar over the content, with a shadow |
| `'Floating'` | Shows the sidebar as a card over the content, with a gap around it |
| `'Auto'` | Picks the layout from the editor's width: beside the content from `dockBreakpoint`, over it between `overlayBreakpoint` and `dockBreakpoint`, and covering it below `overlayBreakpoint` |

Users can also switch between the docked and floating views from the view menu in the sidebar header.

## Prevent the sidebar from opening or closing

The [`beforeSidebarOpen`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforesidebaropen) and [`beforeSidebarClose`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforesidebarclose) events are raised before a panel opens or closes. Set `args.cancel` to `true` to stop it. The following sample logs which panel is opening and in which layout.

| Event | Arguments |
| --- | --- |
| `beforeSidebarOpen` | `panelId`, `mode`, `cancel` |
| `beforeSidebarClose` | `panelId`, `mode`, `cancel` |

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/sidebar-prevent-sidebar-opening-closing/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/sidebar-prevent-sidebar-opening-closing/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/sidebar-prevent-sidebar-opening-closing" %}

## See also

* [AI Assist](./ai-assist)
* [Comments](./collaboration/comments)
* [Version history](./collaboration/version-history)

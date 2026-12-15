---
layout: post
title: Toolbar Types in Vue Modern Rich Text Editor | Syncfusion
description: Learn about the Auto, Expanded, MultiRow and Scrollable toolbar types in the Vue Modern Rich Text Editor and how each handles overflow items.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Toolbar Types in Vue Modern Rich Text Editor

The `toolbarSettings.type` property sets how the toolbar shows items that don't fit in one row.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Type | Behavior |
| --- | --- |
| `Auto` (default) | Uses `Scrollable` on touch devices and `Expanded` on desktop |
| `Expanded` | Moves overflow items into a panel that opens below the toolbar |
| `MultiRow` | Wraps the items onto as many rows as needed |
| `Scrollable` | Keeps one row and lets the user scroll it horizontally |

## Auto toolbar

Set `type` to `'Auto'`, the default, to let the editor choose the layout for the device: `Scrollable` on touch devices and `Expanded` on desktop.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-auto-toolbar/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-auto-toolbar/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-auto-toolbar" %}

## Expanded toolbar

Set `type` to `'Expanded'` to show the items that fit in the toolbar and move the rest into a panel that opens below it from the overflow button.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-expanded-toolbar/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-expanded-toolbar/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-expanded-toolbar" %}

## Multi-row toolbar

Set `type` to `'MultiRow'` to wrap items onto as many rows as needed, so every item stays visible.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-multi-row-toolbar/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-multi-row-toolbar/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-multi-row-toolbar" %}

## Scrollable toolbar

Set `type` to `'Scrollable'` to keep all items in one row and let users scroll the row horizontally.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-scrollable-toolbar/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-scrollable-toolbar/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/toolbar-types-scrollable-toolbar" %}

You can change `type` at runtime; the toolbar re-renders with the new layout.

## See also

* [Toolbar](./toolbar)

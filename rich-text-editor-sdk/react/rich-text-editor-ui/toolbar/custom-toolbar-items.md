---
layout: post
title: Custom Toolbar Items in React Modern Rich Text Editor | Syncfusion
description: Learn how to add custom buttons to the React Modern Rich Text Editor toolbar and quick toolbars and handle their clicks with itemClicked.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Custom Toolbar Items in React Modern Rich Text Editor

You can add your own items to the toolbar next to the built-in ones. A custom item is a toolbar item object with an `actionId` that identifies it.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add a custom toolbar item

Add an object to [`toolbarSettings.items`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings#items) with an `actionId` and the usual toolbar item fields, such as `tooltipText`, `prefixIcon` or `text`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-add-custom-toolbar-item/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-add-custom-toolbar-item/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-add-custom-toolbar-item" %}

## Handle custom toolbar item clicks

The `toolbarSettings.itemClicked` event fires when the user clicks any toolbar item. Check the item's `id` to run your action. The editor gives a custom item the `actionId` as its `id` when you don't set one.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-handle-custom-toolbar-item/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-handle-custom-toolbar-item/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-handle-custom-toolbar-item" %}

N> `itemClicked` reports the click; it cannot cancel built-in items. To stop a built-in action, cancel its command in `beforeCommandExecute`.

## Add custom items to quick toolbars

The quick toolbars accept custom items in the same way. Add an object with an `actionId` to `quickToolbarSettings.text`, `image`, `link`, `table`, `video` or `audio`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-add-custom-items-quick-tool/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-add-custom-items-quick-tool/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/custom-toolbar-items-add-custom-items-quick-tool" %}

## See also

* [Toolbar](./toolbar)
* [Quick toolbar](../quick-toolbar)
* [Methods](../methods)

---
layout: post
title: Links in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to insert, edit and remove hyperlinks in the ASP.NET MVC Modern Rich Text Editor and configure link targets, protocols and auto-linking.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Links in ASP.NET MVC Modern Rich Text Editor

The `Link` toolbar item inserts and edits hyperlinks. Links are part of the basic preset.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Insert a hyperlink

Select text and click **Link**, or press Ctrl + K (Cmd + K on macOS). The link dialog asks for the web address, the text to display and a title, and lets the user choose to open the link in a new window. When the cursor is inside a link, the same shortcut opens the dialog to edit it.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/links-insert-hyperlink/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/links-insert-hyperlink/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Edit, open, copy and remove a link

When the cursor is in a link, the link quick toolbar appears with these items:

| Item | Action |
| --- | --- |
| `Open` | Opens the link |
| `Copy` | Copies the link address |
| `Edit` | Opens the link dialog |
| `Remove` | Removes the link and keeps its text |

To change the items, set `QuickToolbarSettings.Link`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/links-edit-open-copy-remove-link/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/links-edit-open-copy-remove-link/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Configure link settings

Use [`LinkSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUILinkSettings.html) to control how links are created, which target they open in and which protocols are accepted.

| Property | Default | Description |
| --- | --- | --- |
| [`LinkOnPaste`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUILinkSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUILinkSettings_LinkOnPaste) | `true` | Pasting a URL over selected text turns the text into a link |
| [`DefaultTarget`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUILinkSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUILinkSettings_DefaultTarget) | `'_blank'` | Target of new links: `''`, `'_self'`, `'_blank'`, `'_parent'` or `'_top'` |
| [`AutoPrependProtocol`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUILinkSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUILinkSettings_AutoPrependProtocol) | `true` | Adds a protocol to addresses that don't have one, such as `example.com` |
| [`DefaultProtocol`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUILinkSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUILinkSettings_DefaultProtocol) | `'https'` | The protocol added by `AutoPrependProtocol` |
| [`AllowedProtocols`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUILinkSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUILinkSettings_AllowedProtocols) | `['http', 'https', 'mailto', 'tel']` | Protocols the editor accepts. Addresses with other protocols are rejected |

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/links-configure-link-settings/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/links-configure-link-settings/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> [`AllowedProtocols`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUILinkSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUILinkSettings_AllowedProtocols) protects your content from unsafe addresses such as `javascript:` links. Relative addresses, query strings and fragments are always allowed.

## Insert a link programmatically

Use the `link()` command to insert a link at the selection from code. Chain `url()`, `text()` and `target()` to set its properties, then call `apply()`.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().link().url('https://www.syncfusion.com').text('Syncfusion').target('_blank').apply();
```

## See also

* [Quick toolbar](./quick-toolbar)
* [Security](./security)
* [Keyboard shortcuts](./keyboard-shortcuts)

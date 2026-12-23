---
layout: post
title: Links in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert, edit and remove hyperlinks in the JavaScript Modern Rich Text Editor and configure link targets, protocols and auto-linking.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Links in JavaScript Modern Rich Text Editor

The `Link` toolbar item inserts and edits hyperlinks. Links are part of the basic preset.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Insert a hyperlink

Select text and click **Link**, or press Ctrl + K (Cmd + K on macOS). The link dialog asks for the web address, the text to display and a title, and lets the user choose to open the link in a new window. When the cursor is inside a link, the same shortcut opens the dialog to edit it.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-insert-hyperlink/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-insert-hyperlink/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-insert-hyperlink" %}

## Edit, open, copy and remove a link

When the cursor is in a link, the link quick toolbar appears with these items:

| Item | Action |
| --- | --- |
| `Open` | Opens the link |
| `Copy` | Copies the link address |
| `Edit` | Opens the link dialog |
| `Remove` | Removes the link and keeps its text |

To change the items, set [`quickToolbarSettings.link`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/quicktoolbarsettings#link).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-edit-open-copy-remove-link/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-edit-open-copy-remove-link/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-edit-open-copy-remove-link" %}

## Configure link settings

Use [`linkSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/linksettings) to control how links are created, which target they open in and which protocols are accepted.

| Property | Default | Description |
| --- | --- | --- |
| [`linkOnPaste`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/linksettings#linkonpaste) | `true` | Pasting a URL over selected text turns the text into a link |
| [`defaultTarget`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/linksettings#defaulttarget) | `'_blank'` | Target of new links: `''`, `'_self'`, `'_blank'`, `'_parent'` or `'_top'` |
| [`autoPrependProtocol`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/linksettings#autoprependprotocol) | `true` | Adds a protocol to addresses that don't have one, such as `example.com` |
| [`defaultProtocol`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/linksettings#defaultprotocol) | `'https'` | The protocol added by `autoPrependProtocol` |
| [`allowedProtocols`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/linksettings#allowedprotocols) | `['http', 'https', 'mailto', 'tel']` | Protocols the editor accepts. Addresses with other protocols are rejected |

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-configure-link-settings/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-configure-link-settings/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/links-configure-link-settings" %}

N> `allowedProtocols` protects your content from unsafe addresses such as `javascript:` links. Relative addresses, query strings and fragments are always allowed.

## Insert a link programmatically

Use the `link()` command to insert a link at the selection from code. Chain `url()`, `text()` and `target()` to set its properties, then call `apply()`.

```javascript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().link().url('https://www.syncfusion.com').text('Syncfusion').target('_blank').apply();
```

## See also

* [Quick toolbar](./quick-toolbar)
* [Security](./security)
* [Keyboard shortcuts](./keyboard-shortcuts)

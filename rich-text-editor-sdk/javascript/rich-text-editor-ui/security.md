---
layout: post
title: Security in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how the JavaScript Modern Rich Text Editor keeps content safe with a strict schema, link protocol rules and paste cleanup, and Check your server too.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Security in JavaScript Modern Rich Text Editor

The Modern Rich Text Editor protects the content in the browser in several ways. Always validate and sanitize content on your server as well, because a client can send any data.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Content is limited to the editor schema

The editor stores content as a structured document. When you load HTML through the `value` property, the editor parses it into that document and does not insert the HTML into the page. Only the nodes, marks and attributes defined by the loaded extensions are kept, so unknown elements and attributes are dropped. For example, `<script>` tags and event-handler attributes such as `onclick`, `onmouseover` and `onerror` are not kept. This is schema-based HTML filtering, not a complete HTML sanitizer. Pasted content is cleaned separately, as described in [Clean pasted content](#clean-pasted-content). Content edited in the [source code view](./tools/source-code-view) is checked the same way: `<script>` tags, `on*` event attributes and `javascript:` links are removed.

## Restrict link protocols

[`linkSettings.allowedProtocols`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/linksettings#allowedprotocols) lists the protocols accepted for links. The default is `['http', 'https', 'mailto', 'tel']`, so links such as `javascript:` are rejected.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/security-restrict-link-protocols/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/security-restrict-link-protocols/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/security-restrict-link-protocols" %}

Video and audio links are checked by the editor before they can be inserted.

## Clean pasted content

[Paste cleanup](./paste-cleanup) removes unsupported and unsafe markup from pasted content. Use `pasteCleanupSettings.deniedTags` and `deniedAttrs` to remove more.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/security-clean-pasted-content/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/security-clean-pasted-content/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/security-clean-pasted-content" %}

## Control file uploads

Limit the files users can insert with [`allowedTypes`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#allowedtypes) and [`maxFileSize`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#maxfilesize) in [`imageSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings), [`videoSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#videosettings) and [`audioSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#audiosettings). Check the type and size again on your upload endpoint, and use [`fileUploading`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileuploading) to send an authentication token. See [File upload events](./media/file-upload-events).

## Protect AI service keys

When you use [AI Assist](./ai-assist), keep your AI service key on your server and point the provider to your own endpoint.

## See also

* [Links](./links)
* [Paste cleanup](./paste-cleanup)
* [Images](./media/images)

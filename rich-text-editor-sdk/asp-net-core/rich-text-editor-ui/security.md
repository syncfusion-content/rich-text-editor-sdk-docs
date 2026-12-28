---
layout: post
title: Security in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how the ASP.NET Core Modern Rich Text Editor keeps content safe using a strict schema, link protocol rules and paste cleanup, plus server-side checks.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Security in ASP.NET Core Modern Rich Text Editor

The Modern Rich Text Editor protects the content in the browser in several ways. Always validate and sanitize content on your server as well, because a client can send any data.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Content is limited to the editor schema

The editor stores content as a structured document. When you load HTML through the `Value` property, the editor parses it into that document and does not insert the HTML into the page. Only the nodes, marks and attributes defined by the loaded extensions are kept, so unknown elements and attributes are dropped. For example, `<script>` tags and event-handler attributes such as `onclick`, `onmouseover` and `onerror` are not kept. This is schema-based HTML filtering, not a complete HTML sanitizer. Pasted content is cleaned separately, as described in [Clean pasted content](#clean-pasted-content). Content edited in the [source code view](./tools/source-code-view) is checked the same way: `<script>` tags, `on*` event attributes and `javascript:` links are removed.

## Restrict link protocols

`LinkSettings.AllowedProtocols` lists the protocols accepted for links. The default is `['http', 'https', 'mailto', 'tel']`, so links such as `javascript:` are rejected.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/security-restrict-link-protocols/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/security-restrict-link-protocols/controller.cs %}
{% endhighlight %}
{% endtabs %}

Video and audio links are checked by the editor before they can be inserted.

## Clean pasted content

[Paste cleanup](./paste-cleanup) removes unsupported and unsafe markup from pasted content. Use `PasteCleanupSettings.DeniedTags` and `DeniedAttrs` to remove more.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/security-clean-pasted-content/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/security-clean-pasted-content/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Control file uploads

Limit the files users can insert with [AllowedTypes](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettings_AllowedTypes) and [MaxFileSize](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettings_MaxFileSize) in [ImageSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettings.html), [VideoSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVideoSettings.html) and [AudioSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIAudioSettings.html). Check the type and size again on your upload endpoint, and use [FileUploading](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileUploading) to send an authentication token. See [File upload events](./media/file-upload-events).

## Protect AI service keys

When you use [AI Assist](./ai-assist), keep your AI service key on your server and point the provider to your own endpoint.

## See also

* [Links](./links)
* [Paste cleanup](./paste-cleanup)
* [Images](./media/images)

---
layout: post
title: Paste Cleanup in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to clean content pasted from Word, Office, Google Docs and web pages in the TypeScript Modern Rich Text Editor and control paste options.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Paste Cleanup in TypeScript Modern Rich Text Editor

Paste cleanup processes content pasted from other applications so it fits the editor. It detects the source, such as Microsoft Word, Excel, PowerPoint, Outlook, Google Docs or a web page, removes unsupported or unsafe markup, and keeps the formatting the editor supports. Load `pasteCleanupExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-paste-cleanup/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-paste-cleanup/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-paste-cleanup" %}

## Configure paste cleanup settings

| Property | Default | Description |
| --- | --- | --- |
| `prompt` | `false` | Asks the user how to paste each time |
| `keepFormat` | `true` | Keeps the supported formatting of the pasted content |
| `plainText` | `false` | Pastes everything as plain text |
| `deniedTags` | `null` | Tags removed from pasted content, such as `'iframe'` |
| `deniedAttrs` | `null` | Attributes removed from pasted content, such as `'style'` or `'class'` |

## Show the paste options prompt

With `prompt` set to `true`, a dialog asks the user how to paste:

* **Keep formatting** keeps the supported formatting.
* **Clean formatting** keeps the structure (headings, lists, tables, links) and removes styles.
* **Plain text** pastes the text only.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-show-paste-options-prompt/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-show-paste-options-prompt/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-show-paste-options-prompt" %}

## Paste as plain text

Set `plainText` to `true` to always paste plain text. Users can also paste plain text once with Ctrl + Shift + V (Cmd + Shift + V on macOS).

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-paste-as-plain-text/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-paste-as-plain-text/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-paste-as-plain-text" %}

## Remove denied tags and attributes

Use `deniedTags` to remove elements, and `deniedAttrs` to remove attributes, from content pasted from other sources. In the following sample, pasted `iframe`, `object` and `form` elements are removed, and the `class`, `id` and `title` attributes are stripped from the rest.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-remove-denied-tags-attributes/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-remove-denied-tags-attributes/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-remove-denied-tags-attributes" %}

## Paste images from external sources

Images in pasted content are kept when they are hosted on the web. Local images, for example from a Word document, are uploaded to [`imageSettings.uploadUrl`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#uploadurl) or stored in the format set by [`imageSettings.saveFormat`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#saveformat). The [`afterPasteCleanup`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#afterpastecleanup) event lists the images found and what happened to each.

## Paste Markdown content

When `markdownExtension` is loaded, Markdown text pasted into the editor is converted into formatted content.

## Customize pasted content with paste cleanup events

| Event | Raised | Arguments |
| --- | --- | --- |
| [`beforePasteCleanup`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforepastecleanup) | Before the content is cleaned. Set `args.value` to replace it | `value`, `pasteSource`, `mode` |
| [`afterPasteCleanup`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#afterpastecleanup) | After the content is cleaned and before it is inserted. Set `args.value` to replace it | `value`, `pasteSource`, `mode`, `images`, `filesData` |

Both events are raised for HTML pastes. A plain-text paste raises neither.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-customize-pasted-content-paste-cle/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-customize-pasted-content-paste-cle/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/paste-cleanup-customize-pasted-content-paste-cle" %}

N> Pasting a URL over selected text creates a link. See [Links](./links).

## See also

* [Images](./media/images)
* [Security](./security)
* [Links](./links)

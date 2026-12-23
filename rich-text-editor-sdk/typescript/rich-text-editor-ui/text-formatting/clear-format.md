---
layout: post
title: Clear Formatting in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to remove inline and block formatting from selected content in the TypeScript Modern Rich Text Editor and configure what clear format removes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Clear Formatting in TypeScript Modern Rich Text Editor

The `ClearFormat` toolbar item removes formatting from the selected content. Load `clearFormatExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Clear formatting from selected text

Load `clearFormatExtension` and add the `ClearFormat` toolbar item. Select formatted text and click **Clear Format** to remove its formatting.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/clear-format-clear-formatting-selected-text/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/clear-format-clear-formatting-selected-text/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/clear-format-clear-formatting-selected-text" %}

The keyboard shortcut is Ctrl + Shift + R (Cmd + Shift + R on macOS). To clear formatting from code, call:

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().clearFormat().apply();
```

## Configure what clear format removes

[`clearFormatSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#clearformatsettings) controls which formatting is removed. The editor reads it each time the command runs, so changes apply at once.

| Property | Default | Removes |
| --- | --- | --- |
| `clearInlineFormat` | `true` | Inline formatting such as bold, italic, underline, strikethrough, fonts and colors |
| `clearBlockFormat` | `false` | Block formatting such as headings, blockquotes, alignment, indentation and lists, turning the blocks back into paragraphs |
| `clearProtectedFormat` | `false` | Formatting that is normally kept, such as hyperlinks |

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/clear-format-configure-what-clear-format-removes/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/clear-format-configure-what-clear-format-removes/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/clear-format-configure-what-clear-format-removes" %}

## See also

* [Inline text formatting](./inline-formats)
* [Format painter](./format-painter)
* [Paste cleanup](../paste-cleanup)

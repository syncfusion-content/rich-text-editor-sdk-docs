---
layout: post
title: Interaction Setup in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to turn Markdown-style auto-format and Tab key indentation on or off in the JavaScript Modern Rich Text Editor with interactionSettings.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Interaction Settings in JavaScript Modern Rich Text Editor

The [`interactionSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#interactionsettings) property controls how the editor reacts to typing shortcuts and the Tab key. It changes only editing behavior, not the saved content format.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./basic-setup#prerequisites).

| Property | Default | Description |
| --- | --- | --- |
| [`enableAutoFormat`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/interactionsettings#enableautoformat) | `true` | Turns Markdown-style typing shortcuts into formatting |
| [`enableTabKeyIndent`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/interactionsettings#enabletabkeyindent) | `true` | Uses the Tab key for indentation inside the editor |

## Turn auto-format on or off

With `enableAutoFormat` on, typing a Markdown-style pattern applies formatting as you type. For example, `# ` at the start of a paragraph makes a heading, and `- ` starts a bulleted list. Set it to `false` to keep these characters as plain text.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/interaction-settings-turn-auto-format-off/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/interaction-settings-turn-auto-format-off/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/interaction-settings-turn-auto-format-off" %}

## Use the Tab key to indent content

With `enableTabKeyIndent` on, pressing Tab inside a paragraph inserts indentation instead of moving focus out of the editor. Set it to `false` to let Tab move focus to the next element on the page.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/interaction-settings-use-tab-key-indent-content/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/interaction-settings-use-tab-key-indent-content/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/interaction-settings-use-tab-key-indent-content" %}

N> Tab at the start of a list item still nests the item when `enableTabKeyIndent` is `false`, because list indentation uses the `indents` and `outdents` keyboard shortcuts. To change that, set [`keyBindings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#keybindings).

## Change interaction settings at runtime

You can change `interactionSettings` after the editor is rendered. The editor rebuilds itself to apply the change: the content is kept, but the undo history restarts. Avoid toggling these settings often.

```javascript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.interactionSettings = { enableAutoFormat: true, enableTabKeyIndent: false };
```

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Lists](../lists)

---
layout: post
title: Interaction Settings in React Modern Rich Text Editor | Syncfusion
description: Learn how to turn Markdown-style auto-format and Tab key indentation on or off in the React Modern Rich Text Editor with interactionSettings.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Interaction Settings in React Modern Rich Text Editor

The [`interactionSettings`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/interactionsettings) property controls how the editor reacts to typing shortcuts and the Tab key. It changes only editing behavior, not the saved content format.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

| Property | Default | Description |
| --- | --- | --- |
| `enableAutoFormat` | `true` | Turns Markdown-style typing shortcuts into formatting |
| `enableTabKeyIndent` | `true` | Uses the Tab key for indentation inside the editor |

## Turn auto-format on or off

With `enableAutoFormat` on, typing a Markdown-style pattern applies formatting as you type. For example, `# ` at the start of a paragraph makes a heading, and `- ` starts a bulleted list. Set it to `false` to keep these characters as plain text.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/interaction-settings-turn-auto-format-off/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/interaction-settings-turn-auto-format-off/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/interaction-settings-turn-auto-format-off" %}

## Use the Tab key to indent content

With `enableTabKeyIndent` on, pressing Tab inside a paragraph inserts indentation instead of moving focus out of the editor. Set it to `false` to let Tab move focus to the next element on the page.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/interaction-settings-use-tab-key-indent-content/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/interaction-settings-use-tab-key-indent-content/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/interaction-settings-use-tab-key-indent-content" %}

N> Tab at the start of a list item still nests the item when `enableTabKeyIndent` is `false`, because list indentation uses the `indents` and `outdents` keyboard shortcuts. To change that, set `keyBindings`.

## Change interaction settings at runtime

You can change `interactionSettings` after the editor is rendered. The editor rebuilds itself to apply the change: the content is kept, but the undo history restarts. Avoid toggling these settings often.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.interactionSettings = { enableAutoFormat: true, enableTabKeyIndent: false };
```

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Lists](../lists)

---
layout: post
title: Blockquote in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to insert and remove blockquotes in the Angular Modern Rich Text Editor from the toolbar, slash commands, Markdown shortcuts and code.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Blockquote in Angular Modern Rich Text Editor

A blockquote sets a passage apart from the surrounding text, typically for quotations. The `Quote` toolbar item is part of the basic preset.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a blockquote

Place the cursor in a paragraph and click **Quote**. Click it again to turn the blockquote back into a paragraph.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/blockquote-insert-blockquote/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/blockquote-insert-blockquote/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/blockquote-insert-blockquote" %}

With [auto-format](../editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing `> ` at the start of a paragraph creates a blockquote.

## Insert a blockquote with slash commands

When `slashCommandExtension` is loaded, type `/` and choose **Blockquote**.

## Insert a blockquote programmatically

Use the `blockQuote()` command to turn the current paragraph into a blockquote from code.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
editor.commands().blockQuote().apply();
```

## See also

* [Block formats](./text-formats)
* [Callout blocks](./callout)

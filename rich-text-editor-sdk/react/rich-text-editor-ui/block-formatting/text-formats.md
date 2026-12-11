---
layout: post
title: Block Formats in React Modern Rich Text Editor | Syncfusion
description: Learn how to apply headings, paragraph formats, text alignment, indentation and horizontal lines in the React Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Block Formats in React Modern Rich Text Editor

Block formats apply to whole paragraphs. This page covers headings, alignment, indentation and horizontal lines.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Apply heading and paragraph formats

The `Formats` dropdown turns the current block into a paragraph or a heading (Heading 1 to Heading 4). It is part of the basic preset. You can also add the single items `Paragraph`, `Heading 1`, `Heading 2`, `Heading 3` and `Heading 4` to the toolbar.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-apply-heading-paragraph-formats/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-apply-heading-paragraph-formats/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-apply-heading-paragraph-formats" %}

With [auto-format](../editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing `# `, `## `, `### ` or `#### ` at the start of a paragraph creates a heading.

## Customize the Formats dropdown

Use the `format` property to set the dropdown items and width. Each item has an `id`, the `text` shown and the `command` it runs.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-customize-formats-dropdown/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-customize-formats-dropdown/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-customize-formats-dropdown" %}

To apply a format from code:

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.commands().heading2().apply();
editor.commands().paragraph().apply();
```

## Align text

Load `alignmentExtension`, which is also part of `standardExtension`. Add the `Alignment` dropdown or the single items `AlignLeft`, `AlignCenter`, `AlignRight` and `AlignJustify`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-align-text/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-align-text/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-align-text" %}

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.commands().setTextAlign().align('center').apply();
```

## Increase and decrease indentation

Load `indentOutdentExtension`, which is also part of `standardExtension`, and add the `Indent` and `Outdent` items. In lists, press Tab to increase the indentation of the current item and Shift + Tab to decrease it.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-increase-decrease-indentation/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-increase-decrease-indentation/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/text-formats-increase-decrease-indentation" %}

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.commands().indent().apply();
editor.commands().outdent().apply();
```

## Insert a horizontal line

The `HorizontalLine` item inserts a divider line. It is part of the basic preset.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.commands().horizontalRule().apply();
```

## See also

* [Blockquote](./blockquote)
* [Callout blocks](./callout)
* [Lists](../lists)
* [Line height](../text-formatting/line-height)

---
layout: post
title: Word Count in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to show live word and character counts, set limits and read counts from code in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Word and Character Count in TypeScript Modern Rich Text Editor

The counter shows a live word and character count at the bottom right of the editor. Load `counterExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Show the word and character count

Load `counterExtension` to show the number of words and characters at the bottom of the editor. The counts update as the user types.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-show-word-character-count/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-show-word-character-count/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-show-word-character-count" %}

## Configure the counter

[`counterSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#countersettings) has a `characters` and a `words` setting. Each takes:

| Field | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Shows the count |
| `limit` | `-1` (no limit) | Largest number allowed |
| `autoTrim` | `true` | Trims content that goes over the limit |

Show only the character count:

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-configure-counter/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-configure-counter/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-configure-counter" %}

## Set a character or word limit

Set `limit` in `counterSettings.characters` or `counterSettings.words` to cap the length of the content. In the following sample, content is limited to 500 characters, with extra characters trimmed automatically (`autoTrim`), and 100 words.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-set-character-word-limit/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-set-character-word-limit/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/word-count-set-character-word-limit" %}

When both counts are turned off, the counter is hidden, but you can still read the counts from code.

## Get the character and word count programmatically

Use the methods of `editor.ui.counter` to read the current counts, for example before saving the content.

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
const characters: number = editor.ui.counter.getCharacterCount();
const words: number = editor.ui.counter.getWordCount();
```

`editor.ui.counter` is `undefined` when `counterExtension` is not loaded.

## See also

* [Editor value](../editor-value)

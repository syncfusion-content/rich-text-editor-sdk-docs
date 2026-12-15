---
layout: post
title: Word and Character Count in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to show live word and character counts, set limits and read counts from code in the Vue Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Word and Character Count in Vue Modern Rich Text Editor

The counter shows a live word and character count at the bottom right of the editor. Load `counterExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Show the word and character count

Load `counterExtension` to show the number of words and characters at the bottom of the editor. The counts update as the user types.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-show-word-character-count/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-show-word-character-count/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-show-word-character-count" %}

## Configure the counter

`counterSettings` has a `characters` and a `words` setting. Each takes:

| Field | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Shows the count |
| `limit` | `-1` (no limit) | Largest number allowed |
| `autoTrim` | `true` | Trims content that goes over the limit |

Show only the character count:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-configure-counter/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-configure-counter/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-configure-counter" %}

## Set a character or word limit

Set `limit` in `counterSettings.characters` or `counterSettings.words` to cap the length of the content. In the following sample, content is limited to 500 characters, with extra characters trimmed automatically (`autoTrim`), and 100 words.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-set-character-word-limit/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-set-character-word-limit/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/word-count-set-character-word-limit" %}

When both counts are turned off, the counter is hidden, but you can still read the counts from code.

## Get the character and word count programmatically

Use the methods of `editor.ui.counter` to read the current counts, for example before saving the content.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
const characters = editor.ui.counter.getCharacterCount();
const words = editor.ui.counter.getWordCount();
```

`editor.ui.counter` is `undefined` when `counterExtension` is not loaded.

## See also

* [Editor value](../editor-value)

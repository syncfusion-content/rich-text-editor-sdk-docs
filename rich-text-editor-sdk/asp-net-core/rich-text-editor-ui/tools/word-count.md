---
layout: post
title: Word Count in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to show live word and character counts, set limits and read counts from code in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Word and Character Count in ASP.NET Core Modern Rich Text Editor

The counter shows a live word and character count at the bottom right of the editor. Load `EditorExtension.Counter`, which is also part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Show the word and character count

Load `EditorExtension.Counter` to show the number of words and characters at the bottom of the editor. The counts update as the user types.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/word-count-show-word-character-count/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/word-count-show-word-character-count/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Configure the counter

[CounterSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICounterSettingsBuilder.html) has a `Characters` and a `Words` setting. Each takes:

| Field | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Shows the count |
| `limit` | `-1` (no limit) | Largest number allowed |
| `autoTrim` | `true` | Trims content that goes over the limit |

Show only the character count:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/word-count-configure-counter/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/word-count-configure-counter/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Set a character or word limit

Set `limit` in `CounterSettings.Characters` or `CounterSettings.Words` to cap the length of the content. In the following sample, content is limited to 500 characters, with extra characters trimmed automatically (`autoTrim`), and 100 words.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/word-count-set-character-word-limit/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/word-count-set-character-word-limit/controller.cs %}
{% endhighlight %}
{% endtabs %}

When both counts are turned off, the counter is hidden, but you can still read the counts from code.

## Get the character and word count programmatically

Use the methods of `editor.ui.counter` to read the current counts, for example before saving the content.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
var characters = editor.ui.counter.getCharacterCount();
var words = editor.ui.counter.getWordCount();
```

`editor.ui.counter` is `undefined` when `EditorExtension.Counter` is not loaded.

## See also

* [Editor value](../editor-value)

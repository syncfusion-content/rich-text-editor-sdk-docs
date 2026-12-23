---
layout: post
title: Code Blocks in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert code blocks, set their languages, copy code and add syntax highlighting in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Code Blocks in JavaScript Modern Rich Text Editor

A code block shows multi-line code in a monospace font, with a header that holds a language picker and a copy button. Load `codeBlockExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a code block

Load `codeBlockExtension`, set the languages users can choose from, and add the `CodeBlock` toolbar item. Place the cursor in a paragraph and click **Code Block** to turn it into a code block.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-insert-code-block/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-insert-code-block/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-insert-code-block" %}

Users can also press Ctrl + Shift + B (Cmd + Shift + B on macOS). With [auto-format](../editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing three backticks at the start of a paragraph creates a code block.

## Configure code block languages

[`codeBlockSettings.languages`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/codeblocksettings#languages) sets the options of the language dropdown in each code block header. Each option has a `label` shown to the user and a `language` value stored in the content. The `codeBlockList` export holds a ready-made list of 15 languages, such as C#, JavaScript, Python and SQL.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-configure-code-block-languages/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-configure-code-block-languages/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-configure-code-block-languages" %}

When `languages` is empty, the header shows the current language without a dropdown. A language value that is not in the list, for example from loaded content, is kept.

## Set the default code block language

[`codeBlockSettings.defaultLanguage`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/codeblocksettings#defaultlanguage) sets the language of new code blocks. The default is `'plaintext'`. Changing it does not affect existing code blocks.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-set-default-code-block-language/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-set-default-code-block-language/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-set-default-code-block-language" %}

To insert a code block or change its language from code:

```javascript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().codeBlock().language('python').apply();
```

## Copy code from a code block

Click the copy button in the code block header to copy its code to the clipboard.

## Add syntax highlighting to code blocks

The editor does not color code itself. Use [`codeBlockSettings.languageChange`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/codeblocksettings#languagechange) to run a highlighting library, such as Prism or highlight.js, when a code block's language changes. The event fires after a change made from the dropdown, from code or by undo and redo.

| Argument | Description |
| --- | --- |
| `language` | The new language |
| `previousLanguage` | The previous language |
| `code` | The plain text of the code block |
| `codeBlock` | The code block element |

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-add-syntax-highlighting-code-blocks/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-add-syntax-highlighting-code-blocks/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/code-block-add-syntax-highlighting-code-blocks" %}

## See also

* [Inline text formatting](../text-formatting/inline-formats)
* [Keyboard shortcuts](../keyboard-shortcuts)

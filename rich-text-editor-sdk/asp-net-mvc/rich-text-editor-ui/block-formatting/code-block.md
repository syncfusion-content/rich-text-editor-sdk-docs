---
layout: post
title: Code Block in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to insert code blocks, set their languages, copy code and add syntax highlighting in the ASP.NET MVC Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Code Block in ASP.NET MVC Modern Rich Text Editor

A code block shows multi-line code in a monospace font, with a header that holds a language picker and a copy button. Load `EditorExtension.CodeBlock`, which is also part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a code block

Load `EditorExtension.CodeBlock`, set the languages users can choose from, and add the `CodeBlock` toolbar item. Place the cursor in a paragraph and click **Code Block** to turn it into a code block.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-insert-code-block/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-insert-code-block/controller.cs %}
{% endhighlight %}
{% endtabs %}

Users can also press Ctrl + Shift + B (Cmd + Shift + B on macOS). With [auto-format](../editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing three backticks at the start of a paragraph creates a code block.

## Configure code block languages

[`CodeBlockSettings.Languages`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICodeBlockSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUICodeBlockSettings_Languages) sets the options of the language dropdown in each code block header. Each option has a `label` shown to the user and a `language` value stored in the content. The `codeBlockList` export holds a ready-made list of 15 languages, such as C#, JavaScript, Python and SQL.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-configure-code-block-languages/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-configure-code-block-languages/controller.cs %}
{% endhighlight %}
{% endtabs %}

When `Languages` is empty, the header shows the current language without a dropdown. A language value that is not in the list, for example from loaded content, is kept.

## Set the default code block language

[`CodeBlockSettings.DefaultLanguage`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICodeBlockSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUICodeBlockSettings_DefaultLanguage) sets the language of new code blocks. The default is `'plaintext'`. Changing it does not affect existing code blocks.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-set-default-code-block-language/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-set-default-code-block-language/controller.cs %}
{% endhighlight %}
{% endtabs %}

To insert a code block or change its language from code:

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().codeBlock().language('python').apply();
```

## Copy code from a code block

Click the copy button in the code block header to copy its code to the clipboard.

## Add syntax highlighting to code blocks

The editor does not color code itself. Use [`CodeBlockSettings.LanguageChange`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICodeBlockSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUICodeBlockSettings_LanguageChange) to run a highlighting library, such as Prism or highlight.js, when a code block's language changes. The event fires after a change made from the dropdown, from code or by undo and redo.

| Argument | Description |
| --- | --- |
| `language` | The new language |
| `previousLanguage` | The previous language |
| `code` | The plain text of the code block |
| `codeBlock` | The code block element |

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-add-syntax-highlighting-code-blocks/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/code-block-add-syntax-highlighting-code-blocks/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Inline text formatting](../text-formatting/inline-formats)
* [Keyboard shortcuts](../keyboard-shortcuts)

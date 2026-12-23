---
layout: post
title: Interactions in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to turn Markdown-style auto-format and Tab key indentation on or off in the ASP.NET MVC Modern Rich Text Editor with interactionSettings.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Interaction Settings in ASP.NET MVC Modern Rich Text Editor

The [`InteractionSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettings.html) property controls how the editor reacts to typing shortcuts and the Tab key. It changes only editing behavior, not the saved content format.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

| Property | Default | Description |
| --- | --- | --- |
| [`EnableAutoFormat`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIInteractionSettings_EnableAutoFormat) | `true` | Turns Markdown-style typing shortcuts into formatting |
| [`EnableTabKeyIndent`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIInteractionSettings_EnableTabKeyIndent) | `true` | Uses the Tab key for indentation inside the editor |

## Turn auto-format on or off

With [`EnableAutoFormat`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIInteractionSettings_EnableAutoFormat) on, typing a Markdown-style pattern applies formatting as you type. For example, `# ` at the start of a paragraph makes a heading, and `- ` starts a bulleted list. Set it to `false` to keep these characters as plain text.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/interaction-settings-turn-auto-format-off/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/interaction-settings-turn-auto-format-off/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Use the Tab key to indent content

With [`EnableTabKeyIndent`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIInteractionSettings_EnableTabKeyIndent) on, pressing Tab inside a paragraph inserts indentation instead of moving focus out of the editor. Set it to `false` to let Tab move focus to the next element on the page.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/interaction-settings-use-tab-key-indent-content/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/interaction-settings-use-tab-key-indent-content/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> Tab at the start of a list item still nests the item when [`EnableTabKeyIndent`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIInteractionSettings_EnableTabKeyIndent) is `false`, because list indentation uses the `indents` and `outdents` keyboard shortcuts. To change that, set [`KeyBindings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_KeyBindings).

## Change interaction settings at runtime

You can change `InteractionSettings` after the editor is rendered. The editor rebuilds itself to apply the change: the content is kept, but the undo history restarts. Avoid toggling these settings often.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.interactionSettings = { enableAutoFormat: true, enableTabKeyIndent: false };
```

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Lists](../lists)

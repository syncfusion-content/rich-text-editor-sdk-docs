---
layout: post
title: Callout Blocks in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to insert info, success, warning, error and note callout blocks in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Callout Blocks in ASP.NET Core Modern Rich Text Editor

A callout is a highlighted block that draws attention to a tip, warning or note. Load `EditorExtension.Callout`, which is also part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a callout block

Add the `Callout` item to show a dropdown of all callout types, or add the type items directly.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/callout-insert-callout-block/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/callout-insert-callout-block/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Callout types

The editor offers five callout types, each with its own toolbar item and slash command item. The following sample adds three of them to the toolbar.

| Type | Toolbar item | Slash command item |
| --- | --- | --- |
| Info | `CalloutInfo` | `Info` |
| Success | `CalloutSuccess` | `Success` |
| Warning | `CalloutWarning` | `Warning` |
| Error | `CalloutError` | `Error` |
| Note | `CalloutNote` | `Note` |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/callout-callout-types/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/callout-callout-types/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Insert a callout programmatically

Use the `callout()` command to turn the current paragraph into a callout from code. Pass the callout variant to `callout()`.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().callout().callout('warning').apply();
```

The variant is one of `'info'`, `'success'`, `'warning'`, `'error'` or `'note'`.

## See also

* [Blockquote](./blockquote)
* [Slash commands](../slash-command)

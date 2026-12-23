---
layout: post
title: Globalization in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to localize the ASP.NET Core Modern Rich Text Editor UI text and enable right-to-left (RTL) support for languages such as Arabic and Hebrew.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Globalization in ASP.NET Core Modern Rich Text Editor

Globalization covers translating the editor's UI text into other languages and showing the editor right to left.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Localize the editor

The editor's toolbar tooltips, dialog labels, buttons and messages are in English by default. To show them in another language, load the translations with `L10n.load` under the `richtexteditor-ui` key, and set the [Locale](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Locale) property.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/globalization-localize-editor/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/globalization-localize-editor/controller.cs %}
{% endhighlight %}
{% endtabs %}

Keys you don't translate fall back to English. You can change `Locale` at runtime; the toolbar and quick toolbars update.

## Locale keys

Each built-in item and dialog has a key, for example `bold`, `insertImage`, `dialogInsert`, `pasteCleanupPrompt` or `aiPromptPlaceholder`. The full list of keys and their English text is in the [Syncfusion locale repository](https://github.com/syncfusion/ej2-locale) under `richtexteditor-ui`.

## Right-to-left support

Set [EnableRtl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_EnableRtl) to `true` for right-to-left languages such as Arabic and Hebrew. The editor layout, toolbar and content direction are flipped.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/globalization-right-left-support/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/globalization-right-left-support/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Accessibility](./accessibility)
* [Appearance](./appearance)

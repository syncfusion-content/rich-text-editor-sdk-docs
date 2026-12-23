---
layout: post
title: Globalization in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to localize the TypeScript Modern Rich Text Editor UI text and enable right-to-left (RTL) support for languages such as Arabic and Hebrew.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Globalization in TypeScript Modern Rich Text Editor

Globalization covers translating the editor's UI text into other languages and showing the editor right to left.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Localize the editor

The editor's toolbar tooltips, dialog labels, buttons and messages are in English by default. To show them in another language, load the translations with `L10n.load` under the `richtexteditor-ui` key, and set the [`locale`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#locale) property.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/globalization-localize-editor/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/globalization-localize-editor/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/globalization-localize-editor" %}

Keys you don't translate fall back to English. You can change `locale` at runtime; the toolbar and quick toolbars update.

## Locale keys

Each built-in item and dialog has a key, for example `bold`, `insertImage`, `dialogInsert`, `pasteCleanupPrompt` or `aiPromptPlaceholder`. The full list of keys and their English text is in the [Syncfusion locale repository](https://github.com/syncfusion/ej2-locale) under `richtexteditor-ui`.

## Right-to-left support

Set [`enableRtl`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#enablertl) to `true` for right-to-left languages such as Arabic and Hebrew. The editor layout, toolbar and content direction are flipped.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/globalization-right-left-support/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/globalization-right-left-support/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/globalization-right-left-support" %}

## See also

* [Accessibility](./accessibility)
* [Appearance](./appearance)

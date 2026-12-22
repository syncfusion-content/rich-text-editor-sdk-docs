---
layout: post
title: Globalization in React Modern Rich Text Editor | Syncfusion
description: Learn how to localize the React Modern Rich Text Editor UI text and enable right-to-left (RTL) support for languages such as Arabic and Hebrew.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Globalization in React Modern Rich Text Editor

Globalization covers translating the editor's UI text into other languages and showing the editor right to left.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Localize the editor

The editor's toolbar tooltips, dialog labels, buttons and messages are in English by default. To show them in another language, load the translations with `L10n.load` under the `richtexteditor-ui` key, and set the `locale` property.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/globalization-localize-editor/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/globalization-localize-editor/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/globalization-localize-editor" %}

Keys you don't translate fall back to English. You can change [`locale`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#locale) at runtime; the toolbar and quick toolbars update.

## Locale keys

Each built-in item and dialog has a key, for example `bold`, `insertImage`, `dialogInsert`, `pasteCleanupPrompt` or `aiPromptPlaceholder`. The full list of keys and their English text is in the [Syncfusion locale repository](https://github.com/syncfusion/ej2-locale) under `richtexteditor-ui`.

## Right-to-left support

Set [`enableRtl`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#enablertl) to `true` for right-to-left languages such as Arabic and Hebrew. The editor layout, toolbar and content direction are flipped.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/globalization-right-left-support/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/globalization-right-left-support/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/globalization-right-left-support" %}

## See also

* [Accessibility](./accessibility)
* [Appearance](./appearance)

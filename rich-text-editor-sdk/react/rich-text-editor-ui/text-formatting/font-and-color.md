---
layout: post
title: Font and Color in React Modern Rich Text Editor | Syncfusion
description: Learn how to change and customize font family, font size, font color and background color in the React Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Font and Color in React Modern Rich Text Editor

The font and color tools let users change the typeface, size, text color and highlight color of selected text. Each tool is an extension in `standardExtension`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Tool | Toolbar item | Extension | Settings property |
| --- | --- | --- | --- |
| Font family | `FontName` | `fontFamilyExtension` | [`fontFamily`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/fontfamily) |
| Font size | `FontSize` | `fontSizeExtension` | [`fontSize`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/fontsize) |
| Font color | `FontColor` | `fontColorExtension` | [`fontColor`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/fontcolor) |
| Background color | `BackgroundColor` | `backgroundColorExtension` | [`backgroundColor`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/backgroundcolor) |

## Change the font family

Load `fontFamilyExtension` and `fontSizeExtension`, and add the `FontName` and `FontSize` toolbar items. Select text and choose a font or size from the dropdown.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-change-font-family/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-change-font-family/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-change-font-family" %}

The default list contains Default, Arial, Helvetica, Times New Roman and Courier New. `Default` removes the font family so the text uses the editor's font.

## Customize font family items

Set [`fontFamily.items`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/fontfamily#items) to the fonts you want. Each item has a `text` shown in the dropdown and a `value` applied to the text. Use [`fontFamily.width`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/fontfamily#width) to set the dropdown width.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-font-family-items/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-font-family-items/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-font-family-items" %}

N> To use a web font, load it on the page (for example with a Google Fonts link) before you add it to the list.

## Change the font size

The default list contains Default, 8, 10, 12, 14, 16, 18 and 24 pixels.

## Customize font size items

Use the `fontSize` property to replace the sizes in the dropdown and set its width. The following sample offers four sizes and `Default`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-font-size-items/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-font-size-items/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-font-size-items" %}

## Change the font color and background color

`FontColor` changes the color of the text, and `BackgroundColor` highlights it. Both open a color picker. The default font color is `#DC2626` and the default background color is `#FFF7C7`; clicking the main part of the button applies the current color.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-change-font-color-background-color/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-change-font-color-background-color/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-change-font-color-background-color" %}

## Customize the color picker

`fontColor` and `backgroundColor` take the same settings.

| Property | Default | Description |
| --- | --- | --- |
| `default` | `'#DC2626'` (font), `'#FFF7C7'` (background) | Color applied by the main button |
| `mode` | `'Palette'` | `'Palette'` shows preset swatches; `'Picker'` shows a full color picker |
| `columns` | `5` | Number of swatches per row in the palette |
| `preset` | 25 built-in colors | Custom palettes, as an object of named color lists |
| `modeSwitcher` | `false` | Shows a button to switch between palette and picker |
| `showRecentColors` | `true` | Shows the colors the user picked recently |

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-color-picker/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-color-picker/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/font-color-customize-color-picker" %}

## Apply fonts and colors programmatically

Use the font and color commands to format the selected text from code.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.commands().fontName().family('Georgia').apply();
editor.commands().fontSize().size('20px').apply();
editor.commands().fontColor().color('#1D4ED8').apply();
editor.commands().backgroundColor().color('#FFF7C7').apply();
```

## See also

* [Line height](./line-height)
* [Clear formatting](./clear-format)
* [Format painter](./format-painter)

---
layout: post
title: Font and Color in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to change and customize font family, font size, font color and background color in the ASP.NET MVC Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Font and Color in ASP.NET MVC Modern Rich Text Editor

The font and color tools let users change the typeface, size, text color and highlight color of selected text. Each tool is an extension in `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Tool | Toolbar item | Extension | Settings property |
| --- | --- | --- | --- |
| Font family | `FontName` | `EditorExtension.FontFamily` | [`FontFamily`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FontFamily) |
| Font size | `FontSize` | `EditorExtension.FontSize` | [`FontSize`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FontSize) |
| Font color | `FontColor` | `EditorExtension.FontColor` | [`FontColor`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FontColor) |
| Background color | `BackgroundColor` | `EditorExtension.BackgroundColor` | [`BackgroundColor`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BackgroundColor) |

## Change the font family

Load `EditorExtension.FontFamily` and `EditorExtension.FontSize`, and add the `FontName` and `FontSize` toolbar items. Select text and choose a font or size from the dropdown.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-change-font-family/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-change-font-family/controller.cs %}
{% endhighlight %}
{% endtabs %}

The default list contains Default, Arial, Helvetica, Times New Roman and Courier New. `Default` removes the font family so the text uses the editor's font.

## Customize font family items

Set [`FontFamily.Items`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIFontFamily.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIFontFamily_Items) to the fonts you want. Each item has a `text` shown in the dropdown and a `value` applied to the text. Use [`FontFamily.Width`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIFontFamily.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIFontFamily_Width) to set the dropdown width.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-customize-font-family-items/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-customize-font-family-items/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> To use a web font, load it on the page (for example with a Google Fonts link) before you add it to the list.

## Change the font size

The default list contains Default, 8, 10, 12, 14, 16, 18 and 24 pixels.

## Customize font size items

Use the `FontSize` property to replace the sizes in the dropdown and set its width. The following sample offers four sizes and `Default`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-customize-font-size-items/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-customize-font-size-items/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Change the font color and background color

`FontColor` changes the color of the text, and `BackgroundColor` highlights it. Both open a color picker. The default font color is `#DC2626` and the default background color is `#FFF7C7`; clicking the main part of the button applies the current color.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-change-font-color-background-color/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-change-font-color-background-color/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Customize the color picker

`FontColor` and `BackgroundColor` take the same settings.

| Property | Default | Description |
| --- | --- | --- |
| `Default` | `'#DC2626'` (font), `'#FFF7C7'` (background) | Color applied by the main button |
| `Mode` | `'Palette'` | `'Palette'` shows preset swatches; `'Picker'` shows a full color picker |
| `Columns` | `5` | Number of swatches per row in the palette |
| `Preset` | 25 built-in colors | Custom palettes, as an object of named color lists |
| `ModeSwitcher` | `false` | Shows a button to switch between palette and picker |
| [`ShowRecentColors`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIFontColor.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIFontColor_ShowRecentColors) | `true` | Shows the colors the user picked recently |

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-customize-color-picker/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/font-color-customize-color-picker/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Apply fonts and colors programmatically

Use the font and color commands to format the selected text from code.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().fontName().family('Georgia').apply();
editor.commands().fontSize().size('20px').apply();
editor.commands().fontColor().color('#1D4ED8').apply();
editor.commands().backgroundColor().color('#FFF7C7').apply();
```

## See also

* [Line height](./line-height)
* [Clear formatting](./clear-format)
* [Format painter](./format-painter)

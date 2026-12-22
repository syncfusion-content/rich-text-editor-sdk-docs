---
layout: post
title: Toolbar in React Modern Rich Text Editor | Syncfusion
description: Learn how to configure toolbar items, position, floating behavior and runtime updates in the React Modern Rich Text Editor toolbar.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Toolbar in React Modern Rich Text Editor

The toolbar gives users access to the editor's formatting and insert tools. Configure it with the [`toolbarSettings`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings) property.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Property | Default | Description |
| --- | --- | --- |
| [`enable`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings#enable) | `true` | Shows or hides the toolbar |
| [`items`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings#items) | Basic preset items | The items shown in the toolbar, in order |
| [`type`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings#type) | `'Auto'` | How items that don't fit are shown. See [Toolbar types](./toolbar-types) |
| [`position`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings#position) | `'Top'` | Places the toolbar at the `'Top'` or `'Bottom'` of the editor |
| [`enableFloating`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings#enablefloating) | `true` | Keeps the toolbar visible while the page scrolls |
| [`floatingOffset`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/toolbarsettings#floatingoffset) | `0` | Distance in pixels from the top of the viewport for the floating toolbar |

## Configure toolbar items

List the items you want in `toolbarSettings.items`. Use `'|'` to add a separator between groups.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-configure-toolbar-items/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-configure-toolbar-items/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-configure-toolbar-items" %}

N> An item is shown only when its extension is loaded. See [Extensions](../extensions).

## Default toolbar items

When `items` is not set, the toolbar shows the items of the basic preset:

```typescript
['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|', 'Formats', 'Quote', '|',
 'NumberFormatList', 'BulletFormatList', '|', 'Link', '|', 'HorizontalLine', 'InlineCode']
```

## Built-in toolbar items reference

| Group | Items |
| --- | --- |
| History | `Undo`, `Redo` |
| Text styles | `Bold`, `Italic`, `Underline`, `Strikethrough`, `Subscript`, `Superscript`, `InlineCode`, `UpperCase`, `LowerCase` |
| Fonts and colors | `FontName`, `FontSize`, `FontColor`, `BackgroundColor`, `LineHeight` |
| Formatting tools | `ClearFormat`, `FormatPainter` |
| Block formats | `Formats`, `Paragraph`, `Heading 1`, `Heading 2`, `Heading 3`, `Heading 4`, `Quote`, `CodeBlock`, `Collapsible`, `HorizontalLine` |
| Callouts | `Callout`, `CalloutInfo`, `CalloutSuccess`, `CalloutWarning`, `CalloutError`, `CalloutNote` |
| Alignment and indent | `Alignment`, `AlignLeft`, `AlignCenter`, `AlignRight`, `AlignJustify`, `Indent`, `Outdent` |
| Lists | `NumberedList`, `BulletList`, `NumberFormatList`, `BulletFormatList`, `Checklist` |
| Insert | `Link`, `Image`, `Video`, `Audio`, `Table`, `EmojiPicker` |
| Import and export | `Import`, `Export`, `ImportWord`, `ImportHTML`, `ImportMarkdown`, `ExportWord`, `ExportPDF`, `ExportHTML`, `ExportMarkdown`, `Print` |
| Collaboration | `AddComment`, `ViewComments`, `TrackChanges`, `VersionHistory` |
| Tools | `FindReplace`, `SourceCode`, `FullScreen` |
| AI | `AIAssist`, `AIQuickActions` |

## Show or hide the toolbar

Set `toolbarSettings.enable` to `false` to hide the toolbar. The quick toolbar, slash commands and keyboard shortcuts keep working.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-show-hide-toolbar/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-show-hide-toolbar/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-show-hide-toolbar" %}

## Set the toolbar position

Use `toolbarSettings.position` to show the toolbar at the `'Top'` (default) or `'Bottom'` of the editor. The following sample places it at the bottom.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-set-toolbar-position/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-set-toolbar-position/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-set-toolbar-position" %}

## Enable a floating toolbar

With `enableFloating` on, the toolbar stays at the top of the viewport while the user scrolls through a long document. Use `floatingOffset` to leave space for a fixed page header.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-enable-floating-toolbar/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-enable-floating-toolbar/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-enable-floating-toolbar" %}

## Update toolbar items at runtime

Use [`updateToolbarItems()`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#updatetoolbaritems) to change the toolbar without re-rendering the editor. Pass a list of updates, each with an `action`.

| Action | Fields | Description |
| --- | --- | --- |
| `add` | `index`, `item` | Inserts an item at the index |
| `remove` | `index`, `itemId` | Removes an item |
| `show`, `hide` | `itemId` | Shows or hides an item |
| `enable`, `disable` | `itemId` | Enables or disables an item |

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.updateToolbarItems([
    { action: 'add', index: 0, item: 'Table' },
    { action: 'disable', itemId: 'Bold' },
    { action: 'hide', itemId: 'Italic' }
]);
```

`itemId` is the item name for built-in items, such as `'Bold'`, and the `id` (or `actionId`) for custom items.

## Get the toolbar formatting status

The `toolbarSettings.updatedToolbarStatus` event fires when the formatting at the cursor changes. Use it to keep your own UI in sync with the editor. The arguments report the active marks (such as bold and italic), the block formats (such as heading, list or alignment) and the styles (font color, background color, font size, font family and line height).

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-get-toolbar-formatting-status/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-get-toolbar-formatting-status/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/toolbar-get-toolbar-formatting-status" %}

## Navigate the toolbar with the keyboard

Press Alt + F10 in the editor to move focus to the toolbar. Use the arrow keys to move between items, Enter or Space to run an item, and Esc to return to the editor. To change the shortcut, set the `toolbar-focus` key binding.

N> If an item in `toolbarSettings.items` doesn't appear, its extension is probably not loaded. See [Troubleshoot extensions](../extensions#troubleshoot-extensions).

## See also

* [Toolbar types](./toolbar-types)
* [Custom toolbar items](./custom-toolbar-items)
* [Quick toolbar](../quick-toolbar)

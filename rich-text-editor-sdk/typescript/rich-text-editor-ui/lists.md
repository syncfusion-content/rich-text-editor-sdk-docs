---
layout: post
title: Lists in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to create numbered lists, bulleted lists, checklists and nested lists, and customize list styles in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Lists in TypeScript Modern Rich Text Editor

The Modern Rich Text Editor supports numbered lists, bulleted lists and checklists. Numbered and bulleted lists are part of the basic preset; checklists need `checklistExtension`, which is part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Toolbar item | Description |
| --- | --- |
| `NumberedList` | Turns the selection into a numbered list |
| `BulletList` | Turns the selection into a bulleted list |
| `NumberFormatList` | Numbered list with a dropdown of number styles |
| `BulletFormatList` | Bulleted list with a dropdown of bullet styles |
| `Checklist` | Turns the selection into a checklist |

## Create a numbered list

Add the `NumberFormatList` and `BulletFormatList` toolbar items to let users turn paragraphs into numbered or bulleted lists. Select one or more paragraphs and click an item to create the list.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-create-numbered-list/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-create-numbered-list/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-create-numbered-list" %}

Keyboard shortcut: Ctrl + Shift + O (Cmd + Shift + O on macOS). With [auto-format](./editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing `1. ` at the start of a paragraph starts a numbered list.

### Change the number format style

The `NumberFormatList` dropdown offers Number, Lower Greek, Lower Roman, Upper Alpha, Lower Alpha and Upper Roman.

## Create a bulleted list

Keyboard shortcut: Ctrl + Alt + O (Cmd + Option + O on macOS). With auto-format on, typing `- ` or `* ` at the start of a paragraph starts a bulleted list.

### Change the bullet style

The `BulletFormatList` dropdown offers Disc, Circle and Square.

## Customize list style items

Use [`listSettings.numberFormatListItems`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/listsettings#numberformatlistitems) and [`listSettings.bulletFormatListItems`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/listsettings#bulletformatlistitems) to choose the styles in each dropdown. Each item has an `id`, the `text` shown, the `command` (`'setListStyle'`) and the CSS `listType`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-customize-list-style-items/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-customize-list-style-items/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-customize-list-style-items" %}

## Insert a checklist

A checklist shows a checkbox before each item. Users click a checkbox to mark the item done; pressing Enter adds a new unchecked item.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-insert-checklist/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-insert-checklist/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-insert-checklist" %}

### Change the checklist marker style

`listSettings.checklistType` sets the checkbox shape: `'Square'` (default) or `'Circle'`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-change-checklist-marker-style/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-change-checklist-marker-style/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/lists-change-checklist-marker-style" %}

## Create nested lists

Press Tab at the start of a list item to nest it under the item above, and Shift + Tab to move it back out.

## Create lists programmatically

Use the list commands to create and change lists from code. Each command applies to the paragraphs in the selection.

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().numberedList().apply();
editor.commands().bulletList().apply();
editor.commands().setListStyle().listType('lower-roman').apply();
editor.commands().toggleTaskList().apply();
```

## See also

* [Block formats](./block-formatting/text-formats)
* [Interaction settings](./editor-configuration/interaction-settings)
* [Keyboard shortcuts](./keyboard-shortcuts)

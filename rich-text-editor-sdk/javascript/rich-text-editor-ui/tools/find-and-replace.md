---
layout: post
title: Find and Replace in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to find and replace text with match case, whole word and find in selection options in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Find and Replace in JavaScript Modern Rich Text Editor

Find and replace searches the content for text, highlights every match and replaces matches one at a time or all at once. Load `findReplaceExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Open the find and replace dialog

Add the `FindReplace` toolbar item, or press Ctrl + F or Ctrl + H (Cmd + F or Cmd + H on macOS). When a short, single-line selection exists, it is placed in the Find box.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/find-replace-open-find-replace-dialog/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/find-replace-open-find-replace-dialog/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/find-replace-open-find-replace-dialog" %}

## Find text and move between matches

Type the text and press Enter. Every match is highlighted and the counter shows the active match, such as "1 of 5".

| Action | Keyboard |
| --- | --- |
| Next match | Enter or Down Arrow |
| Previous match | Shift + Enter or Up Arrow |
| Close the dialog | Esc |

Searching wraps from the end of the content back to the start.

## Search options

The toggles inside the Find box refine the search:

| Option | Shortcut | Description |
| --- | --- | --- |
| Match case | Alt + C | Matches upper and lower case exactly |
| Match whole word | Alt + W | Matches whole words only, so "cat" does not match "catalog" |
| Find in selection | Alt + L | Searches only the text selected when the dialog opened |

## Replace text

Type the replacement text and click **Replace** to replace the active match and move to the next one, or **Replace All** to replace every match. Replace All is one undo step.

## Find and replace in read-only mode

In a read-only editor, the dialog opens and searching works, but the Replace box and buttons are disabled.

## Change the find and replace shortcuts

Use [`keyBindings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#keybindings) to change the shortcuts that open the dialog. In the following sample, Ctrl+Shift+F opens find and Ctrl+Shift+H opens replace.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/find-replace-change-find-replace-shortcuts/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/find-replace-change-find-replace-shortcuts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/find-replace-change-find-replace-shortcuts" %}

## Prevent the dialog from opening or closing

The dialog raises [`beforeDialogOpen`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforedialogopen) and [`beforeDialogClose`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforedialogclose) with `source` set to `FindReplace`. Set `args.cancel` to `true` to keep it closed or open.

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Dialogs](../dialogs)

---
layout: post
title: Editing Extensions in React Headless Editor | Syncfusion
description: Learn about the editing extensions in the React Headless Editor, such as undo and redo, find and replace, format painter, line height, and word count.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Editing Extensions in React Headless Editor

Editing extensions add the commands, keyboard shortcuts, and runtime behavior that make the editor interactive: history navigation, hint text, alignment, indentation, search, counting, format copying, formatting removal, and line spacing.

## Editing extension list

| Extension | Covers |
|-----------|--------|
| [Undo and Redo](editing/undo-redo) | History stack, `undo` and `redo` commands, `Ctrl/Cmd+Z` and `Ctrl/Cmd+Y` shortcuts. |
| [Placeholder](editing/placeholder) | Hint text in empty nodes with configurable visibility and styling. |
| [Text Alignment](editing/text-align) | `setTextAlign` and `unsetTextAlign` commands, `Ctrl/Cmd+Shift+L/E/R/J` shortcuts. |
| [Indent and Outdent](editing/indent-outdent) | `indent` and `outdent` commands, shape-aware <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> handling. |
| [Find and Replace](editing/find-and-replace) | `setSearchTerm`, `findNext`, `findPrevious`, `replace`, and `replaceAll` commands, and match highlighting. |
| [Character and Word Count](editing/character-and-word-count) | `characters()` and `words()` in `editor.storage.counter`, and optional limits. |
| [Format Painter](editing/format-painter) | `copyFormat` and `pasteFormat` commands, and the `once` and `sticky` modes. |
| [Clear Formatting](editing/clear-formatting) | `clearFormatting` command and the <kbd>Ctrl</kbd>+<kbd>\\</kbd> shortcut. |
| [Line Height](editing/line-height) | `setLineHeight` and `unsetLineHeight` commands. |

The example below mounts an editor with the editing extensions enabled. A toolbar above the editor calls the find and replace, format painter, clear formatting, and line height commands. A status line below the editor shows the word and character count.

{% tabs %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/headless-editor/extensions/editing/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/headless-editor/extensions/editing/app/app.jsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/react/headless-editor/extensions/editing/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/headless-editor/extensions/editing" %}
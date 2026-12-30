---
layout: post
title: Extensions in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to load features in the TypeScript Modern Rich Text Editor with the extensions property, the basic and standard presets and optional extensions.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Extensions in TypeScript Modern Rich Text Editor

In the Modern Rich Text Editor, each feature, such as tables, images or the emoji picker, ships as an extension. You choose the features an editor has by listing their extensions in the [`extensions`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#extensions) property. Features you don't list are not loaded, and their toolbar and slash command items are not shown.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Load extensions with the extensions property

Import the extensions you need from `@syncfusion/ej2-richtexteditor-ui` and pass them to the `extensions` property. Then add their items to the toolbar.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-load-extensions-extensions-property/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-load-extensions-extensions-property/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-load-extensions-extensions-property" %}

N> Set `extensions` when you create the editor. Changing it after the editor is rendered has no effect.

If the same extension appears more than once, for example on its own and inside a preset, the editor loads it once.

## Use the basic extension preset

`basicExtension` loads the extensions for everyday text editing. The editor loads it when `extensions` is not set or is an empty array, so the following two editors are the same.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-use-basic-extension-preset/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-use-basic-extension-preset/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-use-basic-extension-preset" %}

The basic preset contains bold, italic, underline, strikethrough, headings and paragraph formats, blockquote, links, numbered and bulleted lists, inline code and horizontal line. Its default toolbar is:

```typescript
['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|', 'Formats', 'Quote', '|',
 'NumberFormatList', 'BulletFormatList', '|', 'Link', '|', 'HorizontalLine', 'InlineCode']
```

N> The editor shows the same default toolbar with every preset. Loading an extension makes a feature available, but does not add its button. To show the button, add the item to [`toolbarSettings.items`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/toolbarsettings#items).

## Use the standard extension preset

`standardExtension` loads everything in the basic preset plus the full set of built-in editing features, such as tables, images, video, audio, font and color tools, code blocks, callouts, find and replace, import and export, and AI Assist. Use it when you want a full-featured editor without listing each extension.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-use-standard-extension-preset/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-use-standard-extension-preset/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-use-standard-extension-preset" %}

N> The editor shows the same default toolbar with every preset. Loading an extension makes a feature available, but does not add its button. To show the button, add the item to [`toolbarSettings.items`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/toolbarsettings#items).

## Combine a preset with individual extensions

List a preset and individual extensions together to start from the preset and add only what you need.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-combine-preset-individual-extensions/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-combine-preset-individual-extensions/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-combine-preset-individual-extensions" %}

When you list extensions without a preset, the editor loads only those extensions. For example, `extensions: [boldExtension]` gives an editor with bold formatting only.

## Features available in every editor

Some features are part of the editor core and load whatever you put in `extensions`:

* Paragraphs and line breaks
* Undo and redo, configured with [`undoRedoSteps`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#undoredosteps) and [`undoRedoTimer`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#undoredotimer)
* Placeholder text, configured with [`placeholder`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#placeholder)
* Inline styles kept from loaded or pasted content

## Load optional extensions

The following extensions are not part of either preset. Add them to `extensions` when you need them.

| Extension | Feature | Settings property |
| --- | --- | --- |
| [`commentsExtension`](./collaboration/comments) | Comments and comment threads | [`commentSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commentsettings) |
| [`trackChangesExtension`](./collaboration/track-changes) | Track changes with accept and reject | [`trackChangesSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#trackchangessettings) |
| [`versionHistoryExtension`](./collaboration/version-history) | Saved versions with view and restore | [`versionHistorySettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#versionhistorysettings) |
| [`collaborationExtension`](./collaboration/real-time-collaboration) | Real-time collaboration with Yjs | [`collaborationSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#collaborationsettings) |

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-load-optional-extensions/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-load-optional-extensions/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/extensions-load-optional-extensions" %}

## Built-in extensions reference

| Extension | Feature | Preset |
| --- | --- | --- |
| [`boldExtension`](./text-formatting/inline-formats), [`italicExtension`](./text-formatting/inline-formats), [`underlineExtension`](./text-formatting/inline-formats), [`strikeThroughExtension`](./text-formatting/inline-formats) | Basic text styles | Basic |
| [`formatsExtension`](./block-formats/text-formats) | Paragraph and Heading 1–4 formats | Basic |
| [`quoteExtension`](./block-formats/blockquote) | Blockquote | Basic |
| [`linkExtension`](./links/settings) | Hyperlinks | Basic |
| [`listExtension`](./lists) | Numbered and bulleted lists | Basic |
| [`inlineCodeExtension`](./text-formatting/inline-formats) | Inline code | Basic |
| [`horizontalRuleExtension`](./block-formatting/text-formats#insert-a-horizontal-line) | Horizontal line | Basic |
| [`subscriptExtension`](./text-formatting/inline-formats), [`superscriptExtension`](./text-formatting/inline-formats) | Subscript and superscript | Standard |
| [`toUpperCaseExtension`](./text-formatting/inline-formats#change-text-case-to-uppercase-or-lowercase), [`toLowerCaseExtension`](./text-formatting/inline-formats#change-text-case-to-uppercase-or-lowercase) | Change text case | Standard |
| [`fontFamilyExtension`](./text-formatting/font-and-color), [`fontSizeExtension`](./text-formatting/font-and-color) | Font family and font size | Standard |
| [`fontColorExtension`](./text-formatting/font-and-color), [`backgroundColorExtension`](./text-formatting/font-and-color) | Font color and background color | Standard |
| [`lineHeightExtension`](./text-formatting/line-height) | Line height | Standard |
| [`alignmentExtension`](./block-formatting/text-formats#align-text) | Text alignment | Standard |
| [`indentOutdentExtension`](./block-formatting/text-formats#increase-and-decrease-indentation) | Indent and outdent | Standard |
| [`checklistExtension`](./list/checklist) | Checklists | Standard |
| [`calloutExtension`](./block-formats/callout) | Callout blocks | Standard |
| [`codeBlockExtension`](./block-formats/codeblock) | Code blocks | Standard |
| [`collapsibleExtension`](./block-formats/collapsable-heading) | Collapsible headings and paragraphs | Standard |
| [`clearFormatExtension`](./text-formatting/clear-format) | Clear formatting | Standard |
| [`formatPainterExtension`](./text-formatting/format-painter) | Format painter | Standard |
| [`imageExtension`](./media/images) | Images | Standard |
| [`videoExtension`](./media/video) | Video | Standard |
| [`audioExtension`](./media/audio) | Audio | Standard |
| [`tableExtension`](./table) | Tables | Standard |
| [`slashCommandExtension`](./slash-command) | Slash commands | Standard |
| [`emojiExtension`](./smart-editing/emoji-picker) | Emoji picker and special characters | Standard |
| [`mentionExtension`](./smart-editing/mentions) | Mentions | Standard |
| [`pasteCleanupExtension`](./paste-cleanup) | Paste cleanup | Standard |
| [`markdownExtension`](./editor-value) | Markdown value format | Standard |
| [`findReplaceExtension`](./tools/find-and-replace) | Find and replace | Standard |
| [`sourceCodeExtension`](./tools/source-code-view) | Source code view | Standard |
| [`counterExtension`](./tools/word-count) | Word and character count | Standard |
| [`resizeExtension`](./editor-configuration/resizable-editor) | Resizable editor | Standard |
| [`fullScreenExtension`](./editor-configuration/full-screen) | Full-screen mode | Standard |
| [`printExtension`](./tools/print) | Print | Standard |
| [`importExportExtension`](./import-and-export) | Import and export (Word, PDF, HTML, Markdown) | Standard |
| [`aiAssistExtension`](./ai-assist) | AI Assist | Standard |
| [`commentsExtension`](./collaboration/comments) | Comments | Optional |
| [`trackChangesExtension`](./collaboration/track-changes) | Track changes | Optional |
| [`versionHistoryExtension`](./collaboration/version-history) | Version history | Optional |
| [`collaborationExtension`](./collaboration/real-time-collaboration) | Real-time collaboration | Optional |

## Toolbar and slash command items need their extension

Each toolbar, quick toolbar and slash command item belongs to an extension. If an item's extension is not loaded, the editor leaves the item out and logs a warning in the browser console that names the missing extension. Undo, Redo, separators and custom items don't need an extension and are always shown.

For example, `'Table'` in `toolbarSettings.items` is shown only when `tableExtension` or `standardExtension` is loaded.

## Load only the extensions you need

An editor initializes only the features of the extensions it loads. To keep the editor light, start from `basicExtension` and add individual extensions instead of loading `standardExtension` when you need only a few features.

The following table lists the minified and gzipped size of each setup. Sizes are measured with [Bundlejs](https://bundlejs.com) for `@syncfusion/ej2-richtexteditor-ui@36.1.30`. The last row loads `standardExtension` with `trackChangesExtension`, `versionHistoryExtension`, `commentsExtension`, `aiAssistExtension` and `collaborationExtension`.

| Setup | Minified | Gzipped |
| --- | --- | --- |
| `basicExtension` | 712 kB | 200 kB |
| `standardExtension` | 3.15 MB | 825 kB |
| `standardExtension` and all optional extensions | 3.76 MB | 989 kB |

## Troubleshoot extensions

| Problem | Cause and fix |
| --- | --- |
| A toolbar, quick toolbar or slash command item doesn't appear | Its extension is not loaded. Check the browser console for the warning that names the extension, and add it to `extensions` |
| A command from [`commands()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commands) or a feature API does nothing | The extension that owns the command is not loaded. Load it |
| A feature's settings, such as [`tableSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#tablesettings), have no effect | Settings are used only when their extension is loaded |
| The console warns that `extensions` is empty and `basicExtension` is not loaded | No extensions are loaded and the default preset is not available. Set `extensions` to `basicExtension`, a preset or the extensions you need |

## See also

* [Toolbar](./toolbar/toolbar)
* [Slash commands](./slash-command)
* [Create custom extensions](./custom-extensions)

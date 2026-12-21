---
layout: post
title: Nodes and Marks Preview | Angular Headless Editor | Syncfusion
description: A preview that exercises the block nodes and inline marks in the Angular Headless Editor, including callout, collapsible, superscript, subscript, and link.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Nodes and Marks Preview in Angular Headless Editor.

This example demonstrates the built-in **nodes** and **marks** available in the Angular Headless Editor. It includes common text blocks, lists, tables, callouts, collapsible content, and text formatting such as bold, italic, underline, strikethrough, superscript, subscript, inline code, and links.

## Extensions used

The example uses the following extensions:

| Extension              | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `basicExtensions`      | Includes the commonly used nodes and marks.       |
| `tableExtension`       | Adds table support.                               |
| `calloutExtension`     | Adds the callout block.                           |
| `collapsibleExtension` | Adds collapsible content.                         |
| `subscriptExtension`   | Adds the subscript mark.                          |
| `superscriptExtension` | Adds the superscript mark.                        |
| `linkExtension`        | Adds the link mark.                               |
| `mentionExtension`     | Adds the mention node.                            |
| `videoExtension`       | Adds the video node.                              |
| `audioExtension`       | Adds the audio node.                              |

## Nodes

The example demonstrates the following nodes:

| Node             | Description                              |
| ---------------- | ---------------------------------------- |
| `document`       | Defines the root of the document.        |
| `paragraph`      | Adds a paragraph for regular text.       |
| `heading`        | Adds headings from level 1 to 6.         |
| `blockquote`     | Adds a block quote.                      |
| `codeBlock`      | Adds a multi-line code block.            |
| `horizontalRule` | Adds a horizontal divider.               |
| `hardBreak`      | Adds a line break within text.           |
| `bulletList`     | Adds an unordered list.                  |
| `orderedList`    | Adds an ordered list.                    |
| `taskList`       | Adds a checklist.                        |
| `table`          | Adds tables with rows and cells.         |
| `callout`        | Adds a highlighted info box.             |
| `collapsible`    | Adds expandable and collapsible content. |
| `mention`        | Adds an inline mention.                  |
| `video`          | Adds a video from a URL.                 |
| `audio`          | Adds audio from a URL.                   |

The `text` node is also included for text content. Use the buttons above the editor to insert a mention, a video, and an audio clip at the cursor. See [Mention](nodes/mention), [Video](nodes/video), and [Audio](nodes/audio) for the options and commands.

## Marks

The example demonstrates the following marks:

| Mark            | Description                       |
| --------------- | --------------------------------- |
| `bold`          | Makes text bold.                  |
| `italic`        | Makes text italic.                |
| `underline`     | Underlines text.                  |
| `strikethrough` | Adds a strikethrough to text.     |
| `code`          | Formats text as inline code.      |
| `superscript`   | Raises text above the baseline.   |
| `subscript`     | Lowers text below the baseline.   |
| `link`          | Adds a hyperlink to text.         |

The following example registers the required extensions and loads sample content into the editor.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/headless-editor/extensions/nodes/src/app.ts %}
{% endhighlight %}
{% highlight html tabtitle="app.html" %}
{% include code-snippet/rich-text-editor-sdk/angular/headless-editor/extensions/nodes/src/app.html %}
{% endhighlight %}
{% highlight css tabtitle="style.css" %}
{% include code-snippet/rich-text-editor-sdk/angular/headless-editor/extensions/nodes/src/style.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/angular/headless-editor/extensions/nodes" %}

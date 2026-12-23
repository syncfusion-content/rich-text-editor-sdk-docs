---
layout: post
title: Custom Extensions in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to create custom editor extensions with nodes, marks, commands and shortcuts, and custom UI extensions, in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Custom Extensions in JavaScript Modern Rich Text Editor

You can add your own features to the Modern Rich Text Editor with the same extension system the built-in features use. There are two kinds of custom extensions:

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Kind | Create with | Use for |
| --- | --- | --- |
| Editor extension | `editorDefineExtension()` | New content types (nodes and marks), commands, input rules and keyboard shortcuts |
| UI extension | `editorDefineUIExtension()` | UI around the editor, such as a status bar or a custom panel |

Both return a handle that you list in the [`extensions`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#extensions) property, like a built-in extension.

## Create a custom editor extension

`editorDefineExtension()` takes an object with these fields:

| Field | Description |
| --- | --- |
| `name` | Unique name of the extension. Required |
| `priority` | Load order relative to other extensions |
| `nodes` | Block or inline node types the extension adds |
| `marks` | Inline marks the extension adds |
| `domSpecs` | How the nodes and marks are rendered to and parsed from HTML |
| `nodeViews` | Custom renderers for nodes |
| [`commands`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commands) | Commands the extension provides |
| `inputRules` | Typing patterns that trigger formatting |
| `keyboardShortcuts` | Keyboard shortcuts |

Any other field causes an error. The types of these fields, such as `NodeDefinition`, `MarkDefinition`, `Command` and `NodeContent`, are exported from `@syncfusion/ej2-richtexteditor-ui`.

### Add a custom node

This extension adds a `note` block rendered as `<div class="e-note">`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-add-custom-node/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-add-custom-node/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-add-custom-node" %}

### Add a command and a keyboard shortcut

An extension can register commands with `commands` and bind keys to them with `keyboardShortcuts`. In the following sample, the `blockCounter` extension adds a `countBlocks` command and runs it when the user presses Mod+Shift+Y (Ctrl+Shift+Y on Windows, Cmd+Shift+Y on macOS).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-add-command-keyboard-shortcut/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-add-command-keyboard-shortcut/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-add-command-keyboard-shortcut" %}

The handle can't be changed after it is created; to change an extension, call `editorDefineExtension()` again. You can list the same handle in several editors.

## Create a custom UI extension

`editorDefineUIExtension()` takes a `name`, optional `defaultOptions` and a `create(editor, context, options)` function. `create` runs once when the editor renders, after the toolbar is built and before the [`created`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#created) event. It returns an object with a `destroy()` method, which the editor calls when it is destroyed.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-create-custom-ui-extension/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-create-custom-ui-extension/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/custom-extensions-create-custom-ui-extension" %}

### Render templates in a UI extension

`context.renderTemplate(template, data, target)` renders a template into an element and returns a view with `update(data)` and `destroy()`. The template can be a string or, in the Angular, React and Vue wrappers, a framework template. Templates left rendered are cleaned up when the editor is destroyed.

## Add toolbar items for a custom extension

Toolbar and slash command items are not part of an extension. Add a [custom toolbar item](./toolbar/custom-toolbar-items) or a custom slash command item, and run your feature from its click handler.

## Use Headless Editor extensions directly

A Headless Editor extension definition can be listed in `extensions` as is. The editor passes it to the Headless Editor without checking its fields. See [Headless Editor integration](./headless-editor-integration).

## See also

* [Extensions](./extensions)
* [Headless Editor integration](./headless-editor-integration)

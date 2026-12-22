---
layout: post
title: Undo and Redo in React Modern Rich Text Editor | Syncfusion
description: Learn how undo and redo work in the React Modern Rich Text Editor and how to set the history limit and the grouping interval of changes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Undo and Redo in React Modern Rich Text Editor

Undo and redo are part of every Modern Rich Text Editor; you don't need to load an extension for them. Add the `Undo` and `Redo` items to the toolbar, or use the keyboard shortcuts.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

## Undo and redo changes

Undo and redo are part of the basic extension, so they work without extra configuration. Add the `Undo` and `Redo` toolbar items to show buttons for them, or use the keyboard shortcuts below.

| Action | Toolbar item | Windows and Linux | macOS |
| --- | --- | --- | --- |
| Undo | `Undo` | Ctrl + Z | Cmd + Z |
| Redo | `Redo` | Ctrl + Shift + Z | Cmd + Shift + Z |

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-undo-redo-changes/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-undo-redo-changes/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-undo-redo-changes" %}

To undo or redo from code, use the command API:

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.commands().undo().apply();
editor.commands().redo().apply();
```

## Set the undo history limit

[`undoRedoSteps`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#undoredosteps) sets how many undo steps the editor keeps. The default is `30`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-set-undo-history-limit/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-set-undo-history-limit/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-set-undo-history-limit" %}

## Group quick changes into one undo step

[`undoRedoTimer`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#undoredotimer) sets the time, in milliseconds, within which adjacent changes of the same kind are grouped into one undo step. The default is `300`. A larger value groups more typing into each step.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step" %}

## Change the undo and redo shortcuts

Use [`keyBindings`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#keybindings) to replace the default shortcuts.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts" %}

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Methods](../methods)

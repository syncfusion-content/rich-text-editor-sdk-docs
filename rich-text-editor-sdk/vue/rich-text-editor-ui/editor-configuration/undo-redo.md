---
layout: post
title: Undo and Redo in Vue Modern Rich Text Editor | Syncfusion
description: Learn how undo and redo work in the Vue Modern Rich Text Editor and how to set the history limit and the grouping interval of changes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Undo and Redo in Vue Modern Rich Text Editor

Undo and redo are part of every Modern Rich Text Editor; you don't need to load an extension for them. Add the `Undo` and `Redo` items to the toolbar, or use the keyboard shortcuts.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

## Undo and redo changes

Undo and redo are part of the basic extension, so they work without extra configuration. Add the `Undo` and `Redo` toolbar items to show buttons for them, or use the keyboard shortcuts below.

| Action | Toolbar item | Windows and Linux | macOS |
| --- | --- | --- | --- |
| Undo | `Undo` | Ctrl + Z | Cmd + Z |
| Redo | `Redo` | Ctrl + Shift + Z | Cmd + Shift + Z |

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-undo-redo-changes/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-undo-redo-changes/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-undo-redo-changes" %}

To undo or redo from code, use the command API:

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().undo().apply();
editor.commands().redo().apply();
```

## Set the undo history limit

`undoRedoSteps` sets how many undo steps the editor keeps. The default is `30`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-set-undo-history-limit/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-set-undo-history-limit/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-set-undo-history-limit" %}

## Group quick changes into one undo step

`undoRedoTimer` sets the time, in milliseconds, within which adjacent changes of the same kind are grouped into one undo step. The default is `300`. A larger value groups more typing into each step.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-group-quick-changes-into-one-undo-step" %}

## Change the undo and redo shortcuts

Use `keyBindings` to replace the default shortcuts.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/undo-redo-change-undo-redo-shortcuts" %}

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Methods](../methods)

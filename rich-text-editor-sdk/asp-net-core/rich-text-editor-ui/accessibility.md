---
layout: post
title: Accessibility in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn about keyboard navigation, WAI-ARIA support and screen reader support in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Accessibility in ASP.NET Core Modern Rich Text Editor

The Modern Rich Text Editor is designed to be used with a keyboard and with assistive technologies such as screen readers.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Keyboard navigation

* Every toolbar action has a keyboard shortcut or can be reached from the toolbar. Press Alt + F10 to move focus to the toolbar.
* Dialogs, dropdowns, the quick toolbar, the slash command popup, the emoji picker and the sidebar panels can be used with the arrow keys, Tab, Enter and Esc.
* Find and replace options have their own shortcuts (Alt + C, Alt + W, Alt + L).
* The History panel of version history supports the arrow keys, Home, End, Enter, F2 to rename, Delete and Shift + F10 for the menu.

See [Keyboard shortcuts](./keyboard-shortcuts) for the full list, and change any shortcut with [KeyBindings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_KeyBindings).

## WAI-ARIA support

The editor uses WAI-ARIA roles and attributes so assistive technologies can describe it:

* Toolbar items have accessible names from their localized tooltip text, and toggle items report their pressed state.
* Dialogs have the dialog role and a label.
* Checklist checkboxes report their checked state.
* Live regions announce results, for example the number of matches in find and replace.

## Screen reader support

Use [HtmlAttributes](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_HtmlAttributes) to give the editor an accessible name that describes its purpose.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/accessibility-screen-reader-support/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/accessibility-screen-reader-support/controller.cs %}
{% endhighlight %}
{% endtabs %}

Add alternative text to images with the `AltText` item of the image quick toolbar so screen reader users get the same information.

## Right-to-left and localization

Set [EnableRtl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_EnableRtl) and [Locale](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Locale) to support users who read right to left or in other languages. See [Globalization](./globalization).

## See also

* [Keyboard shortcuts](./keyboard-shortcuts)
* [Globalization](./globalization)

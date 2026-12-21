---
layout: post
title: Mentions in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to let users mention people or items by typing a trigger character in the .NET MAUI Rich Text Editor (SfRichTextEditor)
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Mentions in .NET MAUI Rich Text Editor

Mentions let users reference a person or item from a list while they type. When the user types a trigger character, such as `@`, the [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) opens a suggestion popup next to the caret. The user picks an item, and the editor inserts it as a single mention in the content.

## Mention items and trigger character

* **[MentionItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MentionItems)** Type: `IEnumerable?` Default: `null` The items shown in the suggestion popup. The popup does not open when this is `null`. Bindable.
* **[MentionTriggerCharacter](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MentionTriggerCharacter)** Type: `string` Default: `"@"` The single character that opens the suggestion popup. The value must be exactly one non-white-space character. Bindable.

The popup shows up to 25 items whose label starts with the typed text, ignoring case. If the collection implements `INotifyCollectionChanged`, such as `ObservableCollection<T>`, an open popup refreshes when items change.

## Display member path and item template

* **[DisplayMemberPath](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_DisplayMemberPath)** Type: `string?` Default: `null` The property path on each item that provides the label. Use dots for nested properties, for example `Contact.Name`. When not set, the editor uses `ToString()`. Bindable.
* **[MentionItemTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MentionItemTemplate)** Type: `DataTemplate?` Default: `null` A template for each suggestion row. The binding context exposes a `Label` property. When `null`, the editor shows the label as text. Bindable.

## Mention people from a list

The following example binds a list of `Person` objects and shows the name in the suggestions.

{% tabs %}

{% highlight c# %}
using System.Collections.ObjectModel;

public class Person
{
    public string Name { get; set; }
}

public class MentionViewModel
{
    public ObservableCollection<Person> People { get; } = new()
    {
        new Person { Name = "Alice Johnson" },
        new Person { Name = "Bob Smith" },
        new Person { Name = "Carol Davis" }
    };
}

{% endhighlight %}

{% endtabs %}

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
xmlns:local="clr-namespace:MentionSample"

<ContentPage.BindingContext>
    <local:MentionViewModel />
</ContentPage.BindingContext>

<richTextEditor:SfRichTextEditor ShowToolbar="True"
                                 MentionItems="{Binding People}"
                                 DisplayMemberPath="Name"
                                 MentionTriggerCharacter="@" />

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

var viewModel = new MentionViewModel();
BindingContext = viewModel;

Content = new SfRichTextEditor
{
    ShowToolbar = true,
    MentionItems = viewModel.People,
    DisplayMemberPath = nameof(Person.Name),
    MentionTriggerCharacter = "@"
};

{% endhighlight %}

{% endtabs %}

![.NET MAUI Rich Text Editor mention suggestions](images/mentions-suggestion-popup.png)

> **Note:** The editor saves each mention with the item's label as both its text and its identifier. When `TValue` is `HTML`, the `Value` contains `<span data-mention-id="Alice Johnson">@Alice Johnson</span>`. When `TValue` is `Schema`, the mention is a `MentionNode` whose `Attrs.Id` and `Attrs.Label` hold the values. Other properties of your item class are not saved. Use unique labels to tell items apart.

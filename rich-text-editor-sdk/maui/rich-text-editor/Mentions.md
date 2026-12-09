---
layout: post
title: Mentions in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to let users mention people or items by typing a trigger character in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor mention, maui rte at mention, MentionItems, MentionTriggerCharacter, MentionItemTemplate, DisplayMemberPath, maui rte suggestions popup.
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Mentions in .NET MAUI Rich Text Editor

Mentions let users reference a person or item from a list while they type. When the user types a trigger character, such as `@`, the [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) opens a suggestion popup next to the caret. The user picks an item, and the editor inserts it as a single mention in the content.

Use mentions for:

* Email composers that address recipients.
* Comment and review fields that tag team members.
* Notes that link to records from your own data source.

## Key features

* A configurable trigger character. The default is `@`.
* Suggestions from any `IEnumerable` that you bind to the editor.
* Filtering as the user types, with matching on the start of the label, ignoring case.
* A built-in suggestion row, or your own row through a `DataTemplate`.
* Mentions that behave as one unit. The user deletes a mention with a single Backspace or Delete.
* Mentions that are saved in the `Value` as HTML and in the block schema as `MentionNode`.

## How mentions work

1. The user types the trigger character, then optional characters, for example `@al`.
2. The editor filters `MentionItems` with the typed text and shows up to 25 matches in a popup.
3. The user taps a suggestion.
4. The editor replaces the trigger character and typed text with a mention that shows `@` followed by the label.

The popup closes when `MentionItems` is `null`, when no item matches, or when the editor reports that the mention text is no longer active.

## Getting started

Bind a collection to [MentionItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MentionItems) and set [DisplayMemberPath](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_DisplayMemberPath) to the property that holds the text to show.

The following example uses a list of names.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"

<richTextEditor:SfRichTextEditor x:Name="richTextEditor"
                                 ShowToolbar="True"
                                 MentionTriggerCharacter="@">
    <richTextEditor:SfRichTextEditor.MentionItems>
        <x:Array Type="{x:Type x:String}">
            <x:String>Alice Johnson</x:String>
            <x:String>Bob Smith</x:String>
            <x:String>Carol Davis</x:String>
        </x:Array>
    </richTextEditor:SfRichTextEditor.MentionItems>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    MentionTriggerCharacter = "@",
    MentionItems = new List<string> { "Alice Johnson", "Bob Smith", "Carol Davis" }
};

{% endhighlight %}

{% endtabs %}

When `DisplayMemberPath` is not set, the editor calls `ToString()` on each item to get the label.

![.NET MAUI Rich Text Editor mention suggestions](images/mentions-suggestion-popup.png)

## Configure mentions

### Set the trigger character

[MentionTriggerCharacter](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MentionTriggerCharacter) is a string that contains exactly one character and is not white space. The default is `@`. The editor rejects any other value, including an empty string, a string with several characters, or a space.

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor MentionTriggerCharacter="#" />
{% endhighlight %}

{% highlight c# %}
richTextEditor.MentionTriggerCharacter = "#";
{% endhighlight %}

{% endtabs %}

### Provide the suggestions

[MentionItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MentionItems) accepts any `IEnumerable`. The editor reads the collection each time the popup opens or the typed text changes.

* If the collection implements `INotifyCollectionChanged`, such as `ObservableCollection<T>`, the editor refreshes an open popup when items are added or removed.
* The editor shows at most 25 matching items.
* An item matches when its label starts with the typed text. The comparison ignores case. When the user types only the trigger character, all items match, up to the limit.
* For collections of more than 1000 items, the editor filters on a background thread.

### Choose the label

[DisplayMemberPath](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_DisplayMemberPath) names a public instance property on each item. Use dots to reach a nested property, for example `Contact.Name`. The editor uses this text for the popup row, for matching, and for the text of the inserted mention.

If the property does not exist, or you do not set `DisplayMemberPath`, the editor uses `ToString()`.

### Customize the suggestion row

Set [MentionItemTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MentionItemTemplate) to a `DataTemplate` to replace the default row. The binding context of the template exposes a `Label` property that holds the text from `DisplayMemberPath`.

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor MentionItems="{Binding People}"
                                 DisplayMemberPath="Name">
    <richTextEditor:SfRichTextEditor.MentionItemTemplate>
        <DataTemplate>
            <Grid Padding="12,8" ColumnSpacing="8" ColumnDefinitions="Auto,*">
                <Label Text="@" TextColor="Gray" VerticalOptions="Center" />
                <Label Grid.Column="1"
                       Text="{Binding Label}"
                       FontAttributes="Bold"
                       VerticalOptions="Center" />
            </Grid>
        </DataTemplate>
    </richTextEditor:SfRichTextEditor.MentionItemTemplate>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
richTextEditor.MentionItemTemplate = new DataTemplate(() =>
{
    var grid = new Grid
    {
        Padding = new Thickness(12, 8),
        ColumnSpacing = 8,
        ColumnDefinitions =
        {
            new ColumnDefinition(GridLength.Auto),
            new ColumnDefinition(GridLength.Star)
        }
    };

    var label = new Label { FontAttributes = FontAttributes.Bold, VerticalOptions = LayoutOptions.Center };
    label.SetBinding(Label.TextProperty, "Label");

    grid.Add(new Label { Text = "@", TextColor = Colors.Gray, VerticalOptions = LayoutOptions.Center }, 0, 0);
    grid.Add(label, 1, 0);
    return grid;
});
{% endhighlight %}

{% endtabs %}

> **Note:** Each row is 44 device-independent units high. Keep the template content within that height.

## Mention in the saved content

Each mention is saved with the item's label as both its text and its identifier. The editor does not save any other property of your item.

### HTML

When `TValue` is `HTML`, the `Value` contains a `span` with the `data-mention-id` attribute:

```html
<p>Hello <span data-mention-id="Alice Johnson">@Alice Johnson</span>, please review this.</p>
```

The text inside the `span` is `@` followed by the label.

### Block schema

When `TValue` is `Schema`, each mention is a `MentionNode` in the inline content of a block. Read the values from `Attrs`:

* **Attrs.Id** Type: `string?` Default: `null` The identifier of the mention.
* **Attrs.Label** Type: `string?` Default: `null` The label without the trigger character.

For more information about the schema, see [Block schema](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/block-schema).

## API reference

### SfRichTextEditor

* **MentionItems** Type: `IEnumerable?` Default: `null` The items shown in the suggestion popup. The popup does not open when this is `null`. Bindable.

* **DisplayMemberPath** Type: `string?` Default: `null` The property path on each item that provides the label. Bindable.

* **MentionItemTemplate** Type: `DataTemplate?` Default: `null` A template for each suggestion row. When `null`, the editor shows the label as text. Bindable.

* **MentionTriggerCharacter** Type: `string` Default: `"@"` The single character that opens the suggestion popup. Bindable.

### MentionNode and MentionAttrs

* **MentionNode.Attrs** Type: `MentionAttrs` Default: a new `MentionAttrs` The attributes of a mention in the block schema.

* **MentionAttrs.Id** Type: `string?` Default: `null` The identifier of the mention.

* **MentionAttrs.Label** Type: `string?` Default: `null` The display label without the trigger character.

## Example: mention people from a list

This example binds a list of `Person` objects, shows the name in the suggestions, and keeps the HTML content in a view model.

**Person.cs**

{% tabs %}

{% highlight c# %}
public class Person
{
    public string Name { get; set; }
    public string Email { get; set; }

    public Person(string name, string email)
    {
        Name = name;
        Email = email;
    }
}
{% endhighlight %}

{% endtabs %}

**MentionViewModel.cs**

{% tabs %}

{% highlight c# %}
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Runtime.CompilerServices;

public class MentionViewModel : INotifyPropertyChanged
{
    private string _content = "<p>Hi </p>";

    public ObservableCollection<Person> People { get; } = new()
    {
        new Person("Alice Johnson", "alice@example.com"),
        new Person("Bob Smith", "bob@example.com"),
        new Person("Carol Davis", "carol@example.com"),
        new Person("Dan Wilson", "dan@example.com")
    };

    public string Content
    {
        get => _content;
        set
        {
            if (_content != value)
            {
                _content = value;
                OnPropertyChanged();
            }
        }
    }

    public event PropertyChangedEventHandler? PropertyChanged;

    private void OnPropertyChanged([CallerMemberName] string? name = null)
        => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}
{% endhighlight %}

{% endtabs %}

**MainPage**

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
xmlns:local="clr-namespace:MentionSample"

<ContentPage.BindingContext>
    <local:MentionViewModel />
</ContentPage.BindingContext>

<richTextEditor:SfRichTextEditor ShowToolbar="True"
                                 Value="{Binding Content}"
                                 TValue="HTML"
                                 MentionItems="{Binding People}"
                                 DisplayMemberPath="Name"
                                 MentionTriggerCharacter="@" />
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

var viewModel = new MentionViewModel();
BindingContext = viewModel;

var richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    TValue = RichTextEditorValueType.HTML,
    MentionItems = viewModel.People,
    DisplayMemberPath = nameof(Person.Name),
    MentionTriggerCharacter = "@"
};
richTextEditor.SetBinding(SfRichTextEditor.ValueProperty, nameof(MentionViewModel.Content));

Content = richTextEditor;
{% endhighlight %}

{% endtabs %}

Type `@` and then `a` in the editor. The popup shows `Alice Johnson`. Tap it to insert the mention.

## Expected output

After the user types the trigger character, a popup of up to 25 rows appears below the caret. The popup is 260 units wide and up to 260 units high. If there is not enough space below the caret, the popup opens above it. Each row shows the label. After the user taps a row, the popup closes and the content shows `@Alice Johnson` as one unit.

![.NET MAUI Rich Text Editor inserted mention](images/mentions-inserted.png)

## User experience notes and limitations

* The popup opens on all platforms that the editor supports. It uses the Syncfusion .NET MAUI `SfPopup` and `SfListView` controls.
* A mention is atomic. The user cannot edit part of it. Backspace or Delete next to a mention removes the whole mention.
* The editor takes the identifier of a mention from the label. If two items have the same label, their mentions have the same identifier. Use unique labels when you need to tell the people apart in the saved content.
* Your item class is not saved. After the user inserts a mention, only the `Id` and `Label` remain in the content.
* Matching is a "starts with" check on the label. A search for `Smith` does not match `Bob Smith`.
* The editor does not provide a public event for mention selection or insertion. Read `Value` or the block schema to find the mentions in the content.

## Best practices

* Use an `ObservableCollection<T>` when the list changes while the editor is open.
* Give every item a unique label.
* Set `DisplayMemberPath` to a short property, such as a name, so that the label fits in the popup row and the content.
* Choose a trigger character that users do not type often in normal text.

## Related features

* [Getting started](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/getting-started)
* [Block schema](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/block-schema)
* [Customization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/customization)
* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar)

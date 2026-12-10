
public EditorExtension[] Extensions { get; set; }

public void OnGet()
{
    Extensions = new EditorExtension[]
    {
        EditorExtension.Standard,
    };
}

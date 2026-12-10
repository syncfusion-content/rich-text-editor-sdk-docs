
public ActionResult Index()
{
    EditorExtension[] extensions = new EditorExtension[]
    {
        EditorExtension.Standard,
    };
    return View(extensions);
}

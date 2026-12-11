public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] {
            "Undo",
            "Redo",
            "|",
            "Bold",
            "Italic",
            "Underline",
            "|",
            "Formats",
            "|",
            "Link",
            "Image",
            "Table"
        };
        return View();
    }
}

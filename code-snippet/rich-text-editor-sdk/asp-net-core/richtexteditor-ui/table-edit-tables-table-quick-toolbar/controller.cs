public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.quickToolbarSettingsTable = new string[] {
            "Row",
            "Column",
            "|",
            "MergeCells",
            "CellBackgroundColor",
            "Align",
            "VerticalAlign",
            "|",
            "CellProperties",
            "TableProperties",
            "Styles",
            "|",
            "Remove"
        };
        ViewBag.toolbarSettingsItems = new string[] { "Table" };
        return View();
    }
}

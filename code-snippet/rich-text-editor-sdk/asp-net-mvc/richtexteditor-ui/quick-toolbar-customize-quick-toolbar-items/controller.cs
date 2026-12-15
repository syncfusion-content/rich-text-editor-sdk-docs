public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.quickToolbarSettingsImage = new string[] { "AltText", "Caption", "|", "Replace", "Remove" };
        ViewBag.quickToolbarSettingsTable = new string[] {
            "Row",
            "Column",
            "|",
            "MergeCells",
            "CellProperties",
            "TableProperties",
            "|",
            "Remove"
        };
        return View();
    }
}

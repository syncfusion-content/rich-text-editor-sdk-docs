public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.formatPainterSettingsExclude = new {
            blocks = new string[] { "*" },
            attributes = new { textStyle = new string[] { "fontSize" } }
        };
        ViewBag.toolbarSettingsItems = new string[] { "FormatPainter" };
        return View();
    }
}

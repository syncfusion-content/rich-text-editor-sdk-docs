public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.formatPainterSettingsExclude = new {
            blocks = new string[] { "*" },
            attributes = new { textStyle = new string[] { "fontSize" } }
        };
        ViewBag.toolbarSettingsItems = new string[] { "FormatPainter" };
        return View();
    }
}

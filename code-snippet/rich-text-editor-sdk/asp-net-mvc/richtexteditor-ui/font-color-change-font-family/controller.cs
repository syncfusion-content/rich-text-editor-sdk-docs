public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "FontName", "FontSize", "|", "Bold", "Italic" };
        return View();
    }
}

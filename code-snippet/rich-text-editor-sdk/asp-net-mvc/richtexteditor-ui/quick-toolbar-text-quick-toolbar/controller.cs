public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.quickToolbarSettingsText = new string[] { "Bold", "Italic", "Underline", "|", "Formats", "Link" };
        return View();
    }
}

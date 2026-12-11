public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Bold", "Italic", "Underline", "|", "ClearFormat" };
        return View();
    }
}

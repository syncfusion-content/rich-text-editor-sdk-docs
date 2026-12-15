public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "FontColor", "BackgroundColor" };
        return View();
    }
}

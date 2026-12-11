public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.resizeSettingsMinHeight = 200;
        ViewBag.resizeSettingsMaxHeight = 800;
        ViewBag.resizeSettingsMinWidth = 400;
        return View();
    }
}

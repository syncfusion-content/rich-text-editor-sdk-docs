public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "UpperCase", "LowerCase" };
        return View();
    }
}

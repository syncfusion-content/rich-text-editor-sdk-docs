public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Bold", "Italic", "|", "Image" };
        return View();
    }
}

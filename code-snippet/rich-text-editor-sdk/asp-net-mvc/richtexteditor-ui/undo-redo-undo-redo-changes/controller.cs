public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Undo", "Redo", "|", "Bold", "Italic" };
        return View();
    }
}

public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Undo", "Redo", "|", "Bold", "Italic" };
        return View();
    }
}

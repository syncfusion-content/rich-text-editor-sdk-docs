public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.keyBindings = new { find = "ctrl+shift+f", replace = "ctrl+shift+h" };
        return View();
    }
}

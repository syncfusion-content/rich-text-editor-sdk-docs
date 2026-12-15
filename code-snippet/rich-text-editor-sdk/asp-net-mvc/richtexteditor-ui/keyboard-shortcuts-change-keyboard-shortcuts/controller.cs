public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.keyBindings = new { bold = "alt+b", redo = "ctrl+y", link = "ctrl+shift+k" };
        return View();
    }
}

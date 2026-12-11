public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.keyBindings = new { redo = "ctrl+y" };
        return View();
    }
}

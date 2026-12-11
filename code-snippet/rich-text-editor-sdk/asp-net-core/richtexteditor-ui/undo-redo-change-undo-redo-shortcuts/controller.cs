public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.keyBindings = new { redo = "ctrl+y" };
        return View();
    }
}

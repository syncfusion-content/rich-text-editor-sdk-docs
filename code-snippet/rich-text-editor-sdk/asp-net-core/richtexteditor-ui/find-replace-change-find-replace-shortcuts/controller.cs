public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.keyBindings = new { find = "ctrl+shift+f", replace = "ctrl+shift+h" };
        return View();
    }
}

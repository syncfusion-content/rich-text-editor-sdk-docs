public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.keyBindings = new { strikethrough = "" };
        return View();
    }
}

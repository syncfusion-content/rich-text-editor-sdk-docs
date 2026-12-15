using System.Collections.Generic;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.keyBindings = new Dictionary<string, object> { { "full-screen", "ctrl+shift+g" } };
        return View();
    }
}

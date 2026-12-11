using System.Collections.Generic;

public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.keyBindings = new Dictionary<string, object> { { "full-screen", "ctrl+shift+g" } };
        return View();
    }
}

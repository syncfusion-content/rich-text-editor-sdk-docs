using System.Collections.Generic;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.htmlAttributes = new Dictionary<string, object> { { "aria-label", "Article body" } };
        return View();
    }
}

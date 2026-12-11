using System.Collections.Generic;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.htmlAttributes = new Dictionary<string, object> { { "title", "Article editor" }, { "name", "article" } };
        return View();
    }
}

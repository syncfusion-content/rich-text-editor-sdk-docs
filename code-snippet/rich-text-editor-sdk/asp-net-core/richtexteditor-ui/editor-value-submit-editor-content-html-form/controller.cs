using System.Collections.Generic;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.value = "<p>Draft article</p>";
        ViewBag.htmlAttributes = new Dictionary<string, object> { { "name", "article" } };
        return View();
    }
}

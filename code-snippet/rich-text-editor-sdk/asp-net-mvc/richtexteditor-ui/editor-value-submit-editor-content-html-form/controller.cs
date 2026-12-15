using System.Collections.Generic;

public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.value = "<p>Draft article</p>";
        ViewBag.htmlAttributes = new Dictionary<string, object> { { "name", "article" } };
        return View();
    }
}

using System.Collections.Generic;

public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.htmlAttributes = new Dictionary<string, object> { { "aria-label", "Article body" } };
        return View();
    }
}

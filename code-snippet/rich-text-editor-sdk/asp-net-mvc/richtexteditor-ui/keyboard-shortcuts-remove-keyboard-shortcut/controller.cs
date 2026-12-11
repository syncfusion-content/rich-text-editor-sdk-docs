public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.keyBindings = new { strikethrough = "" };
        return View();
    }
}

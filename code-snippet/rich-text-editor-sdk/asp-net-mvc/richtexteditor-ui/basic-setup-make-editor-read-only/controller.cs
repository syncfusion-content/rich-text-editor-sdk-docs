public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.value = "<p>This content cannot be edited.</p>";
        return View();
    }
}

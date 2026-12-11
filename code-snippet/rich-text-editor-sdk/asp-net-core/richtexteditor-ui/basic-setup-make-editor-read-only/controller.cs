public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.value = "<p>This content cannot be edited.</p>";
        return View();
    }
}

public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.value = "<p>Sample content</p>";
        return View();
    }
}

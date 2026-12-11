public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.height = 400;
        return View();
    }
}

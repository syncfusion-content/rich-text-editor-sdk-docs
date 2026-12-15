public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.slashCommandSettingsPopupHeight = 400;
        return View();
    }
}

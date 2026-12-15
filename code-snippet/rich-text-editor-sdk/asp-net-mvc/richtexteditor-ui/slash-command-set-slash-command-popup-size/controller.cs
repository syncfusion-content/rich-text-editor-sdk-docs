public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.slashCommandSettingsPopupHeight = 400;
        return View();
    }
}

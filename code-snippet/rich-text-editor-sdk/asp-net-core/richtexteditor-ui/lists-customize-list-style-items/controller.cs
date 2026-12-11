public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.listSettingsNumberFormatListItems = new object[] {
            new {
                id = "NumberDecimal",
                text = "1, 2, 3",
                command = "setListStyle",
                listType = "decimal"
            },
            new {
                id = "NumberUpperRoman",
                text = "I, II, III",
                command = "setListStyle",
                listType = "upper-roman"
            }
        };
        ViewBag.listSettingsBulletFormatListItems = new object[] {
            new { id = "BulletDisc", text = "Disc", command = "setListStyle", listType = "disc" },
            new {
                id = "BulletSquare",
                text = "Square",
                command = "setListStyle",
                listType = "square"
            }
        };
        ViewBag.toolbarSettingsItems = new string[] { "NumberFormatList", "BulletFormatList" };
        return View();
    }
}

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Moon, 
  Sun, 
  Menu, 
  Github, 
  Twitter, 
  Linkedin, 
  Mail 
} from "lucide-react";

// 导航链接数据 - 与路由对应
const navLinks = [
  { label: "首页", path: "/" },
  { label: "关于", path: "/about" },
  { label: "项目", path: "/projects" },
  { label: "Blog", path: "/Blog" },
  { label: "联系", path: "/contact" }
];

// 社交链接数据
const socialLinks = [
  { icon: <Github className="h-5 w-5" />, href: "https://github.com", label: "GitHub" },
  { icon: <Twitter className="h-5 w-5" />, href: "https://twitter.com", label: "Twitter" },
  { icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: <Mail className="h-5 w-5" />, href: "mailto:hello@example.com", label: "Email" }
];

export function PersonalHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation(); // 获取当前路由信息

  // 监听滚动事件，改变Header样式
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 初始化暗黑模式
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDarkMode(prefersDark);
    if (prefersDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  // 切换暗黑模式
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  // 判断链接是否为当前活动路由
  const isActive = (path: string) => {
    // 首页特殊处理，根路径匹配
    if (path === "/" && location.pathname === "/") return true;
    // 其他路径判断是否以目标路径开头
    return location.pathname.startsWith(path) && path !== "/";
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-sm py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* 个人Logo/名称 - 链接到首页 */}
        <Link 
          to="/" 
          className="text-xl font-bold tracking-tight hover:text-primary transition-colors"
          aria-label="返回首页"
        >
          John Doe
        </Link>
        
        {/* 桌面端导航 */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors relative group ${
                isActive(link.path) ? 'text-primary' : 'hover:text-primary'
              }`}
            >
              {link.label}
              {/* 活动状态下划线 */}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          ))}
          
          {/* 社交链接和主题切换 */}
          <div className="flex items-center gap-4 ml-6">
            {socialLinks.map((social) => (
              <a 
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={social.label !== "Email" ? "_blank" : undefined}
                rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {social.icon}
              </a>
            ))}
            
            {/* 主题切换按钮 */}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleDarkMode}
              className="rounded-full"
              aria-label={isDarkMode ? "切换到亮色模式" : "切换到暗色模式"}
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </nav>
        
        {/* 移动端菜单触发器 */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="打开菜单">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col h-full py-6">
              {/* 移动端Logo */}
              <Link to="/" className="text-xl font-bold mb-8">John Doe</Link>
              
              {/* 移动端导航 */}
              <nav className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path}
                    className={`text-lg font-medium transition-colors py-2 border-b border-border ${
                      isActive(link.path) ? 'text-primary' : 'hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              
              {/* 移动端社交链接和主题切换 */}
              <div className="mt-auto pt-8 border-t">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-medium">主题模式</span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={toggleDarkMode}
                    className="rounded-full"
                    aria-label={isDarkMode ? "切换到亮色模式" : "切换到暗色模式"}
                  >
                    {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </Button>
                </div>
                
                <div>
                  <span className="text-sm font-medium block mb-4">社交链接</span>
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <a 
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        target={social.label !== "Email" ? "_blank" : undefined}
                        rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                        className="p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
    
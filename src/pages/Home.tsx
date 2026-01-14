import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, ExternalLink, BookOpen, Youtube, Code, LayoutList } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Data Structure
type Category = "platform" | "youtube" | "plan";

interface LinkItem {
  url: string;
  label: string;
  category: Category;
  description?: string;
}

const LINKS: LinkItem[] = [
  // Platforms
  { url: "https://leetcode.com/", label: "LeetCode", category: "platform", description: "全球最大的程式解題平台" },
  { url: "https://leetcode.cn/", label: "LeetCode 中文", category: "platform", description: "LeetCode 中國版，有時有獨家題目" },
  { url: "https://www.techinterviewhandbook.org/grind75/", label: "Grind 75", category: "platform", description: "Blind 75 的升級版，自定義學習計畫" },
  { url: "https://neetcode.io/practice/practice/neetcode150", label: "NeetCode 150", category: "platform", description: "涵蓋面試高頻題的 150 題清單" },
  
  // YouTube Channels
  { url: "https://www.youtube.com/@NeetCode", label: "NeetCode", category: "youtube", description: "解釋清晰，涵蓋大量 Python/C++ 解題" },
  { url: "https://www.youtube.com/@GregHogg", label: "Greg Hogg", category: "youtube", description: "專注於 Python 演算法與資料結構" },
  { url: "https://www.youtube.com/@YiJieInMountainView", label: "山景城一姐", category: "youtube", description: "矽谷工程師，中文解說面試題" },
  { url: "https://www.youtube.com/@MyDataDream", label: "Michelle 小梦想家", category: "youtube", description: "資料科學與演算法面試分享" },
  { url: "https://www.youtube.com/@JacobSorber", label: "Jacob Sorber", category: "youtube", description: "深入淺出的 C 語言與系統程式教學" },
  { url: "https://www.youtube.com/@leetcode6882", label: "leetcode 6882", category: "youtube", description: "LeetCode 題目詳細解說" },
  { url: "https://www.youtube.com/@turingplanet4052", label: "图灵星球 Turing Planet", category: "youtube", description: "系統化的計算機科學與面試教學" },

  // Study Plans
  { url: "https://goodwaterwu.github.io/leetcode/leetcode_plan.html", label: "LeetCode Plan", category: "plan", description: "個人整理的 LeetCode 刷題計畫" },
  { url: "https://goodwaterwu.github.io/leetcode/leetcode_hackerrank_plan.html", label: "HackerRank Plan", category: "plan", description: "HackerRank 相關練習計畫" },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Construct YouTube search URL
    const query = encodeURIComponent(`leetcode ${searchQuery} explanation`);
    window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
  };

  const getIcon = (category: Category) => {
    switch (category) {
      case "platform": return <Code className="h-5 w-5 mb-1 text-blue-500" />;
      case "youtube": return <Youtube className="h-5 w-5 mb-1 text-red-500" />;
      case "plan": return <LayoutList className="h-5 w-5 mb-1 text-green-500" />;
    }
  };

  const renderSection = (title: string, category: Category, icon: React.ReactNode) => (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {LINKS.filter(l => l.category === category).map((link) => (
          <a 
            key={link.url} 
            href={link.url} 
            target="_blank" 
            rel="noreferrer"
            className="block group h-full"
          >
            <Card className="h-full transition-all duration-200 hover:shadow-md hover:border-primary/50 cursor-pointer">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-lg group-hover:text-primary transition-colors">
                  {link.label}
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="line-clamp-2">
                  {link.description}
                </CardDescription>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero / Search Section */}
      <section className="bg-muted/30 py-16 px-4 border-b">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight lg:text-6xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            刷題資源導航
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            一站式彙整 LeetCode 練習平台、優質 YouTube 解說頻道與學習計畫。
          </p>
          
          <Card className="max-w-2xl mx-auto shadow-lg border-primary/20 mt-8">
            <CardContent className="p-6">
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="輸入題目名稱或編號 (例: Two Sum, 1)..." 
                        className="pl-10 h-12 text-lg"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <Button type="submit" size="lg" className="h-12 px-8 text-lg font-medium">
                  <Youtube className="mr-2 h-5 w-5" /> 搜尋解說
                </Button>
              </form>
              <p className="text-sm text-muted-foreground mt-3 text-left">
                * 將自動前往 YouTube 搜尋 "{searchQuery || '題目'} + leetcode explanation"
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Content Section */}
      <main className="max-w-6xl mx-auto p-6 md:p-10 space-y-10">
        <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-8">
                <TabsList className="grid w-full max-w-md grid-cols-4">
                    <TabsTrigger value="all">全部</TabsTrigger>
                    <TabsTrigger value="platform">平台</TabsTrigger>
                    <TabsTrigger value="youtube">頻道</TabsTrigger>
                    <TabsTrigger value="plan">計畫</TabsTrigger>
                </TabsList>
            </div>

            <TabsContent value="all" className="space-y-12 animate-in fade-in-50 duration-500">
                {renderSection("練習平台", "platform", <Code className="h-6 w-6 text-blue-500" />)}
                {renderSection("YouTube 解題頻道", "youtube", <Youtube className="h-6 w-6 text-red-500" />)}
                {renderSection("學習計畫", "plan", <BookOpen className="h-6 w-6 text-green-500" />)}
            </TabsContent>

            <TabsContent value="platform" className="animate-in fade-in-50 duration-500">
                {renderSection("練習平台", "platform", <Code className="h-6 w-6 text-blue-500" />)}
            </TabsContent>

            <TabsContent value="youtube" className="animate-in fade-in-50 duration-500">
                {renderSection("YouTube 解題頻道", "youtube", <Youtube className="h-6 w-6 text-red-500" />)}
            </TabsContent>

            <TabsContent value="plan" className="animate-in fade-in-50 duration-500">
                {renderSection("學習計畫", "plan", <BookOpen className="h-6 w-6 text-green-500" />)}
            </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-muted-foreground bg-muted/20">
        <p>© 2026 刷題資源導航. Built for efficient learning.</p>
      </footer>
    </div>
  );
}

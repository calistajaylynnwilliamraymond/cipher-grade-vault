import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Filter, Calendar, User, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Events = () => {
  const events = [
    {
      type: "TeacherAuthorized",
      category: "授权",
      address: "0x123...ABC",
      time: "2024-10-25 14:32",
      tx: "0xabc...123",
      color: "bg-green-500",
    },
    {
      type: "ScoreSubmitted",
      category: "成绩",
      address: "0x456...DEF",
      time: "2024-10-25 13:15",
      tx: "0xdef...456",
      color: "bg-primary",
    },
    {
      type: "ScoreUpdated",
      category: "成绩",
      address: "0x789...GHI",
      time: "2024-10-25 11:48",
      tx: "0xghi...789",
      color: "bg-accent",
    },
    {
      type: "TeacherDeauthorized",
      category: "授权",
      address: "0xAAA...111",
      time: "2024-10-24 16:22",
      tx: "0xaaa...111",
      color: "bg-red-500",
    },
    {
      type: "ScoreSubmitted",
      category: "成绩",
      address: "0xBBB...222",
      time: "2024-10-24 10:05",
      tx: "0xbbb...222",
      color: "bg-primary",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <FileText className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">审计日志</h1>
          <p className="text-muted-foreground">全局事件流与链上活动追踪</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            事件筛选
          </CardTitle>
          <CardDescription>按类型、时间或地址过滤事件</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Select defaultValue="all">
              <SelectTrigger>
                <SelectValue placeholder="事件类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有事件</SelectItem>
                <SelectItem value="auth">教师授权</SelectItem>
                <SelectItem value="score">成绩相关</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="7d">
              <SelectTrigger>
                <SelectValue placeholder="时间范围" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">最近 24 小时</SelectItem>
                <SelectItem value="7d">最近 7 天</SelectItem>
                <SelectItem value="30d">最近 30 天</SelectItem>
                <SelectItem value="all">全部</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              自定义日期
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Event Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>事件时间线</CardTitle>
          <CardDescription>按时间顺序显示所有链上事件</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {events.map((event, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors border border-border/50"
              >
                {/* Timeline Dot */}
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${event.color}`}></div>
                  {i < events.length - 1 && <div className="w-0.5 h-12 bg-border"></div>}
                </div>

                {/* Event Content */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="font-mono text-xs">
                      {event.type}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {event.category}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <code className="text-xs bg-background px-2 py-1 rounded">
                        {event.address}
                      </code>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{event.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">交易哈希:</span>
                    <code className="text-xs bg-background px-2 py-1 rounded">{event.tx}</code>
                    <Button variant="ghost" size="sm" className="h-6 text-xs">
                      查看详情
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold text-primary">127</p>
              <p className="text-sm text-muted-foreground">总事件数</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold text-green-500">23</p>
              <p className="text-sm text-muted-foreground">教师授权</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold text-accent">89</p>
              <p className="text-sm text-muted-foreground">成绩提交</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold text-purple-400">15</p>
              <p className="text-sm text-muted-foreground">成绩更新</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Events;

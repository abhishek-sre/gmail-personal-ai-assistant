
import { useEffect, useState } from "react";

import {
  Mail,
  FileEdit,
  Clock,
  CheckCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  getDashboardAnalytics,
  getRecentActivity,
  getEmailCategoryBreakdown,
  getEmailPriorityBreakdown,
  getEmailActivityByDate,
} from "@/services/dashboard-analytics.service";
import { getAIInsights } from "@/services/ai-insights.service";

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activities, setActivities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [priorities, setPriorities] = useState([]);
  const [dailyActivity, setDailyActivity] = useState([]);
  const [aiInsights, setAiInsights] = useState("");
  const [insightsLoading, setInsightsLoading] = useState(true);
  const [insightsError, setInsightsError] = useState("");


useEffect(() => {
  async function fetchAnalytics() {
    try {
      const data = await getDashboardAnalytics();
      setAnalytics(data);

      // Recent Activity
      const activityData = await getRecentActivity();
      setActivities(activityData);

      // Email Category Breakdown
      const categoryData = await getEmailCategoryBreakdown();

      const formattedCategories = categoryData.map((item) => ({
        ...item,
        total: Number(item.total),
      }));

      setCategories(formattedCategories);

      // Email Priority Breakdown
      const priorityData = await getEmailPriorityBreakdown();

      const formattedPriorities = priorityData.map((item) => ({
        ...item,
        total: Number(item.total),
      }));

      setPriorities(formattedPriorities);

      // Last 7 Days Email Activity
      const dailyActivityData = await getEmailActivityByDate();

      const formattedActivity = dailyActivityData.map((item) => ({
        ...item,
        total_emails: Number(item.total_emails),
        activity_date: new Date(item.activity_date).toLocaleDateString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
          }
        ),
      }));

      setDailyActivity(formattedActivity);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }

    // AI Insights - Independent API call
    try {
      const insightsData = await getAIInsights();
      setAiInsights(insightsData.insights);
    } catch (error) {
      setInsightsError(error.message);
    } finally {
      setInsightsLoading(false);
    }
  }

  fetchAnalytics();
}, []);


  const stats = [
    {
      title: "Total Emails",
      value: analytics?.total_emails ?? 0,
      icon: Mail,
      color: "bg-blue-100",
    },
    {
      title: "AI Drafts",
      value: analytics?.total_drafts ?? 0,
      icon: FileEdit,
      color: "bg-red-100",
    },
    {
      title: "Pending Approvals",
      value: analytics?.pending_approvals ?? 0,
      icon: Clock,
      color: "bg-yellow-100",
    },
    {
      title: "Emails Sent",
      value: analytics?.emails_sent ?? 0,
      icon: CheckCircle,
      color: "bg-green-100",
    },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Welcome back
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Here's an overview of your personal AI assistant.
        </p>
      </div>

      {loading && (
        <p className="text-sm text-gray-500">
          Loading dashboard analytics...
        </p>
      )}

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {/* Dashboard Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <Card key={stat.title} className={stat.color}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>

                    <Icon size={20} className="text-gray-400" />
                  </CardHeader>

                  <CardContent>
                    <div className="text-2xl font-semibold">
                      {stat.value}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Category and Priority Breakdown */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {/* Email Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Email Category Breakdown</CardTitle>
              </CardHeader>

              <CardContent>
                {categories.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No categorized emails found.
                  </p>
                ) : (
                  <div className="h-[320px] w-full min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categories}
                          dataKey="total"
                          nameKey="category"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          label={({ name, percent }) =>
                            `${name.replace("_", " ")} ${(percent * 100).toFixed(0)}%`
                          }
                        >
                          {categories.map((entry, index) => (
                            <Cell
                              key={entry.category}
                              fill={[
                                "#3b82f6",
                                "#22c55e",
                                "#f59e0b",
                                "#a855f7",
                                "#ef4444",
                              ][index % 5]}
                            />
                          ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Email Priority Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Email Priority Breakdown</CardTitle>
              </CardHeader>

              <CardContent>
                {priorities.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No priority data found.
                  </p>
                ) : (
                  <div className="h-[320px] w-full min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={priorities}
                          dataKey="total"
                          nameKey="priority"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                        >
                          {priorities.map((item) => (
                            <Cell
                              key={item.priority}
                              fill={
                                item.priority === "HIGH"
                                  ? "#ef4444"
                                  : item.priority === "MEDIUM"
                                  ? "#f59e0b"
                                  : "#22c55e"
                              }
                            />
                          ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Last 7 Days Email Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Last 7 Days Email Activity</CardTitle>
            </CardHeader>

            <CardContent>
              {dailyActivity.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No email activity found.
                </p>
              ) : (
                <div className="h-[320px] w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dailyActivity}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="activity_date" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Legend />

                      <Bar
                        dataKey="total_emails"
                        name="Classified Emails"
                        fill="#3b82f6"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="text-left">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>

            <CardContent>
              {activities.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No recent activity found.
                </p>
              ) : (
                <div className="space-y-5">
                  {activities.map((activity) => (
                    <div
                      key={`${activity.activity_type}-${activity.draft_id}-${activity.created_at}`}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-1">
                        {activity.activity_type === "APPROVED" && (
                          <CheckCircle
                            className="text-green-600"
                            size={20}
                          />
                        )}

                        {activity.activity_type === "REJECTED" && (
                          <Clock
                            className="text-red-500"
                            size={20}
                          />
                        )}

                        {activity.activity_type === "EMAIL_SENT" && (
                          <Mail
                            className="text-blue-600"
                            size={20}
                          />
                        )}
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-medium">
                          {activity.activity_type === "APPROVED" &&
                            "Draft Approved"}

                          {activity.activity_type === "REJECTED" &&
                            "Draft Rejected"}

                          {activity.activity_type === "EMAIL_SENT" &&
                            "Email Sent"}
                        </p>

                        <p className="text-sm text-gray-500">
                          Draft #{activity.draft_id}

                          {activity.description &&
                            ` - ${activity.description}`}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {activity.created_at
                            ? new Date(activity.created_at).toLocaleString(
                                "en-IN"
                              )
                            : "Date unavailable"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}


{/* AI Insights */}
<Card>
  <CardHeader>
    <CardTitle className="flex items-center gap-2">
      <span>✨</span>
      AI Email Insights
    </CardTitle>
  </CardHeader>

  <CardContent>
    {insightsLoading ? (
      <p className="text-sm text-gray-500">
        AI is analyzing your emails...
      </p>
    ) : insightsError ? (
      <p className="text-sm text-red-500">
        {insightsError}
      </p>
    ) : aiInsights ? (
      <div className="whitespace-pre-wrap text-sm leading-7 text-gray-700">
        {aiInsights}
      </div>
    ) : (
      <p className="text-sm text-gray-500">
        No AI insights available.
      </p>
    )}
  </CardContent>
</Card>

    </div>
  );
}

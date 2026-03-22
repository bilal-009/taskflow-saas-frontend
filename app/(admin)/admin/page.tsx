'use client';

import { useDashboardStats } from '@/hooks/use-dashboard';
import { StatsCard } from '@/components/admin/stats-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { motion } from 'framer-motion';
import {
  Users,
  CheckCircle2,
  TrendingUp,
  Clock,
  Activity,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts';
import { format } from 'date-fns';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function AdminOverviewPage() {
  const { data: response, isLoading } = useDashboardStats();
  const stats = response?.data;

  if (isLoading) {
    return (
      <div className="p-6 md:p-8 space-y-6">
        <Skeleton className="h-9 w-56" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-80 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      </div>
    );
  }

  // Format chart data for better X-axis labels
  const chartData = (stats?.chartData || []).map((d) => ({
    ...d,
    date: format(new Date(d._id), 'MMM dd'),
  }));

  // Priority chart data
  const priorityData = stats
    ? [
        { name: 'Low', value: stats.tasksByPriority.low, fill: 'oklch(0.7 0.18 150)' },
        { name: 'Medium', value: stats.tasksByPriority.medium, fill: 'oklch(0.75 0.15 60)' },
        { name: 'High', value: stats.tasksByPriority.high, fill: 'oklch(0.6 0.2 330)' },
      ]
    : [];

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back, here&apos;s what&apos;s happening</p>
      </div>

      {/* Stats Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={item}>
          <StatsCard
            title="Total Tasks"
            value={stats?.overview.totalTasks || 0}
            icon={CheckCircle2}
            iconColor="text-chart-1"
            iconBg="bg-chart-1/10"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatsCard
            title="Active Users"
            value={stats?.overview.totalUsers || 0}
            icon={Users}
            iconColor="text-chart-2"
            iconBg="bg-chart-2/10"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatsCard
            title="Completion Rate"
            value={`${stats?.overview.completionRate || 0}%`}
            icon={TrendingUp}
            iconColor="text-chart-3"
            iconBg="bg-chart-3/10"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatsCard
            title="New This Week"
            value={stats?.overview.newTasksThisWeek || 0}
            icon={Clock}
            iconColor="text-chart-4"
            iconBg="bg-chart-4/10"
          />
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart — Tasks Over Time */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-primary" />
                Tasks Over Time (30 days)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                  <XAxis dataKey="date" className="text-xs" tick={{ fill: 'currentColor' }} />
                  <YAxis className="text-xs" tick={{ fill: 'currentColor' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--popover)',
                      borderColor: 'var(--border)',
                      borderRadius: '0.5rem',
                      color: 'var(--popover-foreground)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="count"
                    name="Created"
                    stroke="var(--chart-1)"
                    strokeWidth={2.5}
                    dot={{ fill: 'var(--chart-1)', r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="completed"
                    name="Completed"
                    stroke="var(--chart-3)"
                    strokeWidth={2.5}
                    dot={{ fill: 'var(--chart-3)', r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bar Chart — Tasks by Priority */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-primary" />
                Tasks by Priority
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={priorityData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                  <XAxis dataKey="name" tick={{ fill: 'currentColor' }} />
                  <YAxis tick={{ fill: 'currentColor' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--popover)',
                      borderColor: 'var(--border)',
                      borderRadius: '0.5rem',
                      color: 'var(--popover-foreground)',
                    }}
                  />
                  <Bar dataKey="value" name="Tasks" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Users */}
      {stats?.recentUsers && stats.recentUsers.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-base">Recent Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentUsers.map((u) => (
                  <div key={u._id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="gradient-primary text-white text-sm">
                        {u.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{u.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(u.createdAt), 'MMM dd')}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
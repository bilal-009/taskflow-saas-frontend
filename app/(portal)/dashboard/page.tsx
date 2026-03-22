'use client';

import { useTasks } from '@/hooks/use-tasks';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  CheckCircle2,
  Clock,
  ListTodo,
  TrendingUp,
} from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const { data: allTasks, isLoading } = useTasks({ limit: 1000 });

  const tasks = allTasks?.data || [];
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === 'pending').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    {
      label: 'Total Tasks',
      value: total,
      icon: ListTodo,
      color: 'text-chart-1',
      bg: 'bg-chart-1/10',
    },
    {
      label: 'Pending',
      value: pending,
      icon: Clock,
      color: 'text-chart-5',
      bg: 'bg-chart-5/10',
    },
    {
      label: 'In Progress',
      value: inProgress,
      icon: TrendingUp,
      color: 'text-chart-2',
      bg: 'bg-chart-2/10',
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle2,
      color: 'text-chart-3',
      bg: 'bg-chart-3/10',
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your tasks</p>
      </div>

      {/* Stats cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={item}>
            <Card className="glass hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Progress Ring */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="glass">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* SVG Progress Ring */}
              <div className="relative flex items-center justify-center">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="currentColor"
                    className="text-muted/30"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${(completionRate / 100) * 314} 314`}
                    transform="rotate(-90 60 60)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold">{completionRate}%</span>
                </div>
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-semibold">Completion Progress</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  You&apos;ve completed {completed} out of {total} tasks
                </p>
                <div className="flex gap-4 mt-3">
                  <div className="flex items-center gap-1.5 text-sm">
                    <div className="h-2 w-2 rounded-full bg-chart-5" />
                    <span className="text-muted-foreground">Pending ({pending})</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <div className="h-2 w-2 rounded-full bg-chart-2" />
                    <span className="text-muted-foreground">In Progress ({inProgress})</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <div className="h-2 w-2 rounded-full bg-chart-3" />
                    <span className="text-muted-foreground">Done ({completed})</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

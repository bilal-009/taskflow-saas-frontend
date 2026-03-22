'use client';

import { Task } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const priorityColors = {
    low: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    medium: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    high: 'bg-red-500/10 text-red-500 border-red-500/20',
};

const statusColors = {
    pending: 'bg-zinc-500/10 text-zinc-500',
    'in-progress': 'bg-violet-500/10 text-violet-500',
    completed: 'bg-emerald-500/10 text-emerald-500',
};

export function TaskCard({ task, onClick }: { task: Task; onClick?: () => void }) {
    return (
        <Card
            className="glass cursor-pointer transition-all hover:scale-[1.02] hover:shadow-xl"
            onClick={onClick}
        >
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <h3 className="font-semibold leading-tight">{task.title}</h3>
                    <Badge className={cn("text-xs", priorityColors[task.priority])}>
                        {task.priority}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
                {task.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                        {task.description}
                    </p>
                )}

                <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className={statusColors[task.status]}>
                        {task.status.replace('-', ' ')}
                    </Badge>
                    {task.labels?.map((label, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                            {label}
                        </Badge>
                    ))}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    {task.dueDate && (
                        <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {format(new Date(task.dueDate), 'MMM dd')}
                        </div>
                    )}
                    {task.assignedTo && (
                        <div className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5" />
                            {task.assignedTo.name}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
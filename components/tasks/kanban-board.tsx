'use client';

import { useState, useMemo } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task } from '@/lib/types';
import { TaskCard } from './task-card';
import { useUpdateTask } from '@/hooks/use-tasks';

const columns = [
    { id: 'pending', title: 'Pending', color: 'bg-zinc-500' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-violet-500' },
    { id: 'completed', title: 'Completed', color: 'bg-emerald-500' },
];

export function KanbanBoard({ tasks }: { tasks: Task[] }) {
    const updateTask = useUpdateTask();
    const [localTasks, setLocalTasks] = useState(tasks);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor)
    );

    const groupedTasks = useMemo(() => {
        return columns.reduce((acc, col) => {
            acc[col.id] = localTasks.filter(t => t.status === col.id);
            return acc;
        }, {} as Record<string, Task[]>);
    }, [localTasks]);

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        const activeTask = localTasks.find(t => t._id === active.id);
        if (!activeTask) return;

        const newStatus = over.data.current?.sortable?.containerId || over.id;

        if (activeTask.status !== newStatus) {
            updateTask.mutate({ id: activeTask._id, status: newStatus as any });
            setLocalTasks(prev => prev.map(t =>
                t._id === activeTask._id ? { ...t, status: newStatus as any } : t
            ));
        }
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {columns.map(col => (
                    <div key={col.id} className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${col.color}`} />
                            <h3 className="font-semibold">{col.title}</h3>
                            <span className="text-sm text-muted-foreground">({groupedTasks[col.id].length})</span>
                        </div>

                        <SortableContext items={groupedTasks[col.id].map(t => t._id)} strategy={verticalListSortingStrategy}>
                            <div className="space-y-3 min-h-[400px]">
                                {groupedTasks[col.id].map(task => (
                                    <TaskCard key={task._id} task={task} />
                                ))}
                            </div>
                        </SortableContext>
                    </div>
                ))}
            </div>
        </DndContext>
    );
}
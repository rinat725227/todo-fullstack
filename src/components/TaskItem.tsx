import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import type { TaskDto, TaskPriority } from '../services/tasks.service';
import { Icon } from './ui';

interface TaskItemProps {
  task: TaskDto;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onPress?: (task: TaskDto) => void;
  onToggleSubtask?: (taskId: number, subtaskId: string) => void;
}

const priorityConfig: Record<TaskPriority, { label: string; bg: string; text: string; dot: string }> = {
  low: { label: 'Низкий', bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' },
  medium: { label: 'Средний', bg: 'bg-orange-100', text: 'text-orange-700', dot: 'bg-orange-500' },
  high: { label: 'Высокий', bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' },
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, onPress, onToggleSubtask }) => {
  const [expanded, setExpanded] = useState(false);

  const p = priorityConfig[task.priority] || priorityConfig.medium;
  const done = task.completed;
  const subtasksDone = task.subtasks?.filter(s => s.completed).length ?? 0;
  const subtasksTotal = task.subtasks?.length ?? 0;
  const showProgress = task.progress > 0 && task.progress < 100 && !task.completed;
  const hasSubtasks = subtasksTotal > 0;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress?.(task)}
      className="bg-white rounded-2xl p-4 mb-3"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
      }}
    >
      {/* Верх */}
      <View className="flex-row items-start">
        <TouchableOpacity onPress={() => onToggle(task.id)} activeOpacity={0.7} className="mt-0.5">
          <View
            className={`
              w-6 h-6 rounded-lg border-2 border-primary items-center justify-center mr-3
              ${done ? 'bg-primary' : 'bg-white'}
            `}
          >
            {done && <Icon name="check" size={14} color="#fff" />}
          </View>
        </TouchableOpacity>

        <View className="flex-1">
          <Text
            className={`text-base font-semibold ${
              done ? 'text-textLight line-through' : 'text-textPrimary'
            }`}
          >
            {task.title}
          </Text>

          {/* Бейджи метаданных */}
          <View className="flex-row items-center flex-wrap mt-2 gap-2">
            <View className={`flex-row items-center rounded-full px-2 py-1 ${p.bg}`}>
              <View className={`w-1.5 h-1.5 rounded-full mr-1 ${p.dot}`} />
              <Text className={`text-xs font-semibold ${p.text}`}>{p.label}</Text>
            </View>

            {task.difficulty > 0 && (
              <View className="flex-row items-center bg-gray-100 rounded-full px-2 py-1">
                <Text className="text-xs font-semibold text-gray-700">
                  {'★'.repeat(task.difficulty)}{'☆'.repeat(5 - task.difficulty)}
                </Text>
              </View>
            )}

            {hasSubtasks && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation?.();
                  setExpanded(v => !v);
                }}
                className="flex-row items-center bg-blue-50 rounded-full px-2 py-1"
              >
                <Text className="text-xs font-semibold text-blue-700 mr-1">
                  {subtasksDone}/{subtasksTotal}
                </Text>
                <Icon name={expanded ? 'chevronUp' : 'chevronDown'} size={12} color="#1d4ed8" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <TouchableOpacity onPress={() => onDelete(task.id)} activeOpacity={0.7} className="p-2 -mr-2">
          <Text className="text-danger text-lg font-semibold">✕</Text>
        </TouchableOpacity>
      </View>

      {/* Прогресс бар */}
      {showProgress && (
        <View className="mt-3 ml-9">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-xs font-semibold text-textMuted">Прогресс</Text>
            <Text className="text-xs font-bold text-primary">{task.progress}%</Text>
          </View>
          <View className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <View className="h-full bg-primary rounded-full" style={{ width: `${task.progress}%` }} />
          </View>
        </View>
      )}

      {/* Список подзадач (раскрывается по тапу на бейдж) */}
      {hasSubtasks && expanded && (
        <View className="mt-3 ml-9 border-l-2 border-blue-100 pl-3">
          {task.subtasks.map(s => (
            <TouchableOpacity
              key={s.id}
              onPress={(e) => {
                e.stopPropagation?.();
                onToggleSubtask?.(task.id, s.id);
              }}
              activeOpacity={0.7}
              className="flex-row items-center py-1.5"
            >
              <View
                className={`
                  w-4 h-4 rounded border-2 border-primary items-center justify-center mr-2
                  ${s.completed ? 'bg-primary' : 'bg-white'}
                `}
              >
                {s.completed && <Icon name="check" size={10} color="#fff" />}
              </View>
              <Text
                className={`
                  text-sm flex-1
                  ${s.completed ? 'text-textLight line-through' : 'text-textSecondary'}
                `}
              >
                {s.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </TouchableOpacity>
  );
};

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TaskItem, TaskInput, EmptyState, ScreenHeader, TaskEditModal } from '../../components';
import { tasksApi, TaskDto, TaskPriority, CreateTaskInput } from '../../services/tasks.service';
import { useAuth } from '../../context/AuthContext';
import { extractError } from '../../services/api';

type Filter = 'all' | 'active' | 'done';

const TasksScreen = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>('all');
  const [editingTask, setEditingTask] = useState<TaskDto | null>(null);
  const [creatingTask, setCreatingTask] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await tasksApi.getAll();
      setTasks(data);
    } catch (err: any) {
      Alert.alert('Ошибка', extractError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const createTask = async (data: CreateTaskInput | Partial<TaskDto>) => {
    try {
      const created = await tasksApi.create(data as CreateTaskInput);
      setTasks(prev => [created, ...prev]);
    } catch (err: any) {
      Alert.alert('Ошибка', extractError(err));
    }
  };

  const toggleTask = async (id: number) => {
    const target = tasks.find(t => t.id === id);
    if (!target) return;
    const nextCompleted = !target.completed;
    const nextProgress = nextCompleted ? 100 : (target.progress === 100 ? 0 : target.progress);
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: nextCompleted, progress: nextProgress } : t)));
    try {
      await tasksApi.update(id, { completed: nextCompleted, progress: nextProgress });
    } catch (err: any) {
      setTasks(prev => prev.map(t => (t.id === id ? target : t)));
      Alert.alert('Ошибка', extractError(err));
    }
  };

  const deleteTask = async (id: number) => {
    const backup = tasks;
    setTasks(prev => prev.filter(t => t.id !== id));
    try {
      await tasksApi.delete(id);
    } catch (err: any) {
      setTasks(backup);
      Alert.alert('Ошибка', extractError(err));
    }
  };

  const saveEdit = async (patch: Partial<TaskDto>) => {
    if (!editingTask) return;
    try {
      const updated = await tasksApi.update(editingTask.id, patch as any);
      setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)));
    } catch (err: any) {
      Alert.alert('Ошибка', extractError(err));
    }
  };

  const toggleSubtaskInList = async (taskId: number, subtaskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    const newSubtasks = task.subtasks.map(s =>
      s.id === subtaskId ? { ...s, completed: !s.completed } : s,
    );
    setTasks(prev => prev.map(t => (t.id === taskId ? { ...t, subtasks: newSubtasks } : t)));
    try {
      await tasksApi.update(taskId, { subtasks: newSubtasks });
    } catch (err: any) {
      setTasks(prev => prev.map(t => (t.id === taskId ? task : t)));
      Alert.alert('Ошибка', extractError(err));
    }
  };

  const filtered = useMemo(() => {
    const priorityRank: Record<TaskPriority, number> = { high: 0, medium: 1, low: 2 };
    let list = tasks;
    if (filter === 'active') list = list.filter(t => !t.completed);
    if (filter === 'done') list = list.filter(t => t.completed);
    return [...list].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return priorityRank[a.priority] - priorityRank[b.priority];
    });
  }, [tasks, filter]);

  const remaining = tasks.filter(t => !t.completed).length;
  const done = tasks.filter(t => t.completed).length;
  const subtitle = tasks.length
    ? `Осталось: ${remaining} · Готово: ${done}`
    : 'Что нужно сделать сегодня?';

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
      <ScreenHeader title={`Привет, ${user?.username || 'друг'}!`} subtitle={subtitle} />

      {/* Фильтры */}
      <View className="flex-row px-6 mb-2 gap-2">
        {(['all', 'active', 'done'] as Filter[]).map(f => {
          const active = filter === f;
          const label = f === 'all' ? 'Все' : f === 'active' ? 'Активные' : 'Готовые';
          return (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              className={`px-4 py-2 rounded-full ${
                active ? 'bg-primary' : 'bg-white border border-gray-200'
              }`}
            >
              <Text className={`text-xs font-semibold ${active ? 'text-white' : 'text-textSecondary'}`}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 12, paddingBottom: 120 }}
          ListEmptyComponent={<EmptyState />}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onPress={setEditingTask}
              onToggleSubtask={toggleSubtaskInList}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TaskInput onPress={() => setCreatingTask(true)} />

      {/* Модалка создания */}
      <TaskEditModal
        visible={creatingTask}
        mode="create"
        task={null}
        onClose={() => setCreatingTask(false)}
        onSave={createTask}
      />

      {/* Модалка редактирования */}
      <TaskEditModal
        visible={!!editingTask}
        mode="edit"
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={saveEdit}
        onDelete={deleteTask}
      />
    </SafeAreaView>
  );
};

export default TasksScreen;

import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from './ui';
import type { TaskDto, TaskPriority, Subtask, CreateTaskInput } from '../services/tasks.service';

type Mode = 'create' | 'edit';

interface TaskEditModalProps {
  visible: boolean;
  mode: Mode;
  task: TaskDto | null; // null при create
  onClose: () => void;
  onSave: (data: Partial<TaskDto> | CreateTaskInput) => Promise<void>;
  onDelete?: (id: number) => Promise<void>;
}

const PRIORITIES: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'low', label: 'Низкий', color: 'bg-green-500' },
  { value: 'medium', label: 'Средний', color: 'bg-orange-500' },
  { value: 'high', label: 'Высокий', color: 'bg-red-500' },
];

const EMPTY_STATE = {
  title: '',
  description: '',
  priority: 'medium' as TaskPriority,
  difficulty: 1,
  progress: 0,
  subtasks: [] as Subtask[],
};

export const TaskEditModal: React.FC<TaskEditModalProps> = ({
  visible,
  mode,
  task,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [difficulty, setDifficulty] = useState(1);
  const [progress, setProgress] = useState(0);
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [newSubtask, setNewSubtask] = useState('');
  const [saving, setSaving] = useState(false);

  // Сброс полей при открытии
  useEffect(() => {
    if (!visible) return;
    if (mode === 'edit' && task) {
      setTitle(task.title);
      setDescription(task.description ?? '');
      setPriority(task.priority);
      setDifficulty(task.difficulty);
      setProgress(task.progress);
      setSubtasks(task.subtasks ?? []);
    } else {
      setTitle(EMPTY_STATE.title);
      setDescription(EMPTY_STATE.description);
      setPriority(EMPTY_STATE.priority);
      setDifficulty(EMPTY_STATE.difficulty);
      setProgress(EMPTY_STATE.progress);
      setSubtasks(EMPTY_STATE.subtasks);
    }
    setNewSubtask('');
  }, [visible, mode, task]);

  const addSubtask = () => {
    const t = newSubtask.trim();
    if (!t) return;
    setSubtasks(prev => [...prev, { id: Date.now().toString(), title: t, completed: false }]);
    setNewSubtask('');
  };

  const toggleSubtask = (id: string) => {
    setSubtasks(prev => prev.map(s => (s.id === id ? { ...s, completed: !s.completed } : s)));
  };

  const removeSubtask = (id: string) => {
    setSubtasks(prev => prev.filter(s => s.id !== id));
  };

  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const data = {
        title: title.trim(),
        description: description.trim() || null,
        priority,
        difficulty,
        progress,
        subtasks,
      };
      await onSave(data as any);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const canDelete = mode === 'edit' && !!task && !!onDelete;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          {/* Хедер */}
          <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-100">
            <TouchableOpacity onPress={onClose} className="py-2 pr-4">
              <Text className="text-primary text-base font-semibold">Отмена</Text>
            </TouchableOpacity>
            <Text className="text-lg font-bold text-textPrimary">
              {mode === 'create' ? 'Новая задача' : 'Задача'}
            </Text>
            <TouchableOpacity
              onPress={handleSave}
              disabled={saving || !title.trim()}
              className="py-2 pl-4"
            >
              <Text
                className={`text-base font-bold ${
                  title.trim() ? 'text-primary' : 'text-gray-300'
                }`}
              >
                {saving ? '...' : mode === 'create' ? 'Создать' : 'Готово'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            className="flex-1 px-6"
            contentContainerStyle={{ paddingTop: 16, paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Название */}
            <Text className="text-xs font-bold text-textMuted uppercase mb-2 ml-1">Название</Text>
            <View className="bg-white rounded-xl border border-gray-200 px-4 mb-5">
              <TextInput
                className="h-12 text-base text-textPrimary"
                placeholder="Что нужно сделать?"
                placeholderTextColor="#999"
                value={title}
                onChangeText={setTitle}
                autoFocus={mode === 'create'}
              />
            </View>

            {/* Описание */}
            <Text className="text-xs font-bold text-textMuted uppercase mb-2 ml-1">Описание</Text>
            <View className="bg-white rounded-xl border border-gray-200 px-4 mb-5">
              <TextInput
                className="text-base text-textPrimary py-3"
                style={{ minHeight: 80, textAlignVertical: 'top' }}
                placeholder="Дополнительные детали..."
                placeholderTextColor="#999"
                value={description}
                onChangeText={setDescription}
                multiline
              />
            </View>

            {/* Приоритет */}
            <Text className="text-xs font-bold text-textMuted uppercase mb-2 ml-1">Приоритет</Text>
            <View className="flex-row gap-2 mb-5">
              {PRIORITIES.map(p => {
                const active = priority === p.value;
                return (
                  <TouchableOpacity
                    key={p.value}
                    onPress={() => setPriority(p.value)}
                    className={`
                      flex-1 py-3 rounded-xl flex-row items-center justify-center border
                      ${active ? 'border-primary bg-primary/10' : 'border-gray-200 bg-white'}
                    `}
                  >
                    <View className={`w-2 h-2 rounded-full ${p.color} mr-2`} />
                    <Text
                      className={`text-sm font-semibold ${
                        active ? 'text-primary' : 'text-textSecondary'
                      }`}
                    >
                      {p.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Сложность */}
            <Text className="text-xs font-bold text-textMuted uppercase mb-2 ml-1">
              Сложность (1-5)
            </Text>
            <View className="flex-row gap-2 mb-5">
              {[1, 2, 3, 4, 5].map(n => {
                const active = n <= difficulty;
                return (
                  <TouchableOpacity
                    key={n}
                    onPress={() => setDifficulty(n)}
                    className={`
                      flex-1 h-12 rounded-xl items-center justify-center border
                      ${active ? 'border-orange-400 bg-orange-50' : 'border-gray-200 bg-white'}
                    `}
                  >
                    <Text className={`text-xl ${active ? 'text-orange-500' : 'text-gray-300'}`}>
                      ★
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Прогресс — только в режиме редактирования (при создании смысла нет) */}
            {mode === 'edit' && (
              <>
                <Text className="text-xs font-bold text-textMuted uppercase mb-2 ml-1">
                  Прогресс: {progress}%
                </Text>
                <View className="bg-white rounded-xl p-4 mb-5 border border-gray-200">
                  <View className="h-3 bg-gray-100 rounded-full overflow-hidden mb-3">
                    <View
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </View>
                  <View className="flex-row gap-2">
                    <TouchableOpacity
                      onPress={() => setProgress(p => Math.max(0, p - 10))}
                      className="flex-1 h-10 bg-gray-100 rounded-lg items-center justify-center"
                    >
                      <Text className="text-textSecondary font-bold text-lg">−10</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setProgress(0)}
                      className="w-14 h-10 bg-gray-100 rounded-lg items-center justify-center"
                    >
                      <Text className="text-textSecondary font-semibold text-xs">0</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setProgress(50)}
                      className="w-14 h-10 bg-gray-100 rounded-lg items-center justify-center"
                    >
                      <Text className="text-textSecondary font-semibold text-xs">50</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setProgress(100)}
                      className="w-14 h-10 bg-gray-100 rounded-lg items-center justify-center"
                    >
                      <Text className="text-textSecondary font-semibold text-xs">100</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setProgress(p => Math.min(100, p + 10))}
                      className="flex-1 h-10 bg-primary rounded-lg items-center justify-center"
                    >
                      <Text className="text-white font-bold text-lg">+10</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            )}

            {/* Подзадачи */}
            <Text className="text-xs font-bold text-textMuted uppercase mb-2 ml-1">
              Подзадачи ({subtasks.length})
            </Text>
            <View className="bg-white rounded-xl p-3 mb-5 border border-gray-200">
              {subtasks.map(s => (
                <View
                  key={s.id}
                  className="flex-row items-center py-2 border-b border-gray-100"
                >
                  <TouchableOpacity onPress={() => toggleSubtask(s.id)}>
                    <View
                      className={`
                        w-5 h-5 rounded-md border-2 border-primary items-center justify-center mr-3
                        ${s.completed ? 'bg-primary' : 'bg-white'}
                      `}
                    >
                      {s.completed && <Text className="text-white text-xs font-bold">✓</Text>}
                    </View>
                  </TouchableOpacity>
                  <Text
                    className={`
                      flex-1 text-sm
                      ${s.completed ? 'text-textLight line-through' : 'text-textPrimary'}
                    `}
                  >
                    {s.title}
                  </Text>
                  <TouchableOpacity onPress={() => removeSubtask(s.id)} className="p-1">
                    <Text className="text-danger text-base">✕</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <View className="flex-row items-center pt-2">
                <TextInput
                  className="flex-1 h-10 text-sm text-textPrimary px-2"
                  placeholder="Добавить подзадачу..."
                  placeholderTextColor="#999"
                  value={newSubtask}
                  onChangeText={setNewSubtask}
                  onSubmitEditing={addSubtask}
                  returnKeyType="done"
                />
                <TouchableOpacity
                  onPress={addSubtask}
                  className="w-8 h-8 rounded-full bg-primary items-center justify-center"
                >
                  <Text className="text-white text-lg">+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {canDelete && (
              <View className="mt-2">
                <Button
                  title="Удалить задачу"
                  variant="danger"
                  onPress={async () => {
                    await onDelete!(task!.id);
                    onClose();
                  }}
                />
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

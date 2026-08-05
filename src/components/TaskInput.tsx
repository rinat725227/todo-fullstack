import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';

interface TaskInputProps {
  onPress: () => void;
}

/**
 * FAB-кнопка внизу экрана для создания новой задачи.
 * Открывает модалку с полным редактором (приоритет, подзадачи и т.д.)
 */
export const TaskInput: React.FC<TaskInputProps> = ({ onPress }) => {
  return (
    <View
      className="absolute left-6 right-6"
      style={{ bottom: Platform.OS === 'ios' ? 16 : 24 }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        className="h-14 bg-primary rounded-full flex-row items-center justify-center"
        style={{
          shadowColor: '#007AFF',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.35,
          shadowRadius: 12,
          elevation: 6,
        }}
      >
        <Text className="text-white text-2xl mr-2">+</Text>
        <Text className="text-white text-base font-bold">Новая задача</Text>
      </TouchableOpacity>
    </View>
  );
};

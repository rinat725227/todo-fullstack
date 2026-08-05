import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from './ui';

interface EmptyStateProps {
  title?: string;
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Пока пусто',
  message = 'Добавьте первую задачу — начнём день продуктивно!',
}) => {
  return (
    <View className="items-center justify-center py-16 px-8">
      <View className="w-20 h-20 rounded-2xl bg-blue-50 items-center justify-center mb-4">
        <Icon name="clipboard" size={40} color="#007AFF" />
      </View>
      <Text className="text-lg font-semibold text-textPrimary mb-2">{title}</Text>
      <Text className="text-sm text-textMuted text-center">{message}</Text>
    </View>
  );
};

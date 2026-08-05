import React from 'react';
import { View, Text } from 'react-native';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, subtitle }) => {
  return (
    <View className="px-6 pt-4 pb-2">
      <Text className="text-3xl font-bold text-textPrimary">{title}</Text>
      {subtitle && <Text className="text-sm text-textMuted mt-1">{subtitle}</Text>}
    </View>
  );
};

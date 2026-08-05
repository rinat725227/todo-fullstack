import React from 'react';
import { View, Text } from 'react-native';

interface AvatarProps {
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-20 h-20',
  xl: 'w-24 h-24',
};

const textSizeClasses = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-3xl',
  xl: 'text-4xl',
};

export const Avatar: React.FC<AvatarProps> = ({ name = '', size = 'md' }) => {
  const initial = name.trim() ? name.trim().charAt(0).toUpperCase() : '?';
  return (
    <View
      className={`${sizeClasses[size]} rounded-full bg-primary items-center justify-center`}
      style={{
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <Text className={`${textSizeClasses[size]} font-bold text-white`}>{initial}</Text>
    </View>
  );
};

import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, ...props }) => {
  return (
    <View className="w-full mb-3">
      {label && (
        <Text className="text-sm font-semibold text-textSecondary mb-1.5 ml-1">
          {label}
        </Text>
      )}
      <View
        className={`
          flex-row items-center bg-gray-50 rounded-xl px-4
          border ${error ? 'border-danger' : 'border-gray-200'}
        `}
      >
        {icon && (
          <Text className="text-base mr-2 text-textMuted font-semibold w-5">
            {icon}
          </Text>
        )}
        <TextInput
          placeholderTextColor="#999"
          className="flex-1 h-12 text-base text-textPrimary"
          {...props}
        />
      </View>
      {error && <Text className="text-xs text-danger mt-1 ml-1">{error}</Text>}
    </View>
  );
};

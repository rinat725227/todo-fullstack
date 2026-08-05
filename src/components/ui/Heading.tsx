import React from 'react';
import { View, Text } from 'react-native';

interface HeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const Heading: React.FC<HeadingProps> = ({ title, subtitle, centered = false }) => {
  return (
    <View className={`mb-6 ${centered ? 'items-center' : ''}`}>
      <Text className={`text-3xl font-bold text-textPrimary ${centered ? 'text-center' : ''}`}>
        {title}
      </Text>
      {subtitle && (
        <Text className={`text-base text-textMuted mt-1 ${centered ? 'text-center' : ''}`}>
          {subtitle}
        </Text>
      )}
    </View>
  );
};

interface SectionTitleProps {
  children: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
  return (
    <Text className="text-xs font-bold text-textMuted uppercase tracking-widest mb-2 mt-4 ml-1">
      {children}
    </Text>
  );
};

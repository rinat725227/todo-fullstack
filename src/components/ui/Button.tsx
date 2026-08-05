import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
  fullWidth?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-primary active:bg-primary-dark',
  secondary: 'bg-white border border-primary active:bg-blue-50',
  danger: 'bg-danger active:bg-red-700',
  ghost: 'bg-transparent',
};

const textVariantClasses: Record<Variant, string> = {
  primary: 'text-white',
  secondary: 'text-primary',
  danger: 'text-white',
  ghost: 'text-primary',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-10 px-4',
  md: 'h-12 px-5',
  lg: 'h-14 px-6',
};

const textSizeClasses: Record<Size, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  fullWidth = true,
}) => {
  const isDisabled = disabled || loading;
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      className={`
        rounded-xl items-center justify-center flex-row
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : 'self-start'}
        ${isDisabled ? 'opacity-50' : ''}
      `}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' || variant === 'danger' ? '#fff' : '#007AFF'} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon && <Text className={`${textSizeClasses[size]} ${textVariantClasses[variant]}`}>{icon}</Text>}
          <Text className={`font-semibold ${textVariantClasses[variant]} ${textSizeClasses[size]}`}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

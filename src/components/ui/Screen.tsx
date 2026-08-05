import React from 'react';
import { ScrollView, KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  keyboard?: boolean;
}

/**
 * Обёртка экрана: SafeArea со всех сторон + опциональный ScrollView + KeyboardAvoiding
 */
export const Screen: React.FC<ScreenProps> = ({
  children,
  scroll = false,
  padded = true,
  keyboard = false,
}) => {
  const paddingClass = padded ? 'px-6' : '';

  const inner = scroll ? (
    <ScrollView
      className={`flex-1 ${paddingClass}`}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View className={`flex-1 ${paddingClass}`}>{children}</View>
  );

  const withKeyboard = keyboard ? (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      {inner}
    </KeyboardAvoidingView>
  ) : inner;

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right', 'bottom']}>
      {withKeyboard}
    </SafeAreaView>
  );
};

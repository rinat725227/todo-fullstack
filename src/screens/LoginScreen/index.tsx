import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Screen, Heading, Input, Button, Card, Avatar } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { getLastUsername, removeLastUsername } from '../../services/auth.service';
import { extractError } from '../../services/api';
import { validateLoginForm } from '../../utils/validation';
import { UI_TEXTS } from '../../utils/validationTexts';
import { useForm } from '../../hooks/useForm';

interface LoginScreenProps {
  navigation: { navigate: (name: string) => void };
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { login } = useAuth();
  const [lastName, setLastName] = useState<string | null>(null);

  useEffect(() => {
    getLastUsername().then(setLastName);
  }, []);

  const form = useForm({
    initial: { email: '', password: '' },
    validate: (v) => validateLoginForm(v.email, v.password),
    onSubmit: async (v) => {
      try {
        await login(v.email.trim().toLowerCase(), v.password);
      } catch (err) {
        Alert.alert('Ошибка авторизации', extractError(err));
      }
    },
  });

  const greetingTitle = lastName ? UI_TEXTS.GREETING_USER(lastName) : UI_TEXTS.GREETING_DEFAULT;
  const greetingSubtitle = lastName ? UI_TEXTS.SUBTITLE_USER : UI_TEXTS.SUBTITLE_DEFAULT;

  return (
    <Screen scroll keyboard>
      <View className="flex-1 justify-center py-8">
        <View className="items-center mb-8">
          {lastName ? (
            <Avatar name={lastName} size="lg" />
          ) : (
            <View className="w-20 h-20 rounded-full bg-primary items-center justify-center">
              <Text className="text-white text-4xl font-bold">✓</Text>
            </View>
          )}
          <View className="mt-4">
            <Heading title={greetingTitle} subtitle={greetingSubtitle} centered />
          </View>
        </View>

        <Card padding="lg">
          <Input
            label={UI_TEXTS.LABEL_EMAIL}
            icon="@"
            placeholder={UI_TEXTS.PLACEHOLDER_EMAIL}
            value={form.values.email}
            onChangeText={form.setField('email')}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={form.errors.email}
          />
          <Input
            label={UI_TEXTS.LABEL_PASSWORD}
            icon="●"
            placeholder={UI_TEXTS.PLACEHOLDER_PASSWORD}
            value={form.values.password}
            onChangeText={form.setField('password')}
            secureTextEntry
            autoCapitalize="none"
            error={form.errors.password}
          />

          <View className="mt-4">
            <Button
              title={UI_TEXTS.BUTTON_LOGIN}
              onPress={form.submit}
              loading={form.submitting}
              size="lg"
            />
          </View>

          <TouchableOpacity className="mt-4 py-2" onPress={() => navigation.navigate('Register')}>
            <Text className="text-center text-primary font-medium">
              {UI_TEXTS.NO_ACCOUNT_PRE}
              <Text className="font-bold">{UI_TEXTS.REGISTER_LINK}</Text>
            </Text>
          </TouchableOpacity>
        </Card>

        {lastName && (
          <TouchableOpacity
            className="mt-4 py-2"
            onPress={async () => {
              await removeLastUsername();
              setLastName(null);
            }}
          >
            <Text className="text-center text-textMuted text-sm">{UI_TEXTS.NOT_YOU}</Text>
          </TouchableOpacity>
        )}
      </View>
    </Screen>
  );
};

export default LoginScreen;

import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Screen, Heading, Input, Button, Card } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { extractError } from '../../services/api';
import { validateRegisterForm } from '../../utils/validation';
import { UI_TEXTS } from '../../utils/validationTexts';
import { useForm } from '../../hooks/useForm';

interface RegisterScreenProps {
  navigation: { navigate: (name: string) => void };
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  const { register } = useAuth();

  const form = useForm({
    initial: { username: '', email: '', password: '' },
    validate: (v) => validateRegisterForm(v.username, v.email, v.password),
    onSubmit: async (v) => {
      try {
        await register(v.username.trim(), v.email.trim().toLowerCase(), v.password);
      } catch (err) {
        Alert.alert('Ошибка регистрации', extractError(err));
      }
    },
  });

  return (
    <Screen scroll keyboard>
      <View className="flex-1 justify-center py-8">
        <View className="items-center mb-6">
          <View className="w-20 h-20 rounded-full bg-primary items-center justify-center mb-4">
            <Text className="text-white text-4xl font-bold">+</Text>
          </View>
          <Heading title={UI_TEXTS.REGISTER_TITLE} subtitle={UI_TEXTS.REGISTER_SUBTITLE} centered />
        </View>

        <Card padding="lg">
          <Input
            label={UI_TEXTS.LABEL_USERNAME}
            icon="A"
            placeholder={UI_TEXTS.PLACEHOLDER_USERNAME}
            value={form.values.username}
            onChangeText={form.setField('username')}
            autoCorrect={false}
            error={form.errors.username}
          />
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
            placeholder={UI_TEXTS.PLACEHOLDER_PASSWORD_NEW}
            value={form.values.password}
            onChangeText={form.setField('password')}
            secureTextEntry
            autoCapitalize="none"
            error={form.errors.password}
          />

          <View className="mt-4">
            <Button
              title={UI_TEXTS.BUTTON_REGISTER}
              onPress={form.submit}
              loading={form.submitting}
              size="lg"
            />
          </View>

          <TouchableOpacity className="mt-4 py-2" onPress={() => navigation.navigate('Login')}>
            <Text className="text-center text-primary font-medium">
              {UI_TEXTS.HAS_ACCOUNT_PRE}
              <Text className="font-bold">{UI_TEXTS.LOGIN_LINK}</Text>
            </Text>
          </TouchableOpacity>
        </Card>
      </View>
    </Screen>
  );
};

export default RegisterScreen;

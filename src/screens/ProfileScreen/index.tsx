import React, { useEffect } from 'react';
import { View, Text, Alert } from 'react-native';
import { Screen, Input, Button, Card, Avatar, SectionTitle } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { extractError } from '../../services/api';
import { validateProfileForm } from '../../utils/validation';
import { UI_TEXTS } from '../../utils/validationTexts';
import { useForm } from '../../hooks/useForm';

const ProfileScreen = () => {
  const { user, updateProfile, logout } = useAuth();

  const form = useForm({
    initial: { username: user?.username || '' },
    validate: (v) => validateProfileForm(v.username),
    onSubmit: async (v) => {
      try {
        await updateProfile({ username: v.username.trim() });
        Alert.alert('Успешно', 'Профиль обновлён');
      } catch (err) {
        Alert.alert('Ошибка', extractError(err));
      }
    },
  });

  // Синхронизируем форму когда пользователь загрузился
  useEffect(() => {
    if (user) form.reset({ username: user.username });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const isDirty = !!user && form.values.username.trim() !== user.username;

  const handleLogout = () => {
    Alert.alert('Выход', 'Точно выйти из аккаунта?', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Выйти', style: 'destructive', onPress: logout },
    ]);
  };

  if (!user) return null;

  return (
    <Screen scroll>
      <View className="py-6">
        <View className="items-center mb-4">
          <Avatar name={user.username} size="xl" />
          <Text className="text-2xl font-bold text-textPrimary mt-4">{user.username}</Text>
          <Text className="text-sm text-textMuted mt-1">{user.email}</Text>
        </View>

        <SectionTitle>Личные данные</SectionTitle>
        <Card padding="lg">
          <Input
            label={UI_TEXTS.LABEL_USERNAME}
            icon="A"
            placeholder="Введите имя"
            value={form.values.username}
            onChangeText={form.setField('username')}
            autoCorrect={false}
            error={form.errors.username}
          />
          <Input
            label={UI_TEXTS.LABEL_EMAIL}
            icon="@"
            value={user.email}
            editable={false}
          />
          <View className="mt-2">
            <Button
              title={UI_TEXTS.BUTTON_SAVE}
              onPress={form.submit}
              loading={form.submitting}
              disabled={!isDirty}
              variant="primary"
              size="lg"
            />
          </View>
        </Card>

        <SectionTitle>Аккаунт</SectionTitle>
        <Card padding="lg">
          <Button title={UI_TEXTS.BUTTON_LOGOUT} onPress={handleLogout} variant="danger" />
        </Card>
      </View>
    </Screen>
  );
};

export default ProfileScreen;

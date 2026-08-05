import React, { useState } from 'react';
import { View, Text, Switch } from 'react-native';
import { Screen, Card, SectionTitle, Icon, IconName } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';

const ToggleRow: React.FC<{
  iconName: IconName;
  title: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
}> = ({ iconName, title, description, value, onChange }) => (
  <View className="flex-row items-center py-2">
    <View className="w-10 h-10 rounded-xl bg-gray-100 items-center justify-center mr-3">
      <Icon name={iconName} size={20} color="#4A4A4A" />
    </View>
    <View className="flex-1">
      <Text className="text-base font-semibold text-textPrimary">{title}</Text>
      <Text className="text-xs text-textMuted mt-0.5">{description}</Text>
    </View>
    <Switch value={value} onValueChange={onChange} trackColor={{ true: '#007AFF', false: '#ccc' }} />
  </View>
);

const InfoRow: React.FC<{ iconName: IconName; title: string; value: string }> = ({ iconName, title, value }) => (
  <View className="flex-row items-center py-2">
    <View className="w-10 h-10 rounded-xl bg-gray-100 items-center justify-center mr-3">
      <Icon name={iconName} size={20} color="#4A4A4A" />
    </View>
    <Text className="flex-1 text-base font-semibold text-textPrimary">{title}</Text>
    <Text className="text-sm text-textMuted">{value}</Text>
  </View>
);

const Divider = () => <View className="h-px bg-gray-100 my-1" />;

const SettingsScreen = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [sound, setSound] = useState(true);

  return (
    <Screen scroll>
      <View className="py-6">
        <Text className="text-3xl font-bold text-textPrimary mb-1">Настройки</Text>
        <Text className="text-sm text-textMuted mb-2">
          Персонализируйте приложение под себя
        </Text>

        <SectionTitle>Уведомления</SectionTitle>
        <Card padding="md">
          <ToggleRow
            iconName="bell"
            title="Push-уведомления"
            description="Получать напоминания о задачах"
            value={notifications}
            onChange={setNotifications}
          />
          <Divider />
          <ToggleRow
            iconName="sound"
            title="Звук"
            description="Проигрывать звук при действиях"
            value={sound}
            onChange={setSound}
          />
        </Card>

        <SectionTitle>Внешний вид</SectionTitle>
        <Card padding="md">
          <ToggleRow
            iconName="moon"
            title="Тёмная тема"
            description="Скоро будет доступна"
            value={darkMode}
            onChange={setDarkMode}
          />
        </Card>

        <SectionTitle>О приложении</SectionTitle>
        <Card padding="md">
          <InfoRow iconName="version" title="Версия" value="1.0.0" />
          <Divider />
          <InfoRow iconName="user" title="Пользователь" value={user?.username || '—'} />
        </Card>
      </View>
    </Screen>
  );
};

export default SettingsScreen;

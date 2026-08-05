import React from 'react';
import { View, Text } from 'react-native';

export type IconName =
  | 'bell'
  | 'sound'
  | 'moon'
  | 'info'
  | 'user'
  | 'version'
  | 'list'
  | 'settings'
  | 'check'
  | 'plus'
  | 'chevronDown'
  | 'chevronUp'
  | 'clipboard'
  | 'lock'
  | 'mail'
  | 'edit';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

/**
 * Иконки из простых View — работают везде без библиотек и без эмодзи.
 * Не идеал по красоте, но надёжно.
 */
export const Icon: React.FC<IconProps> = ({ name, size = 20, color = '#4A4A4A' }) => {
  const s = size;

  const wrapper = { width: s, height: s, alignItems: 'center' as const, justifyContent: 'center' as const };

  switch (name) {
    // Колокольчик — круг + маленькая точка снизу
    case 'bell':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.7,
              height: s * 0.55,
              borderTopLeftRadius: s * 0.35,
              borderTopRightRadius: s * 0.35,
              backgroundColor: color,
            }}
          />
          <View
            style={{
              width: s * 0.85,
              height: 2,
              backgroundColor: color,
              marginTop: 1,
            }}
          />
          <View
            style={{
              width: 4,
              height: 4,
              borderRadius: 2,
              backgroundColor: color,
              marginTop: 1,
            }}
          />
        </View>
      );

    // Динамик — прямоугольник + треугольник (упрощённо)
    case 'sound':
      return (
        <View style={{ ...wrapper, flexDirection: 'row' }}>
          <View
            style={{
              width: s * 0.3,
              height: s * 0.45,
              backgroundColor: color,
              marginRight: 2,
            }}
          />
          <View
            style={{
              width: s * 0.15,
              height: s * 0.7,
              backgroundColor: color,
              marginRight: 2,
            }}
          />
          <View
            style={{
              width: s * 0.1,
              height: s * 0.9,
              backgroundColor: color,
            }}
          />
        </View>
      );

    // Луна — круг с обрезом
    case 'moon':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.75,
              height: s * 0.75,
              borderRadius: s * 0.4,
              borderWidth: 3,
              borderColor: color,
              borderRightColor: 'transparent',
              borderTopColor: 'transparent',
              transform: [{ rotate: '-45deg' }],
            }}
          />
        </View>
      );

    // Info — круг с i
    case 'info':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.8,
              height: s * 0.8,
              borderRadius: s * 0.4,
              borderWidth: 2,
              borderColor: color,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color, fontSize: s * 0.55, fontWeight: '800', lineHeight: s * 0.6 }}>i</Text>
          </View>
        </View>
      );

    // Пользователь — голова + плечи
    case 'user':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.4,
              height: s * 0.4,
              borderRadius: s * 0.2,
              backgroundColor: color,
              marginBottom: 2,
            }}
          />
          <View
            style={{
              width: s * 0.75,
              height: s * 0.35,
              borderTopLeftRadius: s * 0.4,
              borderTopRightRadius: s * 0.4,
              backgroundColor: color,
            }}
          />
        </View>
      );

    // v (версия)
    case 'version':
      return (
        <View style={wrapper}>
          <Text style={{ color, fontSize: s * 0.7, fontWeight: '900' }}>v</Text>
        </View>
      );

    // Список — три линии
    case 'list':
      return (
        <View style={wrapper}>
          <View style={{ width: s * 0.85, height: 2.5, backgroundColor: color, borderRadius: 1, marginBottom: 3 }} />
          <View style={{ width: s * 0.85, height: 2.5, backgroundColor: color, borderRadius: 1, marginBottom: 3 }} />
          <View style={{ width: s * 0.85, height: 2.5, backgroundColor: color, borderRadius: 1 }} />
        </View>
      );

    // Шестерёнка — круг с точкой
    case 'settings':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.8,
              height: s * 0.8,
              borderRadius: s * 0.4,
              borderWidth: 2.5,
              borderColor: color,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: s * 0.2,
                height: s * 0.2,
                borderRadius: s * 0.1,
                backgroundColor: color,
              }}
            />
          </View>
        </View>
      );

    // Галочка
    case 'check':
      return (
        <View style={wrapper}>
          <Text style={{ color, fontSize: s * 0.9, fontWeight: '900', lineHeight: s }}>✓</Text>
        </View>
      );

    // Плюс
    case 'plus':
      return (
        <View style={wrapper}>
          <Text style={{ color, fontSize: s * 1.1, fontWeight: '400', lineHeight: s }}>+</Text>
        </View>
      );

    // Chevron вниз (для раскрытия)
    case 'chevronDown':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.5,
              height: s * 0.5,
              borderRightWidth: 2.5,
              borderBottomWidth: 2.5,
              borderColor: color,
              transform: [{ rotate: '45deg' }],
              marginTop: -s * 0.15,
            }}
          />
        </View>
      );

    // Chevron вверх (для сворачивания)
    case 'chevronUp':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.5,
              height: s * 0.5,
              borderRightWidth: 2.5,
              borderTopWidth: 2.5,
              borderColor: color,
              transform: [{ rotate: '45deg' }],
              marginBottom: -s * 0.15,
            }}
          />
        </View>
      );

    // Планшет с задачами (для EmptyState)
    case 'clipboard':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.75,
              height: s * 0.9,
              borderWidth: 2.5,
              borderColor: color,
              borderRadius: 4,
              alignItems: 'center',
              paddingTop: 6,
            }}
          >
            <View style={{ width: s * 0.5, height: 2, backgroundColor: color, marginBottom: 3 }} />
            <View style={{ width: s * 0.4, height: 2, backgroundColor: color, marginBottom: 3 }} />
            <View style={{ width: s * 0.5, height: 2, backgroundColor: color }} />
          </View>
        </View>
      );

    // Замок
    case 'lock':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.5,
              height: s * 0.3,
              borderTopLeftRadius: s * 0.25,
              borderTopRightRadius: s * 0.25,
              borderWidth: 2.5,
              borderBottomWidth: 0,
              borderColor: color,
              marginBottom: -1,
            }}
          />
          <View
            style={{
              width: s * 0.75,
              height: s * 0.55,
              backgroundColor: color,
              borderRadius: 2,
            }}
          />
        </View>
      );

    // Конверт (email)
    case 'mail':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.85,
              height: s * 0.6,
              borderWidth: 2,
              borderColor: color,
              borderRadius: 3,
            }}
          />
        </View>
      );

    // Карандаш (edit)
    case 'edit':
      return (
        <View style={wrapper}>
          <View
            style={{
              width: s * 0.15,
              height: s * 0.85,
              backgroundColor: color,
              transform: [{ rotate: '45deg' }],
              borderRadius: 2,
            }}
          />
        </View>
      );

    default:
      return <View style={wrapper} />;
  }
};

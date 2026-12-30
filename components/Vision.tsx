import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';

import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Switch,
  type TextInputProps,
} from 'react-native';

import {
  useFocusEffect,
} from '@react-navigation/native';

import * as Speech from 'expo-speech';

import {
  SCHOOL,
  distanceKm,
} from '../utils/distance';

import type { Homestay } from '../types';

import {
  Icon,
  type SymbolName,
} from './Art';

// ==============================
// 1. CONTEXT HỖ TRỢ THỊ GIÁC
// ==============================

type VisionState = {
  enabled: boolean;
  setEnabled: (value: boolean) => void;
};

export const VisionContext =
  createContext<VisionState>({
    enabled: false,
    setEnabled: () => {},
  });

// ==============================
// 2. MÀU SẮC VÀ GIAO DIỆN
// ==============================

function makeStyles(high: boolean) {
  const bg = high ? '#000' : '#F6F7F2';

  const card = high ? '#000' : '#FFFFFF';

  const ink = high ? '#fff' : '#163D35';

  const accent = high
    ? '#FFE55C'
    : '#116357';

  const line = high ? '#fff' : '#CCDBD4';

  const size = high ? 22 : 16;

  return StyleSheet.create({
    page: {
      flex: 1,
      backgroundColor: bg,
    },

    content: {
      padding: 16,
      gap: 16,
      paddingBottom: 50,
      width: '100%',
      maxWidth: 620,
      alignSelf: 'center',
    },

    panel: {
      padding: 16,
      borderRadius: 20,
      gap: 14,
      backgroundColor: card,

      borderWidth: high ? 2 : 1,

      borderColor: high
        ? line
        : '#E1E8DF',

      shadowColor: '#103C30',
      shadowOpacity: 0.06,
      shadowRadius: 10,

      shadowOffset: {
        width: 0,
        height: 4,
      },

      elevation: 2,
    },

    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap',
    },

    body: {
      color: ink,
      fontSize: size,
    },

    small: {
      color: high ? '#fff' : '#506961',
      fontSize: size - 2,
    },

    title: {
      color: ink,
      fontWeight: '700',
      fontSize: size + 3,
    },

    heading: {
      color: ink,
      fontSize: size + 11,
      fontWeight: '800',
      letterSpacing: -0.6,
    },

    price: {
      color: accent,
      fontWeight: '700',
      fontSize: size + 1,
    },

    input: {
      color: ink,
      fontSize: size,
      minHeight: 50,
      flex: 1,
      padding: 0,
    },

    field: {
      borderWidth: 1.5,
      borderColor: line,

      backgroundColor: high
        ? '#000'
        : '#F8FAF8',

      flexDirection: 'row',
      gap: 10,
      alignItems: 'center',
      borderRadius: 14,
      paddingHorizontal: 13,
    },

    error: {
      color: high
        ? '#FFB8B8'
        : '#A01C32',

      fontSize: size - 1,
      fontWeight: '600',
    },

    success: {
      color: high
        ? '#ACFFD1'
        : '#07593A',

      fontSize: size,
      fontWeight: '700',
    },

    button: {
      borderRadius: 16,
      backgroundColor: accent,
      minHeight: high ? 62 : 56,
      padding: 14,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: 10,
    },

    buttonText: {
      fontWeight: '700',
      fontSize: size + 1,
      textAlign: 'center',
      color: card,
      flexShrink: 1,
    },

    soft: {
      backgroundColor: high
        ? '#000'
        : '#E3F1E9',

      borderRadius: 14,
      padding: 12,
      borderWidth: high ? 1 : 0,
      borderColor: line,
    },

    rule: {
      height: 1,
      backgroundColor: high
        ? 'white'
        : '#E2EAE4',
    },

    badge: {
      borderRadius: 14,
      minWidth: 46,
      minHeight: 46,
      padding: 6,
      alignItems: 'center',
      justifyContent: 'center',

      backgroundColor: high
        ? '#FFE55C'
        : '#DCEFE6',
    },
  });
}

const standard = makeStyles(false);
const contrast = makeStyles(true);

export function useVision() {
  const state = useContext(VisionContext);

  return {
    ...state,
    s: state.enabled ? contrast : standard,
  };
}

// ==============================
// 3. NÚT BẤM DÙNG CHUNG
// ==============================

type ActionProps = {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  icon?: SymbolName;
};

export function Action({
  title,
  onPress,
  secondary,
  icon,
}: ActionProps) {
  const { s } = useVision();

  const color = secondary
    ? s.price.color
    : s.buttonText.color;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,

        secondary && s.soft,

        pressed && {
          opacity: 0.8,
          transform: [{ scale: 0.985 }],
        },
      ]}
    >
      <Text
        style={[s.buttonText, { color }]}
      >
        {title}
      </Text>

      {icon && (
        <Icon name={icon} color={color} />
      )}
    </Pressable>
  );
}

// ==============================
// 4. Ô NHẬP DỮ LIỆU
// ==============================

type FieldProps = TextInputProps & {
  label: string;
  icon: SymbolName;
  error?: string;
  hideLabel?: boolean;
};

export function Field({
  label,
  icon,
  error,
  hideLabel,
  ...input
}: FieldProps) {
  const { s, enabled } = useVision();

  const [focused, setFocused] =
    useState(false);

  const color = error
    ? s.error.color
    : focused
      ? s.price.color
      : s.small.color;

  return (
    <View style={{ gap: 7 }}>
      {!hideLabel && (
        <Text
          style={[
            s.body,
            { fontWeight: '600' },
          ]}
        >
          {label}
        </Text>
      )}

      <View
        style={[
          s.field,

          (focused || !!error) && {
            borderColor: color,
          },

          focused && {
            backgroundColor:
              s.panel.backgroundColor,
          },
        ]}
      >
        <Icon name={icon} color={color} />

        <TextInput
          {...input}
          accessibilityLabel={label}
          style={s.input}

          keyboardAppearance={
            enabled ? 'dark' : 'light'
          }

          selectionColor={s.price.color}
          placeholderTextColor={s.small.color}

          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />

        {!!input.value && !!hideLabel && (
          <Pressable
            accessibilityLabel="Xóa tìm kiếm"
            accessibilityRole="button"
            hitSlop={10}
            onPress={() =>
              input.onChangeText?.('')
            }
          >
            <Icon
              name="close"
              color={color}
            />
          </Pressable>
        )}
      </View>

      {!!error && (
        <Text style={s.error}>
          Lỗi. {error}
        </Text>
      )}
    </View>
  );
}

// ==============================
// 5. LỰA CHỌN BỮA SÁNG
// ==============================

export function Breakfast({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const { s, enabled } = useVision();

  return (
    <View style={s.row}>
      <View style={s.soft}>
        <Icon
          name="coffee"
          color={s.price.color}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text
          style={[
            s.body,
            { fontWeight: '600' },
          ]}
        >
          Có ăn sáng
        </Text>

        <Text style={s.small}>
          {value
            ? 'Đã chọn bữa sáng'
            : 'Chưa chọn'}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel="Có ăn sáng"

        trackColor={{
          true: enabled
            ? '#126C5B'
            : '#116357',

          false: '#84928D',
        }}
      />
    </View>
  );
}

// ==============================
// 6. HỖ TRỢ ĐỌC BẰNG GIỌNG NÓI
// ==============================

export function useReader() {
  const [reading, setReading] =
    useState('');

  const current = useRef('');

  const version = useRef(0);

  const stop = useCallback(() => {
    version.current++;

    current.current = '';

    setReading('');

    void Speech.stop().catch(() => {});
  }, []);

  // Dừng đọc khi chuyển màn hình

  useFocusEffect(
    useCallback(() => stop, [stop]),
  );

  async function speak(
    id: string,
    message: string,
  ) {
    if (current.current === id) {
      stop();
      return;
    }

    const token = ++version.current;

    current.current = id;

    setReading(id);

    function finish() {
      if (token !== version.current) {
        return;
      }

      current.current = '';

      setReading('');
    }

    function fail() {
      if (token !== version.current) {
        return;
      }

      finish();

      Alert.alert(
        'Không đọc được',
        'Kiểm tra giọng tiếng Việt và âm lượng thiết bị.',
      );
    }

    try {
      await Speech.stop();

      if (token !== version.current) {
        return;
      }

      Speech.speak(message, {
        language: 'vi-VN',
        rate: 0.9,
        volume: 1,

        useApplicationAudioSession: false,

        onDone: finish,
        onStopped: finish,
        onError: fail,
      });
    } catch {
      fail();
    }
  }

  // Đọc từng homestay

  function toggle(home: Homestay) {
    return speak(
      home.id,
      describe(home) + '. ' + home.desc,
    );
  }

  // Đọc toàn bộ kết quả tìm kiếm

  function readResults(list: Homestay[]) {
    const text =
      list.length === 0
        ? 'Không có nơi ở phù hợp. Hãy thay đổi bộ lọc.'
        : [
            'Tìm thấy ' +
              list.length +
              ' nơi ở',

            ...list.map(describe),
          ].join('. ');

    return speak('results', text);
  }

  return {
    reading,
    toggle,
    stop,
    readResults,
  };
}

// ==============================
// 7. TẠO NỘI DUNG GIỌNG ĐỌC
// ==============================

function describe(home: Homestay) {
  const km = distanceKm(SCHOOL, home)
    .toFixed(1)
    .replace('.', ' phẩy ');

  return [
    home.name,

    home.area,

    home.price + ' đồng một đêm',

    'cách trường ' +
      km +
      ' ki lô mét',
  ].join(', ');
}
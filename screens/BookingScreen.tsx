import {
  week,
  status,
  reserve,
} from '../utils/planner';

import { Icon } from '../components/Art';

import { useState } from 'react';

import {
  AccessibilityInfo,
  Pressable,
  Alert,
  Keyboard,
  Modal,
  ScrollView,
  Text,
  View,
} from 'react-native';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
  Action,
  useVision,
  Field,
  Breakfast,
} from '../components/Vision';

import type {
  RootStackParamList,
} from '../types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Booking'
>;

export default function BookingScreen({
  route,
  navigation,
}: Props) {
  const { homestay } = route.params;

  const { s } = useVision();

  // ==============================
  // 1. KHAI BÁO STATE
  // ==============================

  const [name, setName] = useState('');

  const [phone, setPhone] = useState('');

  const [breakfast, setBreakfast] =
    useState(false);

  const [submitted, setSubmitted] =
    useState(false);

  const [visible, setVisible] =
    useState(false);

  const [selected, setSelected] =
    useState('');

  // ==============================
  // 2. TẠO LỊCH ĐẶT PHÒNG
  // ==============================

  const days = week(homestay.id);

  const chosen = days.find(
    (d) =>
      d.key === selected &&
      status(d) === 'Còn trống',
  );

  // ==============================
  // 3. KIỂM TRA DỮ LIỆU
  // ==============================

  const dateError = chosen
    ? ''
    : 'Vui lòng chọn một ngày còn trống.';

  const nameError = name.trim()
    ? ''
    : 'Vui lòng nhập họ tên.';

  const phoneError = /^0[0-9]{9}$/.test(
    phone,
  )
    ? ''
    : 'Số điện thoại phải có 10 chữ số và bắt đầu bằng 0.';

  // ==============================
  // 4. XỬ LÝ ĐẶT PHÒNG
  // ==============================

  function submit() {
    Keyboard.dismiss();

    setSubmitted(true);

    if (
      nameError ||
      phoneError ||
      dateError
    ) {
      AccessibilityInfo.announceForAccessibility(
        [
          dateError,
          nameError,
          phoneError,
        ].join(' '),
      );

      return;
    }

    setVisible(true);
  }

  function cancel() {
    setVisible(false);
  }

  function confirm() {
    setVisible(false);

    // Kiểm tra lại trước khi đặt
    if (
      !chosen ||
      !reserve(homestay.id, selected)
    ) {
      setSelected('');

      Alert.alert(
        'Ngày không còn khả dụng',
        'Bạn vui lòng chọn lại ngày.',
      );

      return;
    }

    navigation.popTo('Home', {
      booked:
        homestay.name +
        ' ngày ' +
        chosen.label,
    });
  }

  // ==============================
  // 5. THÔNG TIN PHÒNG
  // ==============================

  const summary = (
    <View style={[s.soft, s.row]}>
      <Icon
        name="home"
        size={26}
        color={s.price.color}
      />

      <View style={{ flex: 1, gap: 3 }}>
        <Text style={s.title}>
          {homestay.name}
        </Text>

        <Text style={s.small}>
          {homestay.area} ·{' '}
          {homestay.price.toLocaleString(
            'vi-VN',
          )}{' '}
          đ / đêm
        </Text>
      </View>
    </View>
  );

  // ==============================
  // 6. GIAO DIỆN
  // ==============================

  return (
    <ScrollView
      style={s.page}
      contentContainerStyle={s.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      {summary}

      {/* Lịch đặt phòng */}

      <View style={s.panel}>
        <Text
          accessibilityRole="header"
          style={s.title}
        >
          Ngày nhận phòng
        </Text>

        <Text style={s.small}>
          Ở một đêm · Lịch mô phỏng trong 7 ngày.
          Đơn chỉ được lưu trong phiên này.
        </Text>

        <View style={s.row}>
          {days.map((d) => {
            const state = status(d);

            const disabled =
              state !== 'Còn trống';

            const checked =
              chosen?.key === d.key;

            return (
              <Pressable
                key={d.key}
                accessibilityRole="button"
                accessibilityLabel={
                  d.day +
                  ' ' +
                  d.label +
                  ', ' +
                  state
                }
                accessibilityState={{
                  selected: checked,
                  disabled,
                }}
                disabled={disabled}
                onPress={() =>
                  setSelected(d.key)
                }
                style={[
                  s.soft,
                  {
                    flexGrow: 1,
                    flexBasis: 125,
                    gap: 5,

                    borderWidth: 1,

                    borderColor: disabled
                      ? s.small.color
                      : s.price.color,

                    backgroundColor: checked
                      ? s.price.color
                      : s.panel.backgroundColor,
                  },
                ]}
              >
                <Text
                  style={[
                    s.body,
                    {
                      fontWeight: '700',
                    },
                    checked && {
                      color: s.buttonText.color,
                    },
                  ]}
                >
                  {d.day} ·{' '}
                  {d.label
                    .split('/')
                    .slice(0, 2)
                    .join('/')}
                </Text>

                <Text
                  style={[
                    s.small,
                    checked && {
                      color: s.buttonText.color,
                    },
                  ]}
                >
                  {checked
                    ? '✓ Đã chọn'
                    : state}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {submitted && !!dateError && (
          <Text style={s.error}>
            {dateError}
          </Text>
        )}
      </View>

      {/* Thông tin khách hàng */}

      <View style={[s.panel, { gap: 18 }]}>
        <Text
          accessibilityRole="header"
          style={s.title}
        >
          Thông tin liên hệ
        </Text>

        <Field
          label="Họ tên"
          icon="user"
          placeholder="Nhập họ và tên"
          autoComplete="name"
          autoCapitalize="words"
          autoCorrect={false}
          value={name}
          onChangeText={setName}
          error={
            submitted ? nameError : ''
          }
        />

        <Field
          label="Số điện thoại"
          icon="phone"
          placeholder="Ví dụ 0912345678"
          keyboardType="phone-pad"
          autoComplete="tel"
          value={phone}
          onChangeText={setPhone}
          error={
            submitted ? phoneError : ''
          }
        />

        <View style={s.rule} />

        <Breakfast
          value={breakfast}
          onChange={setBreakfast}
        />
      </View>

      <Action
        title="Xác nhận đặt phòng"
        icon="arrow"
        onPress={submit}
      />

      <Text
        style={[
          s.small,
          {
            textAlign: 'center',
          },
        ]}
      >
        Bạn sẽ xem lại thông tin trước khi đồng ý.
      </Text>

      {/* Hộp thoại xác nhận */}

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={cancel}
      >
        <View
          style={{
            flex: 1,
            padding: 16,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor:
              'rgba(9,34,29,0.62)',
          }}
          accessibilityViewIsModal
        >
          <View
            style={[
              s.panel,
              {
                maxHeight: '88%',
                width: '100%',
                maxWidth: 460,
              },
            ]}
          >
            <ScrollView
              contentContainerStyle={{
                gap: 14,
              }}
              keyboardShouldPersistTaps="handled"
            >
              <Text
                accessibilityRole="header"
                style={s.title}
              >
                Kiểm tra thông tin
              </Text>

              {summary}

              <Text style={s.body}>
                Nhận phòng ngày {chosen?.label}
                {' · 1 đêm'}
              </Text>

              <Text style={s.body}>
                Họ tên: {name.trim()}
              </Text>

              <Text style={s.body}>
                Số điện thoại: {phone}
              </Text>

              <Text style={s.body}>
                Ăn sáng:{' '}
                {breakfast ? 'Có' : 'Không'}
              </Text>

              <View style={s.rule} />

              <Action
                title="Đồng ý"
                icon="check"
                onPress={confirm}
              />

              <Action
                secondary
                title="Hủy"
                onPress={cancel}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
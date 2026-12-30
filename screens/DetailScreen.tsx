import { Trip } from '../components/Planner';

import {
  Icon,
  Riverside,
} from '../components/Art';

import {
  ScrollView,
  Text,
  View,
} from 'react-native';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
  Action,
  useReader,
  useVision,
} from '../components/Vision';

import {
  SCHOOL,
  distanceKm,
} from '../utils/distance';

import type {
  RootStackParamList,
} from '../types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Detail'
>;

export default function DetailScreen({
  route,
  navigation,
}: Props) {
  const { homestay } = route.params;

  const { s, enabled } = useVision();

  const reader = useReader();

  const km = distanceKm(
    SCHOOL,
    homestay,
  ).toFixed(1);

  return (
    <ScrollView
      style={s.page}
      contentContainerStyle={s.content}
    >
      {/* Thông tin homestay */}

      <View style={s.panel}>
        {!enabled && (
          <View
            style={{
              height: 142,
              borderRadius: 14,
              overflow: 'hidden',
            }}
          >
            <Riverside />
          </View>
        )}

        <View style={s.row}>
          <Icon
            name="pin"
            color={s.price.color}
            size={18}
          />

          <Text style={s.small}>
            {homestay.area}, Đồng Tháp
          </Text>
        </View>

        <Text
          accessibilityRole="header"
          style={s.heading}
        >
          {homestay.name}
        </Text>

        <Text style={s.body}>
          {homestay.desc}
        </Text>

        {/* Khoảng cách */}

        <View style={[s.soft, s.row]}>
          <Icon
            name="home"
            color={s.price.color}
          />

          <View style={{ flex: 1, gap: 3 }}>
            <Text style={s.small}>
              Cách Trường Đại học Đồng Tháp
            </Text>

            <Text style={s.price}>
              {km} km
            </Text>
          </View>
        </View>

        <View style={s.rule} />

        {/* Giá phòng */}

        <Text style={s.body}>
          <Text
            style={[
              s.price,
              {
                fontSize: s.title.fontSize + 4,
              },
            ]}
          >
            {homestay.price.toLocaleString(
              'vi-VN',
            )}{' '}
            đ
          </Text>

          {' / đêm'}
        </Text>
      </View>

      {/* Chức năng tính chi phí */}

      <Trip home={homestay} />

      {/* Nút đặt phòng */}

      <Action
        title="Đặt phòng"
        icon="arrow"
        onPress={() =>
          navigation.navigate('Booking', {
            homestay,
          })
        }
      />

      {/* Đọc thông tin */}

      <Action
        secondary
        title={
          reader.reading
            ? 'Dừng đọc'
            : 'Đọc thông tin'
        }
        icon={
          reader.reading
            ? 'stop'
            : 'sound'
        }
        onPress={() =>
          reader.toggle(homestay)
        }
      />
    </ScrollView>
  );
}
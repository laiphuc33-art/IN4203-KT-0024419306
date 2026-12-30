import {
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { Icon } from './Art';

import { useVision } from './Vision';

import type { Homestay } from '../types';

type Props = {
  homestay: Homestay;
  liked: boolean;
  reading: boolean;
  onOpen: () => void;
  onLike: () => void;
  onRead: () => void;
};

export default function HomestayCard({
  homestay,
  liked,
  reading,
  onOpen,
  onLike,
  onRead,
}: Props) {

  const { s, enabled } = useVision();

  const { width, fontScale } =
    useWindowDimensions();

  const stack =
    enabled || width < 365 || fontScale > 1.1;

  const {
    name,
    price,
    area,
    id,
  } = homestay;

  const status = liked
    ? 'Đã yêu thích'
    : 'Yêu thích';

  const read = reading
    ? 'Dừng đọc'
    : 'Nghe mô tả';

  // Màu pastel cho từng homestay
  const tint = [
    '#D9EFE3',
    '#FBE7CD',
    '#F7DDDA',
    '#DCECF1',
    '#E7EBCF',
    '#F0E0D7',
  ];

  const heart = enabled
    ? s.price.color
    : liked
      ? '#A43450'
      : s.small.color;

  const cost = (
    <Text style={s.price}>
      {price.toLocaleString('vi-VN')} đ
    </Text>
  );

  return (
    <View
      style={[
        s.panel,
        {
          gap: 9,
          paddingBottom: 4,
        },
      ]}
    >

      {/* Thông tin homestay */}
      <Pressable

        accessibilityRole="button"

        onPress={onOpen}

        onLongPress={onLike}

        accessibilityLabel={[
          name,
          area,
          price + ' đồng mỗi đêm',
          liked ? 'Đã yêu thích' : 'Chưa yêu thích',
        ].join(', ')}

        accessibilityHint="Mở thông tin chi tiết"

        style={({ pressed }) => [
          s.row,
          {
            minHeight: 52,
            opacity: pressed ? 0.72 : 1,
          },
        ]}
      >

        {/* Ô chữ cái đầu */}
        <View
          style={[
            s.badge,

            !enabled && {
              backgroundColor:
                tint[Number(id.slice(1)) - 1] || tint[0],
            },
          ]}
        >

          <Text
            style={[
              s.title,
              {
                color: '#153F35',
                fontSize: 23,
              },
            ]}
          >
            {name.charAt(0)}
          </Text>

        </View>

        {/* Tên và khu vực */}
        <View style={{ flex: 1, gap: 3 }}>

          <Text style={s.title}>
            {name}
          </Text>

          <Text style={s.small}>
            {area}
          </Text>

          {stack && cost}

        </View>

        {/* Giá phòng */}
        {!stack && (
          <View style={{ alignItems: 'flex-end' }}>

            {cost}

            <Text style={s.small}>
              mỗi đêm
            </Text>

          </View>
        )}

      </Pressable>

      <View style={s.rule} />

      {/* Thanh chức năng */}
      <View
        style={{
          flexDirection: stack ? 'column' : 'row',
        }}
      >

        {/* Nút yêu thích */}
        <Pressable

          accessibilityRole="button"

          onPress={onLike}

          accessibilityState={{
            selected: liked,
          }}

          accessibilityLabel={
            (liked
              ? 'Bỏ yêu thích '
              : 'Thêm vào yêu thích ') + name
          }

          style={[
            s.row,
            {
              minHeight: 44,
              gap: 7,
            },
            !stack && { flex: 1 },
          ]}
        >

          <Icon
            name="heart"
            color={heart}
            filled={liked}
            size={19}
          />

          <Text
            style={[
              s.small,
              {
                fontWeight: '600',
                color: heart,
                flexShrink: 1,
              },
            ]}
          >
            {status}
          </Text>

        </Pressable>

        {/* Nút đọc thông tin */}
        <Pressable

          accessibilityRole="button"

          onPress={onRead}

          accessibilityLabel={
            (reading
              ? 'Dừng đọc '
              : 'Đọc thông tin ') + name
          }

          style={[
            s.row,
            {
              minHeight: 44,
              gap: 7,
            },
          ]}
        >

          <Icon
            name={reading ? 'stop' : 'sound'}
            color={s.price.color}
            size={19}
          />

          <Text
            style={[
              s.small,
              {
                color: s.price.color,
                fontWeight: '600',
              },
            ]}
          >
            {read}
          </Text>

        </Pressable>

      </View>

    </View>
  );
}
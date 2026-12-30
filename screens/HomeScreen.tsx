import { Explorer } from '../components/Planner';

import {
  useEffect,
  useState,
  useRef,
} from 'react';

import {
  AccessibilityInfo,
  ActivityIndicator,
  FlatList,
  Pressable,
  Animated,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
  SCHOOL,
  distanceKm,
} from '../utils/distance';

import { Riverside } from '../components/Art';

import HomestayCard from '../components/HomestayCard';

import {
  useReader,
  useVision,
  Field,
  Action,
} from '../components/Vision';

import {
  fetchHomestays,
} from '../services/api';

import type {
  Homestay,
  RootStackParamList,
} from '../types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export default function HomeScreen({
  navigation,
  route,
}: Props) {
  const { enabled, s } = useVision();

  const reader = useReader();

  const [homes, setHomes] =
    useState<Homestay[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [failed, setFailed] =
    useState(false);

  const [search, setSearch] =
    useState('');

  const [likedIds, setLikedIds] =
    useState<string[]>([]);

  // ==============================
  // 1. BỘ LỌC
  // ==============================

  const [open, setOpen] = useState(false);

  const [budget, setBudget] = useState(0);

  const [radius, setRadius] = useState(0);

  const [order, setOrder] =
    useState('Mặc định');

  const active =
    budget > 0 ||
    radius > 0 ||
    order !== 'Mặc định';

  function reset() {
    if (reader.reading) reader.stop();

    setBudget(0);
    setRadius(0);
    setOrder('Mặc định');
    setSearch('');
  }

  function choice(
    label: string,
    selected: boolean,
    apply: () => void,
  ) {
    return (
      <Pressable
        key={label}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected }}
        onPress={() => {
          if (reader.reading) reader.stop();
          apply();
        }}
        style={{
          paddingHorizontal: 12,
          paddingVertical: 10,
          minHeight: 46,
          justifyContent: 'center',
          borderWidth: 1,
          borderRadius: 14,
          borderColor: s.price.color,

          backgroundColor: selected
            ? s.price.color
            : s.panel.backgroundColor,
        }}
      >
        <Text
          style={[
            s.small,
            {
              fontWeight: '700',
              color: selected
                ? s.buttonText.color
                : s.price.color,
            },
          ]}
        >
          {selected ? '✓ ' : ''}
          {label}
        </Text>
      </Pressable>
    );
  }

  // ==============================
  // 2. YÊU THÍCH
  // ==============================

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id],
    );
  }

  // ==============================
  // 3. TẢI DỮ LIỆU
  // ==============================

  const [attempt, retry] = useState(0);

  const [reduce, setReduce] = useState(true);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then(setReduce)
      .catch(() => {});

    const sub =
      AccessibilityInfo.addEventListener(
        'reduceMotionChanged',
        setReduce,
      );

    return () => sub.remove();
  }, []);

  useEffect(() => {
    setLoading(true);
    setFailed(false);

    fetchHomestays()
      .then(setHomes)
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, [attempt]);

  // ==============================
  // 4. THÔNG BÁO ĐẶT PHÒNG
  // ==============================

  const booked = route.params?.booked;

  useEffect(() => {
    if (!booked) return;

    const announce = setTimeout(() => {
      AccessibilityInfo.announceForAccessibility(
        'Đặt phòng thành công tại ' + booked,
      );
    }, 600);

    const timer = setTimeout(() => {
      navigation.setParams({
        booked: undefined,
      });
    }, 3500);

    return () => {
      clearTimeout(announce);
      clearTimeout(timer);
    };
  }, [booked, navigation]);

  // ==============================
  // 5. TÌM KIẾM VÀ SẮP XẾP
  // ==============================

  const keyword = search.trim().toLowerCase();

  const km = (home: Homestay) =>
    distanceKm(SCHOOL, home);

  const visible = homes.filter(
    (home) =>
      home.name.toLowerCase().includes(keyword) &&
      (!budget || home.price <= budget) &&
      (!radius || km(home) <= radius),
  );

  if (order === 'Gần nhất') {
    visible.sort((a, b) => km(a) - km(b));
  }

  if (order === 'Giá thấp nhất') {
    visible.sort((a, b) => a.price - b.price);
  }

  const first = visible[0];

  const { width, fontScale } =
    useWindowDimensions();

  const simple =
    enabled || fontScale > 1.1 || width < 355;

  // ==============================
  // 6. GIAO DIỆN TRANG CHỦ
  // ==============================

  return (
    <View style={s.page}>
      <FlatList
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
        data={visible}
        extraData={likedIds}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            {/* Banner */}

            <View
              style={
                simple
                  ? s.panel
                  : {
                      borderRadius: 20,
                      overflow: 'hidden',
                      backgroundColor: '#FAEED5',
                      height: 126,
                    }
              }
            >
              {!simple && (
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                  }}
                >
                  <Riverside fade />
                </View>
              )}

              <View
                style={
                  simple
                    ? undefined
                    : {
                        padding: 16,
                        alignItems: 'flex-start',
                      }
                }
              >
                <Text
                  style={[
                    s.small,
                    {
                      letterSpacing: 1.8,
                      fontWeight: '700',
                    },
                  ]}
                >
                  ĐỒNG THÁP
                </Text>

                <Text
                  accessibilityRole="header"
                  style={[
                    s.heading,
                    { marginTop: 4 },
                    !simple && { fontSize: 24 },
                  ]}
                >
                  Tìm nơi{'\n'}nghỉ chân
                </Text>
              </View>
            </View>

            {!!booked && (
              <Text style={s.success}>
                ✓ Đặt phòng thành công tại {booked}!
              </Text>
            )}

            {/* Tìm kiếm */}

            <Field
              label="Tìm theo tên homestay"
              icon="search"
              hideLabel
              placeholder="Tìm homestay..."
              value={search}
              onChangeText={(text) => {
                if (reader.reading) reader.stop();

                setSearch(text);
              }}
            />

            {!loading && !failed && (
              <>
                {/* Chức năng nâng cao */}

                <Explorer
                  homes={homes}
                  stop={reader.stop}
                  openHome={(homestay) =>
                    navigation.navigate('Detail', {
                      homestay,
                    })
                  }
                />

                {/* Bộ lọc */}

                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{
                    expanded: open,
                  }}
                  accessibilityLabel="Bộ lọc và sắp xếp"
                  onPress={() => setOpen(!open)}
                  style={[
                    s.soft,
                    s.row,
                    {
                      justifyContent: 'space-between',
                      minHeight: 50,
                    },
                  ]}
                >
                  <Text
                    style={[s.price, { flex: 1 }]}
                  >
                    {active
                      ? 'Bộ lọc đang dùng'
                      : 'Bộ lọc và sắp xếp'}
                  </Text>

                  <Text style={s.price}>
                    {open ? '−' : '+'}
                  </Text>
                </Pressable>

                {open && (
                  <View style={s.panel}>
                    <Text style={s.title}>
                      Ngân sách mỗi đêm
                    </Text>

                    <View style={s.row}>
                      {[0, 300000, 350000, 400000].map(
                        (n) =>
                          choice(
                            n
                              ? '≤ ' +
                                  n.toLocaleString(
                                    'vi-VN',
                                  ) +
                                  ' đ'
                              : 'Mọi mức giá',
                            budget === n,
                            () => setBudget(n),
                          ),
                      )}
                    </View>

                    <Text style={s.title}>
                      Khoảng cách đến trường
                    </Text>

                    <Text style={s.small}>
                      Tính theo đường chim bay
                    </Text>

                    <View style={s.row}>
                      {[0, 5, 10, 20].map((n) =>
                        choice(
                          n
                            ? '≤ ' + n + ' km'
                            : 'Mọi khoảng cách',
                          radius === n,
                          () => setRadius(n),
                        ),
                      )}
                    </View>

                    <Text style={s.title}>
                      Ưu tiên
                    </Text>

                    <View style={s.row}>
                      {[
                        'Mặc định',
                        'Gần nhất',
                        'Giá thấp nhất',
                      ].map((value) =>
                        choice(
                          value,
                          order === value,
                          () => setOrder(value),
                        ),
                      )}
                    </View>

                    <Action
                      secondary
                      title="Đặt lại tất cả"
                      onPress={reset}
                    />
                  </View>
                )}

                {active && (
                  <Text style={s.small}>
                    {[
                      budget
                        ? budget.toLocaleString(
                            'vi-VN',
                          ) + ' đ trở xuống'
                        : 'Mọi mức giá',

                      radius
                        ? 'Trong ' + radius + ' km'
                        : 'Mọi khoảng cách',

                      order,
                    ].join(' · ')}
                  </Text>
                )}

                {first && order !== 'Mặc định' && (
                  <View style={s.panel}>
                    <Text style={s.small}>
                      {order} trong kết quả
                    </Text>

                    <Text style={s.title}>
                      {first.name}
                    </Text>

                    <Text style={s.body}>
                      {first.price.toLocaleString(
                        'vi-VN',
                      )}{' '}
                      đ / đêm · {km(first).toFixed(1)} km
                    </Text>

                    <Action
                      title="Xem chi tiết"
                      onPress={() =>
                        navigation.navigate('Detail', {
                          homestay: first,
                        })
                      }
                    />
                  </View>
                )}

                <Action
                  secondary
                  icon={
                    reader.reading === 'results'
                      ? 'stop'
                      : 'sound'
                  }
                  title={
                    reader.reading === 'results'
                      ? 'Dừng đọc kết quả'
                      : 'Nghe kết quả'
                  }
                  onPress={() =>
                    reader.readResults(visible)
                  }
                />
              </>
            )}

            <View
              style={[
                s.row,
                {
                  justifyContent: 'space-between',
                },
              ]}
            >
              <Text style={s.title}>
                {loading
                  ? 'Đang tải homestay…'
                  : keyword || active
                    ? 'Kết quả tìm kiếm'
                    : 'Gần trường'}
              </Text>

              {loading ? (
                <ActivityIndicator
                  color={s.price.color}
                />
              ) : (
                !failed && (
                  <Text style={s.small}>
                    {visible.length} nơi ở
                  </Text>
                )
              )}
            </View>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <Skeleton reduce={reduce} />
          ) : (
            <View style={s.panel}>
              <Text style={s.body}>
                {failed
                  ? 'Không tải được danh sách.'
                  : 'Không tìm thấy homestay phù hợp.'}
              </Text>

              <Action
                secondary
                title={
                  failed
                    ? 'Thử lại'
                    : 'Xóa tìm kiếm và bộ lọc'
                }
                onPress={() =>
                  failed
                    ? retry((x) => x + 1)
                    : reset()
                }
              />
            </View>
          )
        }
        renderItem={({ item }) => (
          <View style={{ gap: 6 }}>
            {active && (
              <Text style={s.small}>
                {item.name} · Cách trường{' '}
                {km(item).toFixed(1)} km
              </Text>
            )}

            <HomestayCard
              homestay={item}
              liked={likedIds.includes(item.id)}
              reading={reader.reading === item.id}
              onOpen={() =>
                navigation.navigate('Detail', {
                  homestay: item,
                })
              }
              onLike={() => toggleLike(item.id)}
              onRead={() => reader.toggle(item)}
            />
          </View>
        )}
      />
    </View>
  );
}

// ==============================
// 7. HIỆU ỨNG LOADING
// ==============================

function Skeleton({
  reduce,
}: {
  reduce: boolean;
}) {
  const { s, enabled } = useVision();

  const pulse = useRef(
    new Animated.Value(1),
  ).current;

  useEffect(() => {
    if (reduce || enabled) {
      pulse.setValue(1);
      return;
    }

    const move = (toValue: number) =>
      Animated.timing(pulse, {
        toValue,
        duration: 540,
        useNativeDriver: true,
        isInteraction: false,
      });

    const animation = Animated.loop(
      Animated.sequence([
        move(0.42),
        move(1),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [pulse, reduce, enabled]);

  const bar = {
    backgroundColor: enabled
      ? '#777'
      : '#DCE8E1',

    borderRadius: 9,
    height: 13,
  };

  return (
    <View
      style={{ gap: 16 }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={[
            s.panel,
            {
              gap: 9,
              paddingBottom: 4,
            },
          ]}
        >
          <Animated.View
            style={[
              s.row,
              {
                opacity: pulse,
                minHeight: 52,
              },
            ]}
          >
            <View
              style={[
                bar,
                { height: 46, width: 46 },
              ]}
            />

            <View style={{ flex: 1, gap: 9 }}>
              <View
                style={[bar, { width: '74%' }]}
              />

              <View
                style={[bar, { width: '53%' }]}
              />
            </View>

            <View style={[bar, { width: 74 }]} />
          </Animated.View>

          <View style={s.rule} />

          <Animated.View
            style={[
              s.row,
              {
                opacity: pulse,
                minHeight: 44,
                justifyContent: 'space-between',
              },
            ]}
          >
            <View
              style={[bar, { width: '32%' }]}
            />

            <View
              style={[bar, { width: '32%' }]}
            />
          </Animated.View>
        </View>
      ))}
    </View>
  );
}
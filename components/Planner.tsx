import { useState } from 'react';

import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import type { Homestay } from '../types';

import {
  SCHOOL,
  distanceKm,
} from '../utils/distance';

import {
  rank,
  estimate,
  vehicles,
  money,
  kmText,
} from '../utils/planner';

import {
  Action,
  useVision,
} from './Vision';

// ================================
// 1. NHÓM NÚT LỰA CHỌN
// ================================

function Options({
  title,
  labels,
  value,
  change,
}: {
  title: string;
  labels: string[];
  value: number;
  change: (v: number) => void;
}) {
  const { s } = useVision();

  return (
    <View style={{ gap: 8 }}>
      <Text style={s.body}>{title}</Text>

      <View style={s.row}>
        {labels.map((label, i) => (
          <Pressable
            key={label}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{
              selected: i === value,
            }}
            onPress={() => change(i)}
            style={{
              minHeight: 46,
              justifyContent: 'center',
              padding: 10,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: s.price.color,

              backgroundColor:
                i === value
                  ? s.price.color
                  : s.panel.backgroundColor,
            }}
          >
            <Text
              style={[
                s.small,
                {
                  fontWeight: '700',
                  color:
                    i === value
                      ? s.buttonText.color
                      : s.price.color,
                },
              ]}
            >
              {i === value ? '✓ ' : ''}
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// ================================
// 2. BẢNG TÍNH CHI PHÍ
// ================================

export function Trip({
  home,
}: {
  home: Homestay;
}) {
  const { s } = useVision();

  const [mode, setMode] = useState(1);
  const [count, setCount] = useState(0);

  const result = estimate(
    home,
    mode,
    count + 1,
  );

  return (
    <View style={s.panel}>
      <Text
        accessibilityRole="header"
        style={s.title}
      >
        Chi phí một ngày
      </Text>

      <Options
        title="Đến trường bằng"
        labels={vehicles.map((v) => v.name)}
        value={mode}
        change={setMode}
      />

      <Options
        title="Số chuyến đi và về"
        labels={[
          '1 khứ hồi',
          '2 khứ hồi',
        ]}
        value={count}
        change={setCount}
      />

      <View
        style={[s.soft, { gap: 6 }]}
        accessibilityLiveRegion="polite"
      >
        <Text style={s.body}>
          {kmText(result.km)} · khoảng{' '}
          {result.minutes} phút
        </Text>

        <Text style={s.small}>
          Một đêm {money(home.price)}
          {' + '}
          đi lại {money(result.cost)}
        </Text>

        <View style={s.rule} />

        <Text style={s.price}>
          Tạm tính {money(result.total)}
        </Text>
      </View>

      <Text style={s.small}>
        Ước tính theo đường chim bay với tốc độ{' '}
        {vehicles[mode].speed} km/h và đơn giá mẫu{' '}
        {money(vehicles[mode].rate)}/km.
        Tiền đi lại không tính vào đơn đặt phòng.
      </Text>
    </View>
  );
}

// ================================
// 3. GỢI Ý VÀ SƠ ĐỒ KHOẢNG CÁCH
// ================================

export function Explorer({
  homes,
  openHome,
  stop,
}: {
  homes: Homestay[];
  openHome: (home: Homestay) => void;
  stop: () => void;
}) {
  const { s, enabled } = useVision();

  const [tab, setTab] = useState('');

  const [b, setB] = useState(1);
  const [r, setR] = useState(0);
  const [p, setP] = useState(1);

  // Ngân sách
  const budget = [
    300000,
    400000,
    500000,
  ][b];

  // Bán kính tìm kiếm
  const radius = [0, 5, 10, 20][r];

  // Trọng số ưu tiên về giá
  const weight = [0.8, 0.5, 0.2][p];

  // Danh sách phòng phù hợp
  const matches = rank(
    homes,
    budget,
    radius,
    weight,
  );

  // Danh sách khoảng cách
  const graph = homes
    .map((home) => ({
      home,
      km: distanceKm(SCHOOL, home),
    }))
    .sort((a, b) => a.km - b.km);

  const max = Math.max(
    1,
    ...graph.map((x) => x.km),
  );

  const close = () => setTab('');

  function choose(home: Homestay) {
    close();
    openHome(home);
  }

  const suggest = tab === 'Gợi ý cho tôi';

  return (
    <View style={s.row}>
      {[
        'Gợi ý cho tôi',
        'Sơ đồ khoảng cách',
      ].map((t) => (
        <Pressable
          key={t}
          accessibilityRole="button"
          onPress={() => {
            stop();
            setTab(t);
          }}
          style={[
            s.soft,
            {
              flexGrow: 1,
              minHeight: 48,
              justifyContent: 'center',
            },
          ]}
        >
          <Text
            style={[
              s.price,
              {
                textAlign: 'center',
                fontSize: enabled ? 20 : 15,
              },
            ]}
          >
            {t}
          </Text>
        </Pressable>
      ))}

      {/* Hộp thoại chức năng */}

      <Modal
        visible={!!tab}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <View
          accessibilityViewIsModal
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 12,
            backgroundColor:
              'rgba(9,34,29,0.65)',
          }}
        >
          <View
            style={[
              s.panel,
              {
                maxHeight: '86%',
                width: '100%',
                maxWidth: 540,
              },
            ]}
          >
            <Text
              accessibilityRole="header"
              style={s.title}
            >
              {tab}
            </Text>

            <ScrollView
              contentContainerStyle={{
                gap: 14,
                paddingBottom: 8,
              }}
            >
              {suggest ? (
                <>
                  <Text style={s.small}>
                    So sánh tất cả nơi ở, độc lập
                    với bộ lọc trang chủ.
                  </Text>

                  <Options
                    title="Tối đa mỗi đêm"
                    labels={[
                      '300.000 đ',
                      '400.000 đ',
                      '500.000 đ',
                    ]}
                    value={b}
                    change={setB}
                  />

                  <Options
                    title="Cách trường tối đa"
                    labels={[
                      'Bất kỳ',
                      '5 km',
                      '10 km',
                      '20 km',
                    ]}
                    value={r}
                    change={setR}
                  />

                  <Options
                    title="Ưu tiên"
                    labels={[
                      'Giá rẻ',
                      'Cân bằng',
                      'Gần trường',
                    ]}
                    value={p}
                    change={setP}
                  />

                  <Text style={s.small}>
                    Điểm so sánh dựa trên giá (
                    {Math.round(weight * 100)}%)
                    và khoảng cách (
                    {Math.round(
                      (1 - weight) * 100,
                    )}
                    %).
                  </Text>

                  <Text
                    style={s.price}
                    accessibilityLiveRegion="polite"
                  >
                    {matches.length
                      ? 'Phù hợp nhất trong giới hạn'
                      : 'Không có phòng phù hợp. Hãy tăng ngân sách hoặc bán kính.'}
                  </Text>

                  {/* Hiển thị 3 phòng tốt nhất */}

                  {matches
                    .slice(0, 3)
                    .map(({ home, km, score }) => (
                      <Pressable
                        key={home.id}
                        accessibilityRole="button"
                        accessibilityHint="Mở chi tiết"
                        style={[
                          s.soft,
                          { gap: 6 },
                        ]}
                        onPress={() =>
                          choose(home)
                        }
                      >
                        <Text style={s.price}>
                          {home.name} · {score}%
                        </Text>

                        <Text style={s.body}>
                          {money(home.price)} ·{' '}
                          {kmText(km)}
                        </Text>

                        <Text style={s.small}>
                          {budget === home.price
                            ? 'Vừa đủ ngân sách'
                            : 'Dư ' +
                              money(
                                budget -
                                  home.price,
                              )}

                          {home.id ===
                          graph[0]?.home.id
                            ? ' · Gần nhất'
                            : ''}
                        </Text>
                      </Pressable>
                    ))}
                </>
              ) : (
                <>
                  <Text style={s.body}>
                    0 km · Trường Đại học Đồng Tháp
                  </Text>

                  <Text style={s.small}>
                    Độ dài thanh biểu thị khoảng
                    cách đường chim bay. Chạm vào
                    một nơi để xem nhanh.
                  </Text>

                  {graph.map(({ home, km }) => (
                    <DistanceRow
                      key={home.id}
                      home={home}
                      km={km}
                      max={max}
                      choose={choose}
                    />
                  ))}
                </>
              )}
            </ScrollView>

            <Action
              secondary
              title="Đóng"
              onPress={close}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ================================
// 4. THANH BIỂU DIỄN KHOẢNG CÁCH
// ================================

function DistanceRow({
  home,
  km,
  max,
  choose,
}: {
  home: Homestay;
  km: number;
  max: number;
  choose: (h: Homestay) => void;
}) {
  const { s } = useVision();

  const [show, setShow] = useState(false);

  return (
    <View style={{ gap: 8 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{
          expanded: show,
        }}
        onPress={() => setShow(!show)}
        style={{
          gap: 9,
          minHeight: 48,
        }}
      >
        <Text style={s.price}>
          {home.name} · {kmText(km)}{' '}
          {show ? '−' : '+'}
        </Text>

        <View
          style={{
            height: 10,
            borderRadius: 6,
            backgroundColor:
              s.rule.backgroundColor,
          }}
        >
          <View
            style={{
              height: 10,
              width: `${(100 * km) / max}%`,
              backgroundColor: s.price.color,
              borderRadius: 6,
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: 15,
                height: 15,
                borderRadius: 8,
                backgroundColor:
                  s.price.color,
                borderColor:
                  s.panel.backgroundColor,
                borderWidth: 2,
              }}
            />
          </View>
        </View>
      </Pressable>

      {show && (
        <View style={[s.soft, { gap: 10 }]}>
          <Text style={s.body}>
            {home.area} · {money(home.price)}
            {' / đêm'}
          </Text>

          <Action
            title="Xem chi tiết"
            onPress={() => choose(home)}
          />
        </View>
      )}
    </View>
  );
}
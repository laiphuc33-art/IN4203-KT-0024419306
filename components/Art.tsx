import Svg, {
  Circle,
  Path,
  Rect,
  G,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';

const icons = {
  user: 'M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0 M4 21v-2a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v2',

  phone: 'M7 3H4Q2 3 3 8Q6 19 17 21Q21 22 21 19V16L16 14L14 16Q10 14 8 10L10 8Z',

  search: 'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0 M15 15L21 21',

  pin: 'M12 22Q4 14 4 9a8 8 0 0 1 16 0Q20 14 12 22Z M15 9a3 3 0 1 1-6 0a3 3 0 1 1 6 0',

  sound: 'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19',

  stop: 'M6 6H18V18H6Z',

  heart: 'M12 21L4 13C-2 6 7 0 12 7C17 0 26 6 20 13Z',

  coffee: 'M3 9H17V14Q17 20 10 20Q3 20 3 14Z M17 10H19A3 3 0 0 1 19 16H17 M6 3V5M10 2V5M14 3V5',

  check: 'M4 12L10 18L21 6',

  arrow: 'M3 12H21M14 5L21 12L14 19',

  eye: 'M1 12Q12 -4 23 12Q12 28 1 12Z M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',

  home: 'M2 11L12 3L22 11M5 9V21H10V14H14V21H19V9',

  close: 'M6 6L18 18M6 18L18 6',
};

export type SymbolName = keyof typeof icons;

// Component hiển thị biểu tượng
export function Icon({
  name,
  color,
  size = 21,
  filled = false,
}: {
  name: SymbolName;
  color: string;
  size?: number;
  filled?: boolean;
}) {
  return (
    <Svg
      accessible={false}
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      <Path
        d={icons[name]}
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={1.85}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// Hình minh họa nhà bên sông
export function Riverside({
  fade = false,
}: {
  fade?: boolean;
}) {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 360 140"
      preserveAspectRatio="xMidYMid slice"
      accessible={false}
    >
      <Defs>
        <LinearGradient
          id="mist"
          x1="0%"
          x2="100%"
          y1="0%"
          y2="0%"
        >
          <Stop offset="0%" stopColor="#FAEED5" />
          <Stop
            offset="36%"
            stopColor="#FAEED5"
            stopOpacity={0.96}
          />
          <Stop
            offset="55%"
            stopColor="#FAEED5"
            stopOpacity={0}
          />
        </LinearGradient>
      </Defs>

      {/* Bầu trời */}
      <Rect width="360" height="140" fill="#FAEED5" />

      {/* Mặt trời */}
      <Circle cx="257" cy="49" r="27" fill="#F6AF69" />

      {/* Núi và cây xanh */}
      <Path
        d="M0 101Q76 57 141 82T280 72Q328 47 360 44V140H0Z"
        fill="#C4D6B4"
      />

      <Path
        d="M0 92Q93 109 156 84T280 87Q332 69 360 66V140H0Z"
        fill="#83B69D"
      />

      <Path
        d="M0 107Q120 91 360 102V140H0Z"
        fill="#ADD8C4"
      />

      <Path
        d="M0 105Q90 79 167 90T360 88V104L89 106Z"
        fill="#438374"
      />

      {/* Cánh chim */}
      <Path
        d="M166 44q6 -4 10 2q3 -7 10 -6 M196 27q4 -3 8 1q3 -5 8 -4"
        stroke="#416D60"
        strokeWidth="1.6"
        fill="none"
      />

      {/* Cây dừa */}
      {[180, 328, 349, 313, 199].map((x, i) => (
        <G
          key={x}
          transform={`translate(${x} ${92 - (i % 3) * 7})`}
        >
          <Path
            d="M0 0Q-7 -23 0 -44"
            stroke="#3C6854"
            strokeWidth="4"
          />

          <Path
            d="M0 -43Q-25 -53 -27 -25Q-16 -39 0 -43Q-9 -42 -6 -16Q-1 -35 0 -43Q12 -39 20 -23Q20 -44 0 -43Q16 -50 28 -42Q21 -60 0 -43Q-8 -64 -22 -53Q-8 -52 0 -43"
            fill={i % 2 ? '#235F51' : '#518B64'}
          />
        </G>
      ))}

      {/* Ngôi nhà */}
      <Path
        d="M202 96H298V101H202Z M210 98V111H214V98 M250 98V111H254V98 M289 98V111H293V98"
        fill="#633E30"
      />

      <Path
        d="M208 96V71L233 49L256 71V96Z"
        fill="#FFDEA1"
      />

      <Path
        d="M256 71H293V96H256Z"
        fill="#CF8052"
      />

      <Path
        d="M198 74L232 43H274L304 74H257L232 51L207 74Z"
        fill="#A4472F"
      />

      <Path
        d="M232 43L264 74H304L274 43Z"
        fill="#DA6943"
      />

      <Path
        d="M224 96V73H239V96M264 81H284V91H264Z"
        fill="#284D44"
      />

      {/* Mặt nước */}
      <Path
        d="M205 113H258M269 113H306M151 119H210M248 122H277M288 129H332M82 127H136"
        stroke="#FFF9DA"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <Path
        d="M0 114Q96 96 188 140H0Z M360 89Q336 98 336 121L349 113Q325 117 311 140H360Z"
        fill="#256755"
      />

      {fade && (
        <Rect
          width="360"
          height="140"
          fill="url(#mist)"
        />
      )}
    </Svg>
  );
}
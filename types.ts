export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number;
  lat: number;
  lng: number;
  desc: string;
}

// Khai báo dữ liệu truyền giữa các màn hình

export type RootStackParamList = {
  Home: {
    booked?: string;
  } | undefined;

  Detail: {
    homestay: Homestay;
  };

  Booking: {
    homestay: Homestay;
  };
};
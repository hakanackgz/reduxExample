# Redux Örneği — Notlar Uygulaması

Klasik Redux (actions, reducers, types) ve Redux Thunk ile state yönetimi. Not uygulaması, sayaç, yapılacaklar ve sepet örnekleri içerir.

![Uygulama ekranı](docs/ekran.png)

## Neler var

- `store/actions`, `store/reducers`, `store/types` ile klasik Redux yapısı
- `redux-thunk` ile asenkron action'lar
- `useSelector` / `useDispatch` hookları
- Not ekleme, güncelleme, silme; giriş durumu
- Drawer navigasyon ile Notlar, Yeni Not, Ayarlar, Yardım ekranları

## Çalıştırma

```bash
npm install
npx react-native start
npx react-native run-android
```

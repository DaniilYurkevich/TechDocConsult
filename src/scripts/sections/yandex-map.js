import ymaps from "ymaps";

if (document.getElementById("contacts")) {
  initMaps();
}

function initMaps() {
  ymaps
    .load("https://api-maps.yandex.ru/2.1/?lang=ru_RU")
    .then((maps) => {
      const mapSpb = new maps.Map("yandex-map-spb", {
        center: [59.912418, 30.266272],
        zoom: 15.4,
        controls: [],
      });

      const placemarkSpb = new maps.Placemark(
        [59.912418, 30.266272],
        {},
        {
          preset: "islands#circleIcon",
          iconColor: "#0862ac",
        }
      );

      mapSpb.geoObjects.add(placemarkSpb);

      const mapMsk = new maps.Map("yandex-map-msk", {
        center: [55.720849, 37.672459],
        zoom: 15.4,
        controls: [],
      });

      const placemarkMsk = new maps.Placemark(
        [55.720849, 37.672459],
        {},
        {
          preset: "islands#circleIcon",
          iconColor: "#0862ac",
        }
      );

      mapMsk.geoObjects.add(placemarkMsk);
    })
    .catch((error) => console.log("Failed to load Yandex Maps", error));
}

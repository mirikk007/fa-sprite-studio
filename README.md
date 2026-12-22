# Sprite Studio · Набор иконок для сайта

Search Font Awesome Free Solid offline and export an attributed SVG sprite with HTML usage examples.

![Набор иконок для сайта](preview.png)

## Run offline

[Download ZIP](https://github.com/mirikk007/fa-sprite-studio/archive/refs/heads/main.zip), extract all files and open **index.html** in a modern browser. The interface is in Russian and the included example is synthetic. No installation or API key is required.

## Как использовать

Ищите иконки по английскому имени или псевдониму. Скачайте icons.svg и поместите рядом с HTML на одном сервере. Скопируйте примеры из поля разметки.

До 100 иконок. Внешний SVG может блокироваться при открытии через file://. Icons © Fonticons, Inc. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Сохраните сведения об авторстве при публикации.

## Developer notes

~~~js
SpriteKit.sprite(['star','moon'])
~~~

The reusable API is **`SpriteKit.sprite(names)`** in [extension.js](extension.js). Load the [vendor files](vendor/SOURCE.md) in the same order as [index.html](index.html), then load the extension. [app.js](app.js) contains a working example.

Open **index.html?test** to run [the checks](tests.js) in your browser. The page shows PASS and the assertion count or FAIL and the first mismatch.

## Attribution

Independent extension built on [FortAwesome/Font-Awesome](https://github.com/FortAwesome/Font-Awesome) 7.3.1. The first commit includes a local browser distribution with [provenance](vendor/SOURCE.md) and its [original license](vendor/LICENSE). The original additions are [MIT licensed](LICENSE).

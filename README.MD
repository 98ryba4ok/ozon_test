# Progress

Тестовое задание Ozon Bank — круговой индикатор прогресса для мобильных web-приложений.

API компонента:

new Progress({ container, size, width }) — создание, value/isAnimated/isHidden опциональны

setValue(n) — значение от 0 до 100
setAnimated(bool) — вкл/выкл вращение
setHidden(bool) — скрыть/показать
destroy() — удалить из DOM

Адаптируется под portrait/landscape через media query.

![portrait](screenshots/portrait.png)
![landscape](screenshots/landscape.png)

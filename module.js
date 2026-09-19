import { publicWidget } from "@web/legacy/js/public/public_widget";

publicWidget.registry.MyCustomWidget = publicWidget.Widget.extend({
    selector: '.my-custom-header',

    start: function () {
        console.log("Custom frontend script initialized on .my-custom-header");
        // Your custom DOM manipulation or interactive script logic here
        return this._super.apply(this, arguments);
    },
});

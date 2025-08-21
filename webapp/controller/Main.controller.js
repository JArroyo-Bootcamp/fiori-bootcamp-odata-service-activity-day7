sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("odata.controller.Main", {
        onInit() {
            var oTable = this.byId("table0");
        }
    });
});
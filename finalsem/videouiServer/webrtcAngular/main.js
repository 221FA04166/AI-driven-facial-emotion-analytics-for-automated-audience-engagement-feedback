(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"],{

/***/ 0:
/*!***************************!*\
  !*** multi ./src/main.ts ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/sunil/Documents/project/acia/webrtcAngular-v2/src/main.ts */"zUnb");


/***/ }),

/***/ 1:
/*!********************!*\
  !*** ws (ignored) ***!
  \********************/
/*! no static exports found */
/***/ (function(module, exports) {

/* (ignored) */

/***/ }),

/***/ "AytR":
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/*! exports provided: environment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "environment", function() { return environment; });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
    production: true,
    backendUrl: "http://localhost:3034/api/v2/webrtc"
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ "FJD2":
/*!****************************************!*\
  !*** ./src/app/view/view.component.ts ***!
  \****************************************/
/*! exports provided: ViewComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ViewComponent", function() { return ViewComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");




class ViewComponent {
    constructor(router) {
        this.router = router;
    }
    userAction() {
        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
            //remote credential
            const response = yield fetch('http://localhost:3034/api/v2/webrtc/call/607696deacb4033aa46acde1', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + 'ee9d121b-38ed-475b-99d6-38d5d4add0de',
                },
                body: JSON.stringify({
                    profileId: Math.random().toString(36).substr(2, 9)
                })
            });
            const myJson = yield response.json();
            // this.router.navigateByUrl("meeting/:id",myJson.url)
            window.open(myJson.video_call_url);
        });
    }
    getHost() {
        var name = document.getElementById('name').value;
        window.localStorage.setItem('name', name);
    }
    ngOnInit() {
        let inputElt = document.getElementById('name');
        let btn = document.getElementById('create-room');
        inputElt.addEventListener("input", function () {
            btn.disabled = (inputElt.value === '');
        });
        var input = document.getElementById("name");
        input.addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                document.getElementById("create-room").click();
            }
        });
    }
}
ViewComponent.ɵfac = function ViewComponent_Factory(t) { return new (t || ViewComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"])); };
ViewComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({ type: ViewComponent, selectors: [["app-view"]], decls: 20, vars: 0, consts: [[1, "login_page"], [1, "row"], [1, "col-lg-8", "col-md-7", "col-xs-12", "px-0"], [1, "login_bg"], [1, "image-text"], [1, "col-lg-4", "col-md-5", "col-xs-12", "px-0"], [1, "join_section"], ["src", "/assets/brand_logo.svg", "alt", "logo", 1, "logo_img"], [1, "text_field"], ["type", "text", "id", "name", "aria-describedby", "name", "placeholder", "Enter Your Name", 1, "form-control"], [1, "button-wrapper"], ["id", "create-room", 1, "call_button", 3, "click"], ["src", "/assets/arrow_forward.svg", "alt", "arrow", 1, "arrow"]], template: function ViewComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, "Smart Classroom Engagement Insights ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](7, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, " Powered by AI Video Analysis");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11, "Developers: Chanikya and Dinesh");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "h5");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13, "Enter your name and join.");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](15, "input", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "button", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ViewComponent_Template_button_click_17_listener() { ctx.userAction(); return ctx.getHost(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](18, " Host a meeting ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](19, "img", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    } }, styles: ["body[_ngcontent-%COMP%] {\n    margin: 0;\n    height: 100%;\n    font-family: 'DM Sans', sans-serif;\n  }\n\n  .login_page[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 100vh;\n  }\n\n  button[_ngcontent-%COMP%]:focus {\n    outline: none;\n  }\n\n  .row[_ngcontent-%COMP%] {\n    margin: 0px;\n  }\n\n  .login_bg[_ngcontent-%COMP%] {\n    background-image: url(\"/assets/login_bg.png\");\n    height: 100vh;\n    width: 100%;\n    position: relative;\n    background-repeat: no-repeat;\n    background-size: cover;\n    background-position: center;\n  }\n\n  .grow[_ngcontent-%COMP%] {\n    display: inline-block;\n    transition-duration: 0.3s;\n    transition-property: transform;\n    -webkit-tap-highlight-color: transparent;\n    transform: translateZ(0);\n    box-shadow: 0 0 1px transparent;\n  }\n\n  .grow[_ngcontent-%COMP%]:hover {\n    transform: scale(1.1);\n  }\n\n  .image-text-wrapper[_ngcontent-%COMP%]::after {\n    z-index: 2;\n    position: relative;\n  }\n\n  .image-text[_ngcontent-%COMP%] {\n    position: absolute;\n    bottom: 80px;\n    left: 10%;\n  }\n\n  .image-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 48px;\n    color: #ffffff;\n    font-weight: 500;\n  }\n\n  .content-text[_ngcontent-%COMP%] {\n    margin: 20px 0px 0px;\n    font-size: 18px;\n    color: #ffffff;\n    padding-right: 160px;\n  }\n\n  .join_section[_ngcontent-%COMP%] {\n    background-color: #e0dfdf;\n    padding: 90px 75px 40px;\n    height: 100vh;\n  }\n\n  .join_section[_ngcontent-%COMP%]   .logo_img[_ngcontent-%COMP%] {\n    margin-bottom: 50px;\n  }\n\n  .join_section[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 600;\n  color: #191919;\n  margin-bottom: 10px;\n}\n\n  .join_section[_ngcontent-%COMP%]   .para[_ngcontent-%COMP%] {\n    font-size: 18px;\n    font-weight: normal;\n    color: #696969;\n  }\n\n  .powered_bytext[_ngcontent-%COMP%] {\n    font-size: 14px;\n    position: absolute;\n    bottom: 0px;\n    right: 75px;\n  }\n\n  .text_field[_ngcontent-%COMP%] {\n    margin-top: 150px;\n  }\n\n  .call_button[_ngcontent-%COMP%] {\n    \n    background-image: linear-gradient(to right, #022213, #1b3d1b, #365823, #52732a, #6e8e30, #8aa936, #a6c43c, #c1df42, #d6e84c, #e0f25e, #eaff71, #adf341);\n    border: none;\n    color: white;\n    font-size: 20px;\n    padding: 17px 0px;\n    cursor: pointer;\n    width: 100%;\n    margin-top: 25px;\n  }\n\n  .join_section[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n    padding: 35px 15px;\n    border-radius: 0px;\n  }\n\n  .call_button[_ngcontent-%COMP%]   .arrow[_ngcontent-%COMP%] {\n    margin-left: 10px;\n  }\n\n  .call_button[_ngcontent-%COMP%]:hover   .arrow[_ngcontent-%COMP%] {\n    transition: transform 0.3s linear;\n    transform: translateX(4px);\n  }\n\n  .form-control[_ngcontent-%COMP%]:focus {\n    border-color: #ced4da;\n    box-shadow: none;\n  }\n\n  @media (max-width: 1400px){\n    .join_section[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 20px;\n  margin-bottom: 5px;\n}\n  .join_section[_ngcontent-%COMP%]   .para[_ngcontent-%COMP%] {\n      font-size: 15px;\n  }\n  .join_section[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n      padding: 30px 15px;\n  }\n  .join_section[_ngcontent-%COMP%]   .logo_img[_ngcontent-%COMP%] {\n      margin-bottom: 50px;\n  }\n  .text_field[_ngcontent-%COMP%] {\n      margin-top: 70px;\n  }\n  .powered_bytext[_ngcontent-%COMP%] {\n      \n      position: absolute;\n      bottom: 0px;\n  }\n  .call_button[_ngcontent-%COMP%]{\n      font-size: 18px;\n  }\n}\n\n  @media(max-width:991px){\n  .join_section[_ngcontent-%COMP%] {\n    padding: 70px 40px 40px;\n}\n.join_section[_ngcontent-%COMP%]   .logo_img[_ngcontent-%COMP%]{\n width: 180px;\n}\n.powered_bytext[_ngcontent-%COMP%]{\n  right: 45px;\n}\n.image-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{\n  font-size: 32px;\n}\n.image-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   br[_ngcontent-%COMP%]{\n  display: none;\n}\n}\n\n  @media(max-width:767px){\n  .login_bg[_ngcontent-%COMP%]{\n    display: none;\n  }\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInZpZXcuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLFNBQVM7SUFDVCxZQUFZO0lBQ1osa0NBQWtDO0VBQ3BDOztFQUVBO0lBQ0UsV0FBVztJQUNYLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLFdBQVc7RUFDYjs7RUFFQTtJQUNFLDZDQUE2QztJQUM3QyxhQUFhO0lBQ2IsV0FBVztJQUNYLGtCQUFrQjtJQUNsQiw0QkFBNEI7SUFDNUIsc0JBQXNCO0lBQ3RCLDJCQUEyQjtFQUM3Qjs7RUFFQTtJQUNFLHFCQUFxQjtJQUNyQix5QkFBeUI7SUFDekIsOEJBQThCO0lBQzlCLHdDQUF3QztJQUN4Qyx3QkFBd0I7SUFDeEIsK0JBQStCO0VBQ2pDOztFQUVBO0lBQ0UscUJBQXFCO0VBQ3ZCOztFQUVBO0lBQ0UsVUFBVTtJQUNWLGtCQUFrQjtFQUNwQjs7RUFFQTtJQUNFLGtCQUFrQjtJQUNsQixZQUFZO0lBQ1osU0FBUztFQUNYOztFQUVBO0lBQ0UsZUFBZTtJQUNmLGNBQWM7SUFDZCxnQkFBZ0I7RUFDbEI7O0VBRUE7SUFDRSxvQkFBb0I7SUFDcEIsZUFBZTtJQUNmLGNBQWM7SUFDZCxvQkFBb0I7RUFDdEI7O0VBRUE7SUFDRSx5QkFBeUI7SUFDekIsdUJBQXVCO0lBQ3ZCLGFBQWE7RUFDZjs7RUFFQTtJQUNFLG1CQUFtQjtFQUNyQjs7RUFFQTtFQUNBLGVBQWU7RUFDZixnQkFBZ0I7RUFDaEIsY0FBYztFQUNkLG1CQUFtQjtBQUNyQjs7RUFFRTtJQUNFLGVBQWU7SUFDZixtQkFBbUI7SUFDbkIsY0FBYztFQUNoQjs7RUFFQTtJQUNFLGVBQWU7SUFDZixzQkFBc0IsQ0FBQyxrQkFBa0I7SUFDekMsV0FBVztJQUNYLFdBQVc7RUFDYjs7RUFFQTtJQUNFLGlCQUFpQjtFQUNuQjs7RUFFQTtJQUNFLHlCQUF5QjtJQUN6Qix1SkFBdUo7SUFDdkosWUFBWTtJQUNaLFlBQVk7SUFDWixlQUFlO0lBQ2YsaUJBQWlCO0lBQ2pCLGVBQWU7SUFDZixXQUFXO0lBQ1gsZ0JBQWdCO0VBQ2xCOztFQUVBO0lBQ0Usa0JBQWtCO0lBQ2xCLGtCQUFrQjtFQUNwQjs7RUFFQTtJQUNFLGlCQUFpQjtFQUNuQjs7RUFFQTtJQUtFLGlDQUFpQztJQUtqQywwQkFBMEI7RUFDNUI7O0VBRUE7SUFDRSxxQkFBcUI7SUFDckIsZ0JBQWdCO0VBQ2xCOztFQUNBO0lBQ0U7RUFDRixlQUFlO0VBQ2Ysa0JBQWtCO0FBQ3BCO0VBQ0U7TUFDSSxlQUFlO0VBQ25CO0VBQ0E7TUFDSSxrQkFBa0I7RUFDdEI7RUFDQTtNQUNJLG1CQUFtQjtFQUN2QjtFQUNBO01BQ0ksZ0JBQWdCO0VBQ3BCO0VBQ0E7TUFDSSxzQkFBc0I7TUFDdEIsa0JBQWtCO01BQ2xCLFdBQVc7RUFDZjtFQUNBO01BQ0ksZUFBZTtFQUNuQjtBQUNGOztFQUNBO0VBQ0U7SUFDRSx1QkFBdUI7QUFDM0I7QUFDQTtDQUNDLFlBQVk7QUFDYjtBQUNBO0VBQ0UsV0FBVztBQUNiO0FBQ0E7RUFDRSxlQUFlO0FBQ2pCO0FBQ0E7RUFDRSxhQUFhO0FBQ2Y7QUFDQTs7RUFDQTtFQUNFO0lBQ0UsYUFBYTtFQUNmO0FBQ0YiLCJmaWxlIjoidmlldy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiYm9keSB7XG4gICAgbWFyZ2luOiAwO1xuICAgIGhlaWdodDogMTAwJTtcbiAgICBmb250LWZhbWlseTogJ0RNIFNhbnMnLCBzYW5zLXNlcmlmO1xuICB9XG5cbiAgLmxvZ2luX3BhZ2Uge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGhlaWdodDogMTAwdmg7XG4gIH1cblxuICBidXR0b246Zm9jdXMge1xuICAgIG91dGxpbmU6IG5vbmU7XG4gIH1cblxuICAucm93IHtcbiAgICBtYXJnaW46IDBweDtcbiAgfVxuXG4gIC5sb2dpbl9iZyB7XG4gICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiL2Fzc2V0cy9sb2dpbl9iZy5wbmdcIik7XG4gICAgaGVpZ2h0OiAxMDB2aDtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xuICAgIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjtcbiAgfVxuXG4gIC5ncm93IHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgdHJhbnNpdGlvbi1kdXJhdGlvbjogMC4zcztcbiAgICB0cmFuc2l0aW9uLXByb3BlcnR5OiB0cmFuc2Zvcm07XG4gICAgLXdlYmtpdC10YXAtaGlnaGxpZ2h0LWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVooMCk7XG4gICAgYm94LXNoYWRvdzogMCAwIDFweCB0cmFuc3BhcmVudDtcbiAgfVxuXG4gIC5ncm93OmhvdmVyIHtcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMSk7XG4gIH1cblxuICAuaW1hZ2UtdGV4dC13cmFwcGVyOjphZnRlciB7XG4gICAgei1pbmRleDogMjtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIH1cblxuICAuaW1hZ2UtdGV4dCB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGJvdHRvbTogODBweDtcbiAgICBsZWZ0OiAxMCU7XG4gIH1cblxuICAuaW1hZ2UtdGV4dCBoMSB7XG4gICAgZm9udC1zaXplOiA0OHB4O1xuICAgIGNvbG9yOiAjZmZmZmZmO1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIH1cblxuICAuY29udGVudC10ZXh0IHtcbiAgICBtYXJnaW46IDIwcHggMHB4IDBweDtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gICAgY29sb3I6ICNmZmZmZmY7XG4gICAgcGFkZGluZy1yaWdodDogMTYwcHg7XG4gIH1cblxuICAuam9pbl9zZWN0aW9uIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTBkZmRmO1xuICAgIHBhZGRpbmc6IDkwcHggNzVweCA0MHB4O1xuICAgIGhlaWdodDogMTAwdmg7XG4gIH1cblxuICAuam9pbl9zZWN0aW9uIC5sb2dvX2ltZyB7XG4gICAgbWFyZ2luLWJvdHRvbTogNTBweDtcbiAgfVxuXG4gIC5qb2luX3NlY3Rpb24gaDUge1xuICBmb250LXNpemU6IDIycHg7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGNvbG9yOiAjMTkxOTE5O1xuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xufVxuXG4gIC5qb2luX3NlY3Rpb24gLnBhcmEge1xuICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgIGNvbG9yOiAjNjk2OTY5O1xuICB9XG5cbiAgLnBvd2VyZWRfYnl0ZXh0IHtcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgLyogbWFyZ2luLXRvcDogODBweDsgKi9wb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgYm90dG9tOiAwcHg7XG4gICAgcmlnaHQ6IDc1cHg7XG4gIH1cblxuICAudGV4dF9maWVsZCB7XG4gICAgbWFyZ2luLXRvcDogMTUwcHg7XG4gIH1cblxuICAuY2FsbF9idXR0b24ge1xuICAgIC8qIGJhY2tncm91bmQ6ICM0MDhCRjk7ICovXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCAjMDIyMjEzLCAjMWIzZDFiLCAjMzY1ODIzLCAjNTI3MzJhLCAjNmU4ZTMwLCAjOGFhOTM2LCAjYTZjNDNjLCAjYzFkZjQyLCAjZDZlODRjLCAjZTBmMjVlLCAjZWFmZjcxLCAjYWRmMzQxKTtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgICBwYWRkaW5nOiAxN3B4IDBweDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgbWFyZ2luLXRvcDogMjVweDtcbiAgfVxuXG4gIC5qb2luX3NlY3Rpb24gLmZvcm0tY29udHJvbCB7XG4gICAgcGFkZGluZzogMzVweCAxNXB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDBweDtcbiAgfVxuXG4gIC5jYWxsX2J1dHRvbiAuYXJyb3cge1xuICAgIG1hcmdpbi1sZWZ0OiAxMHB4O1xuICB9XG5cbiAgLmNhbGxfYnV0dG9uOmhvdmVyIC5hcnJvdyB7XG4gICAgLXdlYmtpdC10cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4zcyBsaW5lYXI7XG4gICAgLW1vei10cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4zcyBsaW5lYXI7XG4gICAgLW1zLXRyYW5zaXRpb246IHRyYW5zZm9ybSAwLjNzIGxpbmVhcjtcbiAgICAtby10cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4zcyBsaW5lYXI7XG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDAuM3MgbGluZWFyO1xuICAgIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDRweCk7XG4gICAgLW1vei10cmFuc2Zvcm06IHRyYW5zbGF0ZVgoNHB4KTtcbiAgICAtbXMtdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDRweCk7XG4gICAgLW8tdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDRweCk7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDRweCk7XG4gIH1cblxuICAuZm9ybS1jb250cm9sOmZvY3VzIHtcbiAgICBib3JkZXItY29sb3I6ICNjZWQ0ZGE7XG4gICAgYm94LXNoYWRvdzogbm9uZTtcbiAgfVxuICBAbWVkaWEgKG1heC13aWR0aDogMTQwMHB4KXtcbiAgICAuam9pbl9zZWN0aW9uIGg1IHtcbiAgZm9udC1zaXplOiAyMHB4O1xuICBtYXJnaW4tYm90dG9tOiA1cHg7XG59XG4gIC5qb2luX3NlY3Rpb24gLnBhcmEge1xuICAgICAgZm9udC1zaXplOiAxNXB4O1xuICB9XG4gIC5qb2luX3NlY3Rpb24gLmZvcm0tY29udHJvbCB7XG4gICAgICBwYWRkaW5nOiAzMHB4IDE1cHg7XG4gIH1cbiAgLmpvaW5fc2VjdGlvbiAubG9nb19pbWcge1xuICAgICAgbWFyZ2luLWJvdHRvbTogNTBweDtcbiAgfVxuICAudGV4dF9maWVsZCB7XG4gICAgICBtYXJnaW4tdG9wOiA3MHB4O1xuICB9XG4gIC5wb3dlcmVkX2J5dGV4dCB7XG4gICAgICAvKiBtYXJnaW4tdG9wOiA2MHB4OyAqL1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgYm90dG9tOiAwcHg7XG4gIH1cbiAgLmNhbGxfYnV0dG9ue1xuICAgICAgZm9udC1zaXplOiAxOHB4O1xuICB9XG59XG5AbWVkaWEobWF4LXdpZHRoOjk5MXB4KXtcbiAgLmpvaW5fc2VjdGlvbiB7XG4gICAgcGFkZGluZzogNzBweCA0MHB4IDQwcHg7XG59XG4uam9pbl9zZWN0aW9uIC5sb2dvX2ltZ3tcbiB3aWR0aDogMTgwcHg7XG59XG4ucG93ZXJlZF9ieXRleHR7XG4gIHJpZ2h0OiA0NXB4O1xufVxuLmltYWdlLXRleHQgaDF7XG4gIGZvbnQtc2l6ZTogMzJweDtcbn1cbi5pbWFnZS10ZXh0IGgxIGJye1xuICBkaXNwbGF5OiBub25lO1xufVxufVxuQG1lZGlhKG1heC13aWR0aDo3NjdweCl7XG4gIC5sb2dpbl9iZ3tcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG59Il19 */"] });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](ViewComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"],
        args: [{
                selector: 'app-view',
                templateUrl: './view.component.html',
                styleUrls: ['./view.component.css']
            }]
    }], function () { return [{ type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"] }]; }, null); })();


/***/ }),

/***/ "JDYz":
/*!**********************************************!*\
  !*** ./src/app/meeting/meeting.component.ts ***!
  \**********************************************/
/*! exports provided: MeetingComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MeetingComponent", function() { return MeetingComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _socketio_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../socketio.service */ "bgkY");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! jquery */ "EVdn");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/environments/environment */ "AytR");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ "tyNb");









class MeetingComponent {
    constructor(ss, cdRef, elementRef, router) {
        this.ss = ss;
        this.cdRef = cdRef;
        this.elementRef = elementRef;
        this.router = router;
        MeetingComponent.socket = ss.socket;
    }
    static validateRoomSession(session_id) {
        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
            let options = {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    roomid: window.location.pathname.replace("/meeting/", "")
                },
            };
            try {
                let response = yield fetch(src_environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].backendUrl + `/validateRoom/${session_id}`, options);
                const myJson = yield response.json();
                if (myJson.status === false) {
                    throw new Error();
                }
                return true;
            }
            catch (error) {
                return false;
            }
        });
    }
    static profiles(session_id, host, uname) {
        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
            let name = uname;
            let options = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    roomid: window.location.pathname.replace("/meeting/", "")
                },
                body: JSON.stringify({
                    "first_name": name,
                    "last_name": " ",
                }),
            };
            try {
                let response = yield fetch(src_environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].backendUrl + `/session/${session_id}/${host}`, options);
                const myJson = yield response.json();
                if (myJson.status != 200) {
                    throw new Error("profile creation failed");
                }
                window.sessionStorage.setItem('covniaIO.webrtc.profileId', myJson.profile._id);
                return true;
            }
            catch (error) {
                return false;
            }
        });
    }
    // environment.backendUrl + '/validateRoom/' + ${session_id} ,options
    static destroyRoomSession(session_id) {
        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
            let options = {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    roomid: window.location.pathname.replace("/meeting/", "")
                },
            };
            try {
                let response = yield fetch(src_environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].backendUrl + `/destroyRoom/${session_id}`, options);
                const myJson = yield response.json();
                if (myJson.status === false) {
                    throw new Error();
                }
                return true;
            }
            catch (error) {
                return false;
            }
        });
    }
    static postEmotionalAiStats(stats) {
        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
            let profile_id = window.sessionStorage.getItem('covniaIO.webrtc.profileId');
            let options = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ emotional_ai_stats: stats })
            };
            try {
                let response = yield fetch(src_environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].backendUrl + `/emotional-ai/${profile_id}`, options);
                const myJson = yield response.json();
                if (myJson.status === false) {
                    throw new Error();
                }
                return true;
            }
            catch (error) {
                return false;
            }
        });
    }
    ngOnDestroy() {
    }
    showModal() {
        jquery__WEBPACK_IMPORTED_MODULE_3__("#myModal").modal('show');
    }
    sendModal() {
        //do something here
        this.hideModal();
    }
    hideModal() {
        document.getElementById('close-modal').click();
    }
    ngOnInit() {
        const urlParams = new URLSearchParams(window.location.search);
        const session_id = urlParams.get('session_id');
        if (session_id.length) {
            MeetingComponent.validateRoomSession(session_id).then(res => {
                sessionStorage.clear();
                if (res === true) {
                    let client_datapoint = [];
                    let self_datapoint = [];
                    const localVideo = document.querySelector('.localVideo');
                    const remoteVideos = document.querySelector('.remoteVideos');
                    const join_form = document.querySelector('.join_form');
                    const full_screen = document.querySelector('.full_screen');
                    const left_call_text = document.querySelector('.left_call_text');
                    const video_off_name = document.querySelector('.video_off_name');
                    const localVideoTemp1 = document.querySelector('.localVideoTemp1');
                    const local_audio = document.querySelector('.local_audio');
                    const btn_minimize = document.querySelector('.btn_minimize');
                    const main_remote = document.querySelector('.main_remote');
                    const dragX = document.querySelector('.dragX');
                    const wrapperdivclass = document.querySelector("wrapperdivclass");
                    var videoStatus = false;
                    var peerConnections = {}, userMedia, host = false;
                    let room = !location.pathname.substring(1) ? 'home' : location.pathname.substring(1);
                    let getUserMediaAttempts = 5;
                    let gettingUserMedia = false;
                    var start;
                    var stop;
                    var div;
                    var uname;
                    var draggie;
                    var request_w;
                    var remoteUname;
                    var audio = false;
                    var video = false;
                    var cobrowsingShareLink = false;
                    var form;
                    /** @type {MediaStreamConstraints} */
                    var constraints = {
                        audio: {
                            echoCancellation: true,
                            noiseSuppression: true,
                            sampleRate: 44100
                        },
                        video: {
                            facingMode: "user"
                        }
                    };
                    /** @type {RTCConfiguration} */
                    const config = {
                        'iceServers': [
                            { 'urls': ['turn:dev.covnia.io'],
                                'username': "root",
                                'credential': "root" }
                        ]
                    };
                    function CustomAlert() {
                        this.alert = function (message, title) {
                            document.body.innerHTML = document.body.innerHTML + '<div id="dialogoverlay"></div><div id="dialogbox" class="slit-in-vertical"><div><div id="dialogboxhead"></div><div id="dialogboxbody">This is a custom alert without heading.</div><div id="dialogboxfoot"></div></div></div>';
                            let dialogoverlay = document.getElementById('dialogoverlay');
                            let dialogbox = document.getElementById('dialogbox');
                            let winH = window.innerHeight;
                            dialogoverlay.style.height = winH + "px";
                            dialogbox.style.top = "20px";
                            dialogbox.style.transform = "translateY(-50%)";
                            dialogoverlay.style.display = "block";
                            dialogbox.style.display = "block";
                            document.getElementById('dialogboxhead').style.display = 'block';
                            if (typeof title === 'undefined') {
                                document.getElementById('dialogboxhead').style.display = 'none';
                            }
                            else {
                                document.getElementById('dialogboxhead').innerHTML = '<i class="fa fa-exclamation-circle" aria-hidden="true"></i> ' + title;
                            }
                            document.getElementById('dialogboxbody').innerHTML = message;
                            document.getElementById('dialogboxfoot').innerHTML = '<a class="pure-material-button-contained active" href="http://dev.covnia.io/">Exit</a>';
                        };
                        this.ok = function () {
                            document.getElementById('dialogbox').style.display = "none";
                            document.getElementById('dialogoverlay').style.display = "none";
                        };
                    }
                    let customAlert = new CustomAlert();
                    this.ss.socket.on('full', function (room) {
                        customAlert.alert('You are not allowed here! To make a call just click on exit');
                    });
                    this.ss.socket.on('bye', function (id) {
                        handleRemoteHangup(id);
                    });
                    if (room && !!room) {
                        this.ss.socket.emit('join', {
                            uname,
                            room,
                            host
                        });
                    }
                    window.onunload = window.onbeforeunload = function () {
                        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                            updateBrowserSessionOnDisconnect();
                            yield MeetingComponent.socket.emit('hangup-remote-call', true);
                            if (host) {
                                yield MeetingComponent.destroyRoomSession(session_id).then(res => {
                                    if (res)
                                        this.ss.socket.close();
                                });
                            }
                            else {
                                this.ss.socket.close();
                            }
                        });
                    };
                    this.ss.socket.on('host', function (isHost) {
                        host = isHost;
                    });
                    var newOffer;
                    this.ss.socket.on('ready', (user) => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        if (!(localVideo instanceof HTMLVideoElement) || !localVideo.srcObject) {
                            return;
                        }
                        const peerConnection = new RTCPeerConnection(config);
                        peerConnections[user.id] = peerConnection;
                        newOffer = true;
                        makeOffer = false;
                        let remoteVideo = false;
                        if (localVideo instanceof HTMLVideoElement) {
                            localVideo.srcObject.getTracks().forEach(track => {
                                peerConnection.addTrack(track, localVideo.srcObject);
                            });
                            if (!localVideo.srcObject.getVideoTracks()[0]) {
                                localVideo.srcObject.addTrack(pVt);
                                localVideo.srcObject.getVideoTracks().forEach(track => {
                                    peerConnection.addTrack(track, localVideo.srcObject);
                                });
                                let sender = peerConnection.getSenders().find(function (s) {
                                    if (s.track !== null) {
                                        return s.track.kind == localVideo.srcObject.getVideoTracks()[0].kind;
                                    }
                                });
                                peerConnection.removeTrack(sender);
                                localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                                
                            }
                        }
                        peerConnection.onicecandidate = (event) => {
                            try {
                                if (event.candidate) {
                                    var candidate = new RTCIceCandidate(event.candidate);
                                    MeetingComponent.socket.emit('candidate', user.id, candidate);
                                }
                            }
                            catch (error) {
                                // console.log(error);
                            }
                        };
                        peerConnection.onnegotiationneeded = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                            const offer = yield peerConnection.createOffer();
                            yield peerConnection.setLocalDescription(offer);
                            if (makeOffer) {
                                MeetingComponent.socket.emit('answer', user.id, offer);
                                return;
                            }
                            else if (newOffer) {
                                MeetingComponent.socket.emit('offer', user.id, offer);
                                newOffer = false;
                            }
                        });
                        peerConnection.ontrack = (event) => {
                            if (!remoteVideo)
                                handleRemoteStreamAdded(event.streams[0], user);
                            remoteVideo = true;
                        };
                        peerConnection.onicecandidateerror = (event) => {
                            // console.log("onicecandidateerror",event);
                        };
                        peerConnection.onicegatheringstatechange = () => {
                            // console.log(peerConnection.iceGatheringState);
                        };
                        peerConnection.oniceconnectionstatechange = () => {
                            switch (peerConnection.iceConnectionState) {
                                case "closed":
                                // case "failed":
                                //   handleRemoteHangup(user.id);
                                //   break;
                                case "connected":
                                    // console.log("connected");
                                    break;
                            }
                        };
                        peerConnection.onsignalingstatechange = () => {
                            switch (peerConnection.signalingState) {
                                // case "closed":
                                //   handleRemoteHangup(user.id);
                                //   break;
                                case "stable":
                                // console.log("ICE negotiation complete");
                            }
                        };
                    }));
                    var des, makeOffer = false;
                    this.ss.socket.on('offer', function (user, description) {
                        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                            const peerConnection = new RTCPeerConnection(config);
                            peerConnections[user.id] = peerConnection;
                            let remoteVideo = false;
                            if (localVideo instanceof HTMLVideoElement) {
                                localVideo.srcObject.getTracks().forEach(track => {
                                    peerConnection.addTrack(track, localVideo.srcObject);
                                });
                            }
                            if (!localVideo.srcObject.getVideoTracks()[0]) {
                                localVideo.srcObject.addTrack(pVt);
                                localVideo.srcObject.getVideoTracks().forEach(track => {
                                    peerConnection.addTrack(track, localVideo.srcObject);
                                });
                                let sender = peerConnection.getSenders().find(function (s) {
                                    if (s.track !== null) {
                                        return s.track.kind == localVideo.srcObject.getVideoTracks()[0].kind;
                                    }
                                });
                                peerConnection.removeTrack(sender);
                                localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                            }
                            peerConnection.onicecandidate = (event) => {
                                try {
                                    if (event.candidate) {
                                        var candidate = new RTCIceCandidate(event.candidate);
                                        MeetingComponent.socket.emit('candidate', user.id, candidate);
                                    }
                                }
                                catch (error) {
                                    // console.log(error);
                                }
                            };
                            peerConnection.onnegotiationneeded = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                                if (makeOffer) {
                                    const offer = yield peerConnection.createOffer();
                                    yield peerConnection.setLocalDescription(offer);
                                    MeetingComponent.socket.emit('answer', user.id, offer);
                                }
                                else if (description.type === 'offer') {
                                    const remoteDesc = new RTCSessionDescription(description);
                                    yield peerConnection.setRemoteDescription(remoteDesc);
                                    const answer = yield peerConnection.createAnswer();
                                    yield peerConnection.setLocalDescription(answer);
                                    MeetingComponent.socket.emit('answer', user.id, answer);
                                }
                            });
                            peerConnection.ontrack = (event) => {
                                if (!remoteVideo)
                                    handleRemoteStreamAdded(event.streams[0], user);
                                remoteVideo = true;
                            };
                            peerConnection.onicecandidateerror = (event) => {
                                // console.log("onicecandidateerror ",event);
                            };
                            peerConnection.onicegatheringstatechange = (event) => {
                                // console.log("onicegatheringstatechange ",peerConnection.iceGatheringState);
                            };
                            peerConnection.oniceconnectionstatechange = () => {
                                switch (peerConnection.iceConnectionState) {
                                    case "closed":
                                    // case "failed":
                                    //     handleRemoteHangup(user.id);
                                    //     break;
                                    case "connected":
                                }
                            };
                            peerConnection.onsignalingstatechange = () => {
                                switch (peerConnection.signalingState) {
                                    // case "closed":
                                    //     handleRemoteHangup(user.id);
                                    //     break;
                                    case "stable":
                                    // console.log("ICE negotiation complete");
                                }
                            };
                        });
                    });
                    this.ss.socket.on('candidate', (id, candidate) => {
                        try {
                            if (candidate) {
                                peerConnections[id].addIceCandidate(candidate);
                            }
                        }
                        catch (error) {
                        }
                    });
                    this.ss.socket.on('answer', (id, description) => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        if (description.type === 'answer') {
                            try {
                                if (peerConnections[id].signalingState === 'have-local-offer') {
                                    const remoteDesc = new RTCSessionDescription(description);
                                    yield peerConnections[id].setRemoteDescription(remoteDesc);
                                }
                                // else{
                                //   console.log(peerConnections[id].getTransceivers()
                                //   );
                                // }
                            }
                            catch (e) {
                                console.error('Error setting remote description', e);
                            }
                        }
                        else if (description.type === 'offer') {
                            try {
                                const remoteDesc = new RTCSessionDescription(description);
                                yield peerConnections[id].setRemoteDescription(remoteDesc);
                                const answer = yield peerConnections[id].createAnswer();
                                yield peerConnections[id].setLocalDescription(answer);
                                MeetingComponent.socket.emit('answer', id, answer);
                            }
                            catch (e) {
                                console.error("Error in offer by host", e);
                            }
                        }
                    }));
                    var iconDiv, thumbnail_off;
                    //  video
                    this.ss.socket.on('video-pause-status', (user, status) => {
                        let user_id = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase();
                        iconDiv = user_id + "defaulticon";
                        thumbnail_off = user_id + "screen_off1";
                        if (status === false) {
                            document.getElementById(thumbnail_off).style.display = "block";
                            document.getElementById(iconDiv).style.display = "block";
                        }
                        else {
                            document.getElementById(thumbnail_off).style.display = "none";
                            document.getElementById(iconDiv).style.display = "none";
                        }
                    });
                    this.ss.socket.on('video-off-thumbnail', (user, status) => {
                        let user_id = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase();
                        iconDiv = user_id + "defaulticon";
                        thumbnail_off = user_id + "screen_off1";
                        if (status) {
                            document.getElementById(iconDiv).style.display = "none";
                            document.getElementById(thumbnail_off).style.display = "none";
                            document.querySelector(".videos_display").style.height = "90vh";
                        }
                        else {
                            document.getElementById(iconDiv).style.display = "block";
                            document.getElementById(thumbnail_off).style.display = "block";
                            document.querySelector(".videos_display").style.height = "90vh";
                        }
                    });
                    // audio
                    this.ss.socket.on('audio-mute-status', (user, status) => {
                        let id = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "audio";
                        if (status) {
                            document.getElementById(id).src = "/assets/unmute.svg";
                        }
                        else {
                            document.getElementById(id).src = "/assets/mute.svg";
                        }
                    });
                    this.ss.socket.on('name-modification', (uName, user) => {
                        if (user) {
                            let id1 = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "name";
                            let id2 = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "thumbnail_text";
                            document.getElementById(id2).innerHTML = botNameShortCut(uName);
                            let user_name = document.getElementById(id1).innerHTML;
                            if (user_name) {
                                const Name = uName;
                                const userName = Name.replace('!', '');
                                document.getElementById(id1).innerHTML = userName;
                            }
                        }
                    });
                    // video_controls on local video declaration
                    var video_div1 = document.createElement("div");
                    var local_a = document.createElement("IMG");
                    local_a.setAttribute("src", "/assets/video_on.png");
                    local_a.setAttribute("id", "local_a");
                    var local_controls = document.getElementById("local_a");
                    local_a.setAttribute("width", "20");
                    local_a.setAttribute("height", "20");
                    local_a.setAttribute("alt", "audio");
                    local_a.setAttribute("position", "absolute");
                    local_a.setAttribute("bottom", "0");
                    local_a.setAttribute("left", "0");
                    // audio_controls on local video
                    var audio_div1 = document.createElement("div");
                    var local_v = document.createElement("IMG");
                    local_v.setAttribute("src", "/assets/audio_on.png");
                    local_v.setAttribute("id", "local_v");
                    var local_controls = document.getElementById("local_v");
                    local_v.setAttribute("width", "20");
                    local_v.setAttribute("height", "20");
                    local_v.setAttribute("alt", "audio");
                    local_v.setAttribute("position", "absolute");
                    local_v.setAttribute("bottom", "0");
                    local_v.setAttribute("left", "0");
                    // pin and unpin feature
                    var pin_l = document.createElement("div");
                    var pin_img = document.createElement("IMG");
                    pin_img.setAttribute("src", "/assets/minimize.png");
                    pin_img.setAttribute("id", "pin_img");
                    document.getElementById("pin_img");
                    pin_img.setAttribute("width", "20");
                    pin_img.setAttribute("height", "20");
                    pin_img.setAttribute("alt", "audio");
                    const getUserMediaSuccess = (stream) => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        let urlParams = new URLSearchParams(window.location.search);
                        let audio_status = urlParams.has('audioStatus');
                        let video_status = urlParams.has('videoStatus');
                        gettingUserMedia = false;
                        if (localVideo instanceof HTMLVideoElement) {
                            // document.querySelector<HTMLElement>(".invite_sec").style.display = "block";
                            document.querySelector(".videos_display").style.height = "90vh";
                            document.querySelector(".localVideoName").innerHTML = " " + uname;
                            if (form) {
                                videoStatus = false;
                                if (audio) {
                                    let a_icon = document.getElementById('a_img');
                                    stream.getAudioTracks()[0].enabled = true;
                                    a_icon.src = "/assets/audio_on.png";
                                    // $("#a_img img").attr("src", "/assets/audio_on.png");
                                    local_v.setAttribute("src", "/assets/audio_on.png");
                                }
                                else {
                                    let a_icon = document.getElementById('a_img');
                                    stream.getAudioTracks()[0].enabled = false;
                                    a_icon.src = "/assets/audio_off.svg";
                                    jquery__WEBPACK_IMPORTED_MODULE_3__("#a_img img").attr("src", "/assets/audio_off.svg");
                                    local_v.setAttribute("src", "/assets/audio_off.svg");
                                }
                                if (video) {
                                    let v_icon = document.getElementById('v_img');
                                    stream.getVideoTracks()[0].enabled = true;
                                    videoStatus = true;
                                    v_icon.src = "/assets/video_on.png";
                                    local_a.setAttribute("src", "/assets/video_on.png");
                                }
                                else {
                                    let v_icon = document.getElementById('v_img');
                                    stream.getVideoTracks()[0].enabled = false;
                                    stream.getVideoTracks()[0].stop();
                                    videoStatus = false;
                                    jquery__WEBPACK_IMPORTED_MODULE_3__("#v_img img").attr("src", "/assets/video_off.svg");
                                    localVideo.style.display = 'none';
                                    document.querySelector('.localVideoTemp').style.display = 'flex';
                                    v_icon.src = "/assets/video_off.svg";
                                    local_a.setAttribute("src", "/assets/video_off.svg");
                                }
                            }
                            else if (audio_status || video_status) {
                                videoStatus = false;
                                let audio = urlParams.get('audioStatus');
                                let video = urlParams.get('videoStatus');
                                if (audio === 'true') {
                                    let a_icon = document.getElementById('a_img');
                                    stream.getAudioTracks()[0].enabled = true;
                                    a_icon.src = "/assets/audio_on.png";
                                    local_v.setAttribute("src", "/assets/audio_on.png");
                                }
                                else if (audio === 'false') {
                                    let a_icon = document.getElementById('a_img');
                                    stream.getAudioTracks()[0].enabled = false;
                                    a_icon.src = "/assets/audio_off.svg";
                                    jquery__WEBPACK_IMPORTED_MODULE_3__("#a_img img").attr("src", "/assets/audio_off.svg");
                                    local_v.setAttribute("src", "/assets/audio_off.svg");
                                }
                                if (video === 'true') {
                                    let v_icon = document.getElementById('v_img');
                                    stream.getVideoTracks()[0].enabled = true;
                                    videoStatus = true;
                                    v_icon.src = "/assets/video_on.png";
                                    local_a.setAttribute("src", "/assets/video_on.png");
                                }
                                else if (video === 'false') {
                                    let v_icon = document.getElementById('v_img');
                                    stream.getVideoTracks()[0].enabled = false;
                                    stream.getVideoTracks()[0].stop();
                                    videoStatus = false;
                                    jquery__WEBPACK_IMPORTED_MODULE_3__("#v_img img").attr("src", "/assets/video_off.svg");
                                    localVideo.style.display = 'none';
                                    document.querySelector('.localVideoTemp').style.display = 'flex';
                                    v_icon.src = "/assets/video_off.svg";
                                    local_a.setAttribute("src", "/assets/video_off.svg");
                                }
                            }
                            else {
                                videoStatus = true;
                            }
                            !localVideo.srcObject && (localVideo.srcObject = stream);
                            if (!videoStatus) {
                                pVt = localVideo.srcObject.getVideoTracks()[0];
                                localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                            }
                            //  localvideo color
                            let backgroundColor = randomColor();
                            let textCenteredDiv1 = document.createElement("div");
                            textCenteredDiv1.style.height = "150px";
                            textCenteredDiv1.style.width = "180px";
                            textCenteredDiv1.style.background = backgroundColor;
                            textCenteredDiv1.style.borderRadius = "5px";
                            textCenteredDiv1.style.textAlign = "center";
                            let textCenteredDivText1 = document.createElement("span");
                            textCenteredDivText1.setAttribute("id", "thumbnail_text");
                            textCenteredDivText1.style.height = "150px";
                            textCenteredDivText1.style.width = "180px";
                            textCenteredDivText1.style.fontSize = "40px";
                            textCenteredDivText1.style.color = "#fff";
                            textCenteredDivText1.style.textTransform = "uppercase";
                            textCenteredDivText1.style.display = "grid";
                            textCenteredDivText1.style.alignItems = "center";
                            textCenteredDivText1.innerHTML = botNameShortCut(uname);
                            textCenteredDiv1.appendChild(textCenteredDivText1);
                            localVideoTemp1.appendChild(textCenteredDiv1);
                        }
                        var user;
                        if (!videoStatus) {
                            user = {
                                uname: uname,
                                audioStatus: stream.getAudioTracks()[0].enabled,
                                videoStatus: false
                            };
                        }
                        else {
                            user = {
                                uname: uname,
                                audioStatus: stream.getAudioTracks()[0].enabled,
                                videoStatus: stream.getVideoTracks()[0].enabled
                            };
                        }
                        this.ss.socket.emit('name-modification', uname);
                        this.ss.socket.emit('ready', user);
                    });
                    var wrapperDiv;
                    var screen_off1;
                    // remote vide
                    const handleRemoteStreamAdded = (stream, user) => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        // dragging
                        var elem = document.querySelector('.dragX');
                        main_remote.setAttribute("class", "main_wrapper");
                        const remoteVideo = document.createElement('video');
                        if (remoteVideo.srcObject)
                            return;
                        // remoteVideos.setAttribute("id","exampleImage")
                        // remote video wrapper div
                        wrapperDiv = document.createElement("div");
                        screen_off1 = document.createElement("div");
                        wrapperDiv.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase());
                        wrapperDiv.style.overflow = "hidden";
                        wrapperDiv.setAttribute("class", "wrapperdivclass");
                        remoteVideo.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase());
                        remoteVideo.setAttribute("playsinline", "true");
                        remoteVideo.setAttribute("class", "remote_video");
                        remoteVideo.setAttribute("autoplay", "true");
                        remoteUname = user.uname;
                        remoteVideo.setAttribute("name", user.uname);
                        remoteVideo.setAttribute("isHost", user.host);
                        wrapperDiv.appendChild(remoteVideo);
                        screen_off1.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "screen_off1");
                        wrapperDiv.appendChild(screen_off1);
                        screen_off1.setAttribute("class", "th_off");
                        screen_off1.style.position = "absolute";
                        screen_off1.style.background = "#000";
                        screen_off1.style.width = "100%";
                        screen_off1.style.height = "100%";
                        screen_off1.style.top = "0";
                        // Adding default icon to remote video when video is off
                        div = document.createElement("div");
                        div.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "defaulticon");
                        // video thumbnail control
                        let user_id = user.id.slice(2).replace(/[^a-zA-Z]+/g, "").toLowerCase();
                        iconDiv = user_id + "defaulticon";
                        if (user.videoStatus == false) {
                            div.style.display = "block";
                            screen_off1.style.display = "block";
                        }
                        else {
                            div.style.display = "none";
                            screen_off1.style.display = "none";
                        }
                        // audio icon control
                        var x = document.createElement("IMG");
                        x.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "audio");
                        if (user.audioStatus == false) {
                            x.setAttribute("src", "/assets/mute.svg");
                        }
                        else {
                            x.setAttribute("src", "/assets/unmute.svg");
                        }
                        //  thumbnail
                        div.style.backgroundRepeat = 'no-repeat';
                        div.style.backgroundPosition = "center";
                        div.style.height = "100%";
                        div.style.width = "100%";
                        div.style.top = "0px";
                        div.style.position = "absolute";
                        div.style.backgroundSize = "200px";
                        let backgroundColor = randomColor();
                        let textCenteredDiv = document.createElement("div");
                        textCenteredDiv.setAttribute("class", "remote_thumbnail");
                        textCenteredDiv.style.top = "50%";
                        textCenteredDiv.style.left = "50%";
                        textCenteredDiv.style.transform = "translate(-50%, -32%)";
                        textCenteredDiv.style.position = "absolute";
                        textCenteredDiv.style.textAlign = "center";
                        textCenteredDiv.style.height = "150px";
                        textCenteredDiv.style.width = "180px";
                        textCenteredDiv.style.borderRadius = "5px";
                        textCenteredDiv.style.background = backgroundColor;
                        textCenteredDiv.style.textAlign = "center";
                        let textCenteredDivText = document.createElement("span");
                        textCenteredDivText.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "thumbnail_text");
                        textCenteredDivText.setAttribute("class", "remote_thumbnailtext");
                        textCenteredDivText.style.height = "150px";
                        textCenteredDivText.style.width = "180px";
                        textCenteredDivText.style.fontSize = "40px";
                        textCenteredDivText.style.color = "#fff";
                        textCenteredDivText.style.textTransform = "uppercase";
                        textCenteredDivText.style.display = "grid";
                        textCenteredDivText.style.alignItems = "center";
                        textCenteredDivText.innerHTML = botNameShortCut(user.uname);
                        // textCenteredDiv.appendChild(textCenteredDiv10)
                        textCenteredDiv.appendChild(textCenteredDivText);
                        div.appendChild(textCenteredDiv);
                        wrapperDiv.appendChild(div);
                        var test_div = document.createElement("div");
                        div = document.createElement("div");
                        div.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "name");
                        // div.style.zIndex = "1";
                        // localaudio and localvideo controols
                        video_div1.appendChild(local_a);
                        local_audio.appendChild(video_div1);
                        video_div1.style.position = "absolute";
                        video_div1.style.left = "35px";
                        video_div1.style.bottom = "10px";
                        audio_div1.appendChild(local_v);
                        local_audio.appendChild(audio_div1);
                        audio_div1.style.position = "absolute";
                        audio_div1.style.left = "10px";
                        audio_div1.style.bottom = "10px";
                        // pin
                        pin_l.appendChild(pin_img);
                        local_audio.appendChild(pin_l);
                        pin_l.style.position = "absolute";
                        pin_l.style.right = "10px";
                        pin_l.style.top = "10px";
                        div.style.padding = "0px 7px";
                        div.style.color = "#ffffff";
                        div.style.borderRadius = "4px";
                        div.style.fontSize = "22px";
                        div.style.height = "31px";
                        div.setAttribute("class", "text_name");
                        div.style.marginLeft = "50px";
                        div.style.textTransform = "capitalize";
                        div.style.fontFamily = "'DM Sans', sans-serif";
                        div.style.fontWeight = "normal";
                        test_div.appendChild(div);
                        test_div.appendChild(div);
                        // host
                        if (user.host) {
                            var host_div = document.createElement("div");
                            host_div.setAttribute("class", "host_text");
                            host_div.innerHTML = "(Host)";
                            host_div.style.color = "#fff";
                            test_div.append(host_div);
                        }
                        div.innerHTML = user.uname;
                        //  audio
                        //  audio
                        var audio_div = document.createElement("div");
                        x.style.marginLeft = "10px";
                        x.setAttribute("width", "20");
                        x.setAttribute("height", "20");
                        x.setAttribute("alt", "audio");
                        x.setAttribute("class", "aud_icon");
                        audio_div.appendChild(x);
                        test_div.appendChild(audio_div);
                        test_div.style.position = "absolute";
                        test_div.setAttribute("id", "remote_text");
                        test_div.style.top = "100px";
                        test_div.style.display = "flex";
                        test_div.style.alignItems = "center";
                        // let username=uname
                        // document.querySelector(".localVideoName").innerHTML = "  " + username + "!";
                        // Adding remote video element to wrapper div
                        remoteVideo.srcObject = stream;
                        // startEqualizer(stream);
                        wrapperDiv.appendChild(test_div);
                        remoteVideos.appendChild(wrapperDiv);
                        // time display
                        document.querySelector(".time_sec").style.display = "block";
                        document.querySelector(".sharing").disabled = false;
                        document.querySelector(".sharing").style.cursor = "pointer";
                        document.querySelector(".sharing img").style.cursor = "pointer";
                        document.querySelector(".screen_Pointer").style.cursor = "pointer";
                        document.querySelector(".sharing img").style.opacity = "1";
                        document.querySelector(".sharing").style.opacity = "1";
                        document.querySelector(".screen_Pointer").style.opacity = "1";
                        // remote videos
                        dragX.classList.add("dragX1");
                        dragX.classList.add("start");
                        if (remoteVideos.querySelectorAll("video").length === 1) {
                            remoteVideos.setAttribute("class", "one remoteVideos grid-container");
                            document.querySelector(".localVideoTemp1 div").style.height = "150px";
                            document.querySelector(".localVideoTemp1 span").style.height = "150px";
                            document.querySelector(".videos_display").style.height = "90vh";
                            document.querySelector(".localVideoTemp div").style.borderRadius = "5px";
                            document.querySelector(".localVideoTemp1").style.borderRadius = "0%";
                            document.querySelector(".end_button").style.display = "none";
                            document.querySelector(".end_button_fixed").style.display = "block";
                            document.querySelector(".remoteVideos").style.height = "100%";
                            // document.querySelector<HTMLElement>(".invite_sec").style.display = "none";
                            var elem = document.querySelector('.dragX');
                            draggie = new Draggabilly(elem, {
                                // options...
                                containment: true
                            });
                            draggie.enable();
                            remoteVideos.classList.add("start2");
                            document.querySelector('.start').addEventListener('dblclick', enlarge);
                        }
                        else {
                            remoteVideos.setAttribute("class", "remoteVideos grid-container");
                        }
                        createBrowserSessionOnCall();
                        if (jquery__WEBPACK_IMPORTED_MODULE_3__(window).width() < 600) {
                            if (remoteVideos.classList.contains('start2')) {
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX .localVideoTemp").css("top", "50%");
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX .localVideoTemp").css("transform", "none");
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".text_name").css("margin-left", "22px");
                            }
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("left", "30px");
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("top", "auto");
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".localVideo").css("top", "auto");
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".localVideo").css("transform", "none");
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("bottom", "18%");
                            // $(".dragX1").css("transform","translateX(-50%)");
                            // console.log("mobile");
                            draggie.disable();
                            // draggie.enable();
                            document.querySelector('.start').removeEventListener('dblclick', enlarge);
                        }
                        else {
                            // console.log("large");
                            draggie.enable();
                        }
                        // profile creation
                        yield MeetingComponent.profiles(session_id, host, uname);
                    });
                    function createBrowserSessionOnCall() {
                        const urlParams = new URLSearchParams(window.location.search);
                        const session_id = urlParams.get('session_id');
                        var date_start;
                        var runningtrueStatus;
                        runningtrueStatus = true;
                        date_start = new Date(Date.now());
                        window.sessionStorage.setItem('covniaIO.webrtc.sessionId', session_id);
                        window.sessionStorage.setItem('covniaIO.webrtc.name', uname);
                        window.sessionStorage.setItem('covniaIO.webrtc.started_on', date_start);
                        window.sessionStorage.setItem('covniaIO.webrtc.running', runningtrueStatus);
                    }
                    function updateBrowserSessionOnDisconnect() {
                        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                            try {
                                var date_end;
                                var runningfalseStatus;
                                let statsResponse = yield MeetingComponent.postEmotionalAiStats(self_datapoint);
                                if (statsResponse) {
                                    self_datapoint = null;
                                    client_datapoint = null;
                                }
                                runningfalseStatus = false;
                                date_end = new Date(Date.now());
                                window.sessionStorage.setItem('covniaIO.webrtc.running', runningfalseStatus);
                                window.sessionStorage.setItem('covniaIO.webrtc.ended_on', date_end);
                                window.sessionStorage.setItem('covniaIO.webrtc.duration', newTime);
                            }
                            catch (error) {
                                console.error('Error while posting stats!');
                            }
                        });
                    }
                    // dragX.classList.add("dragX2")
                    function enlarge(event) {
                        var hasClass = dragX.classList.contains('dragX2');
                        if (hasClass === true) {
                            // document.querySelector(".dragX2").addEventListener('dblclick',  function () {
                            toggleFullscreen();
                        }
                        dragX.classList.remove("dragX1");
                        remoteVideos.classList.add("dragX1");
                        // dragX.classList.remove("start");
                        dragX.classList.add("dragX2");
                        remoteVideos.classList.remove("dragX2");
                        dragX.classList.add("dragX3");
                        document.querySelector(".localVideo").style.position = "relative";
                        draggie.disable();
                        document.querySelector(".dragX1 .th_off").style.height = "150px";
                        document.querySelector(".dragX1 .th_off").style.width = "180px";
                        document.querySelector(".dragX1 .th_off").style.borderRadius = "5px";
                        document.querySelector(".dragX1 .remote_thumbnail").style.height = "150px";
                        document.querySelector(".dragX1 .remote_thumbnail").style.borderRadius = "5px";
                        document.querySelector(".dragX1 .remote_thumbnail").style.top = "31.2%";
                        document.querySelector(".dragX1 .remote_thumbnail").style.transform = "translate(-50%,-32.8%)";
                        document.querySelector(".dragX1 .text_name").style.fontSize = "16px";
                        document.querySelector(".dragX1 .aud_icon").style.width = "13px";
                        document.querySelector(".dragX1 .aud_icon").style.marginLeft = "5px";
                        document.querySelector(".remote_thumbnailtext").style.height = "150px";
                        document.querySelector(".dragX1 .remote_thumbnail").style.borderRadius = "5px";
                        document.querySelector(".localVideoTemp1 div").style.height = "150px";
                        document.querySelector(".localVideoTemp1 span").style.height = "150px";
                        document.querySelector(".localVideoTemp div").style.borderRadius = "5px";
                        document.querySelector(".dragX1 .text_name").style.marginLeft = "6px";
                        document.querySelector(".dragX1 .text_name").style.height = "35px";
                        document.querySelector(".dragX1 .text_name").style.marginTop = "13px";
                        var hasClass2 = remoteVideos.classList.contains('start2');
                        if (dragX.classList.contains('dragX3')) {
                            document.querySelector('.start2').addEventListener('dblclick', normal_pos, false);
                        }
                        else {
                            document.querySelector('.start2').removeEventListener('dblclick', normal_pos);
                        }
                        event.stopPropagation();
                    }
                    function normal_pos(event) {
                        document.querySelector('.start2').removeEventListener('dblclick', normal_pos);
                        remoteVideos.classList.remove("dragX1");
                        // remoteVideos.classList.remove("start2");
                        dragX.classList.add("dragX1");
                        dragX.classList.remove("dragX2");
                        remoteVideos.classList.add("dragX2");
                        document.querySelector(".remoteVideos .th_off").style.height = "100%";
                        document.querySelector(".remoteVideos .th_off").style.width = "100%";
                        document.querySelector(".remoteVideos .th_off").style.borderRadius = "0%";
                        document.querySelector(".remoteVideos .remote_thumbnail").style.height = "150px";
                        document.querySelector(".remoteVideos .remote_thumbnail").style.borderRadius = "5px";
                        document.querySelector(".remoteVideos .remote_thumbnail").style.top = "50%";
                        document.querySelector(".remoteVideos .remote_thumbnail").style.transform = "translate(-50%,-32%)";
                        document.querySelector(".remote_thumbnailtext").style.height = "150px";
                        document.querySelector(".localVideoTemp1 div").style.height = "150px";
                        document.querySelector(".localVideoTemp1 span").style.height = "150px";
                        document.querySelector(".localVideoTemp div").style.borderRadius = "5px";
                        draggie.enable();
                        document.querySelector(".text_name").style.marginLeft = "50px";
                        document.querySelector(".aud_icon").style.width = "20px";
                        document.querySelector(".aud_icon").style.marginLeft = "10px";
                        document.querySelector(".text_name").style.height = "31px";
                        document.querySelector(".text_name").style.marginTop = "0px";
                        document.querySelector(".text_name").style.fontSize = "22px";
                        // document.querySelector<HTMLElement>(".host_text").style.fontSize = "16px";
                        document.querySelector(".localVideo").style.position = "absolute";
                        document.querySelector(".dragX").style.left = "50px";
                        document.querySelector(".dragX").style.bottom = "50px";
                        document.querySelector(".dragX").style.top = "auto";
                        event.stopPropagation();
                    }
                    if (local_a) {
                        local_a.addEventListener('click', localcontrolv);
                    }
                    function localcontrolv() {
                        local_video_play();
                    }
                    if (local_v) {
                        local_v.addEventListener('click', localcontrola);
                    }
                    function localcontrola() {
                        local_audio_play();
                    }
                    if (pin_img) {
                        pin_img.addEventListener('click', pinopen);
                    }
                    var textCenteredDivm = document.createElement("div");
                    var textCenteredDivTextm = document.createElement("span");
                    function pinopen() {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(this).toggleClass('btn-plus');
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX").slideToggle(300);
                        document.querySelector(".btn_minimize").style.display = "block";
                        let backgroundColor = randomColor();
                        textCenteredDivm.setAttribute("id", "medium_icon");
                        textCenteredDivm.style.height = "60px";
                        textCenteredDivm.style.width = "60px";
                        textCenteredDivm.style.background = backgroundColor;
                        textCenteredDivm.style.borderRadius = "50%";
                        textCenteredDivm.style.textAlign = "center";
                        textCenteredDivTextm.setAttribute("id", "thumbnail_text");
                        textCenteredDivTextm.style.height = "60px";
                        textCenteredDivTextm.style.width = "60px";
                        textCenteredDivTextm.style.fontSize = "20px";
                        textCenteredDivTextm.style.color = "#fff";
                        textCenteredDivTextm.style.textTransform = "uppercase";
                        textCenteredDivTextm.style.display = "grid";
                        textCenteredDivTextm.style.alignItems = "center";
                        textCenteredDivTextm.innerHTML = botNameShortCut(uname);
                        textCenteredDivm.appendChild(textCenteredDivTextm);
                        btn_minimize.appendChild(textCenteredDivm);
                    }
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".btn_minimize").click(function (user) {
                        // $(this).toggleClass('btn-plus');
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX").slideToggle();
                        document.querySelector(".btn_minimize").style.display = "none";
                    });
                    const getUserMediaError = (error) => {
                        alert("Camera is not available!");
                        gettingUserMedia = false;
                        (--getUserMediaAttempts > 0) && setTimeout(getUserMediaDevices, 1000);
                    };
                    const getUserMediaDevices = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        if (localVideo instanceof HTMLVideoElement) {
                            if (localVideo.srcObject) {
                                getUserMediaSuccess(localVideo.srcObject);
                            }
                            else if (!gettingUserMedia && !localVideo.srcObject) {
                                gettingUserMedia = true;
                                // Emotional-AI
                                Promise.all([
                                    faceapi.nets.tinyFaceDetector.loadFromUri('/app/emotional-ai/models/'),
                                    faceapi.nets.faceLandmark68Net.loadFromUri('/app/emotional-ai/models'),
                                    faceapi.nets.faceRecognitionNet.loadFromUri('/app/emotional-ai/models'),
                                    faceapi.nets.faceExpressionNet.loadFromUri('/app/emotional-ai/models')
                                ]).then(startVideo).catch(err => {
                                    console.error("emotional-ai loaded failed");
                                });
                                function startVideo() {
                                    return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                                        navigator.mediaDevices.getUserMedia(constraints)
                                            .then(getUserMediaSuccess)
                                            .catch(getUserMediaError);
                                    });
                                }
                            }
                        }
                    });
                    //Emotional-AI
                    setInterval(() => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        if (localVideo.srcObject && localVideo.srcObject.getVideoTracks()[0] && localVideo.srcObject.getVideoTracks()[0].enabled) {
                            const canvas = faceapi.createCanvasFromMedia(localVideo);
                            // document.body.append(canvas)
                            // document.getElementsByClassName('remote_video')[0].appendChild(canvas);
                            const displaySize = { width: 600, height: 900 };
                            faceapi.matchDimensions(canvas, displaySize);
                            const detections = yield faceapi.detectAllFaces(localVideo, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceExpressions();
                            // self stats
                            const resizedDetections = faceapi.resizeResults(detections, displaySize);
                            canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
                            faceapi.draw.drawDetections(canvas, resizedDetections);
                            self_datapoint.push(detections);
                            MeetingComponent.socket.emit('send-emotional-ai-stats', detections);
                        }
                    }), 1000);
                    //remote-video-emotional-ai-stats
                    this.ss.socket.on('receive-emotional-ai-stats', function (stats) {
                        if (host) {
                            //client stats
                            client_datapoint.push(stats);
                        }
                    });
                    const handleRemoteHangup = (id) => {
                        peerConnections[id] && peerConnections[id].close();
                        delete peerConnections[id];
                        if (remoteVideos.querySelectorAll("video").length === 1) {
                            document.querySelector('.start2').removeEventListener('dblclick', normal_pos, false);
                            document.querySelector(".sharing").disabled = true;
                            document.querySelector(".sharing").style.cursor = "not-allowed";
                            document.querySelector(".sharing img").style.cursor = "not-allowed";
                            document.querySelector(".screen_Pointer").style.cursor = "not-allowed";
                            document.querySelector(".sharing img").style.opacity = "0.65";
                            document.querySelector(".sharing").style.opacity = "0.65";
                            document.querySelector(".screen_Pointer").style.opacity = "0.65";
                            remoteVideos.setAttribute("class", "one remoteVideos");
                            document.querySelector("#" + id.replace(/[^a-zA-Z]+/g, "").toLowerCase()).remove();
                            draggie.disable();
                            local_audio.removeChild(video_div1);
                            local_audio.removeChild(audio_div1);
                            // document.querySelector('.dragX1').removeEventListener('dblclick', enlarge );
                            // document.querySelector('.dragX1').removeEventListener('dblclick', normal_pos );
                            document.querySelector('.start').removeEventListener('dblclick', enlarge);
                            dragX.classList.remove("dragX1");
                            dragX.classList.remove("dragX2");
                            dragX.classList.remove("dragX3");
                        }
                        else {
                            remoteVideos.setAttribute("class", "remoteVideos");
                            document.querySelector(".remoteVideos video").style.height = "100vh";
                            document.querySelector("#" + id.replace(/[^a-zA-Z]+/g, "").toLowerCase()).remove();
                        }
                        if (!remoteVideos.querySelectorAll("video").length) {
                            document.querySelector(".localVideo").style.bottom = "0";
                            document.querySelector(".localVideo").style.left = "0";
                            document.querySelector(".localVideoTemp div").style.borderRadius = "5px";
                            document.querySelector(".time_sec").style.display = "none";
                            document.querySelector(".dragX").style.cursor = "auto";
                            document.querySelector(".localVideo").style.position = "absolute";
                            // document.querySelector('.dragX1').removeEventListener('dblclick', enlarge );
                            // remoteVideos.classList.remove("dragX2")
                            // document.querySelector<HTMLElement>(".localVideo").style.objectFit = "contain";
                            document.querySelector(".localVideoTemp1 div").style.height = "150px";
                            document.querySelector(".localVideoTemp1 span").style.height = "150px";
                            document.querySelector(".localVideoTemp1 div").style.width = "180px";
                            document.querySelector(".localVideoTemp1 span").style.width = "180px";
                        }
                    };
                    // getting color
                    var randomColors = ["#2D8CFC", "#4D5BC6", "#41A558", "#FB5B67", "#FEA929", "#A355F5"];
                    function randomColor() {
                        var random = randomColors[Math.floor(Math.random() * randomColors.length)];
                        return random;
                    }
                    function botNameShortCut(name) {
                        var matches = name.match(/\b(\w)/g); // ['J','S','O','N']
                        var acronym = matches.join(''); // JSON
                        if (name.match(/Host/g) || name.match(/host/g)) {
                            if (name.includes(" ")) {
                                var acronym = acronym.substring(0, 2);
                            }
                            else {
                                var acronym = acronym.substring(0, 1);
                            }
                        }
                        else {
                            var acronym = acronym.substring(0, 2);
                        }
                        return acronym;
                    }
                    function LightenColor(color, percent) {
                        var num = parseInt(color.replace("#", ""), 16), amt = Math.round(2.55 * percent), R = (num >> 16) + amt, B = (num >> 8 & 0x00FF) + amt, G = (num & 0x0000FF) + amt;
                        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + (B < 255 ? B < 1 ? 0 : B : 255) * 0x100 + (G < 255 ? G < 1 ? 0 : G : 255)).toString(16).slice(1);
                    }
                    ;
                    getHost();
                    function getHost() {
                        let name = window.localStorage.getItem('name');
                        if (name != null) {
                            uname = name;
                            window.localStorage.removeItem('name');
                        }
                        else if (window.location.search) {
                            const urlParams = new URLSearchParams(window.location.search);
                            const myParam = urlParams.get('name');
                            uname = myParam;
                        }
                    }
                    if (uname === undefined || uname == "" || uname === null || uname == "null (Host)") {
                        form = document.querySelector('.join_form');
                        var markup = '<div class="form_modal1"> \
        <h4 class="text-center"> \You are invited for join a video call</h4>\
        <form class="form_class">\
        <input class="form-control" type="text" id="myTextBox" value="" placeholder="Your name">\</input>\
        <h5 id="usercheck" style="color: #c72222; text-align: center; padding-bottom: 6px; font-size: 14px;" >\  Name is mandatory </h5>\<div class="d-flex justify-content-center form_icons">\<div href="" title="Audio" class="tooltip1"> <img src="/assets/audio_off.svg" alt="audio" id ="myImage1" class="join_images" style="cursor: pointer;"></div>\ <div href="" title="video" class="tooltip1"><img src="/assets/video_off.svg"  alt="video" id="myImage2" class="myImage2" style="cursor: pointer;"></div>\</div>\
        <div class="d-flex justify-content-between logo-div mt-3">\<span style="font-size:13px;color:#555;align-self:center;">Developers: Chanikya and Dinesh</span>\
        <div class="d-flex mob_form_btns">\<div class="close_btn button" id="confirm" data-question="Are you sure you want to close the window?" >\No</div>\<button type="submit" class="join_btn">\Join</button>\</div>\
        \
        </div>\
        </form>\
    </div>';
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".join_form").append(markup);
                        form.addEventListener('submit', function (e) {
                            e.preventDefault();
                            uname = document.getElementById("myTextBox").value;
                            if (uname == "" || uname === null || uname == "null (Host)" || uname === undefined) {
                                // alert("Please enter your Name!")
                                document.getElementById('usercheck').style.display = "block";
                                return;
                            }
                            // this.ss.socket.emit('name-modification', uname)
                            getUserMediaDevices();
                            document.querySelector('.full_video_page').style.display = "block";
                            document.querySelector('.join_form').style.display = "none";
                            // join_form.setAttribute("class", "join_form");
                        }, false);
                    }
                    else {
                        document.querySelector('.full_video_page').style.display = "block";
                        document.querySelector('.join_form').style.display = "none";
                        getUserMediaDevices();
                        // document.querySelector('.join_form').style.display = "none";
                    }
                    // whiteboard
                    this.whiteboard = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        try {
                           
                            let data = {
                                status: true,
                                // myJson,
                                uname
                            };
                            MeetingComponent.socket.emit('whiteboard-request-status', true, data);
                            request_w = document.querySelector('.request_w');
                            request_w.setAttribute("id", "request_w");
                            document.querySelector(".request_w").style.display = "block";
                            var markup = '<div class="decline_text r_div"> \<div><img src="/assets/request_path.svg" class="r_path"><div class="m_div"><div><div class="names_div div_n"></div><img src="/assets/join_icon.svg" class="join_icon"></div><div><div class="names_div_r div_n"></div><img src="/assets/join_icon.svg" class="join_icon"></div></div></div><h4 class="text-center mt-0"> \Waiting for approval...</h4>\
    </div>';
                            document.getElementById("request_w").innerHTML = markup;
                            let backgroundColor = randomColor();
                            var names_div = document.querySelector('.names_div');
                            var names_div_r = document.querySelector('.names_div_r');
                            var textCenteredDivm_r = document.createElement("div");
                            textCenteredDivm_r.setAttribute("id", "medium_icon_r");
                            textCenteredDivm_r.style.background = backgroundColor;
                            var textCenteredDivTextm_r = document.createElement("div");
                            textCenteredDivTextm_r.setAttribute("id", "thumbnail_text_r");
                            textCenteredDivTextm_r.innerHTML = botNameShortCut(data.uname);
                            textCenteredDivm_r.appendChild(textCenteredDivTextm_r);
                            names_div.append(textCenteredDivm_r);
                            var textCenteredDivm_remote = document.createElement("div");
                            textCenteredDivm_remote.setAttribute("id", "medium_icon_r");
                            let backgroundColor1 = randomColor();
                            textCenteredDivm_remote.style.background = backgroundColor1;
                            var textCenteredDivTextm_rtext = document.createElement("div");
                            textCenteredDivTextm_rtext.setAttribute("id", "thumbnail_text_r");
                            textCenteredDivTextm_rtext.innerHTML = botNameShortCut(remoteUname);
                            textCenteredDivm_remote.appendChild(textCenteredDivTextm_rtext);
                            names_div_r.append(textCenteredDivm_remote);
                        }
                        catch (error) {
                        }
                    });
                    this.ss.socket.on('whiteboard-request-status', function (url, user) {
                        form = document.querySelector('.accept_form');
                        form.setAttribute("id", "accept_form");
                        document.querySelector(".accept_form").style.display = "block";
                        //  bg.appendTo(document.body);
                        var markup = '<div class="form_modal_w"> \
      <img src="/assets/close_end.svg" class="close_icon" id="close_icon">\
      <div class="name_main_div"><div class="names_div"></div></div>\
      <img src="/assets/join_icon.svg" class="name_main_div join_div">\
      <h4 class="text-center" id="user_text"> \ </h4>\
      <form class="form_class">\
         <div class="d-flex justify-content-center">\
         <div class="d-flex">\<div class="close_b button" id="close_w">\Decline</div>\<div class="join" id="join_w">\Join</div>\</div>\
         </div>\
         </form>\
  </div>';
                        document.getElementById("accept_form").innerHTML = markup;
                        document.getElementById("user_text").innerHTML = (remoteUname.charAt(0).toUpperCase() + remoteUname.slice(1)) + ' ' + 'requested to join Whiteboard session?';
                        let backgroundColor = randomColor();
                        var names_div = document.querySelector('.names_div');
                        var textCenteredDivm_j = document.createElement("div");
                        textCenteredDivm_j.setAttribute("id", "medium_icon_n");
                        textCenteredDivm_j.style.background = backgroundColor;
                        var textCenteredDivTextm_j = document.createElement("div");
                        textCenteredDivTextm_j.setAttribute("id", "thumbnail_text_n");
                        textCenteredDivTextm_j.innerHTML = botNameShortCut(remoteUname);
                        textCenteredDivm_j.appendChild(textCenteredDivTextm_j);
                        names_div.append(textCenteredDivm_j);
                        var close_icon = document.getElementById("close_icon");
                        if (close_icon) {
                            close_icon.addEventListener("click", function () {
                                document.querySelector(".accept_form").style.display = "none";
                                document.getElementById("accept_form").innerHTML = ' ';
                                // document.querySelector<HTMLElement>(".bg").style.display="none";
                                let data = {
                                    status: false,
                                    // myJson,
                                    uname
                                };
                                MeetingComponent.socket.emit('annotation-response-status', data);
                            });
                        }
                        var close_whiteboard = document.getElementById("close_w");
                        if (close_whiteboard) {
                            close_whiteboard.onclick = () => {
                                document.getElementById("accept_form").innerHTML = ' ';
                                document.querySelector(".accept_form").style.display = "none";
                                let data = {
                                    status: false,
                                    // myJson,
                                    uname
                                };
                                MeetingComponent.socket.emit('annotation-response-status', data);
                            };
                        }
                        var join_whiteboard = document.getElementById('join_w');
                        if (join_whiteboard) {
                            join_whiteboard.onclick = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                                document.getElementById("accept_form").innerHTML = ' ';
                                document.querySelector(".accept_form").style.display = "none";
                                let response = yield fetch('http://localhost:8083/api/v2/' + session_id, {
                                    method: 'GET',
                                    headers: {
                                        'Content-Type': 'application/json'
                                    }
                                });
                                const myJson = yield response.json();
                                let data = {
                                    status: true,
                                    myJson,
                                    uname
                                };
                                MeetingComponent.socket.emit('annotation-response-status', data);
                                window.open(myJson.url, '', 'width=1920, height=1080');
                            });
                        }
                    });
                    this.ss.socket.on('annotation-response-status', function (data) {
                        if (!data.status) {
                            document.getElementById("request_w").innerHTML = ' ';
                            document.querySelector(".request_w").style.display = "none";
                            var whiteboard_decline = document.querySelector('.whiteboard_decline');
                            whiteboard_decline.setAttribute("id", "whiteboard_decline");
                            document.querySelector(".whiteboard_decline").style.display = "block";
                            var markup = '<div class="decline_text"><img src="/assets/close_end.svg" class="close_icon" id="close_icon_w"><div class="name_main_div"><div class="names_div"></div><p id="names_div_text"></p></div><img src="/assets/decline_icon.svg" class="decline_icon"><h4 class="text-center" id="text-header"> </h4></div>';
                            document.getElementById("whiteboard_decline").innerHTML = markup;
                            document.getElementById("text-header").innerHTML = (data.uname.charAt(0).toUpperCase() + data.uname.slice(1)) + ' ' + 'declined the request!';
                            let backgroundColor = randomColor();
                            var names_div = document.querySelector('.names_div');
                            var textCenteredDivm_p = document.createElement("div");
                            textCenteredDivm_p.setAttribute("id", "medium_icon_n");
                            textCenteredDivm_p.style.background = backgroundColor;
                            var textCenteredDivTextm_p = document.createElement("div");
                            textCenteredDivTextm_p.setAttribute("id", "thumbnail_text_n");
                            textCenteredDivTextm_p.innerHTML = botNameShortCut(data.uname);
                            textCenteredDivm_p.appendChild(textCenteredDivTextm_p);
                            document.getElementById("names_div_text").innerHTML = data.uname;
                            names_div.append(textCenteredDivm_p);
                            var close_icon_w = document.getElementById("close_icon_w");
                            if (close_icon_w) {
                                close_icon_w.onclick = () => {
                                    document.getElementById("whiteboard_decline").innerHTML = ' ';
                                    document.querySelector(".whiteboard_decline").style.display = "none";
                                };
                            }
                            return "has declined";
                        }
                        document.getElementById("request_w").innerHTML = ' ';
                        document.querySelector(".request_w").style.display = "none";
                        window.open(data.myJson.url, '', 'width=1920, height=1080');
                    });
                    // transparent annotation
                    const annotation = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        try {
                            let response = yield fetch('http://localhost:8081/api/v2/' + session_id, {
                                method: 'GET',
                                headers: {
                                    'Content-Type': 'application/json'
                                }
                            });
                            const myJson = yield response.json();
                            // MeetingComponent.socket.emit('annotation-request-status', myJson.url)
                            // window.open(myJson.url);
                            var iframe = document.createElement('iframe');
                            iframe.setAttribute("id", "annote_iframe");
                            iframe.src = myJson.url;
                            document.body.appendChild(iframe);
                            var btn = document.createElement('button');
                            btn.setAttribute("id", "annote_button");
                            btn.innerHTML = "End";
                            document.body.appendChild(btn);
                            btn.addEventListener('click', function () {
                                document.body.removeChild(iframe);
                                document.body.removeChild(btn);
                                //  document.querySelector<HTMLElement>(".a_b").style.display="none";
                                //  iframe.style.display = 'none';
                            });
                        }
                        catch (error) {
                        }
                    });
                    this.ss.socket.on('annotation-request-status', function (status) {
                        if (host && status) {
                            document.querySelector(".a_b").style.display = "block";
                            var transparent_b = document.getElementById("transparent_b");
                            if (transparent_b) {
                                transparent_b.onclick = () => {
                                    annotation();
                                };
                            }
                        }
                        else if (!status) {
                            document.querySelector(".a_b").style.display = "none";
                        }
                    });
                    // copylink
                    //  const url1 = () =>{
                    //     let url = window.location.href;
                    //      document.getElementById("copy_link").innerHTML=url;
                    //    }
                    // url1();
                    setTime();
                    //screen-sharing feature code
                    // Constraints for getDisplayMedia() API
                    var displayMediaOptions = {
                        video: {
                            cursor: "always"
                        }
                    };
                    // start screen share
                    this.startCapture = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        try {
                            //collecting screen
                            const mediaDevices = navigator.mediaDevices;
                            var shareScreen = yield mediaDevices.getDisplayMedia(displayMediaOptions);
                            let screen = shareScreen.getVideoTracks()[0];
                            if (videoStatus) {
                                localVideo.srcObject.getVideoTracks()[0].stop();
                                localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                                localVideo.srcObject.addTrack(screen);
                                //changing the screen
                                replaceTrack(screen);
                            }
                            else {
                                // pVt = localVideo.srcObject.getVideoTracks()[0]
                                for (let peers in peerConnections) {
                                    let sender = peerConnections[peers].getSenders().find(function (s) {
                                        if (s.track !== null)
                                            return s.track.kind === pVt.kind;
                                    });
                                    if (sender) {
                                        sender.replaceTrack(screen);
                                    }
                                    else {
                                        if (peers)
                                            makeOffer = true;
                                        yield peerConnections[peers].addTrack(screen, localVideo.srcObject);
                                    }
                                }
                                ;
                                localVideo.srcObject.addTrack(screen);
                            }
                            //  disable thumbnail when screen is sharing
                            this.ss.socket.emit("video-off-thumbnail", true);
                            this.ss.socket.emit("annotation-request-status", true);
                            document.getElementById("v_img").disabled = true;
                            document.querySelector(".video_pointer").style.cursor = "not-allowed";
                            document.querySelector('.grow_v').addEventListener('mouseover', function () {
                                document.querySelector(".grow_v").style.transform = "initial";
                            });
                            //When the stop sharing button shown by the browser is clicked
                            shareScreen.getVideoTracks()[0].addEventListener('ended', () => {
                                stopCapture();
                            });
                            if (jquery__WEBPACK_IMPORTED_MODULE_3__(window).width() < 575) {
                                document.querySelector(".remoteVideos video").style.objectFit = "contain";
                                document.querySelector(".remote_video").style.objectFit = "contain";
                            }
                            ;
                            document.querySelector(".stop_button").style.display = "block";
                            document.querySelector('.localVideoTemp').style.display = 'none';
                            document.querySelector('.localVideo').style.display = 'block';
                            document.querySelector('.localVideo').style.transform = 'none';
                            document.querySelector('.screen_share').style.display = "none";
                            document.querySelector('.stop_share').style.display = "block";
                            // document.querySelector<HTMLElement>('.transparent_div').style.display="block";
                            //When the stop sharing button is clicked
                            document.getElementById('stopShare').addEventListener('click', function () {
                                shareScreen.getVideoTracks()[0].stop();
                                shareScreen.getVideoTracks()[0].onended = (function () {
                                    stopCapture();
                                })();
                            });
                            document.getElementById('stopShare1').addEventListener('click', function () {
                                shareScreen.getVideoTracks()[0].stop();
                                shareScreen.getVideoTracks()[0].onended = (function () {
                                    stopCapture();
                                })();
                            });
                        }
                        catch (err) {
                            console.error("Error: " + err);
                        }
                    });
                    function replaceTrack(track) {
                        for (let peer in peerConnections) {
                            var sender = peerConnections[peer].getSenders().find(function (s) {
                                if (s.track !== null)
                                    return s.track.kind == localVideo.srcObject.getVideoTracks()[0].kind;
                            });
                            sender.replaceTrack(track);
                        }
                    }
                    // stop screen share
                    const stopCapture = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        try {
                            document.getElementById("v_img").disabled = false;
                            document.querySelector(".video_pointer").style.cursor = "pointer";
                            document.querySelector('.grow_v').addEventListener('mouseover', function () {
                                document.querySelector(".grow_v").style.transform = "scale(1.1)";
                            });
                            if (!videoStatus) {
                                // for (let peers in peerConnections) {
                                //   let sender = peerConnections[peers].getSenders().find(function (s) {
                                //     if (s.track !== null) {
                                //       return s.track.kind == localVideo.srcObject.getVideoTracks()[0].kind
                                //     }
                                //   });
                                //   peerConnections[peers].removeTrack(sender)
                                // };
                                localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                                // localVideo.srcObject.addTrack(pVt)
                                for (let peers in peerConnections) {
                                    let sender = peerConnections[peers].getSenders().find(function (s) {
                                        if (s.track !== null)
                                            return s.track.kind === pVt.kind;
                                    });
                                    sender.replaceTrack(pVt);
                                }
                                ;
                                // replaceTrack(pVt);
                                this.ss.socket.emit("video-off-thumbnail", false);
                                this.ss.socket.emit("annotation-request-status", false);
                                document.querySelector('.localVideoTemp').style.display = 'block';
                                document.querySelector('.localVideo').style.display = 'none';
                            }
                            else {
                                let newVideo = yield navigator.mediaDevices.getUserMedia(constraints);
                                let video = newVideo.getVideoTracks()[0];
                                // for(let peers in peerConnections){
                                //   let sender = peerConnections[peers].getSenders().find(function (s){
                                //     if(s.track !== null){
                                //       return s.track.kind == localVideo.srcObject.getVideoTracks()[0].kind
                                //     }
                                //   });
                                //   console.log(peerConnections[peers]);
                                //   peerConnections[peers].removeTrack(sender)
                                //   peerConnections[peers].addTrack(video,localVideo.srcObject);
                                // }; 
                                localVideo.srcObject.getVideoTracks()[0].stop();
                                localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                                localVideo.srcObject.addTrack(video);
                                //changing the screen
                                replaceTrack(video);
                                // localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0])
                                // localVideo.srcObject.addTrack(video)
                            }
                            document.querySelector(".stop_button").style.display = "none";
                            document.querySelector('.localVideo').style.transform = 'scaleX(-1)';
                            document.querySelector('.screen_share').style.display = "block";
                            document.querySelector('.stop_share').style.display = "none";
                            document.querySelector('.a_b').style.display = "none";
                        }
                        catch (error) {
                            console.error("Error: " + error);
                        }
                    });
                    var pVt;
                    this.pause = (ele) => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        var wrapperDiv = document.createElement("div");
                        if (videoStatus) {
                            var stream = localVideo.srcObject.getVideoTracks();
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#v_img img").attr("src", "/assets/video_off.svg");
                            local_a.setAttribute("src", "/assets/video_off.svg");
                            localVideo.style.display = 'none';
                            document.querySelector('.localVideoTemp').style.display = 'flex';
                            stream[0].enabled = false;
                            stream[0].stop();
                            pVt = localVideo.srcObject.getVideoTracks()[0];
                            localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                            if (stream[0].enabled === false) {
                                videoStatus = false;
                                this.ss.socket.emit('video-pause-status', false);
                            }
                            return;
                        }
                        else {
                            let newVideo = yield navigator.mediaDevices.getUserMedia(constraints);
                            let videoStream = newVideo.getVideoTracks()[0];
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#v_img img").attr("src", "/assets/video_on.png");
                            local_a.setAttribute("src", "/assets/video_on.png");
                            localVideo.style.display = 'flex';
                            document.querySelector('.localVideoTemp').style.display = 'none';
                            localVideo.srcObject.addTrack(videoStream);
                            if (videoStream.enabled) {
                                this.ss.socket.emit('video-pause-status', videoStream.enabled);
                                for (let peers in peerConnections) {
                                    let sender = peerConnections[peers].getSenders().find(function (s) {
                                        if (s.track !== null)
                                            return s.track.kind === pVt.kind;
                                    });
                                    if (sender) {
                                        sender.replaceTrack(videoStream);
                                    }
                                    else {
                                        if (peers)
                                            makeOffer = true;
                                        yield peerConnections[peers].addTrack(videoStream, localVideo.srcObject);
                                    }
                                }
                                ;
                            }
                            // if (localVideo instanceof HTMLVideoElement) {
                            //   !localVideo.srcObject && <MediaStream>localVideo.srcObject = stream;
                            // }
                            videoStatus = true;
                            return;
                        }
                    });
                    // copy_link
                    // this.copyLink = () => {
                    //   document.querySelector<HTMLElement>('.invite_sec').style.display = 'block';
                    //   }
                    //  Mute & unmute Audio Functionality
                    this.mute = (ele) => {
                        let audio = localVideo.srcObject;
                        let stream = audio.getAudioTracks();
                        if (stream[0].enabled === true) {
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#a_img img").attr("src", "/assets/audio_off.svg");
                            local_v.setAttribute("src", "/assets/audio_off.svg");
                            // ele.src = "/icons/audio_off.svg";
                            stream[0].enabled = false;
                            if (stream[0].enabled === false)
                                this.ss.socket.emit('audio-mute-status', stream[0].enabled);
                            return;
                        }
                        else {
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#a_img img").attr("src", "/assets/audio_on.png");
                            local_v.setAttribute("src", "/assets/audio_on.png");
                            // ele.src = "/icons/audio_on.png";
                            stream[0].enabled = true;
                            if (stream[0].enabled === true)
                                this.ss.socket.emit('audio-mute-status', stream[0].enabled);
                            return;
                        }
                    };
                    //  Hangup call  functionality
                    this.hangup = () => {
                        updateBrowserSessionOnDisconnect();
                        MeetingComponent.socket.emit('hangup-remote-call', true);
                        if (host) {
                            MeetingComponent.destroyRoomSession(session_id).then(res => {
                                if (res) {
                                    this.ss.socket.close();
                                    let tracks = localVideo.srcObject.getTracks();
                                    tracks.forEach(track => track.stop());
                                    localVideo.srcObject = null;
                                    window.close();
                                    document.querySelector(".full_video_page").style.display = "none";
                                    document.querySelector(".menu_div").style.display = "none";
                                    document.querySelector(".modal-backdrop").style.display = "none";
                                    var x1 = document.createElement("P");
                                    x1.textContent = "Developers: Chanikya and Dinesh";
                                    left_call_text.append(x1);
                                    document.querySelector(".text_left").innerHTML = "Your meeting has ended";
                                }
                            });
                        }
                        else {
                            this.ss.socket.close();
                            let tracks = localVideo.srcObject.getTracks();
                            tracks.forEach(track => track.stop());
                            localVideo.srcObject = null;
                            window.close();
                            document.querySelector(".full_video_page").style.display = "none";
                            document.querySelector(".menu_div").style.display = "none";
                            document.querySelector(".modal-backdrop").style.display = "none";
                            var x1 = document.createElement("P");
                            x1.textContent = "Developers: Chanikya and Dinesh";
                            left_call_text.append(x1);
                            document.querySelector(".text_left").innerHTML = "Your meeting has ended";
                        }
                    };
                    this.ss.socket.on('hangup-remote-call', (status) => {
                        updateBrowserSessionOnDisconnect();
                        // console.log('hangup',status);
                        if (status) {
                            if (host) {
                                MeetingComponent.destroyRoomSession(session_id).then(res => {
                                    if (res) {
                                        this.ss.socket.emit('hangup-remote-call', true);
                                        this.ss.socket.close();
                                        let tracks = localVideo.srcObject.getTracks();
                                        tracks.forEach(track => track.stop());
                                        localVideo.srcObject = null;
                                        window.close();
                                        document.querySelector(".full_video_page").style.display = "none";
                                        document.querySelector(".menu_div").style.display = "none";
                                        var x1 = document.createElement("P");
                                        x1.textContent = "Developers: Chanikya and Dinesh";
                                        left_call_text.append(x1);
                                        document.querySelector(".text_left").innerHTML = "Your meeting has ended";
                                    }
                                    else {
                                        this.ss.socket.emit('hangup-remote-call', true);
                                        this.ss.socket.close();
                                        let tracks = localVideo.srcObject.getTracks();
                                        tracks.forEach(track => track.stop());
                                        localVideo.srcObject = null;
                                        window.close();
                                        document.querySelector(".full_video_page").style.display = "none";
                                        document.querySelector(".menu_div").style.display = "none";
                                        var x1 = document.createElement("P");
                                        x1.textContent = "Developers: Chanikya and Dinesh";
                                        left_call_text.append(x1);
                                        document.querySelector(".text_left").innerHTML = "Your meeting has ended";
                                    }
                                });
                            }
                            else {
                                this.ss.socket.emit('hangup-remote-call', true);
                                this.ss.socket.close();
                                let tracks = localVideo.srcObject.getTracks();
                                tracks.forEach(track => track.stop());
                                localVideo.srcObject = null;
                                window.close();
                                document.querySelector(".full_video_page").style.display = "none";
                                document.querySelector(".menu_div").style.display = "none";
                                var x1 = document.createElement("P");
                                x1.textContent = "Developers: Chanikya and Dinesh";
                                left_call_text.append(x1);
                                document.querySelector(".text_left").innerHTML = "Your meeting has ended";
                            }
                        }
                    });
                    // invite section
                    // document.querySelector('.right-copy-btn').addEventListener('click', function () {
                    //     var dummy = document.createElement('input'),
                    //     url = window.location.href;
                    //     document.body.appendChild(dummy);
                    //     dummy.value = url;
                    //     dummy.select();
                    //     document.execCommand('copy');
                    //     document.body.removeChild(dummy);
                    //     // alert("Link copied successfully");
                    //     document.querySelector<HTMLElement>('.add-temp').style.display = 'block';
                    //   })
                    //for model from audio control
                    function audioSet() {
                        var image = document.getElementById('myImage1');
                        if (image.src.match("audio_off")) {
                            image.src = "/assets/audio_on.png";
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#local_a").attr("src", "/assets/audio_on.png");
                            audio = true;
                        }
                        else {
                            image.src = "/assets/audio_off.svg";
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#local_a").attr("src", "/assets/audio_off.svg");
                            audio = false;
                        }
                    }
                    var e2 = document.getElementById('myImage1');
                    if (e2) {
                        e2.addEventListener('click', audioSet);
                    }
                    var el = document.getElementById('myImage2');
                    if (el) {
                        el.addEventListener('click', videoSet);
                    }
                    //for model form video control
                    function videoSet() {
                        var image = document.getElementById('myImage2');
                        if (image.src.match("video_off")) {
                            image.src = "/assets/video_on.png";
                            local_a.setAttribute("src", "/assets/video_on.png");
                            video = true;
                            videoStatus = true;
                        }
                        else {
                            image.src = "/assets/video_off.svg";
                            local_a.setAttribute("src", "/assets/video_off.svg");
                            video = false;
                            videoStatus = false;
                        }
                    }
                    // jquery css
                    // $(".invite_close").click(function() { 
                    //     $(".invite_sec").css("display","none");
                    //   });
                    //   $(".right-copy-btn").click(function() { 
                    //     $(".invite_sec").delay(3200).fadeOut(600);
                    //     $(".add-temp").delay(3200).fadeOut(600);
                    // });
                    // this.displayFullDescription =()=> {
                    //   console.log("native done")
                    // }
                    const local_video_play = () => Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
                        if (videoStatus) {
                            var stream = localVideo.srcObject.getVideoTracks();
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#v_img img").attr("src", "/assets/video_off.svg");
                            local_a.setAttribute("src", "/assets/video_off.svg");
                            localVideo.style.display = 'none';
                            document.querySelector('.localVideoTemp').style.display = 'flex';
                            stream[0].enabled = false;
                            stream[0].stop();
                            pVt = localVideo.srcObject.getVideoTracks()[0];
                            localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0]);
                            if (stream[0].enabled === false) {
                                videoStatus = false;
                                this.ss.socket.emit('video-pause-status', false);
                            }
                            return;
                        }
                        else {
                            let newVideo = yield navigator.mediaDevices.getUserMedia(constraints);
                            let videoStream = newVideo.getVideoTracks()[0];
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#v_img img").attr("src", "/assets/video_on.png");
                            local_a.setAttribute("src", "/assets/video_on.png");
                            localVideo.style.display = 'flex';
                            document.querySelector('.localVideoTemp').style.display = 'none';
                            localVideo.srcObject.addTrack(videoStream);
                            if (videoStream.enabled) {
                                this.ss.socket.emit('video-pause-status', videoStream.enabled);
                                for (let peers in peerConnections) {
                                    let sender = peerConnections[peers].getSenders().find(function (s) {
                                        if (s.track !== null)
                                            return s.track.kind === pVt.kind;
                                    });
                                    if (sender) {
                                        sender.replaceTrack(videoStream);
                                    }
                                    else {
                                        if (peers)
                                            makeOffer = true;
                                        yield peerConnections[peers].addTrack(videoStream, localVideo.srcObject);
                                    }
                                }
                                ;
                            }
                            videoStatus = true;
                            return;
                        }
                    });
                    const local_audio_play = () => {
                        let audio = localVideo.srcObject;
                        let stream = audio.getAudioTracks();
                        if (stream[0].enabled === true) {
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#audio_img img").attr("src", "/assets/audio_off.svg");
                            local_v.setAttribute("src", "/assets/audio_off.svg");
                            // ele.src = "/icons/audio_off.svg";
                            stream[0].enabled = false;
                            if (stream[0].enabled === false)
                                this.ss.socket.emit('audio-mute-status', stream[0].enabled);
                            return;
                        }
                        else {
                            jquery__WEBPACK_IMPORTED_MODULE_3__("#audio_img img").attr("src", "/assets/audio_on.png");
                            local_v.setAttribute("src", "/assets/audio_on.png");
                            // ele.src = "/icons/audio_on.png";
                            stream[0].enabled = true;
                            if (stream[0].enabled === true)
                                this.ss.socket.emit('audio-mute-status', stream[0].enabled);
                            return;
                        }
                    };
                    const leave_call = () => {
                        this.ss.socket.close();
                        window.close();
                    };
                    // confirm popup
                    (function () {
                        // var element;
                        function ConfirmBox(element, params) {
                            this.element = element;
                            this.params = params || {};
                            this.params.ok = params.ok || function () { };
                            this.params.cancel = params.cancel || function () { };
                            this.init();
                        }
                        ConfirmBox.prototype = {
                            init: function () {
                                this.instance = null;
                                this.create();
                                this.layout();
                                this.actions();
                            },
                            create: function () {
                                if (document.querySelector("#confirm-wrapper") === null) {
                                    var wrapper = document.createElement("div");
                                    wrapper.id = "confirm-wrapper";
                                    var html = "<div id='confirm-box'><h2 id='confirm-header'></h2>";
                                    html += "<div id='confirm-buttons'><button id='confirm-ok'>Ok</button><button type='button' id='confirm-cancel'>Cancel</button></div>";
                                    html += "</div>";
                                    wrapper.innerHTML = html;
                                    document.body.appendChild(wrapper);
                                }
                                this.instance = document.querySelector("#confirm-wrapper");
                            },
                            layout: function () {
                                var wrapper = this.instance;
                                var winHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
                                wrapper.style.height = winHeight + "px";
                            },
                            show: function () {
                                var wrapper = this.instance;
                                wrapper.style.display = "block";
                                wrapper.style.opacity = 1;
                            },
                            hide: function () {
                                var wrapper = this.instance;
                                wrapper.style.opacity = 0;
                                wrapper.style.display = "none";
                            },
                            actions: function () {
                                var self = this;
                                // self.element.addEventListener("click", function () {
                                self.instance.querySelector("#confirm-header").innerHTML = self.element.dataset.question;
                                self.show(self.instance);
                                // }, false);
                                var e3 = document.getElementById('confirm-ok');
                                if (e3) {
                                    e3.onclick = () => {
                                        self.hide(self.instance);
                                        window.close();
                                        leave_call();
                                        document.getElementById("call_endd").innerHTML = "Your call is ended";
                                        document.querySelector(".join_form").style.display = "none";
                                    };
                                }
                                self.instance.querySelector("#confirm-cancel").
                                    addEventListener("click", function () {
                                    self.hide(self.instance);
                                }, false);
                            }
                        };
                        var confirm = document.querySelector("#confirm");
                        if (form) {
                            confirm.addEventListener("click", function () {
                                var confBox = new ConfirmBox(confirm, {
                                    ok: function () {
                                        close();
                                    },
                                });
                            });
                        }
                    })();
                    // thanks meassage when click on back button
                    this.back_end = () => {
                        window.close();
                        this.ss.socket.close();
                        document.querySelector(".full_video_page").style.display = "none";
                        document.querySelector(".menu_div1").style.display = "none";
                        document.querySelector(".modal-backdrop").style.display = "none";
                        document.getElementById("thanks").innerHTML = "Thanks for visiting us";
                    };
                    // hover effects for icons
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".sharing").hover(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".sharing img").attr("src", "/assets/share_img.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".sharing").mouseleave(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".sharing img").attr("src", "/assets/share_off.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".stop_share").hover(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".stop_share img").attr("src", "/assets/share_img.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".stop_share").mouseleave(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".stop_share img").attr("src", "/assets/share_off.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".copying").hover(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".copying img").attr("src", "/assets/copy_img.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".copying").mouseleave(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".copying img").attr("src", "/assets/copy_off.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".co_browse").hover(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".co_browse img").attr("src", "/assets/cobrowse_img.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".co_browse").mouseleave(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".co_browse img").attr("src", "/assets/cobrowse_img_off.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".anno").hover(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".anno img").attr("src", "/assets/anno_img.svg");
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__(".anno").mouseleave(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(".anno img").attr("src", "/assets/anno_off.svg");
                    });
                    function toggleFullscreen() {
                        // elem = elem || document.documentElement;
                        const docElmWithBrowsersFullScreenFunctions = document.documentElement;
                        const docWithBrowsersExitFunctions = document;
                        if (!document.fullscreenElement) {
                            if (docElmWithBrowsersFullScreenFunctions.requestFullscreen) {
                                docElmWithBrowsersFullScreenFunctions.requestFullscreen();
                            }
                            else if (docElmWithBrowsersFullScreenFunctions.msRequestFullscreen) {
                                docElmWithBrowsersFullScreenFunctions.msRequestFullscreen();
                            }
                            else if (docElmWithBrowsersFullScreenFunctions.mozRequestFullScreen) {
                                docElmWithBrowsersFullScreenFunctions.mozRequestFullScreen();
                            }
                            else if (docElmWithBrowsersFullScreenFunctions.webkitRequestFullscreen) {
                                docElmWithBrowsersFullScreenFunctions.webkitRequestFullscreen();
                            }
                            document.querySelector(".full_screen_text").innerHTML = "Exit Fullscreen";
                            document.getElementById("full_screen_icon").src = "/assets/exitscreen.svg";
                            document.querySelector('.full_screen').addEventListener('mouseover', function () {
                                document.getElementById("full_screen_icon").src = "/assets/exit_hvr.svg";
                            });
                            document.querySelector('.full_screen').addEventListener('mouseout', function () {
                                document.getElementById("full_screen_icon").src = "/assets/exitscreen.svg";
                            });
                            document.querySelector(".dragX").style.top = "auto";
                            document.querySelector(".dragX").style.bottom = "50px";
                            document.querySelector(".dragX").style.left = "50px";
                            document.getElementById("fixed_menu_div1").style.display = "none";
                            document.getElementById("exampleImage").addEventListener("mousemove", findScreenCoords);
                            document.querySelector(".fixed_menu_div1").style.position = "absolute";
                            document.querySelector(".fixed_menu_div1").style.width = "100%";
                            document.querySelector(".fixed_menu_div1").style.zIndex = "9999";
                            if (jquery__WEBPACK_IMPORTED_MODULE_3__(window).width() < 575) {
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("left", "30px");
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("top", "auto");
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("bottom", "18%");
                                // $(".dragX1").css("transform","translateX(-50%)");
                            }
                            function checkPeers() {
                                for (let i in peerConnections) {
                                    return i;
                                }
                            }
                            let peer = checkPeers();
                            if (!peer) {
                            }
                            else {
                                document.querySelector(".videos_display").style.height = "100vh";
                            }
                        }
                        else {
                            if (docWithBrowsersExitFunctions.exitFullscreen) {
                                docWithBrowsersExitFunctions.exitFullscreen();
                            }
                            else if (docWithBrowsersExitFunctions.msExitFullscreen) {
                                docWithBrowsersExitFunctions.msExitFullscreen();
                            }
                            else if (docWithBrowsersExitFunctions.mozCancelFullScreen) {
                                docWithBrowsersExitFunctions.mozCancelFullScreen();
                            }
                            else if (docWithBrowsersExitFunctions.webkitExitFullscreen) {
                                docWithBrowsersExitFunctions.webkitExitFullscreen();
                            }
                            document.getElementById("exampleImage").removeEventListener("mousemove", findScreenCoords);
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".fixed_menu_div1").stop(true, true).fadeOut();
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".fixed_menu_div1").stop(true, true).fadeIn();
                            document.getElementById("fixed_menu_div1").style.display = "block";
                            document.querySelector(".fixed_menu_div1").style.height = "10vh";
                            document.querySelector(".fixed_menu_div1").style.position = "initial";
                            document.querySelector(".fixed_menu_div1").style.zIndex = "auto";
                            document.querySelector(".dragX").style.top = "auto";
                            document.querySelector(".dragX").style.bottom = "50px";
                            document.querySelector(".dragX").style.left = "50px";
                            // ribbon
                            function checkPeers() {
                                for (let i in peerConnections) {
                                    return i;
                                }
                            }
                            let peer = checkPeers();
                            if (!peer) {
                                document.querySelector(".remoteVideos").style.height = "auto";
                                document.querySelector(".fixed_menu_div1").style.zIndex = "-1";
                            }
                            else {
                                document.querySelector(".videos_display").style.height = "90vh";
                            }
                            document.querySelector(".full_screen_text").innerHTML = "Fullscreen";
                            document.getElementById("full_screen_icon").src = "/assets/fullscreen.svg";
                            document.querySelector('.full_screen').addEventListener('mouseover', function () {
                                document.getElementById("full_screen_icon").src = "/assets/full_hvr.svg";
                            });
                            document.querySelector('.full_screen').addEventListener('mouseout', function () {
                                document.getElementById("full_screen_icon").src = "/assets/fullscreen.svg";
                            });
                        }
                    }
                    document.querySelector('.full_screen').addEventListener('click', function () {
                        toggleFullscreen();
                    });
                    document.getElementById("exampleImage").addEventListener('dblclick', function (event) {
                        toggleFullscreen();
                        document.querySelector(".dragX").style.top = "auto";
                    });
                    document.querySelector('.full_screen_head').addEventListener('mouseover', function () {
                        document.getElementById("full_screen_icon").src = "/assets/full_hvr.svg";
                    });
                    document.querySelector('.full_screen_head').addEventListener('mouseout', function () {
                        document.getElementById("full_screen_icon").src = "/assets/fullscreen.svg";
                    });
                    // escape controls
                    document.addEventListener("fullscreenchange", function (event) {
                        if (!document.fullscreenElement) {
                            // remove your class here, clean up after full screen
                            document.querySelector(".full_screen_text").innerHTML = "Fullscreen";
                            document.getElementById("full_screen_icon").src = "/assets/fullscreen.svg";
                            document.querySelector('.full_screen').addEventListener('mouseover', function () {
                                document.getElementById("full_screen_icon").src = "/assets/full_hvr.svg";
                            });
                            document.querySelector('.full_screen').addEventListener('mouseout', function () {
                                document.getElementById("full_screen_icon").src = "/assets/fullscreen.svg";
                            });
                            document.getElementById("fixed_menu_div1").style.display = "block";
                            document.getElementById("exampleImage").removeEventListener("mousemove", findScreenCoords);
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".fixed_menu_div1").stop(true, true).fadeOut();
                            jquery__WEBPACK_IMPORTED_MODULE_3__(".fixed_menu_div1").stop(true, true).fadeIn();
                            document.querySelector(".fixed_menu_div1").style.height = "10vh";
                            document.querySelector(".fixed_menu_div1").style.position = "initial";
                            document.querySelector(".fixed_menu_div1").style.zIndex = "auto";
                            document.querySelector(".dragX").style.top = "auto";
                            document.querySelector(".dragX").style.bottom = "50px";
                            document.querySelector(".dragX").style.left = "50px";
                            if (jquery__WEBPACK_IMPORTED_MODULE_3__(window).width() < 575) {
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("left", "15px");
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("top", "auto");
                                jquery__WEBPACK_IMPORTED_MODULE_3__(".dragX1").css("bottom", "18%");
                                // $(".dragX1").css("transform","translateX(-50%)");
                            }
                        }
                    }, false);
                    // ribbon
                    function findScreenCoords(mouseEvent) {
                        var xpos;
                        var ypos;
                        if (mouseEvent) {
                            xpos = mouseEvent.screenX;
                            ypos = mouseEvent.screenY;
                        }
                        else {
                            //IE
                            // xpos = window.event.screenX;
                            // ypos = window.event.screenY;
                        }
                        document.getElementById("fixed_menu_div1").style.display = "block";
                        document.querySelector(".fixed_menu_div1").style.height = "auto";
                        // $( "#fixed_menu_div1" ).hover( function() {
                        //   $( ".fixed_menu_div1" ).stop( true, true ).fadeOut();
                        //   $( ".fixed_menu_div1" ).stop( true, true ).fadeIn();
                        //   });
                        jquery__WEBPACK_IMPORTED_MODULE_3__("#fixed_menu_div1").delay(8000).fadeOut(3000);
                    }
                    // name edit
                    document.querySelector('.box').addEventListener('mouseover', function () {
                        document.querySelector(".edit").innerHTML = "edit";
                        document.querySelector(".edit").style.backgroundColor = "#557a11";
                        // document.querySelector(".edit").style.display="block"
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.edit').show();
                    });
                    document.querySelector('.box').addEventListener('mouseout', function () {
                        // document.querySelector(".edit").style.display="none"
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.edit').hide();
                    });
                    jquery__WEBPACK_IMPORTED_MODULE_3__('.edit').click(function () {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(this).hide();
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.box').addClass('editable');
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.text').attr('contenteditable', 'true');
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.save').show();
                    });
                    this.save = () => {
                        jquery__WEBPACK_IMPORTED_MODULE_3__(this).hide();
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.box').removeClass('editable');
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.text').removeAttr('contenteditable');
                        var regex = /^[a-zA-Z ]{2,30}$/;
                        //Validate TextBox value against the Regex.
                        var isValid = regex.test(uname);
                        if (isValid) {
                            // alert("ok");
                        }
                        else {
                            // alert("not ok");
                        }
                        uname = document.querySelector(".localVideoName").innerHTML;
                        document.getElementById("thumbnail_text").innerHTML = botNameShortCut(uname);
                        this.ss.socket.emit('name-modification', uname);
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.edit').show();
                        jquery__WEBPACK_IMPORTED_MODULE_3__('.save').hide();
                    };
                    // $('.save').click(function () {
                    // });
                    var input = document.getElementById("name1");
                    input.addEventListener("keyup", function (event) {
                        if (event.keyCode === 13) {
                            event.preventDefault();
                            document.getElementById("save").click();
                        }
                    });
                    // var clientWidth1 = document.querySelector('.box');
                    // clientWidth1.style.fontSize = 22 + "px"; 
                    // clientWidth1.style.width = 'auto'; 
                    // var width = (clientWidth1.clientWidth + 1) + "px";
                    // console.log(clientWidth1.clientWidth);
                    // console.log(width);
                    // time and date
                    var date = new Date();
                    const elementDate = document.getElementById("printDate");
                    const elementDay = document.getElementById("printDay");
                    const elementTime = document.getElementById("output");
                    const listOfDays = [
                        "Sunday",
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday"
                    ];
                    function printDate() {
                        var day = date.getDate();
                        var month = date.getMonth();
                        var year = date.getFullYear();
                        elementDate.innerHTML = day + ' ';
                    }
                    function printDay() {
                        date = new Date();
                        var numberOfDay = date.getDay();
                        var day = listOfDays[numberOfDay];
                        elementDay.innerHTML = day + ',' + ' ';
                    }
                    function printMonth() {
                        var now = new Date();
                        var thisMonth = months[now.getMonth()];
                        if (elementTime.textContent !== undefined) {
                            elementTime.textContent = thisMonth;
                        }
                        else {
                            elementTime.innerText = thisMonth;
                        }
                    }
                    setInterval(function () {
                        printDate();
                        printDay();
                        printMonth();
                    }, 1000);
                    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
                    var newTime;
                    function setTime() {
                        let time = 0;
                        if (peerConnections) {
                            const interval = setInterval(() => {
                                time++;
                                newTime = formatirajVrijeme(time);
                                document.querySelector("span").innerText = newTime;
                            }, 1000);
                        }
                    }
                    // console.log(new Date().getTime());
                    function formatirajVrijeme(sec) {
                        let h, m, s;
                        h = Math.floor(sec / 3600);
                        sec = sec - h * 3600;
                        m = Math.floor(sec / 60);
                        sec = sec - m * 60;
                        s = sec;
                        let done = "";
                        done += h + ":";
                        if (m < 10) {
                            done += "0";
                        }
                        done += m + ":";
                        if (s < 10) {
                            done += "0";
                        }
                        done += s;
                        return done;
                    }
                }
                else {
                    document.querySelector("#body_text").innerHTML = "<p>Something went wrong! &#128532;</p><p>The meeting link you requested is invalid or expired.</p>";
                    document.querySelector("#body_text").style.position = "absolute";
                    document.querySelector("#body_text").style.top = "50%";
                    document.querySelector("#body_text").style.textAlign = "center";
                    document.querySelector("#body_text").style.left = "50%";
                    document.querySelector("#body_text").style.color = "#fff";
                    document.querySelector("#body_text").style.fontSize = "24px";
                    document.querySelector("#body_text").style.transform = "translate(-50%,-50%)";
                }
            });
        }
        else {
            document.querySelector("#body_text").innerHTML = "<p>Something went wrong! &#128532;</p><p>The meeting link you requested is invalid or expired.</p>";
            document.querySelector("#body_text").style.position = "absolute";
            document.querySelector("#body_text").style.top = "50%";
            document.querySelector("#body_text").style.textAlign = "center";
            document.querySelector("#body_text").style.left = "50%";
            document.querySelector("#body_text").style.color = "#fff";
            document.querySelector("#body_text").style.fontSize = "24px";
            document.querySelector("#body_text").style.transform = "translate(-50%,-50%)";
        }
    }
}
MeetingComponent.ɵfac = function MeetingComponent_Factory(t) { return new (t || MeetingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_socketio_service__WEBPACK_IMPORTED_MODULE_2__["SocketioService"]), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ChangeDetectorRef"]), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ElementRef"]), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__["Router"])); };
MeetingComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({ type: MeetingComponent, selectors: [["app-meeting"]], features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵProvidersFeature"]([_socketio_service__WEBPACK_IMPORTED_MODULE_2__["SocketioService"]])], decls: 139, vars: 1, consts: [["id", "body_text"], [1, "body1"], [1, "join_form"], [1, "accept_form"], [1, "request_w"], [1, "whiteboard_decline"], ["id", "call_endd"], ["id", "thanks"], [1, "full_video_page"], ["id", "fixed_menu_div1", 1, "fixed_menu_div1"], [1, "fixed_menu_div"], [1, "d-flex"], ["src", "/assets/arrow_back.svg", "alt", "back_arrow", "data-toggle", "modal", "data-target", "#exampleModalCenter1", 1, "arrow_back"], [1, "hello_message"], [1, "box"], ["id", "name1", 1, "localVideoName", "text"], [1, "edit"], ["id", "save", 1, "save", 3, "click"], [1, "mark_icon"], ["id", "canvas", "width", "25", "height", "100"], [1, "all_user_icons"], [1, "date_sec"], ["id", "printDay", 1, "date"], ["id", "printDate", 1, "date"], ["id", "output", 1, "date"], [1, "user"], ["id", "users"], [1, "time_sec"], [1, "time"], [1, "icons", "icons1", "web_icons"], ["id", "a_img", 3, "click"], ["src", "/assets/audio_on.png", "alt", "audio", "width", "40px", 1, "grow"], ["id", "v_img", 3, "click"], ["src", "/assets/video_on.png", "alt", "video", 1, "grow_v", "video_pointer"], ["data-toggle", "modal", "data-target", "#exampleModalCenter", 1, "end_button_fixed", "icons", "icons1"], [1, "text-center"], ["src", "/assets/end_icon.svg", "alt", "end", 1, "grow"], [1, "stop_button", "icons", "icons1"], ["src", "/assets/stop_img.svg", "alt", "stop", "id", "stopShare", 1, "grow"], [1, "dropdown", "icons", "menu"], ["type", "button", "id", "dropdownMenuButton", "data-toggle", "dropdown", "aria-haspopup", "true", "aria-expanded", "false", 1, "dropdown-toggle", "icons1"], ["src", "/assets/menu_icon.svg", "alt", "menu", 1, "grow"], [1, "mob_menu_text"], [1, "dropdown_menu"], ["aria-labelledby", "dropdownMenuButton", 1, "dropdown-menu"], [1, "user_icons"], ["onclick", "", "height", "20", 1, "full_screen", "full_screen_head"], ["src", "/assets/fullscreen.svg", "id", "full_screen_icon"], [1, "full_screen_text", "span1"], ["disabled", "", 1, "sharing", "screen_share", 3, "click"], ["src", "/assets/share_off.svg", "alt", "capture"], [1, "span1", "screen_Pointer"], ["id", "stopShare1", 1, "stop_share"], [1, ""], ["id", "exampleImage", 1, "videos_display"], [1, "main_remote"], [1, "remoteVideos"], [1, "video_off_name"], [1, "dragX", "local_audio"], ["playsinline", "", "autoplay", "", 1, "localVideo", 3, "muted"], [1, "localAudio"], [1, "localVideoTemp", "localVideoTemp1"], [1, "local_image"], [1, "localVideoName"], [1, "btn_minimize"], [1, "end_button", "text-center"], ["src", "/assets/end_icon.svg", "alt", "end", "data-toggle", "modal", "data-target", "#exampleModalCenter", 1, "grow"], [1, "mobile-fixed-div"], [1, "mobile-icons"], [1, "icons", "icons1", "mob_icons"], [1, "mob_icons"], [1, "video_end"], [1, "left_call_text"], [1, "text_left"], [1, "menu_div"], ["id", "exampleModalCenter", "tabindex", "-1", "role", "dialog", "aria-labelledby", "exampleModalCenterTitle", "aria-hidden", "true", 1, "modal", "fade"], ["role", "document", 1, "modal-dialog", "modal-dialog-centered"], [1, "modal-content"], [1, "modal-header"], ["type", "button", "data-dismiss", "modal", "aria-label", "Close", 1, "close"], ["src", "/assets/close.svg"], [1, "modal-body"], [1, "modal-footer"], ["type", "button", "data-dismiss", "modal", 1, "no_button"], ["type", "button", 1, "yes_button", "stop", 3, "click"], [1, "menu_div", "menu_div1"], ["id", "exampleModalCenter1", "tabindex", "-1", "role", "dialog", "aria-labelledby", "exampleModalCenterTitle", "aria-hidden", "true", 1, "modal", "fade"]], template: function MeetingComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](5, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](6, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](7, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](12, "img", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Hello,");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](16, "h6", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](17, "p", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "p", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_p_click_18_listener() { return ctx.save(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19, "save");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](20, "p", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](21, "!");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](22, "canvas", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](23, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](25, "div", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](26, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](27, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](28, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](29, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](30, "div", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](32, "span", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](33, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](34, "button", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_button_click_34_listener() { return ctx.mute(ctx); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](35, "img", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](36, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](37, "Audio");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](38, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](39, "button", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_button_click_39_listener() { return ctx.pause(ctx); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](40, "img", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](41, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](42, "Video");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](43, "div", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](44, "div", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](45, "img", 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](46, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](47, "End Call");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](48, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](49, "div", 35);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](50, "img", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](51, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](52, "Stop Sharing");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](53, "div", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](54, "button", 40);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](55, "img", 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](56, "p", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](57, "Menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](58, "div", 43);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](59, "div", 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](60, "div", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](61, "div", 46);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](62, "img", 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](63, "span", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](64, "Fullscreen");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](65, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](66, "button", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_button_click_66_listener() { return ctx.startCapture(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](67, "img", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](68, "span", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](69, "Screen Share ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](70, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](71, "button", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](72, "img", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](73, "span", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](74, "Stop Screenshare");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](75, "div", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](76, "div", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](77, "div", 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](78, "div", 57);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](79, "div", 58);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](80, "video", 59);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](81, "audio", 60);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](82, "div", 61);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](83, "div", 62);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](84, "h6", 63);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](85, "div", 64);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](86, "div", 65);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](87, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](88, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](89, "End Call");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](90, "div", 67);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](91, "div", 68);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](92, "div", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](93, "button", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_button_click_93_listener() { return ctx.mute(ctx); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](94, "img", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](95, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](96, "Audio");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](97, "div", 69);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](98, "button", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_button_click_98_listener() { return ctx.pause(ctx); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](99, "img", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](100, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](101, "Video");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](102, "div", 70);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](103, "img", 66);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](104, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](105, "End Call");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](106, "div", 71);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](107, "div", 72);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](108, "div", 73);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](109, "div", 74);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](110, "div", 75);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](111, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](112, "div", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](113, "div", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](114, "button", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](115, "img", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](116, "div", 81);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](117, "h6");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](118, "Are you sure you want to end the call ?");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](119, "div", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](120, "button", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](121, "No");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](122, "button", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_button_click_122_listener() { return ctx.hangup(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](123, "Yes");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](124, "div", 85);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](125, "div", 86);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](126, "div", 76);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](127, "div", 77);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](128, "div", 78);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](129, "button", 79);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](130, "img", 80);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](131, "div", 81);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](132, "h6");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](133, "Are you sure you want to end the call ?");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](134, "div", 82);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](135, "button", 83);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](136, "No");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](137, "button", 84);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function MeetingComponent_Template_button_click_137_listener() { return ctx.back_end(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](138, "Yes");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](80);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("muted", true);
    } }, styles: ["html {\n\toverflow: hidden;\n\theight: 100%;\n}\n\nbody {\n\tbackground-color: #000000 !important;\n}\n\n.grid-container {\n\tdisplay: grid;\n\tgrid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n}\n\na:hover{\n\ttext-decoration: none;\n}\n\n/* .localVideoTemp {\n\twidth: 180px;\n\theight: 180px;\n\tborder-radius: 100%;\n\tdisplay: none;\n\tmargin: 0 auto;\n\tobject-fit: cover;\n\t\n\tbackground-position: center;\n\tbackground-repeat: no-repeat;\n\tbackground-size: cover;\n} */\n\n/* .text-content {\n\tbackground: rgba(0, 0, 0, 0);\n\tposition: absolute;\n\tbottom: 5px;\n\tleft: 20px;\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: center;\n\tz-index: 9;\n} */\n\nh1 {\n\tfont-size: 20px;\n\tcolor: #ffffff;\n}\n\n.remoteVideos video {\n\tflex-grow: 1;\n\tflex-shrink: 1;\n\tmin-width: 0px;\n\tmin-height: 0px;\n}\n\n.remoteVideos {\n\twidth: 100%;\n\theight: 100%;\n\t/* position: absolute; */\n\ttop: auto;\n\tleft: 0;\n\t/* display: flex; */\n\tflex-direction: row;\n\tflex-wrap: nowrap;\n\tjustify-content: center;\n\talign-items: stretch;\n\talign-content: stretch;\n}\n\n.main_wrapper{\n\theight: 100%;\n}\n\n.body1 {\n\tbackground-color: black;\n\tmargin: 0;\n\theight: 100%;\n\twidth: 100%;\n\tposition: fixed;\n\ttop: 0;\n\tleft: 0;\n\tbottom: 0;\n\tright: 0;\n}\n\n#btn-mute {\n\tbackground-color: grey;\n\tbottom: 30px;\n\tleft: 590px;\n}\n\n#btn-mute:hover {\n\tbackground-color: rgb(221, 220, 220);\n}\n\n#btn-pause {\n\tbackground-color: grey;\n\tbottom: 30px;\n\tleft: 770px;\n}\n\n#btn-pause:hover {\n\tbackground-color: rgb(221, 220, 220);\n}\n\n#btn-hangup {\n\tbackground-color: red;\n\tbottom: 30px;\n\tleft: 680px;\n}\n\n#btn-hangup:hover {\n\tbackground-color: rgb(250, 82, 82);\n}\n\n#btn-add-member {\n\tbackground-color: ivory;\n\ttop: 30px;\n\tleft: 1000px;\n}\n\n#btn-mute:hover {\n\tbackground-color: rgb(221, 220, 220);\n}\n\n.add-header {\n\tpadding: 10px 15px;\n\tdisplay: flex;\n\tjustify-content: space-between;\n\talign-items: center;\n\tfont-size: 20px;\n\tfont-weight: bold;\n\t\n}\n\n.add-header .btn-close {\n\tcursor: pointer;\n\tborder: none;\n\toutline: none;\n\tbackground: none;\n\tfont-weight: bold;\n\tfont-size: large;\n}\n\n.add-body {\n\tpadding: -inherit 10px;\n\tdisplay: flex;\n\tjustify-content: right;\n\talign-items: center;\n\tfont-size: 15px;\n\t\n}\n\n.add-temp {\n\tpadding: 10px 15px;\n\tcolor: green;\n\tdisplay: flex;\n\tjustify-content: right;\n\talign-items: center;\n\tfont-size: 11px;\n\tfont-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;\n\tdisplay: none;\n}\n\n.grow {\n\tdisplay: inline-block;\n\ttransition-duration: 0.3s;\n\ttransition-property: transform;\n\t-webkit-tap-highlight-color: transparent;\n\ttransform: translateZ(0);\n\tbox-shadow: 0 0 1px transparent;\n}\n\n.grow:hover {\n\ttransform: scale(1.1);\n}\n\n.grow_v {\n\tdisplay: inline-block;\n\ttransition-duration: 0.3s;\n\ttransition-property: transform;\n\t-webkit-tap-highlight-color: transparent;\n\ttransform: translateZ(0);\n\tbox-shadow: 0 0 1px transparent;\n}\n\n.grow_v:hover {\n\ttransform: scale(1.1);\n}\n\nbody {\n\tfont-family: 'DM Sans', sans-serif !important;\n}\n\nbutton:focus {\n\toutline: none;\n}\n\n.action-icons {\n\tcursor: pointer;\n\theight: 55px;\n\tmargin: 0 10px;\n\tborder-radius: 50%;\n}\n\n.add-user {\n\theight: auto;\n\tborder-radius: 0px;\n}\n\n#inCall {\n\tposition: absolute;\n\twidth: 100%;\n\ttext-align: center;\n\tbottom: 8%;\n}\n\n.add-header {\n\tborder-bottom: 1px solid #E4E4E4;\n\tfont-weight: 500;\n}\n\n.sharing_sec1 {\n\tpadding: 20px 20px;\n\tdisplay: flex;\n\t/* margin: 0 auto; */\n\tjustify-content: space-between;\n\talign-items: center;\n\tbox-shadow: 0px 3px 6px #00000029;\n\topacity: 1;\n}\n\n.sharing_sec1 .stop_button {\n\tpadding: 10px 20px;\n\tbackground-color: #ffffff;\n\tborder: none;\n\tcolor: #000000;\n\tmargin-left: 10px;\n\tborder-radius: 4px;\n}\n\n.sharing_sec1 p:nth-child(1) {\n\tcolor: #000000;\n\tfont-size: 22px;\n}\n\n.stop_sharing_text {\n\tfont-size: 12px;\n\tmargin-top: 7px;\n}\n\n.stop_sharing_div {\n\tmargin-left: 20px;\n}\n\n#demo {\n\t/* color:green; */\n\tdisplay: none;\n\twidth: 100%;\n\ttop: 0;\n\tposition: absolute;\n\n}\n\n#demo img {\n\twidth: 44px;\n\theight: 44px;\n}\n\n.text-content {\n\tbackground: rgba(0, 0, 0, 0);\n\tposition: absolute;\n\tbottom: 0;\n\tleft: 35px;\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: center;\n}\n\nh1 {\n\tfont-size: 20px;\n\tcolor: #ffffff;\n}\n\n/* csss----- */\n\nh1,\nh2,\nh3,\nh4,\nh5,\nh6,\np,\n.row {\n\tmargin: 0px;\n\tmargin-bottom: 0px !important;\n}\n\n.remote {\n\tdisplay: none;\n}\n\n.remote_section h4 {\n\tfont-size: 32px;\n\tcolor: #000000;\n\tmargin-top: 20px;\n\tdisplay: none;\n}\n\n.add-user-icons {\n\tposition: absolute;\n\ttop: 50%;\n\ttransform: translateY(-50%);\n\tright: 0;\n\tdisplay: inline-grid;\n}\n\n.add-user-wrapper img {\n\tmargin-bottom: 10px;\n}\n\n.date_sec {\n\n\tdisplay: flex;\n\n\tcolor: #4A4A4A;\n}\n\n.menu_icon {\n\tposition: absolute;\n\tdisplay: flex;\n\tright: 40px;\n\ttop: 56px;\n}\n\n.date_sec .date {\n\tfont-size: 18px;\n}\n\n.date_sec #printDate {\n\tmargin: 0px 7px;\n}\n\n#user_icons {\n\tdisplay: none;\n}\n\n.user_name {\n\tdisplay: none;\n}\n\n.modal-footer {\n\tborder-top: 0px !important;\n}\n\n/* design new starts here */\n\n.full_video_page {\n\twidth: 100%;\n\theight: 100vh;\n\tposition: relative;\n}\n\n.full_video_page {\n\tdisplay: none;\n}\n\n.fixed_menu_div {\n\tbackground-color: #F7F7F7;\n\tposition: absolute;\n\twidth: 100%;\n\ttop: 0px;\n\tpadding: 5px 30px;\n\tdisplay: flex;\n\tjustify-content: space-between;\n\talign-items: center;\n\t/* height: 85px; */\n\tz-index: 1;\n\theight: 10vh;\n}\n\n.videos_display {\n\t/* height: calc(100vh - 100px); */\n\theight: 90vh;\n}\n\n.remoteVideos video {\n\twidth: 100%;\n\t/* object-fit: cover; */\n\tposition: relative;\n\theight: 100%;\n\n}\n\n#screen_off{\n\tbackground-color: #000;\n\twidth: 100%;\n\theight: 100%;\n\tdisplay: none;\n\tposition: absolute;\n\ttop: 10vh;\n\t/* z-index: -1; */\n   \n}\n\n.localVideo {\n\theight: 100%;\n\twidth: 100%;\n\tposition: absolute;\n\ttransform: scaleX(-1);\n}\n\n.localVideoTemp {\n\twidth: 180px;\n\theight: 150px;\n\tborder-radius: 5px;\t\n\tdisplay: none;\n\tmargin: 0 auto;\n\tobject-fit: cover;\n\tbackground-position: center;\n\tbackground-repeat: no-repeat;\n\tbackground-size: cover;\n\tposition: absolute;\n\ttop: 43%;\n}\n\n.dragX{\n\twidth: 100%;\n\theight: 100%;\n\tdisplay: flex;\n\tjustify-content: center;\n}\n\n#annote_iframe{\n\tposition: absolute;\n\twidth: 100%;\n\theight: 100%;\n}\n\n.dragX1{\n\tposition: absolute;\n\twidth: 180px;\n\theight: 150px;\n\tleft: 50px;\n\tbottom: 50px;\n\tcursor: pointer;\n\t/* justify-content: ; */\n}\n\n.dragX1 .wrapperdivclass{\n\twidth: 180px;\n}\n\n.remoteVideos.dragX1{\n\theight: auto!important;\n\tjustify-content: flex-start;\n\tz-index: 99;\n}\n\n.dragX1 .localVideo, .dragX1 .remote_video{\n\twidth: 180px;\n\theight: 150px;\n\tposition: initial;\n\tobject-fit: cover;\n\tborder-radius: 5px;\n\tborder: 3px solid #FFFFFF;\n}\n\n.dragX1 .localVideoTemp{\nposition: initial;\ntop: auto;\nbottom: 100px;\nheight: 150px;\n}\n\n.dragX1 .localVideoTemp div{\n\theight: 150px;\n\tborder-radius: 5px;\n\t}\n\n.dragX1 .localVideoTemp span{\n\t\theight: 150px;\n\t}\n\n#local_a:hover, #local_v:hover{\n\t\tcursor: pointer;\n\t}\n\n.stop_share{\n\tdisplay: none;\n}\n\n.fixed_menu_div1 {\n\t/* display: none; */\n\theight: 10vh;\n}\n\n.full_video_page:hover .fixed_menu_div1 {\n\t/* display: block; */\n\tanimation: fadeout 1200ms;\n\tanimation-delay: 3s;\n\t-moz-animation: fadeout 1200ms;\n\t/* Firefox */\n\t-moz-animation-delay: 3s;\n\t-webkit-animation: fadeout 1200ms;\n\t/* Safari and Chrome */\n\t-webkit-animation-delay: 2s;\n\t-o-animation: fadeout 3200ms;\n\t/* Opera */\n}\n\n.fixed_menu_div .hello_message {\n\tfont-size: 22px;\n\tfont-weight: normal;\n\tcolor: #4A4A4A;\n}\n\n.all_user_icons {\n\tdisplay: flex;\n\talign-items: center;\n}\n\n.all_user_icons img {\n\t/* width: 40px; */\n\tmargin-bottom: 2px;\n}\n\n.icons1 img {\n\twidth: 35px;\n}\n\n.all_user_icons .icons {\n\tmargin-left: 20px;\n\ttext-align: center;\n}\n\n.arrow_back {\n\tmargin-right: 20px;\n\tcursor: pointer;\n}\n\n.end_button {\n\tposition: absolute;\n\tbottom: 40px;\n\tright: 50px;\n}\n\n.all_user_icons img,\n.end_button {\n\tcursor: pointer;\n}\n\n.all_user_icons .icons p {\n\tfont-size: 10px;\n\tcolor: #696969;\n}\n\n.end_button p {\n\tfont-size: 10px;\n\tcolor: #FFFFFF;\n\tmargin-top: 5px;\n}\n\n.end_button_fixed img {\n\twidth: 35px;\n}\n\n.localVideoName {\nfont-size: 22px;\n\ttext-transform: capitalize;\n\tcolor: #4A4A4A;\n\tfont-weight: normal;\n}\n\n.exit{\n\tdisplay: none;\n}\n\n.full_screen{\n\tcolor: #fff;\n}\n\n.invite_close{\n\tdisplay: flex;\n\tmargin: 5px;\n\tmargin-left: auto;\n\tjustify-content: flex-end;\n\t/* margin-bottom: 10px; */\n\twidth: 12px;\n\tcursor: pointer;\n}\n\n.invite_close:hover{\n\tbackground-color: #f7f7f7;\n}\n\n.invite_sec {\n\tdisplay: none;\n\tpadding: 20px 30px 25px;\n\tbackground-color: #fff;\n\tposition: absolute;\n\ttop: 40%;\n\tright: 10%;\n\twidth: 350px;\n}\n\n.invite_sec h5,\n.all_contacts p {\n\tcolor: #000000;\n\tfont-size: 24px;\n}\n\n.add-body {\n\tborder: 1px solid #408BF9;\n\tbackground: #F7F7F7;\n\tpadding: 7px;\n\tposition: relative;\n\tcursor: pointer;\n\tmargin: 20px 0px 10px;\n\tborder-radius: 4px;\n}\n\n.add-body img {\n\tmargin: 5px 5px 0px;\n\tmargin-top: 0px;\n}\n\n.add-temp {\n\tpadding: 0;\n}\n\n.add-body p {\n\tfont-size: 14px;\n}\n\n.add-body #copy_link {\n\tcolor: #408BF9;\n\tdisplay: -webkit-box;\n\t-webkit-line-clamp: 1;\n\t-webkit-box-orient: vertical;\n\toverflow: hidden;\n\ttext-overflow: ellipsis;\n}\n\n.right-copy-btn {\n\t/* background: #408BF9; */\n\tbackground-image: linear-gradient(to right, #1184d3, #008cd1, #0094ce, #009bc9, #00a1c3, #00a7c2, #00adc1, #00b2be, #00bac0, #00c2c0, #00c9bf, #00d1bd);\n\tpadding: 7px 10px;\n\tcolor: white;\n\twidth: 100%;\n\tmargin-top: 15px;\n\ttext-align: center;\n\tcursor: pointer;\n\tborder-radius: 4px;\n}\n\n/* end .menu_divcall modal */\n\n.modal-footer {\n\tborder-top: 0px !important;\n}\n\n.menu_div .modal-header .close {\n\tpadding: 0px;\n}\n\n.menu_div .modal-dialog {\n\tmax-width: 600px;\n}\n\nbutton:focus {\n\toutline: 0px !important;\n}\n\n.menu_div .modal-header,\n.menu_div .modal-footer {\n\tpadding: 0px;\n}\n\n/* menu div css */\n\n.menu_icon img:hover {\n\tcursor: pointer;\n}\n\n.menu_div .modal-header {\n\tborder-bottom: none;\n\tdisplay: block;\n}\n\n.menu_div .modal-content {\n\tbackground-color: #191919;\n\tborder-radius: 0px;\n\twidth: 680px;\n\tpadding: 40px;\n\topacity: 0.8;\n}\n\n.menu_div .close,\n.menu_div .close:hover {\n\tcolor: #fff;\n}\n\n.menu_div .modal-body {\n\tpadding: 25px 0px 45px 0px;\n\tcolor: #fff;\n}\n\n.menu_div .modal-body p {\n\tfont-size: 16px;\n\tmargin-top: 20px;\n}\n\n.menu_div .modal-body h6 {\n\tfont-size: 24px;\n}\n\n.menu_div .icon_hover {\n\tpadding: 30px 20px;\n}\n\n.menu_div .no_button,\n.menu_div .yes_button {\n\tbackground-color: #727272;\n\tborder: none;\n\tborder-radius: 7px;\n\tcolor: #FFFFFF;\n\tfont-size: 18px;\n\tpadding: 10px 40px;\n}\n\n.menu_div .yes_button {\n\tbackground-color: #E81515;\n\n}\n\n.menu_div .icon_hover:hover {\n\tcursor: pointer;\n\tbackground-color: #272626;\n\ttransition: ease-in;\n}\n\n.menu .dropdown-toggle::after {\n\tdisplay: none !important;\n}\n\n.dropdown button {\n\tpadding: 0px;\n\tbackground: none;\n\tborder: none;\n}\n\n.menu .dropdown-menu {\n\tleft: auto !important;\n\tright: 0 !important;\n\ttransform: translate3d(5px, 80px, 0px) !important;\n\tmargin: 0px !important;\n\tborder-radius: 0px !important;\n\tbackground: rgba(25, 25, 25, 0.7) !important;\n\t/* opacity: 70%!important; */\n\twidth: 245px;\n\tpadding: 40px 20px 40px 40px !important;\n\tpadding-bottom: 0px!important;\n\ttop: -21px!important;\n}\n\n.overlay1 {\n\tdisplay: none;\n\tposition: absolute;\n\ttop: 0;\n\tleft: 0;\n\twidth: 100%;\n\theight: 100%;\n\tz-index: 10;\n\tbackground-color: rgba(0, 0, 0, 0.8);\n\t/*dim the background*/\n}\n\n.menu .dropdown-menu::before {\n\tcontent: '';\n\tposition: absolute;\n\ttop: -6px;\n\tright: 18px;\n\twidth: 0;\n\theight: 0;\n\t/* box-shadow: 2px -2px 6px rgba($black, .05); */\n\tborder-top: 6px solid #000000;\n\tborder-right: 6px solid #000000;\n\tborder-bottom: 6px solid transparent;\n\tborder-left: 6px solid transparent;\n\ttransform: rotate(-45deg);\n\tmix-blend-mode: multiple;\n}\n\nbutton:hover{\n\tcursor: pointer;\n}\n\n.dropdown_menu p {\n\tcolor: #FFFFFF !important;\n\tfont-size: 14px !important;\n\tmargin-top: 5px;\n}\n\n.dropdown_menu .row2 {\n\tmargin-top: 25px;\n}\n\n.dropdown-menu .row img {\n\twidth: 72px;\n\theight: 72px;\n\n}\n\n.end_button_fixed,\n.stop_button {\n\tdisplay: none;\n}\n\n.connect {\n\tposition: absolute;\n\ttop: 120px;\n\tfont-size: 22px;\n\tcolor: #fff;\n\tleft: 50px;\n}\n\n.time_sec {\n\tdisplay: none;\n}\n\n.time {\n    display: flex;\n    width: 100%;\n    /* background-color: #fff; */\n    font-size: 18px;\n    text-align: center;\n    margin-left: 10px;\n    color: #408BF9;\n    width: 60px;\n}\n\n#canvas{\n\twidth: 200px;\n    /* height: 50px; */\n    position: absolute;\n    top: 70px;\n    height: 100px;\n    left: 249px;\n}\n\n.user_icons div {\n\tmargin-bottom: 44px;\n}\n\n.user_icons img{\n\theight: 26px;\n\twidth: 26px;\n}\n\n.user_icons div span {\n\tfont-size: 14px;\n\tcolor: #FFFFFF;\n\tmargin-left: 25px;\n}\n\n.span1:hover {\n\tcursor: pointer;\n}\n\n.form_modal1 {\n\tbackground-color: #191919;\n\tpadding: 30px 40px;\n\twidth: 600px;\n\tmargin: 0 auto;\n\tposition: absolute;\n\ttop: 50%;\n\tleft: 50%;\n\ttransform: translate(-50%, -50%);\n}\n\n.join_form h4 {\n\tcolor: #ffffff;\n\tfont-size: 24px;\n}\n\n.join_form .form-control {\n\twidth: 250px;\n\tborder-radius: 0px;\n\tborder: 1px solid #080808;\n\tmargin: 30px auto 10px;\n\ttext-align: center;\n}\n\n.join_form .form-control:focus{\n\tbox-shadow: none;\n}\n\n.join_form p {\n\tpadding: 0px 50px;\n\tmargin: 25px 0px 0px;\n\tfont-size: 16px;\n\ttext-align: center;\n}\n\ncanvas {\n    /* width: 80px;\n    height: 60px; */\n\tposition: absolute;\n\ttop: 150px;\n\tleft: 0;\n}\n\n.join_form .join_btn,\n.join_form .close_btn {\n\t/* background-color: #408BF9; */\n\tbackground-image: linear-gradient(to right, #022213, #1b3d1b, #365823, #52732a, #6e8e30, #8aa936, #a6c43c, #c1df42, #d6e84c, #e0f25e, #eaff71, #adf341);\n\tcolor: #fff;\n\tborder: none;\n\tborder-radius: 7px;\n\tpadding: 10px 35px;\n\tfont-size: 18px;\n}\n\n.join_form .close_btn {\n\tbackground-image: none;\n\tbackground-color: #727272;\n\tmargin-right: 7px;\n}\n\n.join_form .join_images {\n\tmargin-right: 10px;\n\t\n}\n\n.form_icons{\n\tmargin-top: 20px;\n}\n\n.form_class .form_icons img {\n\twidth: 40px;\n\tmargin-bottom: 10px;\n}\n\n.tooltip1 {\n\tposition: relative;\n  }\n\n.tooltip1:hover:after{\n\tdisplay: flex;\n\tjustify-content: center;\n\tbackground: #444;\n\tborder-radius: 4px;\n\tcolor: #fff;\n\tcontent: attr(title);\n\t/* margin: -82px auto 0; */\n\tfont-size: 11px;\n\tpadding: 5px;\n\twidth: 60px;\n\tposition: fixed;\n  }\n\n.tooltip1:hover:before{\n\tborder: solid;\n\tborder-color: #444 transparent;\n\tborder-width: 0px 6px 10px 6px;\n\tcontent: \"\";\n\tleft: 30%;\n\tbottom: 0px;\n\tposition: absolute;\n  }\n\n.button:focus {\n\toutline: 0px;\n}\n\n#usercheck{\n\tdisplay: none;\n}\n\n@media (min-width:1600px) {\n\t.fixed_menu_div {\n\t\tpadding: 14px 30px;\n\t}\n}\n\n#v_img, #a_img{\n\tborder: none;\n\tbackground-color: transparent;\n\tpadding: 0px;\n}\n\n.form_logo{\n\twidth: 120px;\n}\n\n.left_call_text img{\n\twidth: 200px;\n\tdisplay: flex;\n\tmargin: 0 auto;\n}\n\n.video_end, #call_endd, #thanks{\nposition: absolute;\ntop: 50%;\nleft: 50%;\ntransform: translate(-50%,-50%);\ncolor: #fff;\n\tfont-size: 22px;\n}\n\n.text_left{\n\tcolor: #fff;\n\tfont-size: 22px;\n\ttext-align: center;\n\tmargin-top: 30px;\n}\n\n#call_endd, #thanks{\n\tbackground: #000000;\n}\n\nbutton:disabled, .sharing img, .screen_Pointer, .sharing  {\n\topacity: 0.65; \n\tcursor: not-allowed;\n  }\n\n#v_img:disabled, .sharing{\n\tcursor: not-allowed;\n  }\n\n.screen_Pointer:hover{\n\t  cursor: not-allowed;\n  }\n\n/* .sharing img, .screen_Pointer */\n\n.full_exit{\n\t  height: 30px;\n  }\n\n.box {\n\tposition: absolute;\n\ttop: 50%;\n\ttransform: translateY(-48%);\n\tfont-size: 22px;\n\t/* color: rgb(0, 0, 0); */\n\tdisplay: flex;\n\tleft: 132px;\n\tz-index: 1;\n\talign-items: center;\n\t/* display: -webkit-box;\n    -webkit-line-clamp: 1;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n    text-overflow: ellipsis; */\n  }\n\n.editable {\n\tborder: 1px solid #e5e5e5;\n\tpadding: 5px;\n  }\n\n.text {\n\toutline: none;\n\theight: 24px;\n  }\n\n.edit, .save {\n\twidth: 30px;\n\tdisplay: block;\n\tpadding:4px 3px;\n\ttext-align: center;\n\tcursor: pointer;\n\tfont-size: 10px;\n\tmargin-left: 10px;\n\ttext-transform: capitalize;\n  }\n\n.edit { \n\tcolor: #f0f0f0;\n\tdisplay: none;\n\ttransition: opacity .2s ease-in-out;\n  }\n\n.transparent_div{\n\t  display: none;\n  }\n\n.save {\n\tdisplay: none;\n\tbackground: #557a11;\n\tcolor: #f0f0f0;\n  }\n\n.box:hover .edit {\n\topacity: 1;\n  }\n\n.mobile_icons_div{\n\t  display: none;\n  }\n\n/* responsive */\n\n@media(max-width:575px){\n\t  .date_sec, .mob_menu_text{\n\t\t  display: none;\n\t  }\n\t  .invite_sec {\n\t\twidth: 300px;\n\t\tpadding: 10px 20px 15px;\n\t}\n\t.video_end, #call_endd, #thanks{\n\t\tfont-size: 20px;\n\t}\n\t#confirm-buttons button {\n\t\tpadding: 6px 30px!important;\n\t\tfont-size: 16px!important;\n\t\t\n\t}\n\t#confirm-box{\n\t\twidth: 300px!important;\n\t}\n\t#confirm-header{\n\t\tfont-size: 18px!important;\n\t}\n\t.mob_icon{\n     display: none;\n\t}\n\t.mobile_icons_div{\n\t\tdisplay: block;\n\t\tbackground-color: #fff;\n\t\tposition: absolute;\n\t\tbottom: 0;\n\t\theight: 80px;\n\t\twidth: 100%;\n\t}\n  }\n\n/* ---------------Animation---------------- */\n\n.slit-in-vertical {\n\tanimation: slit-in-vertical 0.45s ease-out both;\n}\n\n@keyframes slit-in-vertical {\n  0% {\n    transform: translateZ(-800px) rotateY(90deg);\n    opacity: 0;\n  }\n  54% {\n    transform: translateZ(-160px) rotateY(87deg);\n    opacity: 1;\n  }\n  100% {\n    transform: translateZ(0) rotateY(0);\n  }\n}\n\n/*---------------#region Alert--------------- */\n\n#dialogoverlay{\n  display: none;\n  opacity: .8;\n  position: fixed;\n  top: 0px;\n  left: 0px;\n  background: #000;\n  width: 100%;\n  z-index: 10;\n}\n\n#dialogbox{\n  display: none;\n  position: absolute;\n  background:#191919;\n  border-radius:0px; \n  /* box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.575); */\n  transition: 0.3s;\n  width: 40%;\n  z-index: 10;\n  top:0;\n  left: 0;\n  right: 0;\n  margin: auto;\n  \n}\n\n.container {\n  padding: 2px 16px;\n}\n\n.pure-material-button-contained {\n  position: relative;\n  display: inline-block;\n  box-sizing: border-box;\n  border: none;\n  border-radius: 4px;\n  padding: 0 16px;\n  min-width: 64px;\n  height: 36px;\n  vertical-align: middle;\n  text-align: center;\n  text-overflow: ellipsis;\n  color: #fff;\n  background-color: #727272;\n   font-size: 18px;\n  line-height: 36px;\n  overflow: hidden;\n  outline: none;\n  cursor: pointer;\n  transition: box-shadow 0.2s;\n}\n\n.pure-material-button-contained:hover{\n\ttext-decoration: none;\n\tcolor: #fff;\n}\n\n.pure-material-button-contained::-moz-focus-inner {\n  border: none;\n}\n\n/* ---------------Overlay--------------- */\n\n.pure-material-button-contained::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  background-color: rgb(var(--pure-material-onprimary-rgb, 255, 255, 255));\n  opacity: 0;\n  transition: opacity 0.2s;\n}\n\n/* Ripple */\n\n.pure-material-button-contained::after {\n  content: \"\";\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  border-radius: 50%;\n  padding: 50%;\n  width: 32px; /* Safari */\n  height: 32px; /* Safari */\n  background-color: rgb(var(--pure-material-onprimary-rgb, 255, 255, 255));\n  opacity: 0;\n  transform: translate(-50%, -50%) scale(1);\n  transition: opacity 1s, transform 0.5s;\n}\n\n/* Hover, Focus */\n\n.pure-material-button-contained:hover::before {\n  opacity: 0.08;\n}\n\n.pure-material-button-contained:focus::before {\n  opacity: 0.24;\n}\n\n.pure-material-button-contained:hover:focus::before {\n  opacity: 0.3;\n}\n\n/* Active */\n\n.pure-material-button-contained:active {\n  box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n\n.pure-material-button-contained:active::after {\n  opacity: 0.32;\n  transform: translate(-50%, -50%) scale(0);\n  transition: transform 0s;\n}\n\n/* Disabled */\n\n.pure-material-button-contained:disabled {\n  color: rgba(var(--pure-material-onsurface-rgb, 0, 0, 0), 0.38);\n  background-color: rgba(var(--pure-material-onsurface-rgb, 0, 0, 0), 0.12);\n  box-shadow: none;\n  cursor: initial;\n}\n\n.pure-material-button-contained:disabled::before {\n  opacity: 0;\n}\n\n.pure-material-button-contained:disabled::after {\n  opacity: 0;\n}\n\n#dialogbox > div{ \n  background:#FFF; \n  margin:8px; \n}\n\n#dialogbox > div > #dialogboxhead{ \n  background:#191919; \n  font-size:19px; \n  padding:10px; \n  color:rgb(255, 255, 255); \n\n}\n\n.close_btn:hover{\n\tcursor: pointer;\n}\n\n#dialogbox > div > #dialogboxbody{ \n  background:#191919; \n  padding:20px; \n  color:#FFF; \n  font-size: 24px;\n  font-weight: 500;\n  line-height: 28px;\n}\n\n#dialogbox > div > #dialogboxfoot{ \n  background:#191919; \n  padding:10px; \n  text-align:right; \n}\n\n/*#endregion Alert*/\n\n/*= Confirm Box */\n\n#confirm-wrapper {\n\twidth: 100%;\n\tposition: fixed;\n\ttop: 0;\n\tleft: 0;\n\tz-index: 1000000;\n\tbackground: #000;\n\tdisplay: none;\n\ttransition: opacity 1s ease-in;\n}\n\n#confirm-box {\n\twidth: 500px;\n\tbackground: #191919;\n\tmin-height: 150px;\n\tposition: absolute;\n\ttop: 40%;\n\tleft: 50%;\n\ttransform: translate(-50%);\n}\n\n#confirm-buttons {\n\t\n\twidth: 100%;\n\ttext-align: center;\n\tbottom: 0;\n\tleft: 0;\n\tpadding-bottom: 1em;\n\tdisplay: flex;\n\tjustify-content: flex-end;\n\tpadding: 20px;\n}\n\n#confirm-buttons button {\ncolor: #fff;\n\tbackground: #727272;\n\tborder: none;\n    border-radius: 7px;\n    padding: 8px 30px;\n    font-size: 18px;\n\tcursor: pointer;\n\t\n}\n\n#confirm-buttons #confirm-ok{\n\tmargin-right: 7px;\n\tbackground-image: linear-gradient(to right, #1184d3, #008cd1, #0094ce, #009bc9, #00a1c3, #00a7c2, #00adc1, #00b2be, #00bac0, #00c2c0, #00c9bf, #00d1bd);\n\t\n}\n\n#confirm-header {\n\t/* text-align: center; */\n\tfont-size: 24px;\n\tfont-weight: 500;\n\tcolor: #fff;\n\tmargin: 20px 20px 30px;\n\tline-height: 32px;\n}\n\n.btn_minimize {\n\tposition: absolute;\n\tbottom: 50px;\n\tleft: 50px;\n\tcursor: pointer;\n}\n\n.btn_minimize{\n\tdisplay: none;\n}\n\n@media (max-width:1024px) {\n.time, .date_sec .date{\n\tfont-size: 15px;\n}\n.date_sec .date {\n\tfont-size: 15px;\n}\n.fixed_menu_div .hello_message{\n\t\tfont-size: 18px;\n}\n.localVideoName, .hello_message, .text_name{\n\tfont-size: 18px;\n\t\n}\n.localVideoName{\n\theight: 23px;\n\t\n}\n.time{\n\twidth: 45px;\n}\n.box{\n\tleft: 110px;\n}\n.date_sec #printDate {\n    margin: 0px 5px;\n}\n.arrow_back {\n    margin-right: 15px;\n}\n.fixed_menu_div {\n    padding: 5px 25px;}\n\t.text_name{\n\t\tfont-size: 18px!important;\n\t\theight: auto!important;\n\t}\n\t.host_text{\n\t\tfont-size: 15px!important;\n\t}\n\t.aud_icon{\n\t\twidth: 15px!important;\n\t}\n}\n\n@media (max-width:800px) {\n\t.localVideoName{\n\t\theight: 23px;\n\t\twhite-space: nowrap;\n\t\toverflow:hidden !important;\n\t\ttext-overflow: ellipsis;\n\t\twidth: 80px;\n\t}\n\t/* .localVideoName:hover{\n\t\twidth: auto;\n\t} */\n}\n\n.mobile-fixed-div{\n\tdisplay: none;\n}\n\n@media(max-width:575px){\n\t.mobile-fixed-div{\n\t\tdisplay: block;\n\t}\n\t.web_icons, .time, #local_v, #local_a, #pin_img{\n\t\tdisplay: none;\n\t}\n\t.text_name{\n\t\toverflow:hidden !important;\n\t\ttext-overflow: ellipsis;\n\t\t/* width: 50px; */\n\t}\n\t.mobile-icons{\n\t\t/* background-color: #fff; */\n\t\theight: 75px;\n\t\twidth: 100%;\n\t\tposition: fixed;\n\t\tbottom: 0px;\n\t\tdisplay: flex;\n\t\tjustify-content: center;\n\t\talign-items: center;\n\t\t/* padding: 80px 0px 20px; */\n\t}\n\t.menu .dropdown-menu{\n\t\tpadding:25px 20px 0px 25px!important;\n\t\twidth: 200px;\n\t}\n\t.user_icons img {\n\t\theight: 22px;\n\t\twidth: 26px;\n\t}\n\t.user_icons div {\n\t\tmargin-bottom: 25px;\n\t}\n\t.mobile-icons .mob_icons{\n\t\tmargin: 0px 10px;\n\t}\n\t.mobile-icons .mob_icons img, #dropdownMenuButton img{\n\t\twidth: 40px;\n\t}\n\t.mobile-icons .mob_icons p{\n\t\tfont-size: 10px;\n\t\ttext-align: center;\n\t\tmargin-top: 5px;\n\t}\n\t.end_button, .screen_share, .stop_share, .end_button_fixed {\n\t\tdisplay: none!important;\n\t}\n\t.localVideo, .remote_video{\n\t\tobject-fit: cover;\n\t\ttop: 50%;\n\t\ttransform: translateY(-50%);\n\t}\n\t.remote_video{\n\t\t/* transform: translateY(-56%); */\n\t}\n\t.videos_display {\n\t\t/* height: calc(100vh - 100px); */\n\t\theight: 88vh;\n\t}\n\t.dragX .localVideoTemp{\n\t\twidth: 120px;\n\t\theight: 120px;\n\t\ttop: 50%;\n    transform: translateY(-50%);\n\t}\n\t.fixed_menu_div{\n\t\tbackground-color: transparent;\n\t\theight: 10vh;\n\t}\n\t.fixed_menu_div .hello_message, .all_user_icons .icons p, .localVideoName, .mobile-icons .mob_icons p, .mark_icon{\n\t\tcolor: #fff;\n\t}\n\t.btn_minimize {\n\t\tbottom: 20%;\n\t\tleft: 50%;\n\t\ttransform: translateX(-50%);\n\t}\n\t.remote_thumbnail{\n\t\ttop: 41%!important;\n\t}\n\t.dragX .localVideoTemp div, #thumbnail_text, .remote_thumbnailtext, .dragX1, .remote_thumbnail, .dragX1 .localVideo, .dragX1 .remote_video{\n\t\twidth: 120px!important;\n\t\theight: 120px!important;\n\t}\n\t#medium_icon #thumbnail_text{\n\t\twidth: 60px!important;\n\t\theight: 60px!important;\n\t}\n\t#remote_text{\n\t\ttop: 100px!important;\n\t}\n\t#body_text{\n\t\t/* top: 50%!important;\n\t\tleft: 0!important;\n\t\ttransform: translateY(-50%)!important;\n\t\tpadding: 0px 20px; */\n\t\tfont-size: 20px;\n\t}\n\t.dragX1, .btn_minimize{\n\t\tz-index: 99;\n\t}\n.menu_div .modal-body h6 {\n    font-size: 20px;\n}\n\t.menu_div .modal-content{\n\t\tpadding: 30px;\n\t}\n\t.menu_div .no_button, .menu_div .yes_button {\n\t\tfont-size: 16px;\n\t\tpadding: 7px 35px;\n\t}\n.form_modal1{\n/* width: auto; */\npadding: 20px 20px;\nbackground-color: transparent;\n}\n.logo-div{\n\tdisplay: block!important;\n\tjustify-content: center!important;\n}\n.mob_form_logo{\n\tdisplay: flex;\n\tmargin: 0 auto;\n\tmargin-top: 30px;\n}\n.mob_form_btns, .mob_form_logo{\n\tjustify-content: center!important;\n}\n.join_form h4{\n\tfont-size: 20px;\n}\n.join_form .join_btn, .join_form .close_btn {\n    padding: 8px 30px;\n    font-size: 16px;\n}\n}\n\n@media(min-width:400px) and (max-width:575px){\n\t#remote_text{\n\t\ttop: 120px!important;\n\t}\n\t.mobile-icons{\n\t\t/* padding: 80px 0px 40px; */\n\t}\n}\n\n#annote_button{\n\tbackground-color: #4A58BE;\n\twidth: 80px;\n\theight: 40px;\n\tposition: absolute;\n\ttop: 100px;\n\tright: 50px;\n\tborder: 0px;\n\tpadding: 5px 10px;\n\tcolor: #fff;\n}\n\n/* .accept_form{\n\tdisplay: none;\n} */\n\n.form_modal_w{\n\tposition: absolute;\n\ttop: 50%;\n\tleft: 50%;\n\ttransform: translate(-50%,-50%);\n\tbackground-color: #191919;\n\twidth: 600px;\n\tpadding:30px 40px;\n\tz-index: 99999;\n  }\n\n.close_b, .join{\n\t    background-image: linear-gradient(\n90deg\n,#1184d3,#008cd1,#0094ce,#009bc9,#00a1c3,#00a7c2,#00adc1,#00b2be,#00bac0,#00c2c0,#00c9bf,#00d1bd);\n    color: #fff;\n    border: none;\n    border-radius: 7px;\n    padding: 10px 35px;\n    font-size: 18px;\n  }\n\n.close_b:hover, .join:hover{\n\tcursor: pointer;\n  }\n\n.close_b{\n\tbackground-image: none;\n    background-color: #727272;\n    margin-right: 15px;\n  }\n\n.form_modal_w h4{\n\tpadding: 25px 0px 30px 0px;\n\t  color: #fff;\n\t  font-size: 22px;\n  }\n\n.close_icon{\n\tdisplay: flex;\n\tjustify-content: end;\n\tmargin-left: auto;\n  }\n\n.bg{\n\tposition: fixed;\n\t  background-color: #000;\n\t  opacity: 0.5;\n\t  width: 100%;\n\t  height: 100%;\n\t  top: 0;\n\t  left: 0;\n\t  z-index: 10002;\n  }\n\n.close_icon:hover{\n  cursor: pointer;\n  }\n\n.a_b{\n\t  display: none;\n  }\n\n#whiteboard_decline{\n\t  padding: 40px;\n\t  background-color: #191919;\n\t  position: absolute;\n\t  top: 50%;\n\t  left: 50%;\n\t  transform: translate(-50%,-50%);\n\t  z-index: 9999;\n\t  width: 500px;\n  }\n\n#request_w{\n\tposition: absolute;\n\tbackground-color: #191919;\n\ttop: 50%;\n\tleft: 50%;\n\ttransform: translate(-50%,-50%);\n\tpadding: 40px;\n\tz-index: 9999;\n\twidth: 500px;\n\tpadding-top: 80px;\n  }\n\n.decline_text h4{\n\t  margin-top: 20px;\n\t  color: #fff;\n\t  font-size:20px;\n\t  /* text-transform:capitalize; */\n  }\n\n.a_b img{\n\t  width: auto;\n  }\n\n@media (max-width:1200px){\n\t.icons1 img {\n\t\twidth: 25px;\n\t}\n\t.fixed_menu_div {\n\t\tpadding: 25px 25px;\n\t}\n\t.end_button img{\n    width: 30px;\n\t}\n }\n\n/* popups */\n\n.name_main_div{\n\t display: flex;\n\t justify-content: center;\n\t align-items: center;\n\t color: #fff;\n\t margin: 0 auto;\n }\n\n.m_div{\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: space-between;\n\tposition: relative;\n\tmargin-bottom: 40px;\n\tpadding: 0px 40px;\n }\n\n.div_n{\n\tposition: absolute;\n    top: -15px;\n    margin-left: -10px;\n }\n\n#names_div_text{\n\t text-transform: capitalize;\n\t margin-left: 20px;\n\t font-size: 18px;\n }\n\n.decline_icon{\n\t display: flex;\n\t justify-content: center;\n\t margin: 30px auto 30px;\n\t \n }\n\n#medium_icon_r{\n\t height: 35px;\n\t width: 35px;\n\t border-radius: 50%;\n\t text-align: center;\n }\n\n#thumbnail_text_r{\n\t height: 35px;\n\t width: 35px;\n\t text-align: center;\n\t font-size: 16px;\n\t color: #fff;\n\t text-transform: uppercase;\n\t display: grid;\n\t align-items: center;\n }\n\n#medium_icon_n{\n\theight: 60px;\n\twidth: 60px;\n\tborder-radius: 50%;\n\ttext-align: center;\n }\n\n#thumbnail_text_n{\n\theight: 60px;\n\twidth: 60px;\n\ttext-align: center;\n\tfont-size: 20px;\n\tcolor: #fff;\n\ttext-transform: uppercase;\n\tdisplay: grid;\n\talign-items: center;\n }\n\n.join_div{\n\t margin-top: 20px;\n }\n\n.r_path{\n\tposition: absolute;\n    top: -40px;\n    left: 35px;\n }\n\n.r_div{\n\t position: relative;\n }\n\n@media(max-width:575px){\n\t#request_w, #whiteboard_decline, .form_modal_w{\n\t\twidth: 300px;\n\t}\n\t.decline_text h4, .form_modal_w h4{\n\t\tfont-size: 18px;\n\t}\n\t.form_modal_w h4{\n\t\tline-height: 28px;\n\t}\n\t.m_div{\n\t\tpadding: 0px;\n\t}\n\t.r_path{\n\t\tleft: 5px;\n\t\twidth: 150px;\n\t }\n\t .close_b, .join {\n\t\tfont-size: 16px;\n\t\tpadding: 7px 30px;\n\t}\n\t#medium_icon_n, #thumbnail_text_n{\n\t\theight: 35px;\n\twidth: 35px;\n\tfont-size: 18px;\n\t}\n\t#whiteboard_decline {\n\t\tpadding: 20px;}\n\t\t.decline_icon {\n\t\t\tmargin: 20px auto 20px;\n\t\t}\n\t\t.close_icon{\n\t\t\twidth: 15px;\n\t\t}\n }\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1lZXRpbmcuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtDQUNDLGdCQUFnQjtDQUNoQixZQUFZO0FBQ2I7O0FBRUE7Q0FDQyxvQ0FBb0M7QUFDckM7O0FBRUE7Q0FDQyxhQUFhO0NBQ2IsMkRBQTJEO0FBQzVEOztBQUVBO0NBQ0MscUJBQXFCO0FBQ3RCOztBQUVBOzs7Ozs7Ozs7OztHQVdHOztBQUVIOzs7Ozs7Ozs7R0FTRzs7QUFFSDtDQUNDLGVBQWU7Q0FDZixjQUFjO0FBQ2Y7O0FBSUE7Q0FDQyxZQUFZO0NBQ1osY0FBYztDQUNkLGNBQWM7Q0FDZCxlQUFlO0FBQ2hCOztBQUdBO0NBQ0MsV0FBVztDQUNYLFlBQVk7Q0FDWix3QkFBd0I7Q0FDeEIsU0FBUztDQUNULE9BQU87Q0FDUCxtQkFBbUI7Q0FDbkIsbUJBQW1CO0NBQ25CLGlCQUFpQjtDQUNqQix1QkFBdUI7Q0FDdkIsb0JBQW9CO0NBQ3BCLHNCQUFzQjtBQUN2Qjs7QUFDQTtDQUNDLFlBQVk7QUFDYjs7QUFDQTtDQUNDLHVCQUF1QjtDQUN2QixTQUFTO0NBQ1QsWUFBWTtDQUNaLFdBQVc7Q0FDWCxlQUFlO0NBQ2YsTUFBTTtDQUNOLE9BQU87Q0FDUCxTQUFTO0NBQ1QsUUFBUTtBQUNUOztBQUdBO0NBQ0Msc0JBQXNCO0NBQ3RCLFlBQVk7Q0FDWixXQUFXO0FBQ1o7O0FBRUE7Q0FDQyxvQ0FBb0M7QUFDckM7O0FBRUE7Q0FDQyxzQkFBc0I7Q0FDdEIsWUFBWTtDQUNaLFdBQVc7QUFDWjs7QUFFQTtDQUNDLG9DQUFvQztBQUNyQzs7QUFFQTtDQUNDLHFCQUFxQjtDQUNyQixZQUFZO0NBQ1osV0FBVztBQUNaOztBQUVBO0NBQ0Msa0NBQWtDO0FBQ25DOztBQUVBO0NBQ0MsdUJBQXVCO0NBQ3ZCLFNBQVM7Q0FDVCxZQUFZO0FBQ2I7O0FBRUE7Q0FDQyxvQ0FBb0M7QUFDckM7O0FBRUE7Q0FDQyxrQkFBa0I7Q0FDbEIsYUFBYTtDQUNiLDhCQUE4QjtDQUM5QixtQkFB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O0VBQ1osV0FBVztFQUNYLGtCQUFrQjtFQUNsQixrQkFBa0I7Q0FDbkI7O0FBQ0E7RUFDQyxZQUFZO0VBQ1osV0FBVztFQUNYLGtCQUFrQjtFQUNsQixlQUFlO0VBQ2YsV0FBVztFQUNYLHlCQUF5QjtFQUN6QixhQUFhO0VBQ2IsbUJBQW1CO0NBQ3BCOztBQUNBO0NBQ0EsWUFBWTtDQUNaLFdBQVc7Q0FDWCxrQkFBa0I7Q0FDbEIsa0JBQWtCO0NBQ2xCOztBQUNBO0NBQ0EsWUFBWTtDQUNaLFdBQVc7Q0FDWCxrQkFBa0I7Q0FDbEIsZUFBZTtDQUNmLFdBQVc7Q0FDWCx5QkFBeUI7Q0FDekIsYUFBYTtDQUNiLG1CQUFtQjtDQUNuQjs7QUFDQTtFQUNDLGdCQUFnQjtDQUNqQjs7QUFDQTtDQUNBLGtCQUFrQjtJQUNmLFVBQVU7SUFDVixVQUFVO0NBQ2I7O0FBQ0E7RUFDQyxrQkFBa0I7Q0FDbkI7O0FBQ0E7Q0FDQTtFQUNDLFlBQVk7Q0FDYjtDQUNBO0VBQ0MsZUFBZTtDQUNoQjtDQUNBO0VBQ0MsaUJBQWlCO0NBQ2xCO0NBQ0E7RUFDQyxZQUFZO0NBQ2I7Q0FDQTtFQUNDLFNBQVM7RUFDVCxZQUFZO0VBQ1o7RUFDQTtFQUNBLGVBQWU7RUFDZixpQkFBaUI7Q0FDbEI7Q0FDQTtFQUNDLFlBQVk7Q0FDYixXQUFXO0NBQ1gsZUFBZTtDQUNmO0NBQ0E7RUFDQyxhQUFhLENBQUM7RUFDZDtHQUNDLHNCQUFzQjtFQUN2QjtFQUNBO0dBQ0MsV0FBVztFQUNaO0NBQ0QiLCJmaWxlIjoibWVldGluZy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaHRtbCB7XG5cdG92ZXJmbG93OiBoaWRkZW47XG5cdGhlaWdodDogMTAwJTtcbn1cblxuYm9keSB7XG5cdGJhY2tncm91bmQtY29sb3I6ICMwMDAwMDAgIWltcG9ydGFudDtcbn1cblxuLmdyaWQtY29udGFpbmVyIHtcblx0ZGlzcGxheTogZ3JpZDtcblx0Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maXQsIG1pbm1heCgzMDBweCwgMWZyKSk7XG59XG5cbmE6aG92ZXJ7XG5cdHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbn1cblxuLyogLmxvY2FsVmlkZW9UZW1wIHtcblx0d2lkdGg6IDE4MHB4O1xuXHRoZWlnaHQ6IDE4MHB4O1xuXHRib3JkZXItcmFkaXVzOiAxMDAlO1xuXHRkaXNwbGF5OiBub25lO1xuXHRtYXJnaW46IDAgYXV0bztcblx0b2JqZWN0LWZpdDogY292ZXI7XG5cdFxuXHRiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XG5cdGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG5cdGJhY2tncm91bmQtc2l6ZTogY292ZXI7XG59ICovXG5cbi8qIC50ZXh0LWNvbnRlbnQge1xuXHRiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDApO1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG5cdGJvdHRvbTogNXB4O1xuXHRsZWZ0OiAyMHB4O1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRhbGlnbi1pdGVtczogY2VudGVyO1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcblx0ei1pbmRleDogOTtcbn0gKi9cblxuaDEge1xuXHRmb250LXNpemU6IDIwcHg7XG5cdGNvbG9yOiAjZmZmZmZmO1xufVxuXG5cblxuLnJlbW90ZVZpZGVvcyB2aWRlbyB7XG5cdGZsZXgtZ3JvdzogMTtcblx0ZmxleC1zaHJpbms6IDE7XG5cdG1pbi13aWR0aDogMHB4O1xuXHRtaW4taGVpZ2h0OiAwcHg7XG59XG5cblxuLnJlbW90ZVZpZGVvcyB7XG5cdHdpZHRoOiAxMDAlO1xuXHRoZWlnaHQ6IDEwMCU7XG5cdC8qIHBvc2l0aW9uOiBhYnNvbHV0ZTsgKi9cblx0dG9wOiBhdXRvO1xuXHRsZWZ0OiAwO1xuXHQvKiBkaXNwbGF5OiBmbGV4OyAqL1xuXHRmbGV4LWRpcmVjdGlvbjogcm93O1xuXHRmbGV4LXdyYXA6IG5vd3JhcDtcblx0anVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5cdGFsaWduLWl0ZW1zOiBzdHJldGNoO1xuXHRhbGlnbi1jb250ZW50OiBzdHJldGNoO1xufVxuLm1haW5fd3JhcHBlcntcblx0aGVpZ2h0OiAxMDAlO1xufVxuLmJvZHkxIHtcblx0YmFja2dyb3VuZC1jb2xvcjogYmxhY2s7XG5cdG1hcmdpbjogMDtcblx0aGVpZ2h0OiAxMDAlO1xuXHR3aWR0aDogMTAwJTtcblx0cG9zaXRpb246IGZpeGVkO1xuXHR0b3A6IDA7XG5cdGxlZnQ6IDA7XG5cdGJvdHRvbTogMDtcblx0cmlnaHQ6IDA7XG59XG5cblxuI2J0bi1tdXRlIHtcblx0YmFja2dyb3VuZC1jb2xvcjogZ3JleTtcblx0Ym90dG9tOiAzMHB4O1xuXHRsZWZ0OiA1OTBweDtcbn1cblxuI2J0bi1tdXRlOmhvdmVyIHtcblx0YmFja2dyb3VuZC1jb2xvcjogcmdiKDIyMSwgMjIwLCAyMjApO1xufVxuXG4jYnRuLXBhdXNlIHtcblx0YmFja2dyb3VuZC1jb2xvcjogZ3JleTtcblx0Ym90dG9tOiAzMHB4O1xuXHRsZWZ0OiA3NzBweDtcbn1cblxuI2J0bi1wYXVzZTpob3ZlciB7XG5cdGJhY2tncm91bmQtY29sb3I6IHJnYigyMjEsIDIyMCwgMjIwKTtcbn1cblxuI2J0bi1oYW5ndXAge1xuXHRiYWNrZ3JvdW5kLWNvbG9yOiByZWQ7XG5cdGJvdHRvbTogMzBweDtcblx0bGVmdDogNjgwcHg7XG59XG5cbiNidG4taGFuZ3VwOmhvdmVyIHtcblx0YmFja2dyb3VuZC1jb2xvcjogcmdiKDI1MCwgODIsIDgyKTtcbn1cblxuI2J0bi1hZGQtbWVtYmVyIHtcblx0YmFja2dyb3VuZC1jb2xvcjogaXZvcnk7XG5cdHRvcDogMzBweDtcblx0bGVmdDogMTAwMHB4O1xufVxuXG4jYnRuLW11dGU6aG92ZXIge1xuXHRiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMjIxLCAyMjAsIDIyMCk7XG59XG5cbi5hZGQtaGVhZGVyIHtcblx0cGFkZGluZzogMTBweCAxNXB4O1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG5cdGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cdGZvbnQtc2l6ZTogMjBweDtcblx0Zm9udC13ZWlnaHQ6IGJvbGQ7XG5cdFxufVxuXG4uYWRkLWhlYWRlciAuYnRuLWNsb3NlIHtcblx0Y3Vyc29yOiBwb2ludGVyO1xuXHRib3JkZXI6IG5vbmU7XG5cdG91dGxpbmU6IG5vbmU7XG5cdGJhY2tncm91bmQ6IG5vbmU7XG5cdGZvbnQtd2VpZ2h0OiBib2xkO1xuXHRmb250LXNpemU6IGxhcmdlO1xufVxuXG4uYWRkLWJvZHkge1xuXHRwYWRkaW5nOiAtaW5oZXJpdCAxMHB4O1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IHJpZ2h0O1xuXHRhbGlnbi1pdGVtczogY2VudGVyO1xuXHRmb250LXNpemU6IDE1cHg7XG5cdFxufVxuXG4uYWRkLXRlbXAge1xuXHRwYWRkaW5nOiAxMHB4IDE1cHg7XG5cdGNvbG9yOiBncmVlbjtcblx0ZGlzcGxheTogZmxleDtcblx0anVzdGlmeS1jb250ZW50OiByaWdodDtcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcblx0Zm9udC1zaXplOiAxMXB4O1xuXHRmb250LWZhbWlseTogJ0dpbGwgU2FucycsICdHaWxsIFNhbnMgTVQnLCBDYWxpYnJpLCAnVHJlYnVjaGV0IE1TJywgc2Fucy1zZXJpZjtcblx0ZGlzcGxheTogbm9uZTtcbn1cblxuLmdyb3cge1xuXHRkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG5cdHRyYW5zaXRpb24tZHVyYXRpb246IDAuM3M7XG5cdHRyYW5zaXRpb24tcHJvcGVydHk6IHRyYW5zZm9ybTtcblx0LXdlYmtpdC10YXAtaGlnaGxpZ2h0LWNvbG9yOiB0cmFuc3BhcmVudDtcblx0dHJhbnNmb3JtOiB0cmFuc2xhdGVaKDApO1xuXHRib3gtc2hhZG93OiAwIDAgMXB4IHRyYW5zcGFyZW50O1xufVxuXG4uZ3Jvdzpob3ZlciB7XG5cdHRyYW5zZm9ybTogc2NhbGUoMS4xKTtcbn1cbi5ncm93X3Yge1xuXHRkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG5cdHRyYW5zaXRpb24tZHVyYXRpb246IDAuM3M7XG5cdHRyYW5zaXRpb24tcHJvcGVydHk6IHRyYW5zZm9ybTtcblx0LXdlYmtpdC10YXAtaGlnaGxpZ2h0LWNvbG9yOiB0cmFuc3BhcmVudDtcblx0dHJhbnNmb3JtOiB0cmFuc2xhdGVaKDApO1xuXHRib3gtc2hhZG93OiAwIDAgMXB4IHRyYW5zcGFyZW50O1xufVxuXG4uZ3Jvd192OmhvdmVyIHtcblx0dHJhbnNmb3JtOiBzY2FsZSgxLjEpO1xufVxuXG5ib2R5IHtcblx0Zm9udC1mYW1pbHk6ICdETSBTYW5zJywgc2Fucy1zZXJpZiAhaW1wb3J0YW50O1xufVxuXG5idXR0b246Zm9jdXMge1xuXHRvdXRsaW5lOiBub25lO1xufVxuXG4uYWN0aW9uLWljb25zIHtcblx0Y3Vyc29yOiBwb2ludGVyO1xuXHRoZWlnaHQ6IDU1cHg7XG5cdG1hcmdpbjogMCAxMHB4O1xuXHRib3JkZXItcmFkaXVzOiA1MCU7XG59XG5cbi5hZGQtdXNlciB7XG5cdGhlaWdodDogYXV0bztcblx0Ym9yZGVyLXJhZGl1czogMHB4O1xufVxuXG4jaW5DYWxsIHtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR3aWR0aDogMTAwJTtcblx0dGV4dC1hbGlnbjogY2VudGVyO1xuXHRib3R0b206IDglO1xufVxuXG4uYWRkLWhlYWRlciB7XG5cdGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjRTRFNEU0O1xuXHRmb250LXdlaWdodDogNTAwO1xufVxuXG5cbi5zaGFyaW5nX3NlYzEge1xuXHRwYWRkaW5nOiAyMHB4IDIwcHg7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdC8qIG1hcmdpbjogMCBhdXRvOyAqL1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG5cdGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cdGJveC1zaGFkb3c6IDBweCAzcHggNnB4ICMwMDAwMDAyOTtcblx0b3BhY2l0eTogMTtcbn1cblxuLnNoYXJpbmdfc2VjMSAuc3RvcF9idXR0b24ge1xuXHRwYWRkaW5nOiAxMHB4IDIwcHg7XG5cdGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG5cdGJvcmRlcjogbm9uZTtcblx0Y29sb3I6ICMwMDAwMDA7XG5cdG1hcmdpbi1sZWZ0OiAxMHB4O1xuXHRib3JkZXItcmFkaXVzOiA0cHg7XG59XG5cbi5zaGFyaW5nX3NlYzEgcDpudGgtY2hpbGQoMSkge1xuXHRjb2xvcjogIzAwMDAwMDtcblx0Zm9udC1zaXplOiAyMnB4O1xufVxuXG4uc3RvcF9zaGFyaW5nX3RleHQge1xuXHRmb250LXNpemU6IDEycHg7XG5cdG1hcmdpbi10b3A6IDdweDtcbn1cblxuLnN0b3Bfc2hhcmluZ19kaXYge1xuXHRtYXJnaW4tbGVmdDogMjBweDtcbn1cblxuI2RlbW8ge1xuXHQvKiBjb2xvcjpncmVlbjsgKi9cblx0ZGlzcGxheTogbm9uZTtcblx0d2lkdGg6IDEwMCU7XG5cdHRvcDogMDtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXG59XG5cbiNkZW1vIGltZyB7XG5cdHdpZHRoOiA0NHB4O1xuXHRoZWlnaHQ6IDQ0cHg7XG59XG5cbi50ZXh0LWNvbnRlbnQge1xuXHRiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDApO1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG5cdGJvdHRvbTogMDtcblx0bGVmdDogMzVweDtcblx0ZGlzcGxheTogZmxleDtcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcblx0anVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbmgxIHtcblx0Zm9udC1zaXplOiAyMHB4O1xuXHRjb2xvcjogI2ZmZmZmZjtcbn1cblxuLyogY3Nzcy0tLS0tICovXG5oMSxcbmgyLFxuaDMsXG5oNCxcbmg1LFxuaDYsXG5wLFxuLnJvdyB7XG5cdG1hcmdpbjogMHB4O1xuXHRtYXJnaW4tYm90dG9tOiAwcHggIWltcG9ydGFudDtcbn1cblxuLnJlbW90ZSB7XG5cdGRpc3BsYXk6IG5vbmU7XG59XG5cblxuLnJlbW90ZV9zZWN0aW9uIGg0IHtcblx0Zm9udC1zaXplOiAzMnB4O1xuXHRjb2xvcjogIzAwMDAwMDtcblx0bWFyZ2luLXRvcDogMjBweDtcblx0ZGlzcGxheTogbm9uZTtcbn1cblxuLmFkZC11c2VyLWljb25zIHtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDUwJTtcblx0dHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuXHRyaWdodDogMDtcblx0ZGlzcGxheTogaW5saW5lLWdyaWQ7XG59XG5cbi5hZGQtdXNlci13cmFwcGVyIGltZyB7XG5cdG1hcmdpbi1ib3R0b206IDEwcHg7XG59XG5cbi5kYXRlX3NlYyB7XG5cblx0ZGlzcGxheTogZmxleDtcblxuXHRjb2xvcjogIzRBNEE0QTtcbn1cblxuLm1lbnVfaWNvbiB7XG5cdHBvc2l0aW9uOiBhYnNvbHV0ZTtcblx0ZGlzcGxheTogZmxleDtcblx0cmlnaHQ6IDQwcHg7XG5cdHRvcDogNTZweDtcbn1cblxuLmRhdGVfc2VjIC5kYXRlIHtcblx0Zm9udC1zaXplOiAxOHB4O1xufVxuXG4uZGF0ZV9zZWMgI3ByaW50RGF0ZSB7XG5cdG1hcmdpbjogMHB4IDdweDtcbn1cblxuI3VzZXJfaWNvbnMge1xuXHRkaXNwbGF5OiBub25lO1xufVxuXG4udXNlcl9uYW1lIHtcblx0ZGlzcGxheTogbm9uZTtcbn1cblxuLm1vZGFsLWZvb3RlciB7XG5cdGJvcmRlci10b3A6IDBweCAhaW1wb3J0YW50O1xufVxuXG5cbi8qIGRlc2lnbiBuZXcgc3RhcnRzIGhlcmUgKi9cbi5mdWxsX3ZpZGVvX3BhZ2Uge1xuXHR3aWR0aDogMTAwJTtcblx0aGVpZ2h0OiAxMDB2aDtcblx0cG9zaXRpb246IHJlbGF0aXZlO1xufVxuLmZ1bGxfdmlkZW9fcGFnZSB7XG5cdGRpc3BsYXk6IG5vbmU7XG59XG4uZml4ZWRfbWVudV9kaXYge1xuXHRiYWNrZ3JvdW5kLWNvbG9yOiAjRjdGN0Y3O1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG5cdHdpZHRoOiAxMDAlO1xuXHR0b3A6IDBweDtcblx0cGFkZGluZzogNXB4IDMwcHg7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcblx0LyogaGVpZ2h0OiA4NXB4OyAqL1xuXHR6LWluZGV4OiAxO1xuXHRoZWlnaHQ6IDEwdmg7XG59XG5cbi52aWRlb3NfZGlzcGxheSB7XG5cdC8qIGhlaWdodDogY2FsYygxMDB2aCAtIDEwMHB4KTsgKi9cblx0aGVpZ2h0OiA5MHZoO1xufVxuXG4ucmVtb3RlVmlkZW9zIHZpZGVvIHtcblx0d2lkdGg6IDEwMCU7XG5cdC8qIG9iamVjdC1maXQ6IGNvdmVyOyAqL1xuXHRwb3NpdGlvbjogcmVsYXRpdmU7XG5cdGhlaWdodDogMTAwJTtcblxufVxuI3NjcmVlbl9vZmZ7XG5cdGJhY2tncm91bmQtY29sb3I6ICMwMDA7XG5cdHdpZHRoOiAxMDAlO1xuXHRoZWlnaHQ6IDEwMCU7XG5cdGRpc3BsYXk6IG5vbmU7XG5cdHBvc2l0aW9uOiBhYnNvbHV0ZTtcblx0dG9wOiAxMHZoO1xuXHQvKiB6LWluZGV4OiAtMTsgKi9cbiAgIFxufVxuLmxvY2FsVmlkZW8ge1xuXHRoZWlnaHQ6IDEwMCU7XG5cdHdpZHRoOiAxMDAlO1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG5cdC13ZWJraXQtdHJhbnNmb3JtOiBzY2FsZVgoLTEpO1xuXHR0cmFuc2Zvcm06IHNjYWxlWCgtMSk7XG59XG4ubG9jYWxWaWRlb1RlbXAge1xuXHR3aWR0aDogMTgwcHg7XG5cdGhlaWdodDogMTUwcHg7XG5cdGJvcmRlci1yYWRpdXM6IDVweDtcdFxuXHRkaXNwbGF5OiBub25lO1xuXHRtYXJnaW46IDAgYXV0bztcblx0b2JqZWN0LWZpdDogY292ZXI7XG5cdGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjtcblx0YmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcblx0YmFja2dyb3VuZC1zaXplOiBjb3Zlcjtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDQzJTtcbn1cbi5kcmFnWHtcblx0d2lkdGg6IDEwMCU7XG5cdGhlaWdodDogMTAwJTtcblx0ZGlzcGxheTogZmxleDtcblx0anVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG4jYW5ub3RlX2lmcmFtZXtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR3aWR0aDogMTAwJTtcblx0aGVpZ2h0OiAxMDAlO1xufVxuLmRyYWdYMXtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR3aWR0aDogMTgwcHg7XG5cdGhlaWdodDogMTUwcHg7XG5cdGxlZnQ6IDUwcHg7XG5cdGJvdHRvbTogNTBweDtcblx0Y3Vyc29yOiBwb2ludGVyO1xuXHQvKiBqdXN0aWZ5LWNvbnRlbnQ6IDsgKi9cbn1cbi5kcmFnWDEgLndyYXBwZXJkaXZjbGFzc3tcblx0d2lkdGg6IDE4MHB4O1xufVxuLnJlbW90ZVZpZGVvcy5kcmFnWDF7XG5cdGhlaWdodDogYXV0byFpbXBvcnRhbnQ7XG5cdGp1c3RpZnktY29udGVudDogZmxleC1zdGFydDtcblx0ei1pbmRleDogOTk7XG59XG4uZHJhZ1gxIC5sb2NhbFZpZGVvLCAuZHJhZ1gxIC5yZW1vdGVfdmlkZW97XG5cdHdpZHRoOiAxODBweDtcblx0aGVpZ2h0OiAxNTBweDtcblx0cG9zaXRpb246IGluaXRpYWw7XG5cdG9iamVjdC1maXQ6IGNvdmVyO1xuXHRib3JkZXItcmFkaXVzOiA1cHg7XG5cdGJvcmRlcjogM3B4IHNvbGlkICNGRkZGRkY7XG59XG4uZHJhZ1gxIC5sb2NhbFZpZGVvVGVtcHtcbnBvc2l0aW9uOiBpbml0aWFsO1xudG9wOiBhdXRvO1xuYm90dG9tOiAxMDBweDtcbmhlaWdodDogMTUwcHg7XG59XG4uZHJhZ1gxIC5sb2NhbFZpZGVvVGVtcCBkaXZ7XG5cdGhlaWdodDogMTUwcHg7XG5cdGJvcmRlci1yYWRpdXM6IDVweDtcblx0fVxuXHQuZHJhZ1gxIC5sb2NhbFZpZGVvVGVtcCBzcGFue1xuXHRcdGhlaWdodDogMTUwcHg7XG5cdH1cblx0I2xvY2FsX2E6aG92ZXIsICNsb2NhbF92OmhvdmVye1xuXHRcdGN1cnNvcjogcG9pbnRlcjtcblx0fVxuLnN0b3Bfc2hhcmV7XG5cdGRpc3BsYXk6IG5vbmU7XG59XG4uZml4ZWRfbWVudV9kaXYxIHtcblx0LyogZGlzcGxheTogbm9uZTsgKi9cblx0aGVpZ2h0OiAxMHZoO1xufVxuLmZ1bGxfdmlkZW9fcGFnZTpob3ZlciAuZml4ZWRfbWVudV9kaXYxIHtcblx0LyogZGlzcGxheTogYmxvY2s7ICovXG5cdGFuaW1hdGlvbjogZmFkZW91dCAxMjAwbXM7XG5cdGFuaW1hdGlvbi1kZWxheTogM3M7XG5cdC1tb3otYW5pbWF0aW9uOiBmYWRlb3V0IDEyMDBtcztcblx0LyogRmlyZWZveCAqL1xuXHQtbW96LWFuaW1hdGlvbi1kZWxheTogM3M7XG5cdC13ZWJraXQtYW5pbWF0aW9uOiBmYWRlb3V0IDEyMDBtcztcblx0LyogU2FmYXJpIGFuZCBDaHJvbWUgKi9cblx0LXdlYmtpdC1hbmltYXRpb24tZGVsYXk6IDJzO1xuXHQtby1hbmltYXRpb246IGZhZGVvdXQgMzIwMG1zO1xuXHQvKiBPcGVyYSAqL1xufVxuXG4uZml4ZWRfbWVudV9kaXYgLmhlbGxvX21lc3NhZ2Uge1xuXHRmb250LXNpemU6IDIycHg7XG5cdGZvbnQtd2VpZ2h0OiBub3JtYWw7XG5cdGNvbG9yOiAjNEE0QTRBO1xufVxuXG4uYWxsX3VzZXJfaWNvbnMge1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uYWxsX3VzZXJfaWNvbnMgaW1nIHtcblx0Lyogd2lkdGg6IDQwcHg7ICovXG5cdG1hcmdpbi1ib3R0b206IDJweDtcbn1cblxuLmljb25zMSBpbWcge1xuXHR3aWR0aDogMzVweDtcbn1cblxuLmFsbF91c2VyX2ljb25zIC5pY29ucyB7XG5cdG1hcmdpbi1sZWZ0OiAyMHB4O1xuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5cbi5hcnJvd19iYWNrIHtcblx0bWFyZ2luLXJpZ2h0OiAyMHB4O1xuXHRjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5lbmRfYnV0dG9uIHtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHRib3R0b206IDQwcHg7XG5cdHJpZ2h0OiA1MHB4O1xufVxuXG4uYWxsX3VzZXJfaWNvbnMgaW1nLFxuLmVuZF9idXR0b24ge1xuXHRjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5hbGxfdXNlcl9pY29ucyAuaWNvbnMgcCB7XG5cdGZvbnQtc2l6ZTogMTBweDtcblx0Y29sb3I6ICM2OTY5Njk7XG59XG5cbi5lbmRfYnV0dG9uIHAge1xuXHRmb250LXNpemU6IDEwcHg7XG5cdGNvbG9yOiAjRkZGRkZGO1xuXHRtYXJnaW4tdG9wOiA1cHg7XG59XG5cblxuXG4uZW5kX2J1dHRvbl9maXhlZCBpbWcge1xuXHR3aWR0aDogMzVweDtcbn1cblxuLmxvY2FsVmlkZW9OYW1lIHtcbmZvbnQtc2l6ZTogMjJweDtcblx0dGV4dC10cmFuc2Zvcm06IGNhcGl0YWxpemU7XG5cdGNvbG9yOiAjNEE0QTRBO1xuXHRmb250LXdlaWdodDogbm9ybWFsO1xufVxuXG4uZXhpdHtcblx0ZGlzcGxheTogbm9uZTtcbn1cbi5mdWxsX3NjcmVlbntcblx0Y29sb3I6ICNmZmY7XG59XG4uaW52aXRlX2Nsb3Nle1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRtYXJnaW46IDVweDtcblx0bWFyZ2luLWxlZnQ6IGF1dG87XG5cdGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG5cdC8qIG1hcmdpbi1ib3R0b206IDEwcHg7ICovXG5cdHdpZHRoOiAxMnB4O1xuXHRjdXJzb3I6IHBvaW50ZXI7XG59XG4uaW52aXRlX2Nsb3NlOmhvdmVye1xuXHRiYWNrZ3JvdW5kLWNvbG9yOiAjZjdmN2Y3O1xufVxuLmludml0ZV9zZWMge1xuXHRkaXNwbGF5OiBub25lO1xuXHRwYWRkaW5nOiAyMHB4IDMwcHggMjVweDtcblx0YmFja2dyb3VuZC1jb2xvcjogI2ZmZjtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDQwJTtcblx0cmlnaHQ6IDEwJTtcblx0d2lkdGg6IDM1MHB4O1xufVxuXG4uaW52aXRlX3NlYyBoNSxcbi5hbGxfY29udGFjdHMgcCB7XG5cdGNvbG9yOiAjMDAwMDAwO1xuXHRmb250LXNpemU6IDI0cHg7XG59XG5cbi5hZGQtYm9keSB7XG5cdGJvcmRlcjogMXB4IHNvbGlkICM0MDhCRjk7XG5cdGJhY2tncm91bmQ6ICNGN0Y3Rjc7XG5cdHBhZGRpbmc6IDdweDtcblx0cG9zaXRpb246IHJlbGF0aXZlO1xuXHRjdXJzb3I6IHBvaW50ZXI7XG5cdG1hcmdpbjogMjBweCAwcHggMTBweDtcblx0Ym9yZGVyLXJhZGl1czogNHB4O1xufVxuXG4uYWRkLWJvZHkgaW1nIHtcblx0bWFyZ2luOiA1cHggNXB4IDBweDtcblx0bWFyZ2luLXRvcDogMHB4O1xufVxuXG4uYWRkLXRlbXAge1xuXHRwYWRkaW5nOiAwO1xufVxuXG4uYWRkLWJvZHkgcCB7XG5cdGZvbnQtc2l6ZTogMTRweDtcbn1cblxuLmFkZC1ib2R5ICNjb3B5X2xpbmsge1xuXHRjb2xvcjogIzQwOEJGOTtcblx0ZGlzcGxheTogLXdlYmtpdC1ib3g7XG5cdC13ZWJraXQtbGluZS1jbGFtcDogMTtcblx0LXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcblx0b3ZlcmZsb3c6IGhpZGRlbjtcblx0dGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG59XG5cbi5yaWdodC1jb3B5LWJ0biB7XG5cdC8qIGJhY2tncm91bmQ6ICM0MDhCRjk7ICovXG5cdGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCh0byByaWdodCwgIzExODRkMywgIzAwOGNkMSwgIzAwOTRjZSwgIzAwOWJjOSwgIzAwYTFjMywgIzAwYTdjMiwgIzAwYWRjMSwgIzAwYjJiZSwgIzAwYmFjMCwgIzAwYzJjMCwgIzAwYzliZiwgIzAwZDFiZCk7XG5cdHBhZGRpbmc6IDdweCAxMHB4O1xuXHRjb2xvcjogd2hpdGU7XG5cdHdpZHRoOiAxMDAlO1xuXHRtYXJnaW4tdG9wOiAxNXB4O1xuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XG5cdGN1cnNvcjogcG9pbnRlcjtcblx0Ym9yZGVyLXJhZGl1czogNHB4O1xufVxuXG4vKiBlbmQgLm1lbnVfZGl2Y2FsbCBtb2RhbCAqL1xuLm1vZGFsLWZvb3RlciB7XG5cdGJvcmRlci10b3A6IDBweCAhaW1wb3J0YW50O1xufVxuXG4ubWVudV9kaXYgLm1vZGFsLWhlYWRlciAuY2xvc2Uge1xuXHRwYWRkaW5nOiAwcHg7XG59XG5cbi5tZW51X2RpdiAubW9kYWwtZGlhbG9nIHtcblx0bWF4LXdpZHRoOiA2MDBweDtcbn1cblxuYnV0dG9uOmZvY3VzIHtcblx0b3V0bGluZTogMHB4ICFpbXBvcnRhbnQ7XG59XG5cbi5tZW51X2RpdiAubW9kYWwtaGVhZGVyLFxuLm1lbnVfZGl2IC5tb2RhbC1mb290ZXIge1xuXHRwYWRkaW5nOiAwcHg7XG59XG5cbi8qIG1lbnUgZGl2IGNzcyAqL1xuLm1lbnVfaWNvbiBpbWc6aG92ZXIge1xuXHRjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5tZW51X2RpdiAubW9kYWwtaGVhZGVyIHtcblx0Ym9yZGVyLWJvdHRvbTogbm9uZTtcblx0ZGlzcGxheTogYmxvY2s7XG59XG5cbi5tZW51X2RpdiAubW9kYWwtY29udGVudCB7XG5cdGJhY2tncm91bmQtY29sb3I6ICMxOTE5MTk7XG5cdGJvcmRlci1yYWRpdXM6IDBweDtcblx0d2lkdGg6IDY4MHB4O1xuXHRwYWRkaW5nOiA0MHB4O1xuXHRvcGFjaXR5OiAwLjg7XG59XG5cbi5tZW51X2RpdiAuY2xvc2UsXG4ubWVudV9kaXYgLmNsb3NlOmhvdmVyIHtcblx0Y29sb3I6ICNmZmY7XG59XG5cbi5tZW51X2RpdiAubW9kYWwtYm9keSB7XG5cdHBhZGRpbmc6IDI1cHggMHB4IDQ1cHggMHB4O1xuXHRjb2xvcjogI2ZmZjtcbn1cblxuLm1lbnVfZGl2IC5tb2RhbC1ib2R5IHAge1xuXHRmb250LXNpemU6IDE2cHg7XG5cdG1hcmdpbi10b3A6IDIwcHg7XG59XG5cbi5tZW51X2RpdiAubW9kYWwtYm9keSBoNiB7XG5cdGZvbnQtc2l6ZTogMjRweDtcbn1cblxuLm1lbnVfZGl2IC5pY29uX2hvdmVyIHtcblx0cGFkZGluZzogMzBweCAyMHB4O1xufVxuXG4ubWVudV9kaXYgLm5vX2J1dHRvbixcbi5tZW51X2RpdiAueWVzX2J1dHRvbiB7XG5cdGJhY2tncm91bmQtY29sb3I6ICM3MjcyNzI7XG5cdGJvcmRlcjogbm9uZTtcblx0Ym9yZGVyLXJhZGl1czogN3B4O1xuXHRjb2xvcjogI0ZGRkZGRjtcblx0Zm9udC1zaXplOiAxOHB4O1xuXHRwYWRkaW5nOiAxMHB4IDQwcHg7XG59XG5cbi5tZW51X2RpdiAueWVzX2J1dHRvbiB7XG5cdGJhY2tncm91bmQtY29sb3I6ICNFODE1MTU7XG5cbn1cblxuLm1lbnVfZGl2IC5pY29uX2hvdmVyOmhvdmVyIHtcblx0Y3Vyc29yOiBwb2ludGVyO1xuXHRiYWNrZ3JvdW5kLWNvbG9yOiAjMjcyNjI2O1xuXHR0cmFuc2l0aW9uOiBlYXNlLWluO1xufVxuXG4ubWVudSAuZHJvcGRvd24tdG9nZ2xlOjphZnRlciB7XG5cdGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDtcbn1cblxuLmRyb3Bkb3duIGJ1dHRvbiB7XG5cdHBhZGRpbmc6IDBweDtcblx0YmFja2dyb3VuZDogbm9uZTtcblx0Ym9yZGVyOiBub25lO1xufVxuXG4ubWVudSAuZHJvcGRvd24tbWVudSB7XG5cdGxlZnQ6IGF1dG8gIWltcG9ydGFudDtcblx0cmlnaHQ6IDAgIWltcG9ydGFudDtcblx0dHJhbnNmb3JtOiB0cmFuc2xhdGUzZCg1cHgsIDgwcHgsIDBweCkgIWltcG9ydGFudDtcblx0bWFyZ2luOiAwcHggIWltcG9ydGFudDtcblx0Ym9yZGVyLXJhZGl1czogMHB4ICFpbXBvcnRhbnQ7XG5cdGJhY2tncm91bmQ6IHJnYmEoMjUsIDI1LCAyNSwgMC43KSAhaW1wb3J0YW50O1xuXHQvKiBvcGFjaXR5OiA3MCUhaW1wb3J0YW50OyAqL1xuXHR3aWR0aDogMjQ1cHg7XG5cdHBhZGRpbmc6IDQwcHggMjBweCA0MHB4IDQwcHggIWltcG9ydGFudDtcblx0cGFkZGluZy1ib3R0b206IDBweCFpbXBvcnRhbnQ7XG5cdHRvcDogLTIxcHghaW1wb3J0YW50O1xufVxuXG4ub3ZlcmxheTEge1xuXHRkaXNwbGF5OiBub25lO1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG5cdHRvcDogMDtcblx0bGVmdDogMDtcblx0d2lkdGg6IDEwMCU7XG5cdGhlaWdodDogMTAwJTtcblx0ei1pbmRleDogMTA7XG5cdGJhY2tncm91bmQtY29sb3I6IHJnYmEoMCwgMCwgMCwgMC44KTtcblx0LypkaW0gdGhlIGJhY2tncm91bmQqL1xufVxuXG4ubWVudSAuZHJvcGRvd24tbWVudTo6YmVmb3JlIHtcblx0Y29udGVudDogJyc7XG5cdHBvc2l0aW9uOiBhYnNvbHV0ZTtcblx0dG9wOiAtNnB4O1xuXHRyaWdodDogMThweDtcblx0d2lkdGg6IDA7XG5cdGhlaWdodDogMDtcblx0LyogYm94LXNoYWRvdzogMnB4IC0ycHggNnB4IHJnYmEoJGJsYWNrLCAuMDUpOyAqL1xuXHRib3JkZXItdG9wOiA2cHggc29saWQgIzAwMDAwMDtcblx0Ym9yZGVyLXJpZ2h0OiA2cHggc29saWQgIzAwMDAwMDtcblx0Ym9yZGVyLWJvdHRvbTogNnB4IHNvbGlkIHRyYW5zcGFyZW50O1xuXHRib3JkZXItbGVmdDogNnB4IHNvbGlkIHRyYW5zcGFyZW50O1xuXHR0cmFuc2Zvcm06IHJvdGF0ZSgtNDVkZWcpO1xuXHRtaXgtYmxlbmQtbW9kZTogbXVsdGlwbGU7XG59XG5idXR0b246aG92ZXJ7XG5cdGN1cnNvcjogcG9pbnRlcjtcbn1cbi5kcm9wZG93bl9tZW51IHAge1xuXHRjb2xvcjogI0ZGRkZGRiAhaW1wb3J0YW50O1xuXHRmb250LXNpemU6IDE0cHggIWltcG9ydGFudDtcblx0bWFyZ2luLXRvcDogNXB4O1xufVxuXG4uZHJvcGRvd25fbWVudSAucm93MiB7XG5cdG1hcmdpbi10b3A6IDI1cHg7XG59XG5cbi5kcm9wZG93bi1tZW51IC5yb3cgaW1nIHtcblx0d2lkdGg6IDcycHg7XG5cdGhlaWdodDogNzJweDtcblxufVxuXG4uZW5kX2J1dHRvbl9maXhlZCxcbi5zdG9wX2J1dHRvbiB7XG5cdGRpc3BsYXk6IG5vbmU7XG59XG5cbi5jb25uZWN0IHtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDEyMHB4O1xuXHRmb250LXNpemU6IDIycHg7XG5cdGNvbG9yOiAjZmZmO1xuXHRsZWZ0OiA1MHB4O1xufVxuXG5cblxuXG4udGltZV9zZWMge1xuXHRkaXNwbGF5OiBub25lO1xufVxuXG4udGltZSB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICB3aWR0aDogMTAwJTtcbiAgICAvKiBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyAqL1xuICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gICAgY29sb3I6ICM0MDhCRjk7XG4gICAgd2lkdGg6IDYwcHg7XG59XG4jY2FudmFze1xuXHR3aWR0aDogMjAwcHg7XG4gICAgLyogaGVpZ2h0OiA1MHB4OyAqL1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IDcwcHg7XG4gICAgaGVpZ2h0OiAxMDBweDtcbiAgICBsZWZ0OiAyNDlweDtcbn1cbi51c2VyX2ljb25zIGRpdiB7XG5cdG1hcmdpbi1ib3R0b206IDQ0cHg7XG59XG4udXNlcl9pY29ucyBpbWd7XG5cdGhlaWdodDogMjZweDtcblx0d2lkdGg6IDI2cHg7XG59XG5cblxuLnVzZXJfaWNvbnMgZGl2IHNwYW4ge1xuXHRmb250LXNpemU6IDE0cHg7XG5cdGNvbG9yOiAjRkZGRkZGO1xuXHRtYXJnaW4tbGVmdDogMjVweDtcbn1cblxuIC5zcGFuMTpob3ZlciB7XG5cdGN1cnNvcjogcG9pbnRlcjtcbn1cblxuXG5cbi5mb3JtX21vZGFsMSB7XG5cdGJhY2tncm91bmQtY29sb3I6ICMxOTE5MTk7XG5cdHBhZGRpbmc6IDMwcHggNDBweDtcblx0d2lkdGg6IDYwMHB4O1xuXHRtYXJnaW46IDAgYXV0bztcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDUwJTtcblx0bGVmdDogNTAlO1xuXHR0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcbn1cblxuLmpvaW5fZm9ybSBoNCB7XG5cdGNvbG9yOiAjZmZmZmZmO1xuXHRmb250LXNpemU6IDI0cHg7XG59XG5cbi5qb2luX2Zvcm0gLmZvcm0tY29udHJvbCB7XG5cdHdpZHRoOiAyNTBweDtcblx0Ym9yZGVyLXJhZGl1czogMHB4O1xuXHRib3JkZXI6IDFweCBzb2xpZCAjMDgwODA4O1xuXHRtYXJnaW46IDMwcHggYXV0byAxMHB4O1xuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG4uam9pbl9mb3JtIC5mb3JtLWNvbnRyb2w6Zm9jdXN7XG5cdGJveC1zaGFkb3c6IG5vbmU7XG59XG5cblxuLmpvaW5fZm9ybSBwIHtcblx0cGFkZGluZzogMHB4IDUwcHg7XG5cdG1hcmdpbjogMjVweCAwcHggMHB4O1xuXHRmb250LXNpemU6IDE2cHg7XG5cdHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuY2FudmFzIHtcbiAgICAvKiB3aWR0aDogODBweDtcbiAgICBoZWlnaHQ6IDYwcHg7ICovXG5cdHBvc2l0aW9uOiBhYnNvbHV0ZTtcblx0dG9wOiAxNTBweDtcblx0bGVmdDogMDtcbn1cbi5qb2luX2Zvcm0gLmpvaW5fYnRuLFxuLmpvaW5fZm9ybSAuY2xvc2VfYnRuIHtcblx0LyogYmFja2dyb3VuZC1jb2xvcjogIzQwOEJGOTsgKi9cblx0YmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCAjMDIyMjEzLCAjMWIzZDFiLCAjMzY1ODIzLCAjNTI3MzJhLCAjNmU4ZTMwLCAjOGFhOTM2LCAjYTZjNDNjLCAjYzFkZjQyLCAjZDZlODRjLCAjZTBmMjVlLCAjZWFmZjcxLCAjYWRmMzQxKTtcblx0Y29sb3I6ICNmZmY7XG5cdGJvcmRlcjogbm9uZTtcblx0Ym9yZGVyLXJhZGl1czogN3B4O1xuXHRwYWRkaW5nOiAxMHB4IDM1cHg7XG5cdGZvbnQtc2l6ZTogMThweDtcbn1cblxuLmpvaW5fZm9ybSAuY2xvc2VfYnRuIHtcblx0YmFja2dyb3VuZC1pbWFnZTogbm9uZTtcblx0YmFja2dyb3VuZC1jb2xvcjogIzcyNzI3Mjtcblx0bWFyZ2luLXJpZ2h0OiA3cHg7XG59XG5cbi5qb2luX2Zvcm0gLmpvaW5faW1hZ2VzIHtcblx0bWFyZ2luLXJpZ2h0OiAxMHB4O1xuXHRcbn1cbi5mb3JtX2ljb25ze1xuXHRtYXJnaW4tdG9wOiAyMHB4O1xufVxuLmZvcm1fY2xhc3MgLmZvcm1faWNvbnMgaW1nIHtcblx0d2lkdGg6IDQwcHg7XG5cdG1hcmdpbi1ib3R0b206IDEwcHg7XG59XG4udG9vbHRpcDEge1xuXHRwb3NpdGlvbjogcmVsYXRpdmU7XG4gIH1cbiAgLnRvb2x0aXAxOmhvdmVyOmFmdGVye1xuXHRkaXNwbGF5OiAtd2Via2l0LWZsZXg7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdC13ZWJraXQtanVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG5cdGp1c3RpZnktY29udGVudDogY2VudGVyO1xuXHRiYWNrZ3JvdW5kOiAjNDQ0O1xuXHRib3JkZXItcmFkaXVzOiA0cHg7XG5cdGNvbG9yOiAjZmZmO1xuXHRjb250ZW50OiBhdHRyKHRpdGxlKTtcblx0LyogbWFyZ2luOiAtODJweCBhdXRvIDA7ICovXG5cdGZvbnQtc2l6ZTogMTFweDtcblx0cGFkZGluZzogNXB4O1xuXHR3aWR0aDogNjBweDtcblx0cG9zaXRpb246IGZpeGVkO1xuICB9XG4gIC50b29sdGlwMTpob3ZlcjpiZWZvcmV7XG5cdGJvcmRlcjogc29saWQ7XG5cdGJvcmRlci1jb2xvcjogIzQ0NCB0cmFuc3BhcmVudDtcblx0Ym9yZGVyLXdpZHRoOiAwcHggNnB4IDEwcHggNnB4O1xuXHRjb250ZW50OiBcIlwiO1xuXHRsZWZ0OiAzMCU7XG5cdGJvdHRvbTogMHB4O1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG4gIH1cbi5idXR0b246Zm9jdXMge1xuXHRvdXRsaW5lOiAwcHg7XG59XG5cbiN1c2VyY2hlY2t7XG5cdGRpc3BsYXk6IG5vbmU7XG59XG5AbWVkaWEgKG1pbi13aWR0aDoxNjAwcHgpIHtcblx0LmZpeGVkX21lbnVfZGl2IHtcblx0XHRwYWRkaW5nOiAxNHB4IDMwcHg7XG5cdH1cbn1cbiN2X2ltZywgI2FfaW1ne1xuXHRib3JkZXI6IG5vbmU7XG5cdGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xuXHRwYWRkaW5nOiAwcHg7XG59XG4uZm9ybV9sb2dve1xuXHR3aWR0aDogMTIwcHg7XG59XG4ubGVmdF9jYWxsX3RleHQgaW1ne1xuXHR3aWR0aDogMjAwcHg7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdG1hcmdpbjogMCBhdXRvO1xufVxuLnZpZGVvX2VuZCwgI2NhbGxfZW5kZCwgI3RoYW5rc3tcbnBvc2l0aW9uOiBhYnNvbHV0ZTtcbnRvcDogNTAlO1xubGVmdDogNTAlO1xudHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwtNTAlKTtcbmNvbG9yOiAjZmZmO1xuXHRmb250LXNpemU6IDIycHg7XG59XG4udGV4dF9sZWZ0e1xuXHRjb2xvcjogI2ZmZjtcblx0Zm9udC1zaXplOiAyMnB4O1xuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XG5cdG1hcmdpbi10b3A6IDMwcHg7XG59XG4jY2FsbF9lbmRkLCAjdGhhbmtze1xuXHRiYWNrZ3JvdW5kOiAjMDAwMDAwO1xufVxuYnV0dG9uOmRpc2FibGVkLCAuc2hhcmluZyBpbWcsIC5zY3JlZW5fUG9pbnRlciwgLnNoYXJpbmcgIHtcblx0b3BhY2l0eTogMC42NTsgXG5cdGN1cnNvcjogbm90LWFsbG93ZWQ7XG4gIH1cbiAgI3ZfaW1nOmRpc2FibGVkLCAuc2hhcmluZ3tcblx0Y3Vyc29yOiBub3QtYWxsb3dlZDtcbiAgfVxuICAuc2NyZWVuX1BvaW50ZXI6aG92ZXJ7XG5cdCAgY3Vyc29yOiBub3QtYWxsb3dlZDtcbiAgfVxuICAvKiAuc2hhcmluZyBpbWcsIC5zY3JlZW5fUG9pbnRlciAqL1xuICAuZnVsbF9leGl0e1xuXHQgIGhlaWdodDogMzBweDtcbiAgfVxuIFxuXG4uYm94IHtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDUwJTtcblx0dHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00OCUpO1xuXHRmb250LXNpemU6IDIycHg7XG5cdC8qIGNvbG9yOiByZ2IoMCwgMCwgMCk7ICovXG5cdGRpc3BsYXk6IGZsZXg7XG5cdGxlZnQ6IDEzMnB4O1xuXHR6LWluZGV4OiAxO1xuXHRhbGlnbi1pdGVtczogY2VudGVyO1xuXHQvKiBkaXNwbGF5OiAtd2Via2l0LWJveDtcbiAgICAtd2Via2l0LWxpbmUtY2xhbXA6IDE7XG4gICAgLXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzOyAqL1xuICB9XG4gIFxuICAuZWRpdGFibGUge1xuXHRib3JkZXI6IDFweCBzb2xpZCAjZTVlNWU1O1xuXHRwYWRkaW5nOiA1cHg7XG4gIH1cbiAgXG4gIC50ZXh0IHtcblx0b3V0bGluZTogbm9uZTtcblx0aGVpZ2h0OiAyNHB4O1xuICB9XG4gIFxuICAuZWRpdCwgLnNhdmUge1xuXHR3aWR0aDogMzBweDtcblx0ZGlzcGxheTogYmxvY2s7XG5cdHBhZGRpbmc6NHB4IDNweDtcblx0dGV4dC1hbGlnbjogY2VudGVyO1xuXHRjdXJzb3I6IHBvaW50ZXI7XG5cdGZvbnQtc2l6ZTogMTBweDtcblx0bWFyZ2luLWxlZnQ6IDEwcHg7XG5cdHRleHQtdHJhbnNmb3JtOiBjYXBpdGFsaXplO1xuICB9XG4gIFxuICAuZWRpdCB7IFxuXHRjb2xvcjogI2YwZjBmMDtcblx0ZGlzcGxheTogbm9uZTtcblx0dHJhbnNpdGlvbjogb3BhY2l0eSAuMnMgZWFzZS1pbi1vdXQ7XG4gIH1cbiAgLnRyYW5zcGFyZW50X2Rpdntcblx0ICBkaXNwbGF5OiBub25lO1xuICB9XG4gIC5zYXZlIHtcblx0ZGlzcGxheTogbm9uZTtcblx0YmFja2dyb3VuZDogIzU1N2ExMTtcblx0Y29sb3I6ICNmMGYwZjA7XG4gIH1cbiAgXG4gIC5ib3g6aG92ZXIgLmVkaXQge1xuXHRvcGFjaXR5OiAxO1xuICB9XG4gIC5tb2JpbGVfaWNvbnNfZGl2e1xuXHQgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbiAgLyogcmVzcG9uc2l2ZSAqL1xuICBAbWVkaWEobWF4LXdpZHRoOjU3NXB4KXtcblx0ICAuZGF0ZV9zZWMsIC5tb2JfbWVudV90ZXh0e1xuXHRcdCAgZGlzcGxheTogbm9uZTtcblx0ICB9XG5cdCAgLmludml0ZV9zZWMge1xuXHRcdHdpZHRoOiAzMDBweDtcblx0XHRwYWRkaW5nOiAxMHB4IDIwcHggMTVweDtcblx0fVxuXHQudmlkZW9fZW5kLCAjY2FsbF9lbmRkLCAjdGhhbmtze1xuXHRcdGZvbnQtc2l6ZTogMjBweDtcblx0fVxuXHQjY29uZmlybS1idXR0b25zIGJ1dHRvbiB7XG5cdFx0cGFkZGluZzogNnB4IDMwcHghaW1wb3J0YW50O1xuXHRcdGZvbnQtc2l6ZTogMTZweCFpbXBvcnRhbnQ7XG5cdFx0XG5cdH1cblx0I2NvbmZpcm0tYm94e1xuXHRcdHdpZHRoOiAzMDBweCFpbXBvcnRhbnQ7XG5cdH1cblx0I2NvbmZpcm0taGVhZGVye1xuXHRcdGZvbnQtc2l6ZTogMThweCFpbXBvcnRhbnQ7XG5cdH1cblx0Lm1vYl9pY29ue1xuICAgICBkaXNwbGF5OiBub25lO1xuXHR9XG5cdC5tb2JpbGVfaWNvbnNfZGl2e1xuXHRcdGRpc3BsYXk6IGJsb2NrO1xuXHRcdGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xuXHRcdGJvdHRvbTogMDtcblx0XHRoZWlnaHQ6IDgwcHg7XG5cdFx0d2lkdGg6IDEwMCU7XG5cdH1cbiAgfVxuXG4vKiAtLS0tLS0tLS0tLS0tLS1BbmltYXRpb24tLS0tLS0tLS0tLS0tLS0tICovXG5cbi5zbGl0LWluLXZlcnRpY2FsIHtcblx0LXdlYmtpdC1hbmltYXRpb246IHNsaXQtaW4tdmVydGljYWwgMC40NXMgZWFzZS1vdXQgYm90aDtcblx0ICAgICAgICBhbmltYXRpb246IHNsaXQtaW4tdmVydGljYWwgMC40NXMgZWFzZS1vdXQgYm90aDtcbn1cblxuQC13ZWJraXQta2V5ZnJhbWVzIHNsaXQtaW4tdmVydGljYWwge1xuICAwJSB7XG4gICAgLXdlYmtpdC10cmFuc2Zvcm06IHRyYW5zbGF0ZVooLTgwMHB4KSByb3RhdGVZKDkwZGVnKTtcbiAgICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWigtODAwcHgpIHJvdGF0ZVkoOTBkZWcpO1xuICAgIG9wYWNpdHk6IDA7XG4gIH1cbiAgNTQlIHtcbiAgICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlWigtMTYwcHgpIHJvdGF0ZVkoODdkZWcpO1xuICAgICAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVaKC0xNjBweCkgcm90YXRlWSg4N2RlZyk7XG4gICAgb3BhY2l0eTogMTtcbiAgfVxuICAxMDAlIHtcbiAgICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlWigwKSByb3RhdGVZKDApO1xuICAgICAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVaKDApIHJvdGF0ZVkoMCk7XG4gIH1cbn1cbkBrZXlmcmFtZXMgc2xpdC1pbi12ZXJ0aWNhbCB7XG4gIDAlIHtcbiAgICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlWigtODAwcHgpIHJvdGF0ZVkoOTBkZWcpO1xuICAgICAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVaKC04MDBweCkgcm90YXRlWSg5MGRlZyk7XG4gICAgb3BhY2l0eTogMDtcbiAgfVxuICA1NCUge1xuICAgIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGVaKC0xNjBweCkgcm90YXRlWSg4N2RlZyk7XG4gICAgICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVooLTE2MHB4KSByb3RhdGVZKDg3ZGVnKTtcbiAgICBvcGFjaXR5OiAxO1xuICB9XG4gIDEwMCUge1xuICAgIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGVaKDApIHJvdGF0ZVkoMCk7XG4gICAgICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVooMCkgcm90YXRlWSgwKTtcbiAgfVxufVxuXG4vKi0tLS0tLS0tLS0tLS0tLSNyZWdpb24gQWxlcnQtLS0tLS0tLS0tLS0tLS0gKi9cblxuI2RpYWxvZ292ZXJsYXl7XG4gIGRpc3BsYXk6IG5vbmU7XG4gIG9wYWNpdHk6IC44O1xuICBwb3NpdGlvbjogZml4ZWQ7XG4gIHRvcDogMHB4O1xuICBsZWZ0OiAwcHg7XG4gIGJhY2tncm91bmQ6ICMwMDA7XG4gIHdpZHRoOiAxMDAlO1xuICB6LWluZGV4OiAxMDtcbn1cblxuI2RpYWxvZ2JveHtcbiAgZGlzcGxheTogbm9uZTtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBiYWNrZ3JvdW5kOiMxOTE5MTk7XG4gIGJvcmRlci1yYWRpdXM6MHB4OyBcbiAgLyogYm94LXNoYWRvdzogMCA0cHggOHB4IDAgcmdiYSgwLCAwLCAwLCAwLjU3NSk7ICovXG4gIHRyYW5zaXRpb246IDAuM3M7XG4gIHdpZHRoOiA0MCU7XG4gIHotaW5kZXg6IDEwO1xuICB0b3A6MDtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIG1hcmdpbjogYXV0bztcbiAgXG59XG5cblxuLmNvbnRhaW5lciB7XG4gIHBhZGRpbmc6IDJweCAxNnB4O1xufVxuXG4ucHVyZS1tYXRlcmlhbC1idXR0b24tY29udGFpbmVkIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBwYWRkaW5nOiAwIDE2cHg7XG4gIG1pbi13aWR0aDogNjRweDtcbiAgaGVpZ2h0OiAzNnB4O1xuICB2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICBjb2xvcjogI2ZmZjtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzcyNzI3MjtcbiAgIGZvbnQtc2l6ZTogMThweDtcbiAgbGluZS1oZWlnaHQ6IDM2cHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIG91dGxpbmU6IG5vbmU7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogYm94LXNoYWRvdyAwLjJzO1xufVxuLnB1cmUtbWF0ZXJpYWwtYnV0dG9uLWNvbnRhaW5lZDpob3Zlcntcblx0dGV4dC1kZWNvcmF0aW9uOiBub25lO1xuXHRjb2xvcjogI2ZmZjtcbn1cbi5wdXJlLW1hdGVyaWFsLWJ1dHRvbi1jb250YWluZWQ6Oi1tb3otZm9jdXMtaW5uZXIge1xuICBib3JkZXI6IG5vbmU7XG59XG5cbi8qIC0tLS0tLS0tLS0tLS0tLU92ZXJsYXktLS0tLS0tLS0tLS0tLS0gKi9cblxuLnB1cmUtbWF0ZXJpYWwtYnV0dG9uLWNvbnRhaW5lZDo6YmVmb3JlIHtcbiAgY29udGVudDogXCJcIjtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDA7XG4gIGJvdHRvbTogMDtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIGJhY2tncm91bmQtY29sb3I6IHJnYih2YXIoLS1wdXJlLW1hdGVyaWFsLW9ucHJpbWFyeS1yZ2IsIDI1NSwgMjU1LCAyNTUpKTtcbiAgb3BhY2l0eTogMDtcbiAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjJzO1xufVxuXG4vKiBSaXBwbGUgKi9cbi5wdXJlLW1hdGVyaWFsLWJ1dHRvbi1jb250YWluZWQ6OmFmdGVyIHtcbiAgY29udGVudDogXCJcIjtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBsZWZ0OiA1MCU7XG4gIHRvcDogNTAlO1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIHBhZGRpbmc6IDUwJTtcbiAgd2lkdGg6IDMycHg7IC8qIFNhZmFyaSAqL1xuICBoZWlnaHQ6IDMycHg7IC8qIFNhZmFyaSAqL1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IodmFyKC0tcHVyZS1tYXRlcmlhbC1vbnByaW1hcnktcmdiLCAyNTUsIDI1NSwgMjU1KSk7XG4gIG9wYWNpdHk6IDA7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpIHNjYWxlKDEpO1xuICB0cmFuc2l0aW9uOiBvcGFjaXR5IDFzLCB0cmFuc2Zvcm0gMC41cztcbn1cblxuLyogSG92ZXIsIEZvY3VzICovXG5cblxuLnB1cmUtbWF0ZXJpYWwtYnV0dG9uLWNvbnRhaW5lZDpob3Zlcjo6YmVmb3JlIHtcbiAgb3BhY2l0eTogMC4wODtcbn1cblxuLnB1cmUtbWF0ZXJpYWwtYnV0dG9uLWNvbnRhaW5lZDpmb2N1czo6YmVmb3JlIHtcbiAgb3BhY2l0eTogMC4yNDtcbn1cblxuLnB1cmUtbWF0ZXJpYWwtYnV0dG9uLWNvbnRhaW5lZDpob3Zlcjpmb2N1czo6YmVmb3JlIHtcbiAgb3BhY2l0eTogMC4zO1xufVxuXG4vKiBBY3RpdmUgKi9cbi5wdXJlLW1hdGVyaWFsLWJ1dHRvbi1jb250YWluZWQ6YWN0aXZlIHtcbiAgYm94LXNoYWRvdzogMCA1cHggNXB4IC0zcHggcmdiYSgwLCAwLCAwLCAwLjIpLCAwIDhweCAxMHB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMTQpLCAwIDNweCAxNHB4IDJweCByZ2JhKDAsIDAsIDAsIDAuMTIpO1xufVxuXG4ucHVyZS1tYXRlcmlhbC1idXR0b24tY29udGFpbmVkOmFjdGl2ZTo6YWZ0ZXIge1xuICBvcGFjaXR5OiAwLjMyO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKSBzY2FsZSgwKTtcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDBzO1xufVxuXG4vKiBEaXNhYmxlZCAqL1xuLnB1cmUtbWF0ZXJpYWwtYnV0dG9uLWNvbnRhaW5lZDpkaXNhYmxlZCB7XG4gIGNvbG9yOiByZ2JhKHZhcigtLXB1cmUtbWF0ZXJpYWwtb25zdXJmYWNlLXJnYiwgMCwgMCwgMCksIDAuMzgpO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKHZhcigtLXB1cmUtbWF0ZXJpYWwtb25zdXJmYWNlLXJnYiwgMCwgMCwgMCksIDAuMTIpO1xuICBib3gtc2hhZG93OiBub25lO1xuICBjdXJzb3I6IGluaXRpYWw7XG59XG5cbi5wdXJlLW1hdGVyaWFsLWJ1dHRvbi1jb250YWluZWQ6ZGlzYWJsZWQ6OmJlZm9yZSB7XG4gIG9wYWNpdHk6IDA7XG59XG5cbi5wdXJlLW1hdGVyaWFsLWJ1dHRvbi1jb250YWluZWQ6ZGlzYWJsZWQ6OmFmdGVyIHtcbiAgb3BhY2l0eTogMDtcbn1cblxuI2RpYWxvZ2JveCA+IGRpdnsgXG4gIGJhY2tncm91bmQ6I0ZGRjsgXG4gIG1hcmdpbjo4cHg7IFxufVxuXG4jZGlhbG9nYm94ID4gZGl2ID4gI2RpYWxvZ2JveGhlYWR7IFxuICBiYWNrZ3JvdW5kOiMxOTE5MTk7IFxuICBmb250LXNpemU6MTlweDsgXG4gIHBhZGRpbmc6MTBweDsgXG4gIGNvbG9yOnJnYigyNTUsIDI1NSwgMjU1KTsgXG5cbn1cbi5jbG9zZV9idG46aG92ZXJ7XG5cdGN1cnNvcjogcG9pbnRlcjtcbn1cbiNkaWFsb2dib3ggPiBkaXYgPiAjZGlhbG9nYm94Ym9keXsgXG4gIGJhY2tncm91bmQ6IzE5MTkxOTsgXG4gIHBhZGRpbmc6MjBweDsgXG4gIGNvbG9yOiNGRkY7IFxuICBmb250LXNpemU6IDI0cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIGxpbmUtaGVpZ2h0OiAyOHB4O1xufVxuXG4jZGlhbG9nYm94ID4gZGl2ID4gI2RpYWxvZ2JveGZvb3R7IFxuICBiYWNrZ3JvdW5kOiMxOTE5MTk7IFxuICBwYWRkaW5nOjEwcHg7IFxuICB0ZXh0LWFsaWduOnJpZ2h0OyBcbn1cblxuLyojZW5kcmVnaW9uIEFsZXJ0Ki9cblxuLyo9IENvbmZpcm0gQm94ICovXG5cbiNjb25maXJtLXdyYXBwZXIge1xuXHR3aWR0aDogMTAwJTtcblx0cG9zaXRpb246IGZpeGVkO1xuXHR0b3A6IDA7XG5cdGxlZnQ6IDA7XG5cdHotaW5kZXg6IDEwMDAwMDA7XG5cdGJhY2tncm91bmQ6ICMwMDA7XG5cdGRpc3BsYXk6IG5vbmU7XG5cdHRyYW5zaXRpb246IG9wYWNpdHkgMXMgZWFzZS1pbjtcbn1cblxuI2NvbmZpcm0tYm94IHtcblx0d2lkdGg6IDUwMHB4O1xuXHRiYWNrZ3JvdW5kOiAjMTkxOTE5O1xuXHRtaW4taGVpZ2h0OiAxNTBweDtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDQwJTtcblx0bGVmdDogNTAlO1xuXHR0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlKTtcbn1cblxuI2NvbmZpcm0tYnV0dG9ucyB7XG5cdFxuXHR3aWR0aDogMTAwJTtcblx0dGV4dC1hbGlnbjogY2VudGVyO1xuXHRib3R0b206IDA7XG5cdGxlZnQ6IDA7XG5cdHBhZGRpbmctYm90dG9tOiAxZW07XG5cdGRpc3BsYXk6IGZsZXg7XG5cdGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG5cdHBhZGRpbmc6IDIwcHg7XG59XG5cbiNjb25maXJtLWJ1dHRvbnMgYnV0dG9uIHtcbmNvbG9yOiAjZmZmO1xuXHRiYWNrZ3JvdW5kOiAjNzI3MjcyO1xuXHRib3JkZXI6IG5vbmU7XG4gICAgYm9yZGVyLXJhZGl1czogN3B4O1xuICAgIHBhZGRpbmc6IDhweCAzMHB4O1xuICAgIGZvbnQtc2l6ZTogMThweDtcblx0Y3Vyc29yOiBwb2ludGVyO1xuXHRcbn1cbiNjb25maXJtLWJ1dHRvbnMgI2NvbmZpcm0tb2t7XG5cdG1hcmdpbi1yaWdodDogN3B4O1xuXHRiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQodG8gcmlnaHQsICMxMTg0ZDMsICMwMDhjZDEsICMwMDk0Y2UsICMwMDliYzksICMwMGExYzMsICMwMGE3YzIsICMwMGFkYzEsICMwMGIyYmUsICMwMGJhYzAsICMwMGMyYzAsICMwMGM5YmYsICMwMGQxYmQpO1xuXHRcbn1cbiNjb25maXJtLWhlYWRlciB7XG5cdC8qIHRleHQtYWxpZ246IGNlbnRlcjsgKi9cblx0Zm9udC1zaXplOiAyNHB4O1xuXHRmb250LXdlaWdodDogNTAwO1xuXHRjb2xvcjogI2ZmZjtcblx0bWFyZ2luOiAyMHB4IDIwcHggMzBweDtcblx0bGluZS1oZWlnaHQ6IDMycHg7XG59XG4uYnRuX21pbmltaXplIHtcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHRib3R0b206IDUwcHg7XG5cdGxlZnQ6IDUwcHg7XG5cdGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLmJ0bl9taW5pbWl6ZXtcblx0ZGlzcGxheTogbm9uZTtcbn1cblxuXG5AbWVkaWEgKG1heC13aWR0aDoxMDI0cHgpIHtcbi50aW1lLCAuZGF0ZV9zZWMgLmRhdGV7XG5cdGZvbnQtc2l6ZTogMTVweDtcbn1cbi5kYXRlX3NlYyAuZGF0ZSB7XG5cdGZvbnQtc2l6ZTogMTVweDtcbn1cbi5maXhlZF9tZW51X2RpdiAuaGVsbG9fbWVzc2FnZXtcblx0XHRmb250LXNpemU6IDE4cHg7XG59XG4ubG9jYWxWaWRlb05hbWUsIC5oZWxsb19tZXNzYWdlLCAudGV4dF9uYW1le1xuXHRmb250LXNpemU6IDE4cHg7XG5cdFxufVxuLmxvY2FsVmlkZW9OYW1le1xuXHRoZWlnaHQ6IDIzcHg7XG5cdFxufVxuLnRpbWV7XG5cdHdpZHRoOiA0NXB4O1xufVxuLmJveHtcblx0bGVmdDogMTEwcHg7XG59XG4uZGF0ZV9zZWMgI3ByaW50RGF0ZSB7XG4gICAgbWFyZ2luOiAwcHggNXB4O1xufVxuLmFycm93X2JhY2sge1xuICAgIG1hcmdpbi1yaWdodDogMTVweDtcbn1cbi5maXhlZF9tZW51X2RpdiB7XG4gICAgcGFkZGluZzogNXB4IDI1cHg7fVxuXHQudGV4dF9uYW1le1xuXHRcdGZvbnQtc2l6ZTogMThweCFpbXBvcnRhbnQ7XG5cdFx0aGVpZ2h0OiBhdXRvIWltcG9ydGFudDtcblx0fVxuXHQuaG9zdF90ZXh0e1xuXHRcdGZvbnQtc2l6ZTogMTVweCFpbXBvcnRhbnQ7XG5cdH1cblx0LmF1ZF9pY29ue1xuXHRcdHdpZHRoOiAxNXB4IWltcG9ydGFudDtcblx0fVxufVxuQG1lZGlhIChtYXgtd2lkdGg6ODAwcHgpIHtcblx0LmxvY2FsVmlkZW9OYW1le1xuXHRcdGhlaWdodDogMjNweDtcblx0XHR3aGl0ZS1zcGFjZTogbm93cmFwO1xuXHRcdG92ZXJmbG93OmhpZGRlbiAhaW1wb3J0YW50O1xuXHRcdHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuXHRcdHdpZHRoOiA4MHB4O1xuXHR9XG5cdC8qIC5sb2NhbFZpZGVvTmFtZTpob3Zlcntcblx0XHR3aWR0aDogYXV0bztcblx0fSAqL1xufVxuLm1vYmlsZS1maXhlZC1kaXZ7XG5cdGRpc3BsYXk6IG5vbmU7XG59XG5cbkBtZWRpYShtYXgtd2lkdGg6NTc1cHgpe1xuXHQubW9iaWxlLWZpeGVkLWRpdntcblx0XHRkaXNwbGF5OiBibG9jaztcblx0fVxuXHQud2ViX2ljb25zLCAudGltZSwgI2xvY2FsX3YsICNsb2NhbF9hLCAjcGluX2ltZ3tcblx0XHRkaXNwbGF5OiBub25lO1xuXHR9XG5cdC50ZXh0X25hbWV7XG5cdFx0b3ZlcmZsb3c6aGlkZGVuICFpbXBvcnRhbnQ7XG5cdFx0dGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG5cdFx0Lyogd2lkdGg6IDUwcHg7ICovXG5cdH1cblx0Lm1vYmlsZS1pY29uc3tcblx0XHQvKiBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyAqL1xuXHRcdGhlaWdodDogNzVweDtcblx0XHR3aWR0aDogMTAwJTtcblx0XHRwb3NpdGlvbjogZml4ZWQ7XG5cdFx0Ym90dG9tOiAwcHg7XG5cdFx0ZGlzcGxheTogZmxleDtcblx0XHRqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcblx0XHRhbGlnbi1pdGVtczogY2VudGVyO1xuXHRcdC8qIHBhZGRpbmc6IDgwcHggMHB4IDIwcHg7ICovXG5cdH1cblx0Lm1lbnUgLmRyb3Bkb3duLW1lbnV7XG5cdFx0cGFkZGluZzoyNXB4IDIwcHggMHB4IDI1cHghaW1wb3J0YW50O1xuXHRcdHdpZHRoOiAyMDBweDtcblx0fVxuXHQudXNlcl9pY29ucyBpbWcge1xuXHRcdGhlaWdodDogMjJweDtcblx0XHR3aWR0aDogMjZweDtcblx0fVxuXHQudXNlcl9pY29ucyBkaXYge1xuXHRcdG1hcmdpbi1ib3R0b206IDI1cHg7XG5cdH1cblx0Lm1vYmlsZS1pY29ucyAubW9iX2ljb25ze1xuXHRcdG1hcmdpbjogMHB4IDEwcHg7XG5cdH1cblx0Lm1vYmlsZS1pY29ucyAubW9iX2ljb25zIGltZywgI2Ryb3Bkb3duTWVudUJ1dHRvbiBpbWd7XG5cdFx0d2lkdGg6IDQwcHg7XG5cdH1cblx0Lm1vYmlsZS1pY29ucyAubW9iX2ljb25zIHB7XG5cdFx0Zm9udC1zaXplOiAxMHB4O1xuXHRcdHRleHQtYWxpZ246IGNlbnRlcjtcblx0XHRtYXJnaW4tdG9wOiA1cHg7XG5cdH1cblx0LmVuZF9idXR0b24sIC5zY3JlZW5fc2hhcmUsIC5zdG9wX3NoYXJlLCAuZW5kX2J1dHRvbl9maXhlZCB7XG5cdFx0ZGlzcGxheTogbm9uZSFpbXBvcnRhbnQ7XG5cdH1cblx0LmxvY2FsVmlkZW8sIC5yZW1vdGVfdmlkZW97XG5cdFx0b2JqZWN0LWZpdDogY292ZXI7XG5cdFx0dG9wOiA1MCU7XG5cdFx0dHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuXHR9XG5cdC5yZW1vdGVfdmlkZW97XG5cdFx0LyogdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01NiUpOyAqL1xuXHR9XG5cdC52aWRlb3NfZGlzcGxheSB7XG5cdFx0LyogaGVpZ2h0OiBjYWxjKDEwMHZoIC0gMTAwcHgpOyAqL1xuXHRcdGhlaWdodDogODh2aDtcblx0fVxuXHQuZHJhZ1ggLmxvY2FsVmlkZW9UZW1we1xuXHRcdHdpZHRoOiAxMjBweDtcblx0XHRoZWlnaHQ6IDEyMHB4O1xuXHRcdHRvcDogNTAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNTAlKTtcblx0fVxuXHQuZml4ZWRfbWVudV9kaXZ7XG5cdFx0YmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG5cdFx0aGVpZ2h0OiAxMHZoO1xuXHR9XG5cdC5maXhlZF9tZW51X2RpdiAuaGVsbG9fbWVzc2FnZSwgLmFsbF91c2VyX2ljb25zIC5pY29ucyBwLCAubG9jYWxWaWRlb05hbWUsIC5tb2JpbGUtaWNvbnMgLm1vYl9pY29ucyBwLCAubWFya19pY29ue1xuXHRcdGNvbG9yOiAjZmZmO1xuXHR9XG5cdC5idG5fbWluaW1pemUge1xuXHRcdGJvdHRvbTogMjAlO1xuXHRcdGxlZnQ6IDUwJTtcblx0XHR0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTUwJSk7XG5cdH1cblx0LnJlbW90ZV90aHVtYm5haWx7XG5cdFx0dG9wOiA0MSUhaW1wb3J0YW50O1xuXHR9XG5cdC5kcmFnWCAubG9jYWxWaWRlb1RlbXAgZGl2LCAjdGh1bWJuYWlsX3RleHQsIC5yZW1vdGVfdGh1bWJuYWlsdGV4dCwgLmRyYWdYMSwgLnJlbW90ZV90aHVtYm5haWwsIC5kcmFnWDEgLmxvY2FsVmlkZW8sIC5kcmFnWDEgLnJlbW90ZV92aWRlb3tcblx0XHR3aWR0aDogMTIwcHghaW1wb3J0YW50O1xuXHRcdGhlaWdodDogMTIwcHghaW1wb3J0YW50O1xuXHR9XG5cdCNtZWRpdW1faWNvbiAjdGh1bWJuYWlsX3RleHR7XG5cdFx0d2lkdGg6IDYwcHghaW1wb3J0YW50O1xuXHRcdGhlaWdodDogNjBweCFpbXBvcnRhbnQ7XG5cdH1cblx0I3JlbW90ZV90ZXh0e1xuXHRcdHRvcDogMTAwcHghaW1wb3J0YW50O1xuXHR9XG5cdCNib2R5X3RleHR7XG5cdFx0LyogdG9wOiA1MCUhaW1wb3J0YW50O1xuXHRcdGxlZnQ6IDAhaW1wb3J0YW50O1xuXHRcdHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNTAlKSFpbXBvcnRhbnQ7XG5cdFx0cGFkZGluZzogMHB4IDIwcHg7ICovXG5cdFx0Zm9udC1zaXplOiAyMHB4O1xuXHR9XG5cdC5kcmFnWDEsIC5idG5fbWluaW1pemV7XG5cdFx0ei1pbmRleDogOTk7XG5cdH1cbi5tZW51X2RpdiAubW9kYWwtYm9keSBoNiB7XG4gICAgZm9udC1zaXplOiAyMHB4O1xufVxuXHQubWVudV9kaXYgLm1vZGFsLWNvbnRlbnR7XG5cdFx0cGFkZGluZzogMzBweDtcblx0fVxuXHQubWVudV9kaXYgLm5vX2J1dHRvbiwgLm1lbnVfZGl2IC55ZXNfYnV0dG9uIHtcblx0XHRmb250LXNpemU6IDE2cHg7XG5cdFx0cGFkZGluZzogN3B4IDM1cHg7XG5cdH1cbi5mb3JtX21vZGFsMXtcbi8qIHdpZHRoOiBhdXRvOyAqL1xucGFkZGluZzogMjBweCAyMHB4O1xuYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG59XG4ubG9nby1kaXZ7XG5cdGRpc3BsYXk6IGJsb2NrIWltcG9ydGFudDtcblx0anVzdGlmeS1jb250ZW50OiBjZW50ZXIhaW1wb3J0YW50O1xufVxuLm1vYl9mb3JtX2xvZ297XG5cdGRpc3BsYXk6IGZsZXg7XG5cdG1hcmdpbjogMCBhdXRvO1xuXHRtYXJnaW4tdG9wOiAzMHB4O1xufVxuLm1vYl9mb3JtX2J0bnMsIC5tb2JfZm9ybV9sb2dve1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlciFpbXBvcnRhbnQ7XG59XG4uam9pbl9mb3JtIGg0e1xuXHRmb250LXNpemU6IDIwcHg7XG59XG4uam9pbl9mb3JtIC5qb2luX2J0biwgLmpvaW5fZm9ybSAuY2xvc2VfYnRuIHtcbiAgICBwYWRkaW5nOiA4cHggMzBweDtcbiAgICBmb250LXNpemU6IDE2cHg7XG59XG59XG5AbWVkaWEobWluLXdpZHRoOjQwMHB4KSBhbmQgKG1heC13aWR0aDo1NzVweCl7XG5cdCNyZW1vdGVfdGV4dHtcblx0XHR0b3A6IDEyMHB4IWltcG9ydGFudDtcblx0fVxuXHQubW9iaWxlLWljb25ze1xuXHRcdC8qIHBhZGRpbmc6IDgwcHggMHB4IDQwcHg7ICovXG5cdH1cbn1cbiNhbm5vdGVfYnV0dG9ue1xuXHRiYWNrZ3JvdW5kLWNvbG9yOiAjNEE1OEJFO1xuXHR3aWR0aDogODBweDtcblx0aGVpZ2h0OiA0MHB4O1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG5cdHRvcDogMTAwcHg7XG5cdHJpZ2h0OiA1MHB4O1xuXHRib3JkZXI6IDBweDtcblx0cGFkZGluZzogNXB4IDEwcHg7XG5cdGNvbG9yOiAjZmZmO1xufVxuLyogLmFjY2VwdF9mb3Jte1xuXHRkaXNwbGF5OiBub25lO1xufSAqL1xuLmZvcm1fbW9kYWxfd3tcblx0cG9zaXRpb246IGFic29sdXRlO1xuXHR0b3A6IDUwJTtcblx0bGVmdDogNTAlO1xuXHR0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLC01MCUpO1xuXHRiYWNrZ3JvdW5kLWNvbG9yOiAjMTkxOTE5O1xuXHR3aWR0aDogNjAwcHg7XG5cdHBhZGRpbmc6MzBweCA0MHB4O1xuXHR6LWluZGV4OiA5OTk5OTtcbiAgfVxuICAuY2xvc2VfYiwgLmpvaW57XG5cdCAgICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQoXG45MGRlZ1xuLCMxMTg0ZDMsIzAwOGNkMSwjMDA5NGNlLCMwMDliYzksIzAwYTFjMywjMDBhN2MyLCMwMGFkYzEsIzAwYjJiZSwjMDBiYWMwLCMwMGMyYzAsIzAwYzliZiwjMDBkMWJkKTtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgYm9yZGVyLXJhZGl1czogN3B4O1xuICAgIHBhZGRpbmc6IDEwcHggMzVweDtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gIH1cbiAgLmNsb3NlX2I6aG92ZXIsIC5qb2luOmhvdmVye1xuXHRjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgLmNsb3NlX2J7XG5cdGJhY2tncm91bmQtaW1hZ2U6IG5vbmU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzcyNzI3MjtcbiAgICBtYXJnaW4tcmlnaHQ6IDE1cHg7XG4gIH1cbiAgLmZvcm1fbW9kYWxfdyBoNHtcblx0cGFkZGluZzogMjVweCAwcHggMzBweCAwcHg7XG5cdCAgY29sb3I6ICNmZmY7XG5cdCAgZm9udC1zaXplOiAyMnB4O1xuICB9XG4gIC5jbG9zZV9pY29ue1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IGVuZDtcblx0bWFyZ2luLWxlZnQ6IGF1dG87XG4gIH1cbiAgLmJne1xuXHRwb3NpdGlvbjogZml4ZWQ7XG5cdCAgYmFja2dyb3VuZC1jb2xvcjogIzAwMDtcblx0ICBvcGFjaXR5OiAwLjU7XG5cdCAgd2lkdGg6IDEwMCU7XG5cdCAgaGVpZ2h0OiAxMDAlO1xuXHQgIHRvcDogMDtcblx0ICBsZWZ0OiAwO1xuXHQgIHotaW5kZXg6IDEwMDAyO1xuICB9XG4gIC5jbG9zZV9pY29uOmhvdmVye1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgLmFfYntcblx0ICBkaXNwbGF5OiBub25lO1xuICB9XG4gICN3aGl0ZWJvYXJkX2RlY2xpbmV7XG5cdCAgcGFkZGluZzogNDBweDtcblx0ICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTkxOTE5O1xuXHQgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcblx0ICB0b3A6IDUwJTtcblx0ICBsZWZ0OiA1MCU7XG5cdCAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwtNTAlKTtcblx0ICB6LWluZGV4OiA5OTk5O1xuXHQgIHdpZHRoOiA1MDBweDtcbiAgfVxuICAjcmVxdWVzdF93e1xuXHRwb3NpdGlvbjogYWJzb2x1dGU7XG5cdGJhY2tncm91bmQtY29sb3I6ICMxOTE5MTk7XG5cdHRvcDogNTAlO1xuXHRsZWZ0OiA1MCU7XG5cdHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsLTUwJSk7XG5cdHBhZGRpbmc6IDQwcHg7XG5cdHotaW5kZXg6IDk5OTk7XG5cdHdpZHRoOiA1MDBweDtcblx0cGFkZGluZy10b3A6IDgwcHg7XG4gIH1cbiAgLmRlY2xpbmVfdGV4dCBoNHtcblx0ICBtYXJnaW4tdG9wOiAyMHB4O1xuXHQgIGNvbG9yOiAjZmZmO1xuXHQgIGZvbnQtc2l6ZToyMHB4O1xuXHQgIC8qIHRleHQtdHJhbnNmb3JtOmNhcGl0YWxpemU7ICovXG4gIH1cbiAgLmFfYiBpbWd7XG5cdCAgd2lkdGg6IGF1dG87XG4gIH1cbiBAbWVkaWEgKG1heC13aWR0aDoxMjAwcHgpe1xuXHQuaWNvbnMxIGltZyB7XG5cdFx0d2lkdGg6IDI1cHg7XG5cdH1cblx0LmZpeGVkX21lbnVfZGl2IHtcblx0XHRwYWRkaW5nOiAyNXB4IDI1cHg7XG5cdH1cblx0LmVuZF9idXR0b24gaW1ne1xuICAgIHdpZHRoOiAzMHB4O1xuXHR9XG4gfVxuIC8qIHBvcHVwcyAqL1xuIC5uYW1lX21haW5fZGl2e1xuXHQgZGlzcGxheTogZmxleDtcblx0IGp1c3RpZnktY29udGVudDogY2VudGVyO1xuXHQgYWxpZ24taXRlbXM6IGNlbnRlcjtcblx0IGNvbG9yOiAjZmZmO1xuXHQgbWFyZ2luOiAwIGF1dG87XG4gfVxuIC5tX2Rpdntcblx0ZGlzcGxheTogZmxleDtcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcblx0anVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuXHRwb3NpdGlvbjogcmVsYXRpdmU7XG5cdG1hcmdpbi1ib3R0b206IDQwcHg7XG5cdHBhZGRpbmc6IDBweCA0MHB4O1xuIH1cbiAuZGl2X257XG5cdHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IC0xNXB4O1xuICAgIG1hcmdpbi1sZWZ0OiAtMTBweDtcbiB9XG4gI25hbWVzX2Rpdl90ZXh0e1xuXHQgdGV4dC10cmFuc2Zvcm06IGNhcGl0YWxpemU7XG5cdCBtYXJnaW4tbGVmdDogMjBweDtcblx0IGZvbnQtc2l6ZTogMThweDtcbiB9XG4gLmRlY2xpbmVfaWNvbntcblx0IGRpc3BsYXk6IGZsZXg7XG5cdCBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcblx0IG1hcmdpbjogMzBweCBhdXRvIDMwcHg7XG5cdCBcbiB9XG4gI21lZGl1bV9pY29uX3J7XG5cdCBoZWlnaHQ6IDM1cHg7XG5cdCB3aWR0aDogMzVweDtcblx0IGJvcmRlci1yYWRpdXM6IDUwJTtcblx0IHRleHQtYWxpZ246IGNlbnRlcjtcbiB9XG4gI3RodW1ibmFpbF90ZXh0X3J7XG5cdCBoZWlnaHQ6IDM1cHg7XG5cdCB3aWR0aDogMzVweDtcblx0IHRleHQtYWxpZ246IGNlbnRlcjtcblx0IGZvbnQtc2l6ZTogMTZweDtcblx0IGNvbG9yOiAjZmZmO1xuXHQgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcblx0IGRpc3BsYXk6IGdyaWQ7XG5cdCBhbGlnbi1pdGVtczogY2VudGVyO1xuIH1cbiAjbWVkaXVtX2ljb25fbntcblx0aGVpZ2h0OiA2MHB4O1xuXHR3aWR0aDogNjBweDtcblx0Ym9yZGVyLXJhZGl1czogNTAlO1xuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XG4gfVxuICN0aHVtYm5haWxfdGV4dF9ue1xuXHRoZWlnaHQ6IDYwcHg7XG5cdHdpZHRoOiA2MHB4O1xuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XG5cdGZvbnQtc2l6ZTogMjBweDtcblx0Y29sb3I6ICNmZmY7XG5cdHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG5cdGRpc3BsYXk6IGdyaWQ7XG5cdGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gfVxuIC5qb2luX2Rpdntcblx0IG1hcmdpbi10b3A6IDIwcHg7XG4gfVxuIC5yX3BhdGh7XG5cdHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IC00MHB4O1xuICAgIGxlZnQ6IDM1cHg7XG4gfVxuIC5yX2Rpdntcblx0IHBvc2l0aW9uOiByZWxhdGl2ZTtcbiB9XG4gQG1lZGlhKG1heC13aWR0aDo1NzVweCl7XG5cdCNyZXF1ZXN0X3csICN3aGl0ZWJvYXJkX2RlY2xpbmUsIC5mb3JtX21vZGFsX3d7XG5cdFx0d2lkdGg6IDMwMHB4O1xuXHR9XG5cdC5kZWNsaW5lX3RleHQgaDQsIC5mb3JtX21vZGFsX3cgaDR7XG5cdFx0Zm9udC1zaXplOiAxOHB4O1xuXHR9XG5cdC5mb3JtX21vZGFsX3cgaDR7XG5cdFx0bGluZS1oZWlnaHQ6IDI4cHg7XG5cdH1cblx0Lm1fZGl2e1xuXHRcdHBhZGRpbmc6IDBweDtcblx0fVxuXHQucl9wYXRoe1xuXHRcdGxlZnQ6IDVweDtcblx0XHR3aWR0aDogMTUwcHg7XG5cdCB9XG5cdCAuY2xvc2VfYiwgLmpvaW4ge1xuXHRcdGZvbnQtc2l6ZTogMTZweDtcblx0XHRwYWRkaW5nOiA3cHggMzBweDtcblx0fVxuXHQjbWVkaXVtX2ljb25fbiwgI3RodW1ibmFpbF90ZXh0X257XG5cdFx0aGVpZ2h0OiAzNXB4O1xuXHR3aWR0aDogMzVweDtcblx0Zm9udC1zaXplOiAxOHB4O1xuXHR9XG5cdCN3aGl0ZWJvYXJkX2RlY2xpbmUge1xuXHRcdHBhZGRpbmc6IDIwcHg7fVxuXHRcdC5kZWNsaW5lX2ljb24ge1xuXHRcdFx0bWFyZ2luOiAyMHB4IGF1dG8gMjBweDtcblx0XHR9XG5cdFx0LmNsb3NlX2ljb257XG5cdFx0XHR3aWR0aDogMTVweDtcblx0XHR9XG4gfVxuIl19 */"], encapsulation: 2 });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](MeetingComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"],
        args: [{
                selector: 'app-meeting',
                templateUrl: './meeting.component.html',
                styleUrls: ['./meeting.component.css'],
                encapsulation: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewEncapsulation"].None,
                providers: [_socketio_service__WEBPACK_IMPORTED_MODULE_2__["SocketioService"]]
            }]
    }], function () { return [{ type: _socketio_service__WEBPACK_IMPORTED_MODULE_2__["SocketioService"] }, { type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ChangeDetectorRef"] }, { type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ElementRef"] }, { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__["Router"] }]; }, null); })();


/***/ }),

/***/ "Sy1n":
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/*! exports provided: AppComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppComponent", function() { return AppComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _socketio_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./socketio.service */ "bgkY");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "tyNb");





class AppComponent {
    constructor(ss) {
        this.ss = ss;
        this.title = 'webrtcAngular';
    }
}
AppComponent.ɵfac = function AppComponent_Factory(t) { return new (t || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_socketio_service__WEBPACK_IMPORTED_MODULE_1__["SocketioService"])); };
AppComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: AppComponent, selectors: [["app-root"]], features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵProvidersFeature"]([_socketio_service__WEBPACK_IMPORTED_MODULE_1__["SocketioService"]])], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterOutlet"]], styles: ["\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhcHAuY29tcG9uZW50LmNzcyJ9 */"] });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](AppComponent, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"],
        args: [{
                selector: 'app-root',
                templateUrl: './app.component.html',
                styleUrls: ['./app.component.scss'],
                providers: [_socketio_service__WEBPACK_IMPORTED_MODULE_1__["SocketioService"]]
            }]
    }], function () { return [{ type: _socketio_service__WEBPACK_IMPORTED_MODULE_1__["SocketioService"] }]; }, null); })();


/***/ }),

/***/ "ZAI4":
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/*! exports provided: AppModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppModule", function() { return AppModule; });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app-routing.module */ "vY5A");
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app.component */ "Sy1n");
/* harmony import */ var _view_view_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./view/view.component */ "FJD2");
/* harmony import */ var _meeting_meeting_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./meeting/meeting.component */ "JDYz");







class AppModule {
}
AppModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: AppModule, bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"]] });
AppModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ factory: function AppModule_Factory(t) { return new (t || AppModule)(); }, providers: [], imports: [[
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
            _app_routing_module__WEBPACK_IMPORTED_MODULE_2__["AppRoutingModule"]
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](AppModule, { declarations: [_app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"],
        _view_view_component__WEBPACK_IMPORTED_MODULE_4__["ViewComponent"],
        _meeting_meeting_component__WEBPACK_IMPORTED_MODULE_5__["MeetingComponent"]], imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
        _app_routing_module__WEBPACK_IMPORTED_MODULE_2__["AppRoutingModule"]] }); })();
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵsetClassMetadata"](AppModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"],
        args: [{
                declarations: [
                    _app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"],
                    _view_view_component__WEBPACK_IMPORTED_MODULE_4__["ViewComponent"],
                    _meeting_meeting_component__WEBPACK_IMPORTED_MODULE_5__["MeetingComponent"],
                ],
                imports: [
                    _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
                    _app_routing_module__WEBPACK_IMPORTED_MODULE_2__["AppRoutingModule"]
                ],
                providers: [],
                bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_3__["AppComponent"]]
            }]
    }], null, null); })();


/***/ }),

/***/ "bgkY":
/*!*************************************!*\
  !*** ./src/app/socketio.service.ts ***!
  \*************************************/
/*! exports provided: SocketioService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SocketioService", function() { return SocketioService; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var socket_io_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! socket.io-client */ "gFX4");
/* harmony import */ var socket_io_client__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(socket_io_client__WEBPACK_IMPORTED_MODULE_1__);



class SocketioService {
    // mytoken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0eXBlIjoidXNlciIsImFjY2VzcyI6WyJyZWFkIiwid3JpdGUiXSwiZGF0YSI6eyJmaXJzdF9uYW1lIjoiY2hhbm5lbCIsImxhc3RfbmFtZSI6ImFkbWluIiwibW9iaWxlIjoiMjM0NTY3ODkyMyIsInByaW1hcnlfbGFuZ3VhZ2UiOiJlbiIsImtub3duX2xhbmd1YWdlIjpbXSwiY2hhdF9jb3VudCI6MCwic3RhdHVzIjp0cnVlLCJvbmxpbmUiOnRydWUsIl9pZCI6IjVlOTE4MjljMGJmOWM4Mzg2MjQ1ZGZjYSIsInVzZXJuYW1lIjoiY2hhbm5lbCIsImVtYWlsIjoiY2hhbm5lbEBnbWFpbC5jb20iLCJwYXNzd29yZCI6IiQyYSQxMCRsbjdScDh3VHVIMExxcDJMZ1BBMDZ1SXBCbDUvTWNOZWk3c2VLUWZQSnhBZ3RmemRRbG94SyIsInJvbGUiOnsiX2lkIjoiNWU4MWE4NzJiMTBhNzI1ZDRiYTQ4NGI1IiwibmFtZSI6IkFkbWluIiwidHlwZSI6ImFkbWluIiwiY3JlYXRlZF9hdCI6IjIwMjAtMDMtMzBUMDg6MDY6MTAuMTQ0WiIsInVwZGF0ZWRfYXQiOiIyMDIwLTAzLTMwVDA4OjA2OjEwLjE0NFoifSwiZGVwYXJ0bWVudCI6eyJuYW1lIjoidGVjaG5pY2FsIiwiZGVmYXVsdCI6ZmFsc2UsIl9pZCI6IjVlYzc1ZTBhODgyMjI1MTI2NzYwNDE4YiIsIm9yZ2FuaXphdGlvbiI6IjVlOTE4MjU1MGJmOWM4Mzg2MjQ1ZGZhZSIsImNvbG9yX2NvZGUiOiIjNDM5ODlFIiwiY3JlYXRlZF9hdCI6IjIwMjAtMDUtMjJUMDU6MDc6MjIuNjk4WiIsInVwZGF0ZWRfYXQiOiIyMDIwLTA1LTIyVDA1OjA3OjIyLjY5OFoifSwib3JnYW5pemF0aW9uIjp7ImFjdGl2ZSI6dHJ1ZSwiY3VycmVudF9pbmRleCI6MCwiX2lkIjoiNWU5MTgyNTUwYmY5YzgzODYyNDVkZmFlIiwibmFtZSI6ImNoYW5uZWwiLCJjbGllbnRfaWQiOiIyYjU3YjQ1ZC1iNjZjLTRjYjgtOTM2NC1iMmZiZmFlMjcwOTQiLCJvcmdfaWQiOiJPUkc5NjA3OTYiLCJvcmdfc2V0dGluZ3MiOnsibWluX3Jlc3BvbnNlX3RpbWUiOjYwLCJidXNpbmVzc19ob3VycyI6eyJhd2F5X21lc3NhZ2UiOiJIZXksIHNvcnJ5IGFsbCBhZ2VudHMgYXJlIG9mZmxpbmUiLCJ0aW1lWm9uZSI6IkFzaWEvS29sa2F0YSIsInR5cGUiOiIyNC83In0sImN1c3RvbV9lbWFpbF9kb21haW4iOnsiZG9tYWluX3ZlcmlmaWVkIjpmYWxzZSwiZG9tYWluIjpudWxsLCJ0eHRWYWx1ZSI6bnVsbCwiZW1haWxfaWQiOm51bGx9LCJwcmVfY2hhdF9mb3JtIjp7ImVuYWJsZWQiOmZhbHNlLCJmb3JtIjp7Im1lc3NhZ2UiOiJmaWxsIHRoZSBmb3JtIiwidHlwZSI6ImZvcm0iLCJuYW1lIjoiTmFtZSBvZiB0aGUgZm9ybSIsImZpZWxkcyI6W3sidHlwZSI6InRleHQiLCJsYWJlbCI6IkZpcnN0IE5hbWUiLCJpc1JlcXVpcmVkIjp0cnVlfSx7InR5cGUiOiJ0ZXh0IiwibGFiZWwiOiJMYXN0IE5hbWUiLCJpc1JlcXVpcmVkIjp0cnVlfSx7InR5cGUiOiJudW1iZXIiLCJsYWJlbCI6IlBob25lIE51bWJlciIsImlzUmVxdWlyZWQiOnRydWV9LHsidHlwZSI6ImVtYWlsIiwibGFiZWwiOiJFbWFpbCIsImlzUmVxdWlyZWQiOnRydWV9XSwibGFuZ3VhZ2UiOiJlbiJ9fSwibWF0Y2hfc3RyaWN0bmVzcyI6ImxldmVsNSIsImVuYWJsZV91c2VySW50cmVzdCI6dHJ1ZSwic3VwcG9ydGVkX2xhbmd1YWdlcyI6W3sibm90YXRpb24iOiJ0ZSIsIm5hbWUiOiJ0ZWx1Z3UifSx7Im5vdGF0aW9uIjoiaGkiLCJuYW1lIjoiaGluZGkifSx7Im5vdGF0aW9uIjoiYXIiLCJuYW1lIjoiYXJhYmljIn0seyJub3RhdGlvbiI6ImVuIiwibmFtZSI6ImVuZ2xpc2gifSx7Im5vdGF0aW9uIjoiZnIiLCJuYW1lIjoiZnJlbmNoIn0seyJub3RhdGlvbiI6ImJuIiwibmFtZSI6ImJlbmdhbGkifSx7Im5vdGF0aW9uIjoidGEiLCJuYW1lIjoidGFtaWwifSx7Im5vdGF0aW9uIjoiZGUiLCJuYW1lIjoiZ2VybWFuIn0seyJub3RhdGlvbiI6Im1zIiwibmFtZSI6Im1hbGF5In0seyJub3RhdGlvbiI6ImlkIiwibmFtZSI6ImluZG9uZXNpYW4ifSx7Im5vdGF0aW9uIjoiZXMiLCJuYW1lIjoic3BhbmlzaCJ9LHsibm90YXRpb24iOiJzdyIsIm5hbWUiOiJzd2FoaWxpIn0seyJub3RhdGlvbiI6Imh1IiwibmFtZSI6Imh1bmdhcmlhbiJ9LHsibm90YXRpb24iOiJ6aCIsIm5hbWUiOiJjaGluZXNlIn0seyJub3RhdGlvbiI6InJ1IiwibmFtZSI6InJ1c3NpYW4ifSx7Im5vdGF0aW9uIjoicHQiLCJuYW1lIjoicG9ydHVndWVzZSJ9XSwic2VsZWN0ZWRfbGFuZ3VhZ2UiOiJ0ZSIsImVuYWJsZV9tbFJlY29tbWVuZGF0aW9ucyI6ZmFsc2UsImN1cnJlbnRfaW5kZXgiOjAsImNoYXRfcm91dGluZyI6eyJyb3V0aW5nIjp7InR5cGUiOiJicm9hZGNhc3QiLCJ0aHJvdHRsaW5nIjp0cnVlLCJtYXhfY2hhdCI6MTB9LCJxdWV1ZSI6eyJtYXhfd2FpdF90aW1lIjozMDAsIm1lc3NhZ2UiOiJVbmZvcnR1bmF0ZWx5LCBXZSBkb250IGhhdmUgYW55b25lIGF2YWlsYWJsZSBvbmxpbmUgcmlnaHQgbm93IHRvIHBpY2sgdGhpcyB1cC5NeSBzaW5jZXJlc3QgYXBvbG9naWVzLldlIHdpbGwgbG9vayBhdCB0aGlzIGFuZCByZXNwb25kIGFzIHNvb24gYXMgcG9zc2libGUuIn0sInJlX2Fzc2lnbiI6eyJlbmFibGVkIjpmYWxzZSwibWF4X3dhaXRfdGltZSI6MX19LCJlbmNyeXB0aW9uX2tleSI6eyJnZW5lcmF0ZWQiOmZhbHNlLCJwdWJsaWNfa2V5IjpudWxsfSwiX2lkIjoiNWU5MTgyNTUwYmY5YzgzODYyNDVkZmFkIiwiY3JlYXRlZF9hdCI6IjIwMjAtMDQtMTFUMDg6Mzk6NDkuMjY1WiIsInVwZGF0ZWRfYXQiOiIyMDIwLTEyLTI5VDA5OjUwOjQyLjc1NVoifSwiY3JlYXRlZF9hdCI6IjIwMjAtMDQtMTFUMDg6Mzk6NDkuMjcwWiIsInVwZGF0ZWRfYXQiOiIyMDIwLTEyLTE1VDA0OjA3OjIzLjU0NloifSwiY3JlYXRlZF9hdCI6IjIwMjAtMDQtMTFUMDg6NDE6MDAuOTY0WiIsInVwZGF0ZWRfYXQiOiIyMDIwLTEyLTMwVDA5OjU4OjA4LjI4NFoifSwiaWF0IjoxNjA5MzIyMjg4LCJleHAiOjE2MDk0MDg2ODh9.4x_FrZf7k1_w1dXiT_GDoeIC--FlEWwQvSayrm9bRGA"
    constructor() {
        this.socket = socket_io_client__WEBPACK_IMPORTED_MODULE_1__('http://localhost:3034', {
            jsonp: false,
            transports: ['websocket'],
            autoConnect: true
        });
    }
}
SocketioService.ɵfac = function SocketioService_Factory(t) { return new (t || SocketioService)(); };
SocketioService.ɵprov = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({ token: SocketioService, factory: SocketioService.ɵfac, providedIn: 'root' });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](SocketioService, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Injectable"],
        args: [{
                providedIn: 'root'
            }]
    }], function () { return []; }, null); })();


/***/ }),

/***/ "vY5A":
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/*! exports provided: AppRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function() { return AppRoutingModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _view_view_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./view/view.component */ "FJD2");
/* harmony import */ var _meeting_meeting_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./meeting/meeting.component */ "JDYz");






const routes = [
    { path: '', redirectTo: 'view', pathMatch: 'full' },
    { path: 'view', component: _view_view_component__WEBPACK_IMPORTED_MODULE_2__["ViewComponent"] },
    { path: 'meeting/:id', component: _meeting_meeting_component__WEBPACK_IMPORTED_MODULE_3__["MeetingComponent"] },
];
class AppRoutingModule {
}
AppRoutingModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({ type: AppRoutingModule });
AppRoutingModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({ factory: function AppRoutingModule_Factory(t) { return new (t || AppRoutingModule)(); }, imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forRoot(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](AppRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]] }); })();
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵsetClassMetadata"](AppRoutingModule, [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"],
        args: [{
                imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forRoot(routes)],
                exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]]
            }]
    }], null, null); })();


/***/ }),

/***/ "zUnb":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ "AytR");
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ "ZAI4");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");




if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__["environment"].production) {
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["enableProdMode"])();
}
_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["platformBrowser"]().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"])
    .catch(err => console.error(err));


/***/ }),

/***/ "zn8P":
/*!******************************************************!*\
  !*** ./$$_lazy_route_resource lazy namespace object ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(function() {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = "zn8P";

/***/ })

},[[0,"runtime","vendor"]]]);
//# sourceMappingURL=main.js.map
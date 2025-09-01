"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = exports.ShowStaticMarkup = void 0;
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime/helpers/getPrototypeOf"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime/helpers/inherits"));
var _react = _interopRequireDefault(require("react"));
var _addons = _interopRequireDefault(require("storybook/manager-api"));
var _pretty = _interopRequireDefault(require("pretty"));
var _server = _interopRequireDefault(require("react-dom/server"));
function _callSuper(t, o, e) { return o = (0, _getPrototypeOf2["default"])(o), (0, _possibleConstructorReturn2["default"])(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], (0, _getPrototypeOf2["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
var ShowStaticMarkup = exports.ShowStaticMarkup = /*#__PURE__*/function (_React$Component) {
  function ShowStaticMarkup() {
    (0, _classCallCheck2["default"])(this, ShowStaticMarkup);
    return _callSuper(this, ShowStaticMarkup, arguments);
  }
  (0, _inherits2["default"])(ShowStaticMarkup, _React$Component);
  return (0, _createClass2["default"])(ShowStaticMarkup, [{
    key: "render",
    value: function render() {
      var children = this.props.children;
      var markup = (0, _pretty["default"])(_server["default"].renderToStaticMarkup(children));
      var channel = _addons["default"].getChannel();
      channel.emit('evgenykochetkov/static-markup/show-markup', markup);
      return children;
    }
  }]);
}(_react["default"].Component);
var _default = exports["default"] = {
  addWithStaticMarkup: function addWithStaticMarkup(storyName, story) {
    this.add(storyName, function () {
      return /*#__PURE__*/_react["default"].createElement(ShowStaticMarkup, null, story());
    });
  }
};
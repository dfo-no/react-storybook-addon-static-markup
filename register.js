"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime/helpers/getPrototypeOf"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime/helpers/inherits"));
var _react = _interopRequireDefault(require("react"));
var _addons = _interopRequireDefault(require("storybook/manager-api"));
var _coreEvents = require("storybook/internal/core-events");
var _reactSyntaxHighlighter = _interopRequireDefault(require("react-syntax-highlighter"));
var _hljs = require("react-syntax-highlighter/dist/esm/styles/hljs");
require("core-js/actual");
function _callSuper(t, o, e) { return o = (0, _getPrototypeOf2["default"])(o), (0, _possibleConstructorReturn2["default"])(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], (0, _getPrototypeOf2["default"])(t).constructor) : o.apply(t, e)); }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
var pretty = require('pretty');
var styles = {
  markupPanel: {
    margin: 10,
    fontFamily: 'monospace',
    whiteSpace: 'pre',
    fontSize: 14,
    color: '#444',
    width: '100%',
    overflow: 'auto'
  }
};
var StaticMarkup = /*#__PURE__*/function (_React$Component) {
  function StaticMarkup() {
    var _this;
    (0, _classCallCheck2["default"])(this, StaticMarkup);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, StaticMarkup, [].concat(args));
    _this.state = {
      markup: ''
    };
    _this.onShowStaticMarkup = _this.onShowStaticMarkup.bind(_this);
    return _this;
  }
  (0, _inherits2["default"])(StaticMarkup, _React$Component);
  return (0, _createClass2["default"])(StaticMarkup, [{
    key: "onShowStaticMarkup",
    value: function onShowStaticMarkup(markup) {
      this.setState({
        markup: markup
      });
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;
      var _this$props = this.props,
        channel = _this$props.channel,
        api = _this$props.api;
      channel.on('evgenykochetkov/static-markup/show-markup', this.onShowStaticMarkup);

      // Clear the current state on every story change.
      this.stopListeningOnStory = api.on(_coreEvents.STORY_CHANGED, function () {
        _this2.onShowStaticMarkup('');
      });
    }
  }, {
    key: "render",
    value: function render() {
      var markup = this.state.markup;
      // setting it to true to support past
      // versions of storybook, which might not
      // have active property.
      var _this$props$active = this.props.active,
        active = _this$props$active === void 0 ? true : _this$props$active;
      return active ? /*#__PURE__*/_react["default"].createElement(_reactSyntaxHighlighter["default"], {
        language: "html",
        style: _hljs.docco
      }, pretty(markup)) : null;
    }

    // This is some cleanup tasks when the StaticMarkup panel is unmounting.
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      if (this.stopListeningOnStory) {
        this.stopListeningOnStory();
      }
      this.unmounted = true;
      var _this$props2 = this.props,
        channel = _this$props2.channel,
        api = _this$props2.api;
      channel.removeListener('evgenykochetkov/static-markup/show-markup', this.onShowStaticMarkup);
    }
  }]);
}(_react["default"].Component); // Register the addon with a unique name.
_addons["default"].register('evgenykochetkov/static-markup', function (api) {
  // Also need to set a unique name to the panel.
  _addons["default"].addPanel('evgenykochetkov/static-markup/panel', {
    title: 'Static Markup',
    render: function render(_ref) {
      var active = _ref.active;
      return /*#__PURE__*/_react["default"].createElement(StaticMarkup, {
        channel: _addons["default"].getChannel(),
        api: api,
        active: active
      });
    }
  });
});
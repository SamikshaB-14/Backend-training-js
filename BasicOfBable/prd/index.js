"use strict";

var _express = _interopRequireDefault(require("express"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
// Setting bable with express

// const express = require('express');
//-> not support
var app = (0, _express["default"])();
var port = 3000;
app.get('/', function (req, res) {
  res.send('Hello sam!'); //<- here we will change
});
app.listen(port, function () {
  console.log("Example app listening at http://localhost:3000");
});
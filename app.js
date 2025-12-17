var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
//-----------------------------------------
const mongoose = require("mongoose");


// load models
require("./models/vaccine");

// routes
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var vaccineRouter = require("./routes/vaccineRouter");


var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// 3. Kết nối Database (Sửa tên DB cho đúng đề bài)
// Thay đổi đoạn kết nối của bạn như sau:
mongoose.connect('mongodb+srv://haavatar123_db_user:dkYU83S2traV3MIo@cluster0.5asegw0.mongodb.net/MD20302?retryWrites=true&w=majority')
  .then(() => console.log('>>>>>>>>>> Cloud DB Connected!!!!!!'))
  .catch(err => console.log('>>>>>>>>> DB Error: ', err));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/', vaccineRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

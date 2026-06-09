// api/server.js
const jsonServer = require('json-server');
const server = jsonServer.create();
// 连接到你的 db.json 文件
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
// 将 /api 前缀移除，让接口路径看起来更简洁
server.use('/api', router);

module.exports = server;
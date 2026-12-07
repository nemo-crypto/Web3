# 本地预览中的课程目录链接

[返回课程站配置说明](../README.md#本地课程站)

从仓库根目录运行 `npm ci` 和 `npm start`，打开终端显示的本地地址。直接访问 `/course/` 可以进入完整目录。访问不带尾部斜杠的 `/course` 时，预览服务会跳转到 `/course/` 并保留查询参数。浏览器随后以目录作为基准解析相对链接。

## 验证目录跳转

启动默认端口的服务后，在另一个终端运行以下命令。

~~~sh
curl -I 'http://localhost:4173/course?from=preview'
curl -I 'http://localhost:4173/course/'
~~~

第一次应返回 `308`，且响应头包含 `Location: /course/?from=preview`。第二次应返回 `200`。如果你设置了 `PORT`，用该端口替换示例中的 `4173`。

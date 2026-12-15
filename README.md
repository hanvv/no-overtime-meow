# 《猫不加班》｜浏览器游戏

手机或电脑打开 [在线游戏](https://meow.cattlecome.xyz/)。电脑也可以下载 [单文件离线游戏](dist/猫不加班.html)，用 Chrome 打开。选「打卡上班」，挑一只猫、一个地点和工作强度，再点「确认打卡」。单文件包含插画、引擎和音效，无需登录或安装软件。

## 第一局

建议从「橘猫 · 公司食堂 · 带薪摸鱼」开始。精神不足时进绿圈，或按 Q（手机点「技能」）回血并吸收散落的工资。升到三级的毛线球搭配毛绒玩具，会进化为双球弹射的线团风暴。所有配方均可在标题页的「成就与图鉴」查阅。

| 操作 | 效果 |
|---|---|
| WASD、方向键 | 移动，装备自动攻击 |
| 空格 | 沿移动方向翻滚，可穿过人群 |
| Q | 猫咪专属技能，每只猫不同 |
| E | 怨气满时发疯 6 秒 |
| Esc | 暂停或继续，在档案等页面返回标题 |
| 鼠标 | 升级、购物、锁定、刷新和回收。长列表用滚轮浏览 |

手机用左侧摇杆走位，右侧点按「翻滚」「技能」「发疯」，可同时移动和释放技能；右上角可暂停。竖屏可以直接玩，横屏战斗时画面更大。商店和图鉴可上下滑动。

第 6、12、18 波需要击退领导。标准模式击退饼总后下班，无尽模式保留本局成长进入下一天。普通波共 625 秒，三场首领战与波间选择另计。打开新窗口或切出战斗会自动暂停。

**刷新或返回标题会结束当前一局。** 浏览器本地保存音效、选角、场地、强度、无尽偏好、图鉴、成就、同事昵称和纪录。禁用存储时仅在当前页面保留。离线文件的存储空间可能随路径或浏览器变化。

[封面](docs/title.png) · [今日排班](docs/setup.png) · [年会舞台](docs/battle.png) · [商店](docs/shop.png) · [进化图鉴](docs/archive.png)

## 从源码运行

用 Node.js 24 和 npm 在项目根目录执行。首次安装需要访问锁文件里的 npm 镜像。

```bash
npm ci --include=optional
npm run dev
```

开发时访问终端显示的地址。构建与测试在同一目录执行，浏览器测试依赖本机安装的 Google Chrome。

```bash
npm test
npm run build
npm run smoke
node tests/mobile.mjs
```

Linux 还可使用 `WEBGL=1 npm run smoke` 验证 SwiftShader 回退到 Canvas。打包脚本会生成静态站点与单文件版本。部署网站时保留整个 dist 目录及[第三方许可](dist/licenses.txt)。

[需求与验收](docs/requirements.md) · [规则和技术设计](docs/design.md) · [验证记录](docs/validation.md)

## GitHub Pages 在线游玩

仓库已配置 [GitHub Actions 部署工作流](.github/workflows/deploy.yml)，每次推送到 `main` 会自动构建并发布 `dist/`。

- 线上地址：<https://meow.cattlecome.xyz/>
- Pages 默认地址：<https://hanvv.github.io/no-overtime-meow/>
- 自定义域名：`meow.cattlecome.xyz`，构建产物中的 [CNAME](public/CNAME) 会随站点一起发布。

域名 DNS 需要配置一条记录：

| 类型 | 名称 | 值 |
|---|---|---|
| CNAME | `meow` | `hanvv.github.io` |

配置完成后等待 GitHub Pages 的 HTTPS 证书签发，并在仓库 Settings → Pages 中勾选 Enforce HTTPS。

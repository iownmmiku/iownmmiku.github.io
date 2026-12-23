---
title: Astrcraft
repo: astrbot_plugin_astrcraft
tagline: 让 AstrBot 的机器人以真实玩家身份进入 Minecraft：自己安排工作、砍树挖矿、盖房种田，饿了吃饭，遇险撤退，还能在游戏里和你聊天。
cover: ../../assets/astrcraft/webui-overview.jpg
coverAlt: Astrcraft 网页控制台的世界总览页（演示数据）
coverPosition: top
thumb: ../../assets/thumbs/astrcraft.webp
order: 3
featured: true
aside: 她在方块世界里过得比我还规律……天黑就回屋睡觉，真的假的。
mood: sleepy
links:
  - label: 下载发布版
    href: https://github.com/iownmmiku/astrbot_plugin_astrcraft/releases/latest
---

## 它是什么

装上之后，AstrBot 的机器人会作为一个玩家连进你的 Minecraft 服务器。没人给她派活的时候，她会看看自己的状态和周围环境，决定接下来做什么：缺工具就去砍树做工具，缺吃的就去收麦子，天黑了回屋睡觉。

你可以在 QQ 里问她"在干嘛"，也可以在游戏聊天里带上她的名字，让她帮忙砍几根木头。

## 她能做什么

- **自主工作**：没人指派任务时自己决定采集、补给和建设，计划按步骤连续执行
- **采集与制作**：砍树、采石、挖矿，按缺口准备木板、工作台、工具和熔炉；镐子中途断了，用随身材料补造一把
- **种田**：只收成熟的作物，有种子就补种；能在基地附近的水源边维护一小块麦田
- **基地生活**：记住房子、床、箱子和工作站，真的进屋、关门、睡觉、存取东西，再出门干活
- **生存**：饿了先吃随身的食物，残血后撤，溺水上浮，被打会还手
- **聊天和记忆**：在游戏里聊天，记住经历、教训和去过的地方（按服务器和维度分开记）

## 做没做完，看世界，不看模型怎么说

这个项目里最重要的一条规矩：**任务算不算完成，看游戏世界的实际状态，不听模型自己汇报。**

模型负责决定"接下来做什么"，真正的动作交给 Mineflayer 客户端执行，服务器校验每一次移动、挖掘、放置、合成和背包变化。一个任务完成没有，看的是她实际站在哪、背包里多了什么、方块有没有变。

语言模型很擅长说"我已经砍好 8 根木头了"，但说了不等于做了，所以验收不交给它。

## 网页控制台

上面那张图就是控制台的世界总览页（图里是演示数据）。控制台在 AstrBot 管理面板里，分世界总览、行动与目标、随身背包、世界记录四页。能看到她真实的血量、饱食度和位置，也能看到她现在打算做什么、在等什么、目标进行到第几步。进服、暂停、急停、指派目标、替她在游戏里说话，也都可以在这里操作。

## 跑起来需要什么

- AstrBot 4.17 以上，配好可用的模型
- Node.js 22 以上，装在 AstrBot 实际运行的环境里
- Minecraft Java 版服务器。目前实测用的是 Paper 1.20.1；默认离线登录，服务器要设 `online-mode=false`

装好插件、在 `engine/` 目录里执行 `npm ci`、填好服务器地址，重载插件后在 QQ 里发：

```text
mc进服
mc她在干嘛
```

完整步骤见[仓库 README](https://github.com/iownmmiku/astrbot_plugin_astrcraft#readme)。

## 现在的边界

已经验证过多条完整的生存链，但开放世界里的长期自主生存还需要更多实测。遇到卡住、重复动作或者结果不对，欢迎[开 Issue](https://github.com/iownmmiku/astrbot_plugin_astrcraft/issues)。

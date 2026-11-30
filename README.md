# 通风测试舱的示踪尾气辨认与复测窗口

fixtures/program.txt 保存现场规程或设备约定。fixtures/records.json 保存与之对应的合成设备记录。

## 交换约定

tick 为秒，浓度为合成微量单位。decay 给出相隔已知时间后旧峰仍可能存在的比例。pulseWanted 与 injected 分开。refLocation 表示真实接通位置，settle 从触点确认计。routes 的 bothReturn 共享腔，BBypass 时 B 不回公共腔。

## 读取资料

fixtures/wire.json 含两次 TCP 连接的分片，十六进制内容拼接后为 UTF-8 的换行分隔 JSON。测试只用回环地址重新传送字节。channel 标明记录种类，session 是来源局部键，record 为原记录。分片边界没有消息含义。

使用 Node.js 24.22.2 和标准库。运行 node --test 核对输入及回环通信，运行 node input.mjs 查看输入摘要。读取入口也接受同结构资料目录。manifest.json 保存现场规程和记录原件的 SHA-256。

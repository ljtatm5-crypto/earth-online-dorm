# 🌍 地球 Online · 宿主个人生活成长管理系统

> 《Web 应用开发》期末大作业（选题二：地球 Online）  
> 基于 **4K 漫画宿舍全景场景交互 + Java Servlet / JSP (EL & JSTL) + JDBC + MySQL 9.0** 构建的个人生活成长记录与激励系统。  
> 🌐 **在线静态体验网址**：https://ljtatm5-crypto.github.io/earth-online-dorm/

---

## ✨ 核心功能

- **漫画宿舍全景互动主场景**：左侧复古手绘扩展墙面（实时石英挂钟、融合个人档案与登录状态卡、软木板导航、白天/夜灯壁挂开关）+ 右侧 4K 漫画宿舍场景，点击图中 **上铺床位 / 书架 / 奖牌 / 电脑 / 篮球 / 双肩书包** 6 大热区即可直达对应业务模块。
- **个人档案与四维雷达**：实时汇总学习、运动、旅游、睡眠四大系统经验值，自动计算等级（每 200 经验升 1 级）、专属称号、SVG 动态四维能力雷达图与 6 枚成就徽章解锁进度。
- **四大生活成长系统（完整 CRUD）**：
  - 💻 **学习系统**：课程/竞赛打卡、分类筛选、25 分钟番茄专注计时器；
  - 🏀 **运动系统**：跑步/马拉松/篮球等运动时长记录、热量估算与体能经验；
  - 🎒 **旅游系统**：已探索城市足迹与计划中旅程管理；
  - 🛏️ **睡眠管理系统**：跨午夜时长与早睡达标判定、近 7 次睡眠时长趋势柱状图。
- **五大实时排行榜**：基于 MySQL 多表聚合的 **成长历史总榜 / 睡神榜 / 自由神榜 / 旅行家榜 / 学霸榜**，支持领奖台展示与当前宿主实时定位。
- **🎖️ 荣誉墙（奖状相册）**：按 **省级 / 校级 / 院级 / 体育赛事** 分类筛选展示奖状与成绩证书，支持点击卡片全屏灯箱大图翻阅、键盘左右切图，以及在线新增、修改与移除。
- **用户认证与主题记忆**：基于 `HttpSession` + SHA-256 密码摘要的登录/注册体系，以及基于 `Cookie` 持久化的白天/夜灯模式切换。

---

## 🛠️ 技术栈

- **后端**：JDK 21 · Jakarta Servlet 6.0 · JSP · Jakarta JSTL 3.0 / EL · JDBC（`PreparedStatement` 防 SQL 注入）
- **数据库**：MySQL 9.0（`earth_online`，含 `yong_hu`、`xue_xi_ji_lu`、`yun_dong_ji_lu`、`lv_you_ji_lu`、`shui_mian_ji_lu`、`rong_yu_qiang` 六张关联表）
- **前端**：HTML5 · CSS3 · 原生 JavaScript（Fetch API + 动态 JSP 片段局部渲染）
- **构建与部署**：Apache Maven 3.9 · Apache Tomcat 10.1

---

## 🚀 本地运行指南

### 1. 初始化数据库
在 MySQL 中导入根目录下的 [`init.sql`](./init.sql)，并创建本地项目账号（或按需修改 [`ShuJuKuGongJu.java`](./src/main/java/edu/gzcc/util/ShuJuKuGongJu.java) 中的数据库连接配置）：

```sql
CREATE USER IF NOT EXISTS 'earth_user'@'localhost' IDENTIFIED BY '123456';
CREATE USER IF NOT EXISTS 'earth_user'@'127.0.0.1' IDENTIFIED BY '123456';
GRANT ALL PRIVILEGES ON earth_online.* TO 'earth_user'@'localhost';
GRANT ALL PRIVILEGES ON earth_online.* TO 'earth_user'@'127.0.0.1';
FLUSH PRIVILEGES;
```

```bash
mysql -u root -p --default-character-set=utf8mb4 < init.sql
```

### 2. 编译打包与部署
```bash
mvn clean package
```
将生成的 `target/earth-online.war` 复制到 Tomcat 10.1 的 `webapps/` 目录并启动 Tomcat（Windows 下也可直接调整路径后运行 `01_build_deploy.cmd`），随后访问：

```
http://localhost:8080/earth-online/
```

---

## 📂 项目目录结构

```text
├── pom.xml                          # Maven 依赖与 WAR 打包配置
├── init.sql                         # MySQL 数据库表结构与初始化数据脚本
├── 01_build_deploy.cmd              # 一键编译部署脚本
├── 02_stop.cmd                      # 停止 Tomcat 脚本
├── 截图/                            # 关键界面运行与配置截图
└── src/main/
    ├── java/edu/gzcc/
    │   ├── util/ShuJuKuGongJu.java  # JDBC 连接与经验值/SHA-256 工具类
    │   ├── model/                   # JavaBean 实体模型
    │   ├── dao/                     # JDBC 数据访问层
    │   └── servlet/                 # MVC 控制器（首页/面板/认证/记录/主题）
    └── webapp/
        ├── index.jsp                # 宿舍全景主入口
        ├── css/style.css            # 全站漫画场景与相册样式
        ├── js/app.js                # 交互调度、灯箱与表单校验
        ├── images/                  # 4K 宿舍主图与荣誉墙证书相册
        └── WEB-INF/
            ├── web.xml              # Web 应用部署描述符
            └── views/*.jsp          # 受保护动态 JSP 视图模板
```

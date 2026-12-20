-- MySQL dump 10.13  Distrib 9.0.1, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: earth_online
-- ------------------------------------------------------
-- Server version	9.0.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `earth_online`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `earth_online` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `earth_online`;

--
-- Table structure for table `lv_you_ji_lu`
--

DROP TABLE IF EXISTS `lv_you_ji_lu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `lv_you_ji_lu` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '旅游记录ID',
  `yong_hu_id` int NOT NULL COMMENT '所属宿主ID',
  `mu_di_di` varchar(80) NOT NULL COMMENT '探索目的地',
  `zhuang_tai` varchar(20) NOT NULL DEFAULT 'done' COMMENT '状态：done已完成 / plan计划中',
  `ji_lu_ri_qi` date NOT NULL COMMENT '出发或计划日期',
  `fei_yong` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '旅行预算或花费(元)',
  `jing_yan_zhi` int NOT NULL COMMENT '探索经验值',
  `bei_zhu` varchar(255) NOT NULL DEFAULT '' COMMENT '行程亮点或攻略',
  `chuang_jian_shi_jian` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `fk_lvyou_yonghu` (`yong_hu_id`),
  CONSTRAINT `fk_lvyou_yonghu` FOREIGN KEY (`yong_hu_id`) REFERENCES `yong_hu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='旅游系统足迹与计划表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lv_you_ji_lu`
--

LOCK TABLES `lv_you_ji_lu` WRITE;
/*!40000 ALTER TABLE `lv_you_ji_lu` DISABLE KEYS */;
INSERT INTO `lv_you_ji_lu` VALUES (1,1,'广州永庆坊 · 西关骑楼夜景','done','2026-11-22',168.00,80,'打卡月亮桥与粤剧艺术博物馆，氛围感拉满','2026-12-19 09:40:27'),(2,1,'珠海情侣路 · 日月贝海风骑行','done','2026-10-03',320.00,80,'沿着海岸线骑行 18 公里看日落','2026-12-19 09:40:27'),(3,1,'重庆洪崖洞 · 山城轻轨跨年行','plan','2027-01-20',1200.00,0,'寒假计划：打卡李子坝穿楼轻轨和南山一棵树','2026-12-19 09:40:27'),(4,2,'深圳大梅沙海滨栈道','done','2026-11-10',210.00,80,'海边徒步拍照','2026-12-19 09:40:27'),(5,3,'苏州平江路与拙政园','done','2026-10-05',680.00,80,'江南园林与评弹体验','2026-12-19 09:40:27'),(6,4,'中国香港','done','2026-08-18',1280.00,80,'维多利亚港夜景、尖沙咀星光大道与太平山顶打卡','2026-12-20 06:09:31'),(7,4,'中国澳门','done','2026-08-19',960.00,80,'大三巴牌坊、官也街美食与氹仔夜景漫步','2026-12-20 06:09:31'),(8,4,'深圳','done','2026-10-03',420.00,80,'深圳湾公园骑行、南山科技园与海滨日落','2026-12-20 06:09:31'),(9,4,'珠海','done','2026-10-05',380.00,80,'情侣路海风漫步、日月贝大剧院与珠海渔女','2026-12-20 06:09:31'),(10,4,'顺德','done','2026-05-02',260.00,80,'清晖园岭南园林、华盖路步行街与顺德双皮奶寻味','2026-12-20 06:09:31'),(11,4,'佛山','done','2026-05-03',220.00,80,'佛山祖庙、岭南天地古街漫游','2026-12-20 06:09:31'),(12,4,'广州','done','2026-11-15',180.00,80,'广州塔、永庆坊、东山口与珠江夜游','2026-12-20 06:09:31'),(13,4,'肇庆','done','2026-11-29',320.00,80,'七星岩山水风光，连续两年出征肇庆半程马拉松','2026-12-20 06:09:31');
/*!40000 ALTER TABLE `lv_you_ji_lu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rong_yu_qiang`
--

DROP TABLE IF EXISTS `rong_yu_qiang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `rong_yu_qiang` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '荣誉主键ID',
  `yong_hu_id` int NOT NULL COMMENT '所属宿主ID',
  `ming_cheng` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '奖项或证书名称',
  `ji_bie` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '校级' COMMENT '荣誉级别：省级/校级/院级/体育赛事',
  `huo_jiang_ri_qi` date NOT NULL COMMENT '获奖日期',
  `fa_zheng_dan_wei` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT '颁奖单位或赛事名称',
  `tu_pian_lu_jing` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT '证书图片相对路径',
  `shuo_ming` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT '获奖详情与备注',
  `chuang_jian_shi_jian` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_rong_yu_yong_hu_ri_qi` (`yong_hu_id`,`huo_jiang_ri_qi` DESC),
  CONSTRAINT `fk_rong_yu_yong_hu` FOREIGN KEY (`yong_hu_id`) REFERENCES `yong_hu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='宿主荣誉墙与奖状相册表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rong_yu_qiang`
--

LOCK TABLES `rong_yu_qiang` WRITE;
/*!40000 ALTER TABLE `rong_yu_qiang` DISABLE KEYS */;
INSERT INTO `rong_yu_qiang` VALUES (1,4,'第九届传智杯 AI WEB 网页开发挑战赛 B 组省赛二等奖','省级','2026-11-25','全国高等院校计算机基础教育研究会 / 传智杯组委会','images/honors/honor_01_chuanzhibei_web.jpg','广州商学院 ByteShield 团队，指导老师：吴昊驰，编号 CZB10037T016235','2026-12-20 06:09:31'),(2,4,'第九届传智杯 AI 赋能·智能测试创新挑战赛 B 组省赛三等奖','省级','2026-11-24','全国高等院校计算机基础教育研究会 / 传智杯组委会','images/honors/honor_02_chuanzhibei_test.jpg','指导老师：黄太秦，证书编号 CZB10041T014319','2026-12-20 06:09:31'),(3,4,'2026 年全国大学生数学建模竞赛广东赛区三等奖','省级','2026-12-01','广东省教育厅','images/honors/honor_03_shumo_prov.jpg','本科组，作品：C题 微网与外部电网电力调控策略，指导教师：谭永恒','2026-12-20 06:09:31'),(4,4,'第 23 届全国大学生信息安全与对抗技术竞赛（ISCC2026）三等奖','省级','2026-07-07','中国兵工学会 / 北京理工大学','images/honors/honor_04_iscc_prov.jpg','ISCC2026 区域赛-综合赛区三等奖，指导教师：肖红','2026-12-20 06:09:31'),(5,4,'第十二届“东方财富杯”全国大学生金融挑战赛省赛三等奖','省级','2026-08-20','共青团中央青年发展部 / 东方财富杯组委会','images/honors/honor_05_eastmoney_prov.jpg','团队负责人，指导老师：舒珍珠，证书编号 202612-SS-SSRYZS-0010133','2026-12-20 06:09:31'),(6,4,'2026 年大学生新文科实践创新大赛校赛金奖','校级','2026-10-25','广州商学院','images/honors/honor_06_xinwenke_gold.jpg','指导老师：朱洁、陈思思','2026-12-20 06:09:31'),(7,4,'广州商学院青马剧团第一届红色话剧比赛三等奖','校级','2026-12-05','共青团广州商学院委员会','images/honors/honor_09_hongse_huaju.jpg','广州商学院青马剧团第一届红色话剧比赛水晶奖杯与荣誉证书','2026-12-20 06:09:31'),(8,4,'2025 年度“优秀固定志愿者”（校级）','校级','2026-05-15','共青团广州商学院委员会 / 校学生会','images/honors/honor_10_volunteer_school.jpg','累计志愿服务表现突出，获评校级优秀固定志愿者','2026-12-20 06:09:31'),(9,4,'第十届学生社团文化节寝室门牌 DIY 设计比赛三等奖','校级','2025-12-18','共青团广州商学院委员会','images/honors/honor_17_dorm_diy.jpg','“万家灯火”队伍，“寻‘寝’不迷路，一眼见我家”一站式社区比赛','2026-12-20 06:09:31'),(10,4,'IT 文化节“东湖论剑”杯网络空间安全大赛二等奖','院级','2026-04-20','共青团广州商学院信息技术与工程学院委员会','images/honors/honor_08_donghulunjian.jpg','网络安全实战攻防团队赛二等奖','2026-12-20 06:09:31'),(11,4,'网络安全协会十一月“夺旗赛”三等奖','院级','2026-11-28','共青团广州商学院信息技术与工程学院委员会','images/honors/honor_07_ctf_3rd.jpg','信息学院网络安全协会 CTF 夺旗赛个人三等奖','2026-12-20 06:09:31'),(12,4,'学生会十月份“优秀部门负责人”','院级','2026-10-30','广州商学院信息技术与工程学院学生会','images/honors/honor_12_youxiu_fuzeren.jpg','工作热情积极、统筹有方，带领部门踏实履职','2026-12-20 06:09:31'),(13,4,'学生会十一月份“优秀部门”（权益服务部）','院级','2026-11-30','广州商学院信息技术与工程学院学生会','images/honors/honor_11_youxiu_bumen_nov.jpg','2026-2027 学年第一学期十一月份优秀部门','2026-12-20 06:09:31'),(14,4,'学生会第一学期“优秀部门”（权益服务部）','院级','2026-01-15','广州商学院信息技术与工程学院学生会','images/honors/honor_13_youxiu_bumen_sem1.jpg','2025-2026 学年第一学期优秀部门荣誉证书','2026-12-20 06:09:31'),(15,4,'学生会第一学期“优秀固定志愿者”（院级）','院级','2025-12-26','广州商学院信息技术与工程学院学生会','images/honors/honor_16_volunteer_college.jpg','2025-2026 学年第一学期学生会工作表现积极主动、业绩突出','2026-12-20 06:09:31'),(16,4,'2026 肇庆马拉松半程马拉松成绩证书','体育赛事','2026-11-29','肇庆马拉松组委会','images/honors/honor_14_marathon_2026.jpg','参赛号 C21937 · 净计时 02:18:58 · 枪声 02:24:30 · 平均配速 06:35 min/km','2026-12-20 06:09:31'),(17,4,'2025 肇庆马拉松半程马拉松成绩证书','体育赛事','2025-11-30','肇庆马拉松组委会','images/honors/honor_15_marathon_2025.jpg','参赛号 E1937 · 净计时 02:02:05 · 枪声 02:10:40 · 平均配速 05:47 min/km','2026-12-20 06:09:31'),(18,4,'广州商学院 2025 年度“先进团支部”','校级','2026-05-10','共青团广州商学院委员会','images/honors/honor_18_xianjin_tuanzhibu.jpg','信息技术与工程学院 25 级网络空间安全 1 班团支部成员荣誉','2026-12-20 06:10:55');
/*!40000 ALTER TABLE `rong_yu_qiang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shui_mian_ji_lu`
--

DROP TABLE IF EXISTS `shui_mian_ji_lu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shui_mian_ji_lu` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '睡眠记录ID',
  `yong_hu_id` int NOT NULL COMMENT '所属宿主ID',
  `ji_lu_ri_qi` date NOT NULL COMMENT '睡眠打卡日期',
  `ru_shui_shi_jian` varchar(10) NOT NULL COMMENT '入睡时间(HH:mm)',
  `qi_chuang_shi_jian` varchar(10) NOT NULL COMMENT '起床时间(HH:mm)',
  `shui_mian_xiao_shi` decimal(4,1) NOT NULL COMMENT '睡眠时长(小时)',
  `zhi_liang` varchar(20) NOT NULL DEFAULT '良好安稳' COMMENT '睡眠质量评价',
  `zao_shui_da_biao` tinyint(1) NOT NULL DEFAULT '0' COMMENT '是否早睡达标(1是0否)',
  `jing_yan_zhi` int NOT NULL COMMENT '精力经验值',
  `bei_zhu` varchar(255) NOT NULL DEFAULT '' COMMENT '睡眠备注',
  `chuang_jian_shi_jian` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `fk_shuimian_yonghu` (`yong_hu_id`),
  CONSTRAINT `fk_shuimian_yonghu` FOREIGN KEY (`yong_hu_id`) REFERENCES `yong_hu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='睡眠管理系统作息记录表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shui_mian_ji_lu`
--

LOCK TABLES `shui_mian_ji_lu` WRITE;
/*!40000 ALTER TABLE `shui_mian_ji_lu` DISABLE KEYS */;
INSERT INTO `shui_mian_ji_lu` VALUES (1,1,'2026-12-13','23:30','07:20',7.8,'深睡优质',1,45,'拉好深蓝床帘，睡前看纸质书','2026-12-19 09:40:27'),(2,1,'2026-12-14','23:15','07:05',7.8,'良好安稳',1,40,'一觉到闹钟响','2026-12-19 09:40:27'),(3,1,'2026-12-15','00:20','07:10',6.8,'轻度浅眠',0,23,'写完实验报告晚睡了二十分钟','2026-12-19 09:40:27'),(4,1,'2026-12-16','23:10','07:15',8.1,'深睡优质',1,45,'运动后深度睡眠质量很高','2026-12-19 09:40:27'),(5,1,'2026-12-17','23:40','07:10',7.5,'良好安稳',1,40,'规律作息打卡','2026-12-19 09:40:27'),(6,1,'2026-12-18','23:05','07:00',7.9,'深睡优质',1,45,'早睡早起精力充沛','2026-12-19 09:40:27'),(7,2,'2026-12-17','00:10','07:30',7.3,'良好安稳',0,30,'打完球稍微晚睡','2026-12-19 09:40:27'),(8,2,'2026-12-18','23:45','07:15',7.5,'良好安稳',1,40,'恢复状态','2026-12-19 09:40:27'),(9,3,'2026-12-15','22:50','06:50',8.0,'深睡优质',1,45,'十一点前准时入睡','2026-12-19 09:40:27'),(10,3,'2026-12-16','22:55','06:55',8.0,'深睡优质',1,45,'早睡榜冲刺','2026-12-19 09:40:27'),(11,3,'2026-12-17','23:00','07:00',8.0,'深睡优质',1,45,'高质量八小时睡眠','2026-12-19 09:40:27'),(12,3,'2026-12-18','22:45','06:55',8.2,'深睡优质',1,45,'连续早睡达标','2026-12-19 09:40:27'),(13,4,'2026-12-19','01:55','11:55',10.0,'良好安稳',0,23,'12月作息回调，周末充分补觉恢复精力','2026-12-20 06:09:31'),(14,4,'2026-12-18','03:15','07:55',4.7,'熬夜疲惫',0,15,'期末大作业开发赶工，入睡偏晚','2026-12-20 06:09:31'),(15,4,'2026-12-17','03:20','07:50',4.5,'熬夜疲惫',0,15,'12月月报实录：早八前睡眠偏短','2026-12-20 06:09:31'),(16,4,'2026-12-16','04:05','07:50',3.8,'熬夜疲惫',0,15,'深夜调代码与排错，凌晨四点入睡','2026-12-20 06:09:31'),(17,4,'2026-12-15','04:30','07:50',3.3,'熬夜疲惫',0,15,'12月熬夜峰值阶段，次日需安排补觉','2026-12-20 06:09:31'),(18,4,'2026-12-14','04:20','10:10',5.8,'轻度浅眠',0,15,'周日稍晚起床，恢复部分精力','2026-12-20 06:09:31'),(19,4,'2026-12-13','04:00','12:45',8.8,'良好安稳',0,30,'周末深度补觉，12月月报醒来峰值日','2026-12-20 06:09:31'),(20,4,'2026-11-30','00:05','09:30',9.4,'良好安稳',0,23,'11月月报均值：平均02:09入睡 / 08:48醒来','2026-12-20 06:09:31'),(21,4,'2026-11-29','03:05','10:00',6.9,'良好安稳',0,23,'肇庆半程马拉松赛后拉伸与恢复睡眠','2026-12-20 06:09:31'),(22,4,'2026-11-19','23:05','06:10',7.1,'深睡优质',1,45,'11月最早入睡达标日，作息规律满分','2026-12-20 06:09:31'),(23,4,'2026-10-31','02:39','08:35',5.9,'轻度浅眠',0,15,'10月月报均值实录：平均02:39入睡 / 08:35醒来','2026-12-20 06:09:31');
/*!40000 ALTER TABLE `shui_mian_ji_lu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `xue_xi_ji_lu`
--

DROP TABLE IF EXISTS `xue_xi_ji_lu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `xue_xi_ji_lu` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '学习记录ID',
  `yong_hu_id` int NOT NULL COMMENT '所属宿主ID',
  `ke_cheng_ming` varchar(100) NOT NULL COMMENT '学习内容或课程名称',
  `fen_lei` varchar(30) NOT NULL DEFAULT '专业课程' COMMENT '学习分类',
  `shi_chang` int NOT NULL COMMENT '学习时长(分钟)',
  `jing_yan_zhi` int NOT NULL COMMENT '学识经验值',
  `ji_lu_ri_qi` date NOT NULL COMMENT '学习日期',
  `bei_zhu` varchar(255) NOT NULL DEFAULT '' COMMENT '学习收获备注',
  `chuang_jian_shi_jian` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `fk_xuexi_yonghu` (`yong_hu_id`),
  CONSTRAINT `fk_xuexi_yonghu` FOREIGN KEY (`yong_hu_id`) REFERENCES `yong_hu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='学习系统打卡记录表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `xue_xi_ji_lu`
--

LOCK TABLES `xue_xi_ji_lu` WRITE;
/*!40000 ALTER TABLE `xue_xi_ji_lu` DISABLE KEYS */;
INSERT INTO `xue_xi_ji_lu` VALUES (1,1,'Java Servlet 与 JDBC 期末综合实战','专业课程',120,60,'2026-12-18','打通 PreparedStatement 增删改查与 Request 转发','2026-12-19 09:40:27'),(2,1,'JSP EL 表达式与 JSTL 标签库复习','专业课程',90,45,'2026-12-16','整理 c:forEach 与 c:out 防 XSS 用法','2026-12-19 09:40:27'),(3,1,'数据结构图论最短路径刷题','算法编程',60,30,'2026-12-14','完成 3 道 Dijkstra 模板题','2026-12-19 09:40:27'),(4,2,'计算机网络 TCP 拥塞控制笔记','专业课程',80,40,'2026-12-17','画完慢启动与快恢复流程图','2026-12-19 09:40:27'),(5,3,'MySQL 索引与事务隔离级别精读','专业课程',150,75,'2026-12-18','理解 InnoDB B+ 树与 MVCC 原理','2026-12-19 09:40:27'),(6,3,'英语六级真题听力精听训练','英语外语',100,50,'2026-12-15','总结高频学术词汇 40 个','2026-12-19 09:40:27'),(8,4,'第九届传智杯 AI WEB 网页开发挑战赛备赛与冲刺','算法编程',180,90,'2026-11-20','ByteShield 团队荣获 B 组省赛二等奖（指导老师：吴昊驰）','2026-12-20 06:09:31'),(9,4,'第九届传智杯 AI 赋能·智能测试创新挑战赛实战','算法编程',150,75,'2026-11-18','荣获 B 组省赛三等奖（指导老师：黄太秦）','2026-12-20 06:09:31'),(10,4,'全国大学生数学建模竞赛（C题电力调控建模）','专业课程',240,120,'2026-10-15','作品《微网与外部电网电力调控策略》获广东赛区三等奖','2026-12-20 06:09:31'),(11,4,'ISCC2026 全国大学生信息安全与对抗技术竞赛','算法编程',180,90,'2026-07-07','第 23 届区域赛综合赛区三等奖，攻防演练与逆向复盘','2026-12-20 06:09:31'),(12,4,'第十二届“东方财富杯”大学生金融挑战赛','考证阅读',120,60,'2026-08-20','担任团队负责人，荣获省赛三等奖','2026-12-20 06:09:31'),(13,4,'大学生新文科实践创新大赛校赛项目打磨','专业课程',120,60,'2026-10-25','荣获广州商学院校赛金奖（指导老师：朱洁、陈思思）','2026-12-20 06:09:31'),(14,4,'“东湖论剑”网安大赛与十一月 CTF 夺旗赛复盘','算法编程',150,75,'2026-11-25','IT 文化节网安大赛二等奖 + 网安协会十一月夺旗赛三等奖','2026-12-20 06:09:31'),(15,4,'网络安全专业核心课程复习与学期总结','专业课程',100,50,'2026-12-01','GPA 3.18 零挂科，获国家励志奖学金与学校三等奖学金','2026-12-20 06:09:31'),(16,4,'权益委员座谈会统筹与校园防诈科普实践','考证阅读',120,60,'2026-04-22','担任信息学院权益委员座谈会主要负责人，累计志愿服务 103 小时 33 分','2026-12-20 06:10:55');
/*!40000 ALTER TABLE `xue_xi_ji_lu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yong_hu`
--

DROP TABLE IF EXISTS `yong_hu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `yong_hu` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '用户主键ID',
  `yong_hu_ming` varchar(50) NOT NULL COMMENT '登录用户名',
  `mi_ma_ha_xi` varchar(64) NOT NULL COMMENT '密码SHA-256哈希值',
  `ni_cheng` varchar(50) NOT NULL COMMENT '宿主昵称',
  `su_she_hao` varchar(30) NOT NULL DEFAULT '01号床位' COMMENT '宿舍床位编号',
  `mu_biao_bang` varchar(40) NOT NULL DEFAULT '冲刺成长历史总榜' COMMENT '主攻榜单目标',
  `xuan_yan` varchar(200) NOT NULL DEFAULT '' COMMENT '个人成长宣言',
  `jue_se` varchar(20) NOT NULL DEFAULT 'user' COMMENT '角色标识',
  `chuang_jian_shi_jian` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `yong_hu_ming` (`yong_hu_ming`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='地球Online宿主用户表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yong_hu`
--

LOCK TABLES `yong_hu` WRITE;
/*!40000 ALTER TABLE `yong_hu` DISABLE KEYS */;
INSERT INTO `yong_hu` VALUES (1,'test_user','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','01号宿主·星辰','01号床位','冲刺成长历史总榜','把大学宿舍打造成我的地球Online升级据点！','user','2026-12-19 09:40:27'),(2,'dorm_mate2','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','02号球场飞人','02号床位','主攻自由神榜（运动）','每天操场十圈，向自由神榜冠军冲刺！','user','2026-12-19 09:40:27'),(3,'dorm_mate3','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','03号早睡学霸','03号床位','主攻睡神榜（睡眠）','十一点准时熄灯，规律作息效率翻倍。','user','2026-12-19 09:40:27'),(4,'奥特曼','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','奥特曼','01号床位','冲刺成长历史总榜','网安2501 · 志愿103h · 半马跑者 · 粤港澳探索家','user','2026-12-19 09:56:55');
/*!40000 ALTER TABLE `yong_hu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yun_dong_ji_lu`
--

DROP TABLE IF EXISTS `yun_dong_ji_lu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `yun_dong_ji_lu` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '运动记录ID',
  `yong_hu_id` int NOT NULL COMMENT '所属宿主ID',
  `xiang_mu` varchar(50) NOT NULL COMMENT '运动项目',
  `shi_chang` int NOT NULL COMMENT '运动时长(分钟)',
  `re_liang` int NOT NULL COMMENT '估算消耗热量(kcal)',
  `jing_yan_zhi` int NOT NULL COMMENT '体能经验值',
  `ji_lu_ri_qi` date NOT NULL COMMENT '运动日期',
  `bei_zhu` varchar(255) NOT NULL DEFAULT '' COMMENT '运动备注',
  `chuang_jian_shi_jian` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `fk_yundong_yonghu` (`yong_hu_id`),
  CONSTRAINT `fk_yundong_yonghu` FOREIGN KEY (`yong_hu_id`) REFERENCES `yong_hu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='运动系统打卡记录表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yun_dong_ji_lu`
--

LOCK TABLES `yun_dong_ji_lu` WRITE;
/*!40000 ALTER TABLE `yun_dong_ji_lu` DISABLE KEYS */;
INSERT INTO `yun_dong_ji_lu` VALUES (1,1,'篮球',60,516,60,'2026-12-18','西区篮球场 3v3 全场对抗，投篮手感在线','2026-12-19 09:40:27'),(2,1,'跑步',40,344,40,'2026-12-15','操场夜跑 5 公里，配速 5 分 20 秒','2026-12-19 09:40:27'),(3,2,'篮球',90,774,90,'2026-12-18','系队训练加练三分投射','2026-12-19 09:40:27'),(4,2,'跑步',55,473,55,'2026-12-16','校园环线 8 公里耐力跑','2026-12-19 09:40:27'),(5,3,'羽毛球',45,387,45,'2026-12-17','体育馆双打放松肩颈','2026-12-19 09:40:27'),(6,4,'跑步',139,1195,139,'2026-11-29','2026肇庆半程马拉松完赛（参赛号C21937，净计时02:18:58，平均配速06:35/km，全员净计时第6934名）','2026-12-20 06:09:31'),(7,4,'跑步',122,1049,122,'2025-11-30','2025肇庆半程马拉松完赛（参赛号E1937，净计时02:02:05，平均配速05:47/km，全员净计时第4537名）','2026-12-20 06:09:31'),(8,4,'跑步',65,559,65,'2026-11-22','肇庆半马赛前 10 公里有氧配速拉练','2026-12-20 06:09:31'),(9,4,'篮球',50,430,50,'2026-12-12','校园球场半场 3v3 对抗与投篮训练','2026-12-20 06:09:31');
/*!40000 ALTER TABLE `yun_dong_ji_lu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'earth_online'
--

--
-- Dumping routines for database 'earth_online'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-20 15:31:05

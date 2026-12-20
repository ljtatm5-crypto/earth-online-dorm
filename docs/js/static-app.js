/**
 * ============================================================================
 * 地球 Online · 宿主个人生活成长管理系统 —— 纯静态在线演示版交互引擎
 * ----------------------------------------------------------------------------
 * 说明：用于 GitHub Pages 纯静态在线体验，内置与数据库一致的「奥特曼」全套成长记录、
 * 18 项高清荣誉墙相册与宿舍室友榜单数据，所有增删改查实时保存至浏览器本地存储。
 * ============================================================================
 */
(function () {
  'use strict';

  const CUN_CHU_JIAN = 'diQiuOnlineStaticDB_v1';
  const ZHU_TI_JIAN = 'diQiuOnlineTheme_v1';
  const MEI_YE_TIAO_SHU = 6;
  const TU_PIAN_BI_LI = 3840 / 2868;
  const ZUI_DA_DING_BU_CAI_JIAN = 0.14;
  const DI_BAN_XIAN_BI_LI = 0.083;

  const MO_KUAI_XIN_XI = {
    profile: { tuBiao: '📚', biaoTi: '个人档案 · 地球 Online 宿主面板', fuBiaoTi: '场景入口：书桌上方书架 · 玩家信息、等级经验、四维能力与成就档案' },
    rank:    { tuBiao: '🏅', biaoTi: '地球 Online · 宿主排行榜', fuBiaoTi: '场景入口：书桌左侧奖牌处 · 成长历史总榜 & 睡神 / 自由神 / 旅行家 / 学霸榜' },
    honors:  { tuBiao: '🎖️', biaoTi: '荣誉墙 · 奖状相册', fuBiaoTi: '珍藏省级/校级/院级获奖证书与半程马拉松成绩证书，点击任意奖状即可大图翻阅' },
    study:   { tuBiao: '💻', biaoTi: '学习系统', fuBiaoTi: '场景入口：书桌笔记本电脑 · 课程打卡、番茄专注与学识经验（关联学霸榜）' },
    sport:   { tuBiao: '🏀', biaoTi: '运动系统', fuBiaoTi: '场景入口：左下角篮球 · 球类/跑步/健身记录与体能经验（关联自由神榜）' },
    travel:  { tuBiao: '🎒', biaoTi: '旅游系统', fuBiaoTi: '场景入口：桌下双肩书包 · 城市探索足迹与旅行计划（关联旅行家榜）' },
    sleep:   { tuBiao: '🛏️', biaoTi: '睡眠管理系统', fuBiaoTi: '场景入口：01号上铺床位 · 入睡起床作息与近 7 天睡眠趋势（关联睡神榜）' },
    rules:   { tuBiao: '📖', biaoTi: '地球 Online · 玩法与经验值规则说明', fuBiaoTi: '宿舍互动指南、四大系统经验值结算公式、等级称号与五大榜单映射规则' },
    auth:    { tuBiao: '🔐', biaoTi: '宿主身份认证', fuBiaoTi: '登录或注册宿主账号，记录你的成长轨迹' }
  };

  /** 构建默认预置数据（完整同步奥特曼与宿舍室友数据） */
  function gouJianMoRenShuJu() {
    return {
      dangQianYongHuId: 4,
      xiaYiId: 100,
      yongHu: [
        { id: 1, yongHuMing: 'test_user', miMa: '123456', niCheng: '01号宿主·星辰', suSheHao: '01号床位', muBiaoBang: '冲刺成长历史总榜', xuanYan: '每天进步一点点，在地球 Online 升级打怪！' },
        { id: 2, yongHuMing: 'dorm_mate2', miMa: '123456', niCheng: '02号球场飞人', suSheHao: '02号床位', muBiaoBang: '主攻自由神榜（运动）', xuanYan: '球场见真章，奔跑不设限！' },
        { id: 3, yongHuMing: 'dorm_mate3', miMa: '123456', niCheng: '03号早睡学霸', suSheHao: '03号床位', muBiaoBang: '主攻睡神榜（睡眠）', xuanYan: '规律早睡 + 高效专注，稳冲总榜前排！' },
        { id: 4, yongHuMing: '奥特曼', miMa: '123456', niCheng: '奥特曼', suSheHao: '01号床位', muBiaoBang: '冲刺成长历史总榜', xuanYan: '网安2501 · 志愿103h · 半马跑者 · 粤港澳探索家' }
      ],
      xueXi: [
        { id: 1, yongHuId: 1, keChengMing: 'Java Servlet 与 JDBC 期末项目实战', fenLei: '专业课程', shiChang: 120, jingYanZhi: 60, jiLuRiQi: '2026-12-10', beiZhu: '梳理核心请求链路与数据持久化' },
        { id: 2, yongHuId: 1, keChengMing: '数据结构与算法·动态规划刷题', fenLei: '算法编程', shiChang: 90, jingYanZhi: 45, jiLuRiQi: '2026-12-08', beiZhu: '完成背包问题与区间 DP 专项' },
        { id: 3, yongHuId: 1, keChengMing: '大学英语六级真题听力与阅读', fenLei: '英语外语', shiChang: 60, jingYanZhi: 30, jiLuRiQi: '2026-12-06', beiZhu: '保持每日英语输入手感' },
        { id: 4, yongHuId: 3, keChengMing: '高等数学期末重点题型梳理', fenLei: '专业课程', shiChang: 150, jingYanZhi: 75, jiLuRiQi: '2026-12-10', beiZhu: '整理错题本与高频公式' },
        { id: 5, yongHuId: 3, keChengMing: '计算机网络 TCP/IP 协议栈复习', fenLei: '专业课程', shiChang: 110, jingYanZhi: 55, jiLuRiQi: '2026-12-07', beiZhu: '掌握三次握手与拥塞控制' },
        { id: 6, yongHuId: 2, keChengMing: 'Python 爬虫与数据分析实践', fenLei: '算法编程', shiChang: 80, jingYanZhi: 40, jiLuRiQi: '2026-12-09', beiZhu: '完成图表可视化小作业' },
        { id: 11, yongHuId: 4, keChengMing: '第九届传智杯 AI WEB 网页开发挑战赛备赛与冲刺', fenLei: '算法编程', shiChang: 180, jingYanZhi: 90, jiLuRiQi: '2026-11-20', beiZhu: 'ByteShield 团队荣获 B 组省赛二等奖（指导老师：吴昊驰）' },
        { id: 12, yongHuId: 4, keChengMing: '第九届传智杯 AI 赋能·智能测试创新挑战赛实战', fenLei: '算法编程', shiChang: 150, jingYanZhi: 75, jiLuRiQi: '2026-11-18', beiZhu: '荣获 B 组省赛三等奖（指导老师：黄太秦）' },
        { id: 13, yongHuId: 4, keChengMing: '全国大学生数学建模竞赛（C题电力调控建模）', fenLei: '专业课程', shiChang: 240, jingYanZhi: 120, jiLuRiQi: '2026-10-15', beiZhu: '作品《微网与外部电网电力调控策略》获广东赛区三等奖' },
        { id: 14, yongHuId: 4, keChengMing: 'ISCC2026 全国大学生信息安全与对抗技术竞赛', fenLei: '算法编程', shiChang: 180, jingYanZhi: 90, jiLuRiQi: '2026-07-07', beiZhu: '第 23 届区域赛综合赛区三等奖，攻防演练与逆向复盘' },
        { id: 15, yongHuId: 4, keChengMing: '第十二届“东方财富杯”大学生金融挑战赛', fenLei: '考证阅读', shiChang: 120, jingYanZhi: 60, jiLuRiQi: '2026-08-20', beiZhu: '担任团队负责人，荣获省赛三等奖' },
        { id: 16, yongHuId: 4, keChengMing: '大学生新文科实践创新大赛校赛项目打磨', fenLei: '专业课程', shiChang: 120, jingYanZhi: 60, jiLuRiQi: '2026-10-25', beiZhu: '荣获广州商学院校赛金奖（指导老师：朱洁、陈思思）' },
        { id: 17, yongHuId: 4, keChengMing: '“东湖论剑”网安大赛与十一月 CTF 夺旗赛复盘', fenLei: '算法编程', shiChang: 150, jingYanZhi: 75, jiLuRiQi: '2026-11-25', beiZhu: 'IT 文化节网安大赛二等奖 + 网安协会十一月夺旗赛三等奖' },
        { id: 18, yongHuId: 4, keChengMing: '网络安全专业核心课程复习与学期总结', fenLei: '专业课程', shiChang: 100, jingYanZhi: 50, jiLuRiQi: '2026-12-01', beiZhu: 'GPA 3.18 零挂科，获国家励志奖学金与学校三等奖学金' },
        { id: 19, yongHuId: 4, keChengMing: '权益委员座谈会统筹与校园防诈科普实践', fenLei: '考证阅读', shiChang: 120, jingYanZhi: 60, jiLuRiQi: '2026-04-22', beiZhu: '担任信息学院权益委员座谈会主要负责人，累计志愿服务 103 小时 33 分' }
      ],
      yunDong: [
        { id: 1, yongHuId: 1, xiangMu: '篮球', shiChang: 60, reLiang: 516, jingYanZhi: 60, jiLuRiQi: '2026-12-10', beiZhu: '东区球场半场 3v3 对抗赛' },
        { id: 2, yongHuId: 1, xiangMu: '跑步', shiChang: 40, reLiang: 344, jingYanZhi: 40, jiLuRiQi: '2026-12-07', beiZhu: '田径场夜跑 6 公里，配速稳定' },
        { id: 3, yongHuId: 2, xiangMu: '篮球', shiChang: 95, reLiang: 817, jingYanZhi: 95, jiLuRiQi: '2026-12-10', beiZhu: '学院杯热身赛全场打满' },
        { id: 4, yongHuId: 2, xiangMu: '力量健身', shiChang: 70, reLiang: 602, jingYanZhi: 70, jiLuRiQi: '2026-12-08', beiZhu: '核心与上肢力量训练' },
        { id: 5, yongHuId: 3, xiangMu: '羽毛球', shiChang: 45, reLiang: 387, jingYanZhi: 45, jiLuRiQi: '2026-12-09', beiZhu: '体育馆双打放松' },
        { id: 11, yongHuId: 4, xiangMu: '跑步', shiChang: 139, reLiang: 1195, jingYanZhi: 139, jiLuRiQi: '2026-11-29', beiZhu: '2026肇庆半程马拉松完赛（参赛号C21937，净计时02:18:58，平均配速06:35/km，全员净计时第6934名）' },
        { id: 12, yongHuId: 4, xiangMu: '跑步', shiChang: 122, reLiang: 1049, jingYanZhi: 122, jiLuRiQi: '2025-11-30', beiZhu: '2025肇庆半程马拉松完赛（参赛号E1937，净计时02:02:05，平均配速05:47/km，全员净计时第4537名）' },
        { id: 13, yongHuId: 4, xiangMu: '跑步', shiChang: 65, reLiang: 559, jingYanZhi: 65, jiLuRiQi: '2026-11-22', beiZhu: '肇庆半马赛前 10 公里有氧配速拉练' },
        { id: 14, yongHuId: 4, xiangMu: '篮球', shiChang: 50, reLiang: 430, jingYanZhi: 50, jiLuRiQi: '2026-12-12', beiZhu: '校园球场半场 3v3 对抗与投篮训练' }
      ],
      lvYou: [
        { id: 1, yongHuId: 1, muDiDi: '广州永庆坊', zhuangTai: 'done', jiLuRiQi: '2026-11-22', feiYong: 180, jingYanZhi: 80, beiZhu: '骑楼老街漫步 + 月亮桥夜景打卡' },
        { id: 2, yongHuId: 1, muDiDi: '珠海情侣路', zhuangTai: 'done', jiLuRiQi: '2026-10-04', feiYong: 460, jingYanZhi: 80, beiZhu: '日月贝日落与海风骑行' },
        { id: 3, yongHuId: 1, muDiDi: '厦门鼓浪屿', zhuangTai: 'plan', jiLuRiQi: '2027-01-20', feiYong: 1500, jingYanZhi: 0, beiZhu: '寒假海岛慢旅行计划' },
        { id: 4, yongHuId: 2, muDiDi: '深圳大梅沙', zhuangTai: 'done', jiLuRiQi: '2026-11-15', feiYong: 320, jingYanZhi: 80, beiZhu: '海滨栈道徒步看海' },
        { id: 5, yongHuId: 3, muDiDi: '潮州古城', zhuangTai: 'done', jiLuRiQi: '2026-10-03', feiYong: 520, jingYanZhi: 80, beiZhu: '广济桥灯光秀与牌坊街美食' },
        { id: 11, yongHuId: 4, muDiDi: '中国香港', zhuangTai: 'done', jiLuRiQi: '2026-08-18', feiYong: 1280, jingYanZhi: 80, beiZhu: '维多利亚港夜景、尖沙咀星光大道与太平山顶打卡' },
        { id: 12, yongHuId: 4, muDiDi: '中国澳门', zhuangTai: 'done', jiLuRiQi: '2026-08-19', feiYong: 960, jingYanZhi: 80, beiZhu: '大三巴牌坊、官也街美食与氹仔夜景漫步' },
        { id: 13, yongHuId: 4, muDiDi: '深圳', zhuangTai: 'done', jiLuRiQi: '2026-10-03', feiYong: 420, jingYanZhi: 80, beiZhu: '深圳湾公园骑行、南山科技园与海滨日落' },
        { id: 14, yongHuId: 4, muDiDi: '珠海', zhuangTai: 'done', jiLuRiQi: '2026-10-05', feiYong: 380, jingYanZhi: 80, beiZhu: '情侣路海风漫步、日月贝大剧院与珠海渔女' },
        { id: 15, yongHuId: 4, muDiDi: '顺德', zhuangTai: 'done', jiLuRiQi: '2026-05-02', feiYong: 260, jingYanZhi: 80, beiZhu: '清晖园岭南园林、华盖路步行街与顺德双皮奶寻味' },
        { id: 16, yongHuId: 4, muDiDi: '佛山', zhuangTai: 'done', jiLuRiQi: '2026-05-03', feiYong: 220, jingYanZhi: 80, beiZhu: '佛山祖庙、岭南天地古街漫游' },
        { id: 17, yongHuId: 4, muDiDi: '广州', zhuangTai: 'done', jiLuRiQi: '2026-11-15', feiYong: 180, jingYanZhi: 80, beiZhu: '广州塔、永庆坊、东山口与珠江夜游' },
        { id: 18, yongHuId: 4, muDiDi: '肇庆', zhuangTai: 'done', jiLuRiQi: '2026-11-29', feiYong: 320, jingYanZhi: 80, beiZhu: '七星岩山水风光，连续两年出征肇庆半程马拉松' }
      ],
      shuiMian: [
        { id: 1, yongHuId: 1, jiLuRiQi: '2026-12-06', ruShuiShiJian: '23:20', qiChuangShiJian: '07:10', shuiMianXiaoShi: 7.8, zhiLiang: '深睡优质', zaoShuiDaBiao: true, jingYanZhi: 45, beiZhu: '拉好床帘准时入睡' },
        { id: 2, yongHuId: 1, jiLuRiQi: '2026-12-07', ruShuiShiJian: '23:45', qiChuangShiJian: '07:15', shuiMianXiaoShi: 7.5, zhiLiang: '良好安稳', zaoShuiDaBiao: true, jingYanZhi: 40, beiZhu: '睡前泡脚助眠' },
        { id: 3, yongHuId: 1, jiLuRiQi: '2026-12-08', ruShuiShiJian: '00:25', qiChuangShiJian: '07:10', shuiMianXiaoShi: 6.8, zhiLiang: '轻度浅眠', zaoShuiDaBiao: false, jingYanZhi: 23, beiZhu: '赶实验报告略晚睡' },
        { id: 4, yongHuId: 1, jiLuRiQi: '2026-12-09', ruShuiShiJian: '23:10', qiChuangShiJian: '07:05', shuiMianXiaoShi: 7.9, zhiLiang: '深睡优质', zaoShuiDaBiao: true, jingYanZhi: 45, beiZhu: '一觉睡到自然醒' },
        { id: 5, yongHuId: 1, jiLuRiQi: '2026-12-10', ruShuiShiJian: '23:30', qiChuangShiJian: '07:20', shuiMianXiaoShi: 7.8, zhiLiang: '良好安稳', zaoShuiDaBiao: true, jingYanZhi: 40, beiZhu: '保持健康作息节奏' },
        { id: 6, yongHuId: 3, jiLuRiQi: '2026-12-08', ruShuiShiJian: '22:50', qiChuangShiJian: '06:50', shuiMianXiaoShi: 8.0, zhiLiang: '深睡优质', zaoShuiDaBiao: true, jingYanZhi: 45, beiZhu: '规律早睡达人' },
        { id: 7, yongHuId: 3, jiLuRiQi: '2026-12-09', ruShuiShiJian: '23:00', qiChuangShiJian: '07:00', shuiMianXiaoShi: 8.0, zhiLiang: '深睡优质', zaoShuiDaBiao: true, jingYanZhi: 45, beiZhu: '早睡早起精力充沛' },
        { id: 8, yongHuId: 3, jiLuRiQi: '2026-12-10', ruShuiShiJian: '23:05', qiChuangShiJian: '07:00', shuiMianXiaoShi: 7.9, zhiLiang: '深睡优质', zaoShuiDaBiao: true, jingYanZhi: 45, beiZhu: '连续早睡打卡' },
        { id: 11, yongHuId: 4, jiLuRiQi: '2026-12-19', ruShuiShiJian: '01:55', qiChuangShiJian: '11:55', shuiMianXiaoShi: 10.0, zhiLiang: '良好安稳', zaoShuiDaBiao: false, jingYanZhi: 23, beiZhu: '12月作息回调，周末充分补觉恢复精力' },
        { id: 12, yongHuId: 4, jiLuRiQi: '2026-12-18', ruShuiShiJian: '03:15', qiChuangShiJian: '07:55', shuiMianXiaoShi: 4.7, zhiLiang: '熬夜疲惫', zaoShuiDaBiao: false, jingYanZhi: 15, beiZhu: '期末大作业开发赶工，入睡偏晚' },
        { id: 13, yongHuId: 4, jiLuRiQi: '2026-12-17', ruShuiShiJian: '03:20', qiChuangShiJian: '07:50', shuiMianXiaoShi: 4.5, zhiLiang: '熬夜疲惫', zaoShuiDaBiao: false, jingYanZhi: 15, beiZhu: '12月月报实录：早八前睡眠偏短' },
        { id: 14, yongHuId: 4, jiLuRiQi: '2026-12-16', ruShuiShiJian: '04:05', qiChuangShiJian: '07:50', shuiMianXiaoShi: 3.8, zhiLiang: '熬夜疲惫', zaoShuiDaBiao: false, jingYanZhi: 15, beiZhu: '深夜调代码与排错，凌晨四点入睡' },
        { id: 15, yongHuId: 4, jiLuRiQi: '2026-12-15', ruShuiShiJian: '04:30', qiChuangShiJian: '07:50', shuiMianXiaoShi: 3.3, zhiLiang: '熬夜疲惫', zaoShuiDaBiao: false, jingYanZhi: 15, beiZhu: '12月熬夜峰值阶段，次日需安排补觉' },
        { id: 16, yongHuId: 4, jiLuRiQi: '2026-12-14', ruShuiShiJian: '04:20', qiChuangShiJian: '10:10', shuiMianXiaoShi: 5.8, zhiLiang: '轻度浅眠', zaoShuiDaBiao: false, jingYanZhi: 15, beiZhu: '周日稍晚起床，恢复部分精力' },
        { id: 17, yongHuId: 4, jiLuRiQi: '2026-12-13', ruShuiShiJian: '04:00', qiChuangShiJian: '12:45', shuiMianXiaoShi: 8.8, zhiLiang: '良好安稳', zaoShuiDaBiao: false, jingYanZhi: 30, beiZhu: '周末深度补觉，12月月报醒来峰值日' },
        { id: 18, yongHuId: 4, jiLuRiQi: '2026-11-30', ruShuiShiJian: '00:05', qiChuangShiJian: '09:30', shuiMianXiaoShi: 9.4, zhiLiang: '良好安稳', zaoShuiDaBiao: false, jingYanZhi: 23, beiZhu: '11月月报均值：平均02:09入睡 / 08:48醒来' },
        { id: 19, yongHuId: 4, jiLuRiQi: '2026-11-29', ruShuiShiJian: '03:05', qiChuangShiJian: '10:00', shuiMianXiaoShi: 6.9, zhiLiang: '良好安稳', zaoShuiDaBiao: false, jingYanZhi: 23, beiZhu: '肇庆半程马拉松赛后拉伸与恢复睡眠' },
        { id: 20, yongHuId: 4, jiLuRiQi: '2026-11-19', ruShuiShiJian: '23:05', qiChuangShiJian: '06:10', shuiMianXiaoShi: 7.1, zhiLiang: '深睡优质', zaoShuiDaBiao: true, jingYanZhi: 45, beiZhu: '11月最早入睡达标日，作息规律满分' },
        { id: 21, yongHuId: 4, jiLuRiQi: '2026-10-31', ruShuiShiJian: '02:39', qiChuangShiJian: '08:35', shuiMianXiaoShi: 5.9, zhiLiang: '轻度浅眠', zaoShuiDaBiao: false, jingYanZhi: 15, beiZhu: '10月月报均值实录：平均02:39入睡 / 08:35醒来' }
      ],
      rongYu: [
        { id: 1, yongHuId: 4, mingCheng: '第九届传智杯 AI WEB 网页开发挑战赛 B 组省赛二等奖', jiBie: '省级', huoJiangRiQi: '2026-11-25', faZhengDanWei: '全国高等院校计算机基础教育研究会 / 传智杯组委会', tuPianLuJing: 'images/honors/honor_01_chuanzhibei_web.jpg', shuoMing: '广州商学院 ByteShield 团队，指导老师：吴昊驰，编号 CZB10037T016235' },
        { id: 2, yongHuId: 4, mingCheng: '第九届传智杯 AI 赋能·智能测试创新挑战赛 B 组省赛三等奖', jiBie: '省级', huoJiangRiQi: '2026-11-24', faZhengDanWei: '全国高等院校计算机基础教育研究会 / 传智杯组委会', tuPianLuJing: 'images/honors/honor_02_chuanzhibei_test.jpg', shuoMing: '指导老师：黄太秦，证书编号 CZB10041T014319' },
        { id: 3, yongHuId: 4, mingCheng: '2026 年全国大学生数学建模竞赛广东赛区三等奖', jiBie: '省级', huoJiangRiQi: '2026-12-01', faZhengDanWei: '广东省教育厅', tuPianLuJing: 'images/honors/honor_03_shumo_prov.jpg', shuoMing: '本科组，作品：C题 微网与外部电网电力调控策略，指导教师：谭永恒' },
        { id: 4, yongHuId: 4, mingCheng: '第 23 届全国大学生信息安全与对抗技术竞赛（ISCC2026）三等奖', jiBie: '省级', huoJiangRiQi: '2026-07-07', faZhengDanWei: '中国兵工学会 / 北京理工大学', tuPianLuJing: 'images/honors/honor_04_iscc_prov.jpg', shuoMing: 'ISCC2026 区域赛-综合赛区三等奖，指导教师：肖红' },
        { id: 5, yongHuId: 4, mingCheng: '第十二届“东方财富杯”全国大学生金融挑战赛省赛三等奖', jiBie: '省级', huoJiangRiQi: '2026-08-20', faZhengDanWei: '共青团中央青年发展部 / 东方财富杯组委会', tuPianLuJing: 'images/honors/honor_05_eastmoney_prov.jpg', shuoMing: '团队负责人，指导老师：舒珍珠，证书编号 202612-SS-SSRYZS-0010133' },
        { id: 6, yongHuId: 4, mingCheng: '2026 年大学生新文科实践创新大赛校赛金奖', jiBie: '校级', huoJiangRiQi: '2026-10-25', faZhengDanWei: '广州商学院', tuPianLuJing: 'images/honors/honor_06_xinwenke_gold.jpg', shuoMing: '指导老师：朱洁、陈思思' },
        { id: 7, yongHuId: 4, mingCheng: '广州商学院青马剧团第一届红色话剧比赛三等奖', jiBie: '校级', huoJiangRiQi: '2026-12-05', faZhengDanWei: '共青团广州商学院委员会', tuPianLuJing: 'images/honors/honor_09_hongse_huaju.jpg', shuoMing: '广州商学院青马剧团第一届红色话剧比赛水晶奖杯与荣誉证书' },
        { id: 8, yongHuId: 4, mingCheng: '2025 年度“优秀固定志愿者”（校级）', jiBie: '校级', huoJiangRiQi: '2026-05-15', faZhengDanWei: '共青团广州商学院委员会 / 校学生会', tuPianLuJing: 'images/honors/honor_10_volunteer_school.jpg', shuoMing: '累计志愿服务表现突出，获评校级优秀固定志愿者' },
        { id: 9, yongHuId: 4, mingCheng: '第十届学生社团文化节寝室门牌 DIY 设计比赛三等奖', jiBie: '校级', huoJiangRiQi: '2025-12-18', faZhengDanWei: '共青团广州商学院委员会', tuPianLuJing: 'images/honors/honor_17_dorm_diy.jpg', shuoMing: '“万家灯火”队伍，“寻‘寝’不迷路，一眼见我家”一站式社区比赛' },
        { id: 10, yongHuId: 4, mingCheng: '广州商学院 2025 年度“先进团支部”', jiBie: '校级', huoJiangRiQi: '2026-05-10', faZhengDanWei: '共青团广州商学院委员会', tuPianLuJing: 'images/honors/honor_18_xianjin_tuanzhibu.jpg', shuoMing: '信息技术与工程学院 25 级网络空间安全 1 班团支部成员荣誉' },
        { id: 11, yongHuId: 4, mingCheng: 'IT 文化节“东湖论剑”杯网络空间安全大赛二等奖', jiBie: '院级', huoJiangRiQi: '2026-04-20', faZhengDanWei: '共青团广州商学院信息技术与工程学院委员会', tuPianLuJing: 'images/honors/honor_08_donghulunjian.jpg', shuoMing: '网络安全实战攻防团队赛二等奖' },
        { id: 12, yongHuId: 4, mingCheng: '网络安全协会十一月“夺旗赛”三等奖', jiBie: '院级', huoJiangRiQi: '2026-11-28', faZhengDanWei: '共青团广州商学院信息技术与工程学院委员会', tuPianLuJing: 'images/honors/honor_07_ctf_3rd.jpg', shuoMing: '信息学院网络安全协会 CTF 夺旗赛个人三等奖' },
        { id: 13, yongHuId: 4, mingCheng: '学生会十月份“优秀部门负责人”', jiBie: '院级', huoJiangRiQi: '2026-10-30', faZhengDanWei: '广州商学院信息技术与工程学院学生会', tuPianLuJing: 'images/honors/honor_12_youxiu_fuzeren.jpg', shuoMing: '工作热情积极、统筹有方，带领部门踏实履职' },
        { id: 14, yongHuId: 4, mingCheng: '学生会十一月份“优秀部门”（权益服务部）', jiBie: '院级', huoJiangRiQi: '2026-11-30', faZhengDanWei: '广州商学院信息技术与工程学院学生会', tuPianLuJing: 'images/honors/honor_11_youxiu_bumen_nov.jpg', shuoMing: '2026-2027 学年第一学期十一月份优秀部门' },
        { id: 15, yongHuId: 4, mingCheng: '学生会第一学期“优秀部门”（权益服务部）', jiBie: '院级', huoJiangRiQi: '2026-01-15', faZhengDanWei: '广州商学院信息技术与工程学院学生会', tuPianLuJing: 'images/honors/honor_13_youxiu_bumen_sem1.jpg', shuoMing: '2025-2026 学年第一学期优秀部门荣誉证书' },
        { id: 16, yongHuId: 4, mingCheng: '学生会第一学期“优秀固定志愿者”（院级）', jiBie: '院级', huoJiangRiQi: '2025-12-26', faZhengDanWei: '广州商学院信息技术与工程学院学生会', tuPianLuJing: 'images/honors/honor_16_volunteer_college.jpg', shuoMing: '2025-2026 学年第一学期学生会工作表现积极主动、业绩突出' },
        { id: 17, yongHuId: 4, mingCheng: '2026 肇庆马拉松半程马拉松成绩证书', jiBie: '体育赛事', huoJiangRiQi: '2026-11-29', faZhengDanWei: '肇庆马拉松组委会', tuPianLuJing: 'images/honors/honor_14_marathon_2026.jpg', shuoMing: '参赛号 C21937 · 净计时 02:18:58 · 枪声 02:24:30 · 平均配速 06:35 min/km' },
        { id: 18, yongHuId: 4, mingCheng: '2025 肇庆马拉松半程马拉松成绩证书', jiBie: '体育赛事', huoJiangRiQi: '2025-11-30', faZhengDanWei: '肇庆马拉松组委会', tuPianLuJing: 'images/honors/honor_15_marathon_2025.jpg', shuoMing: '参赛号 E1937 · 净计时 02:02:05 · 枪声 02:10:40 · 平均配速 05:47 min/km' }
      ]
    };
  }

  let benDiShuJu = duQuShuJu();
  function duQuShuJu() {
    try {
      const raw = localStorage.getItem(CUN_CHU_JIAN);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.yongHu) && Array.isArray(parsed.rongYu)) return parsed;
      }
    } catch (_) {}
    const moRen = gouJianMoRenShuJu();
    baoCunShuJu(moRen);
    return moRen;
  }
  function baoCunShuJu(data) {
    try { localStorage.setItem(CUN_CHU_JIAN, JSON.stringify(data || benDiShuJu)); } catch (_) {}
  }

  // ================= 工具函数 =================
  const zhuanYi = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const jinTianRiQi = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const jiSuanDengJi = (zong) => Math.floor(Math.max(0, zong) / 200) + 1;
  const jiSuanDangQianJiJinDu = (zong) => Math.max(0, zong) % 200;
  const jiSuanJinDuBaiFenBi = (zong) => Math.round((jiSuanDangQianJiJinDu(zong) * 100) / 200);
  const huoQuChengHao = (lv) => lv >= 6 ? '星辰领航员' : lv === 5 ? '地球漫游者' : lv === 4 ? '全能生活家' : lv === 3 ? '自律践行者' : lv === 2 ? '晨曦探索者' : '宿舍新手村';
  const jiBieYangShi = (jb) => jb === '省级' ? 'honor-lvl-prov' : jb === '校级' ? 'honor-lvl-school' : jb === '体育赛事' ? 'honor-lvl-sport' : 'honor-lvl-college';

  function jiSuanShuiMian(ruShui, qiChuang, zhiLiang) {
    if (!ruShui || !qiChuang) return { heFa: false, tiShi: '请填写完整入睡与起床时间' };
    const [rh, rm] = ruShui.split(':').map(Number);
    const [qh, qm] = qiChuang.split(':').map(Number);
    if (rh * 60 + rm === qh * 60 + qm) return { heFa: false, tiShi: '入睡时间与起床时间不能相同' };
    let zongFen = (qh * 60 + qm) - (rh * 60 + rm);
    if (zongFen < 0) zongFen += 1440;
    const xiaoShi = Number((zongFen / 60).toFixed(1));
    if (xiaoShi < 1 || xiaoShi > 18) return { heFa: false, tiShi: '单次睡眠时长需在 1 ~ 18 小时之间' };
    const shiZaoShui = rh >= 20 && rh <= 23;
    let jingYan = 15 + (xiaoShi >= 7 && xiaoShi <= 9 ? 15 : xiaoShi >= 6 ? 8 : 0) + (shiZaoShui ? 10 : 0) + (zhiLiang === '深睡优质' ? 5 : 0);
    jingYan = Math.min(45, jingYan);
    return { heFa: true, xiaoShi, jingYan, zaoShuiDaBiao: shiZaoShui && xiaoShi >= 7 };
  }

  function huoQuYongHuTongJi(uid) {
    const u = benDiShuJu.yongHu.find((x) => x.id === uid);
    if (!u) return null;
    const xs = benDiShuJu.xueXi.filter((x) => x.yongHuId === uid);
    const ys = benDiShuJu.yunDong.filter((x) => x.yongHuId === uid);
    const ls = benDiShuJu.lvYou.filter((x) => x.yongHuId === uid);
    const ss = benDiShuJu.shuiMian.filter((x) => x.yongHuId === uid);
    const xueXiJingYan = xs.reduce((a, b) => a + b.jingYanZhi, 0);
    const yunDongJingYan = ys.reduce((a, b) => a + b.jingYanZhi, 0);
    const lvYouJingYan = ls.reduce((a, b) => a + b.jingYanZhi, 0);
    const shuiMianJingYan = ss.reduce((a, b) => a + b.jingYanZhi, 0);
    const zongJingYan = xueXiJingYan + yunDongJingYan + lvYouJingYan + shuiMianJingYan;
    const dengJi = jiSuanDengJi(zongJingYan);
    const maxWei = Math.max(xueXiJingYan, yunDongJingYan, lvYouJingYan, shuiMianJingYan, 100);
    const biLi = (v) => Math.min(100, Math.round((v * 100) / maxWei));
    const r = (v) => 14 + (Math.min(v, maxWei) / maxWei) * 54;
    const leiDaZuoBiao = `90,${(90 - r(xueXiJingYan)).toFixed(1)} ${(90 + r(yunDongJingYan)).toFixed(1)},90 90,${(90 + r(lvYouJingYan)).toFixed(1)} ${(90 - r(shuiMianJingYan)).toFixed(1)},90`;
    const xueXiCiShu = xs.length;
    const yunDongFenZhong = ys.reduce((a, b) => a + b.shiChang, 0);
    const lvYouWanChengShu = ls.filter((x) => x.zhuangTai === 'done').length;
    const zaoShuiTianShu = ss.filter((x) => x.zaoShuiDaBiao).length;
    const zongCiShu = xs.length + ys.length + ls.length + ss.length;
    return {
      ...u,
      xueXiJingYan, yunDongJingYan, lvYouJingYan, shuiMianJingYan, zongJingYan,
      dengJi, dangQianJiJinDu: jiSuanDangQianJiJinDu(zongJingYan), jinDuBaiFenBi: jiSuanJinDuBaiFenBi(zongJingYan),
      chengHao: huoQuChengHao(dengJi), leiDaZuoBiao,
      xueXiBiLi: biLi(xueXiJingYan), yunDongBiLi: biLi(yunDongJingYan), lvYouBiLi: biLi(lvYouJingYan), shuiMianBiLi: biLi(shuiMianJingYan),
      xueXiCiShu, yunDongFenZhong, lvYouWanChengShu, zaoShuiTianShu,
      huiZhangChuRu: zongCiShu >= 1, jinDuChuRu: zongCiShu >= 1 ? 100 : 0,
      huiZhangXueBa: xueXiCiShu >= 5, jinDuXueBa: Math.min(100, Math.round(xueXiCiShu * 20)),
      huiZhangZiYou: yunDongFenZhong >= 300, jinDuZiYou: Math.min(100, Math.round(yunDongFenZhong * 100 / 300)),
      huiZhangLvXing: lvYouWanChengShu >= 3, jinDuLvXing: Math.min(100, Math.round(lvYouWanChengShu * 100 / 3)),
      huiZhangShuiShen: zaoShuiTianShu >= 7, jinDuShuiShen: Math.min(100, Math.round(zaoShuiTianShu * 100 / 7)),
      huiZhangQuanNeng: zongJingYan >= 1000, jinDuQuanNeng: Math.min(100, Math.round(zongJingYan * 100 / 1000))
    };
  }

  // ================= 缓存 DOM 与运行态 =================
  const wuTaiShiKou = document.getElementById('wuTaiShiKou');
  const suSheWuTai = document.getElementById('suSheWuTai');
  const zuoQiangDiBan = document.getElementById('zuoQiangDiBan');
  const danChuangZheZhao = document.getElementById('danChuangZheZhao');
  const danChuangKaPian = document.getElementById('danChuangKaPian');
  const danChuangNeiRong = document.getElementById('danChuangNeiRong');
  const anNiuQieHuanReQu = document.getElementById('anNiuQieHuanReQu');
  const anNiuQieHuanZhuTi = document.getElementById('anNiuQieHuanZhuTi');
  const tiShiRongQi = document.getElementById('tiShiRongQi');
  const queRenZheZhao = document.getElementById('queRenZheZhao');
  const queRenBiaoTi = document.getElementById('queRenBiaoTi');
  const queRenShuoMing = document.getElementById('queRenShuoMing');
  const anNiuQuXiaoQueRen = document.getElementById('anNiuQuXiaoQueRen');
  const anNiuQueDingZhiXing = document.getElementById('anNiuQueDingZhiXing');
  const rongYuDengXiang = document.getElementById('rongYuDengXiang');
  const dengXiangDaTu = document.getElementById('dengXiangDaTu');
  const dengXiangWuTu = document.getElementById('dengXiangWuTu');
  const dengXiangJiBie = document.getElementById('dengXiangJiBie');
  const dengXiangBiaoTi = document.getElementById('dengXiangBiaoTi');
  const dengXiangYeMa = document.getElementById('dengXiangYeMa');
  const dengXiangDanWeiRiQi = document.getElementById('dengXiangDanWeiRiQi');
  const dengXiangShuoMing = document.getElementById('dengXiangShuoMing');
  const anNiuGuanBiDengXiang = document.getElementById('anNiuGuanBiDengXiang');
  const anNiuShangYiZhang = document.getElementById('anNiuShangYiZhang');
  const anNiuXiaYiZhang = document.getElementById('anNiuXiaYiZhang');

  let dangQianBangDan = 'total';
  let shangCiJiaoDianYuanSu = null;
  let queRenHuiDiao = null;
  let shiZhongDingShiQi = null;
  let fanQieDingShiQi = null;
  let fanQieShengYuMiao = 25 * 60;
  let xiangCeShuJu = [];
  let dangQianDengXiangSuoYin = 0;

  // ================= 布局、挂钟、提示、主题、顶部概况 =================
  function shiPeiBuJu() {
    if (!wuTaiShiKou || !suSheWuTai) return;
    const kuan = wuTaiShiKou.clientWidth, gao = wuTaiShiKou.clientHeight;
    if (kuan <= 0 || gao <= 0) return;
    let w, h;
    if (kuan / gao > TU_PIAN_BI_LI) {
      const zuiDaGao = gao / (1 - ZUI_DA_DING_BU_CAI_JIAN);
      w = Math.min(kuan, zuiDaGao * TU_PIAN_BI_LI);
      h = w / TU_PIAN_BI_LI;
    } else {
      h = gao; w = h * TU_PIAN_BI_LI;
    }
    suSheWuTai.style.width = `${Math.round(w)}px`;
    suSheWuTai.style.height = `${Math.round(h)}px`;
    if (zuoQiangDiBan) zuoQiangDiBan.style.height = `${Math.round(h * DI_BAN_XIAN_BI_LI)}px`;
  }

  function gengXinShiZhong() {
    const now = new Date();
    const miao = now.getSeconds(), fen = now.getMinutes() + miao / 60, shi = (now.getHours() % 12) + fen / 60;
    const s = document.getElementById('shiZhen'), f = document.getElementById('fenZhen'), m = document.getElementById('miaoZhen');
    if (s) s.style.transform = `rotate(${shi * 30}deg)`;
    if (f) f.style.transform = `rotate(${fen * 6}deg)`;
    if (m) m.style.transform = `rotate(${miao * 6}deg)`;
  }

  function xianShiTiShi(xiaoXi, leiXing = 'info') {
    while (tiShiRongQi.children.length >= 3) tiShiRongQi.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = `toast-item ${leiXing}`;
    el.textContent = xiaoXi;
    tiShiRongQi.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s ease'; setTimeout(() => el.remove(), 260); }, 3000);
  }

  function daKaiQueRenKuang(p) {
    queRenBiaoTi.textContent = p.biaoTi || '确认操作';
    queRenShuoMing.textContent = p.shuoMing || '请确认是否继续？';
    anNiuQueDingZhiXing.textContent = p.queDingWenZi || '确认';
    queRenHuiDiao = p.queDingHuiDiao || null;
    queRenZheZhao.classList.remove('hidden');
    queRenZheZhao.setAttribute('aria-hidden', 'false');
    anNiuQuXiaoQueRen.focus();
  }
  function guanBiQueRenKuang() {
    queRenZheZhao.classList.add('hidden');
    queRenZheZhao.setAttribute('aria-hidden', 'true');
    queRenHuiDiao = null;
  }

  function qingChuBiaoDanCuoWu(form) {
    form.querySelectorAll('.field.has-error').forEach((f) => f.classList.remove('has-error'));
    form.querySelectorAll('.field-error-msg').forEach((m) => { m.textContent = ''; });
  }
  function sheZhiZiDuanCuoWu(el, msg) {
    const f = el && el.closest('.field');
    if (f) { f.classList.add('has-error'); const m = f.querySelector('.field-error-msg'); if (m) m.textContent = msg; }
    if (el) el.focus();
  }

  function yingYongZhuTi(shiYeWan) {
    document.body.classList.toggle('theme-night', shiYeWan);
    if (anNiuQieHuanZhuTi) {
      anNiuQieHuanZhuTi.setAttribute('aria-pressed', String(shiYeWan));
      anNiuQieHuanZhuTi.querySelector('.switch-rocker').textContent = shiYeWan ? '🌙' : '☀️';
      anNiuQieHuanZhuTi.querySelector('.switch-text').textContent = shiYeWan ? '夜灯模式' : '白天模式';
    }
  }

  function shuaXinShouYeGaiKuang() {
    const u = benDiShuJu.dangQianYongHuId ? huoQuYongHuTongJi(benDiShuJu.dangQianYongHuId) : null;
    const dengJiEl = document.getElementById('shouYeDengJiWenBen');
    const jingYanEl = document.getElementById('shouYeJingYanWenBen');
    const tiaoEl = document.getElementById('shouYeJingYanTiao');
    const yongHuWenBen = document.getElementById('dengLuYongHuWenBen');
    const dengLuBtn = document.getElementById('anNiuDaKaiDengLu');
    const tuiChuBtn = document.getElementById('anNiuTuiChuDengLu');
    if (u) {
      dengJiEl.textContent = `Lv. ${u.dengJi}`;
      jingYanEl.textContent = `${u.dangQianJiJinDu} / 200 经验`;
      tiaoEl.style.width = `${u.jinDuBaiFenBi}%`;
      yongHuWenBen.innerHTML = `<i class="auth-status-dot online" id="dengLuZhuangTaiDian"></i>${zhuanYi(u.niCheng)}`;
      dengLuBtn.classList.add('hidden');
      tuiChuBtn.classList.remove('hidden');
    } else {
      dengJiEl.textContent = 'Lv. --';
      jingYanEl.textContent = '-- / 200 经验';
      tiaoEl.style.width = '0%';
      yongHuWenBen.innerHTML = '<i class="auth-status-dot" id="dengLuZhuangTaiDian"></i>未登录';
      dengLuBtn.classList.remove('hidden');
      tuiChuBtn.classList.add('hidden');
    }
  }

  function tingZhiFanQieZhong() {
    if (fanQieDingShiQi) { clearInterval(fanQieDingShiQi); fanQieDingShiQi = null; }
  }

  // ================= 各业务视图渲染函数 =================
  function xuanRanWeiDengLu(wenAn) {
    return `<div class="ui-notice"><span>🔐 ${wenAn}</span><div class="ui-notice-actions"><button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 立即登录 / 注册</button><button type="button" class="btn-secondary" data-tiao-zhuan="rank">🏆 查看五大排行榜</button></div></div>`;
  }

  function xuanRanDangAn(canShu) {
    const uid = benDiShuJu.dangQianYongHuId;
    if (!uid) return xuanRanWeiDengLu('当前尚未登录宿主账号，登录后即可查看个人成长档案、四维能力雷达图与成长明细。');
    const u = huoQuYongHuTongJi(uid);
    const guanJianCi = (canShu.guanJianCi || '').trim();
    const shaiXuan = canShu.shaiXuan || 'all';
    const paiXu = canShu.paiXu || 'date_desc';
    const yeMa = Math.max(1, Number(canShu.yeMa) || 1);

    let mingXi = [
      ...benDiShuJu.xueXi.filter((x) => x.yongHuId === uid).map((x) => ({ xiTongJian: 'study', xiTongMing: '学习系统', biaoTi: x.keChengMing, zhiBiao: `${x.shiChang} 分钟`, jingYan: x.jingYanZhi, riQi: x.jiLuRiQi })),
      ...benDiShuJu.yunDong.filter((x) => x.yongHuId === uid).map((x) => ({ xiTongJian: 'sport', xiTongMing: '运动系统', biaoTi: x.xiangMu, zhiBiao: `${x.shiChang} 分钟 · ${x.reLiang} kcal`, jingYan: x.jingYanZhi, riQi: x.jiLuRiQi })),
      ...benDiShuJu.lvYou.filter((x) => x.yongHuId === uid).map((x) => ({ xiTongJian: 'travel', xiTongMing: '旅游系统', biaoTi: x.muDiDi, zhiBiao: x.zhuangTai === 'done' ? '已完成足迹' : '计划中旅程', jingYan: x.jingYanZhi, riQi: x.jiLuRiQi })),
      ...benDiShuJu.shuiMian.filter((x) => x.yongHuId === uid).map((x) => ({ xiTongJian: 'sleep', xiTongMing: '睡眠系统', biaoTi: `${x.ruShuiShiJian} ~ ${x.qiChuangShiJian}`, zhiBiao: `${x.shuiMianXiaoShi} 小时 · ${x.zhiLiang}`, jingYan: x.jingYanZhi, riQi: x.jiLuRiQi }))
    ];
    if (shaiXuan !== 'all') mingXi = mingXi.filter((r) => r.xiTongJian === shaiXuan);
    if (guanJianCi) mingXi = mingXi.filter((r) => r.biaoTi.includes(guanJianCi) || r.zhiBiao.includes(guanJianCi));
    mingXi.sort((a, b) => paiXu === 'exp_desc' ? b.jingYan - a.jingYan : paiXu === 'date_asc' ? a.riQi.localeCompare(b.riQi) : b.riQi.localeCompare(a.riQi));
    const zongTiaoShu = mingXi.length;
    const zongYeShu = Math.max(1, Math.ceil(zongTiaoShu / MEI_YE_TIAO_SHU));
    const yeShu = Math.min(yeMa, zongYeShu);
    const fenYeList = mingXi.slice((yeShu - 1) * MEI_YE_TIAO_SHU, yeShu * MEI_YE_TIAO_SHU);

    const muBiaoOptions = ['冲刺成长历史总榜', '主攻睡神榜（睡眠）', '主攻自由神榜（运动）', '主攻旅行家榜（旅游）', '主攻学霸榜（学习）']
      .map((g) => `<option value="${g}" ${u.muBiaoBang === g ? 'selected' : ''}>${g}</option>`).join('');

    return `
      <div class="profile-banner">
        <div class="profile-avatar">宿主</div>
        <div class="profile-meta">
          <h3>${zhuanYi(u.niCheng)} <span class="lv-tag">Lv. ${u.dengJi}</span></h3>
          <p>账号：${zhuanYi(u.yongHuMing)} ｜ 称号：<b>${u.chengHao}</b> ｜ 宿舍坐标：${zhuanYi(u.suSheHao)} ｜ 主攻：${zhuanYi(u.muBiaoBang)}</p>
          ${u.xuanYan ? `<p style="margin-top:3px; color:#fde68a;">“${zhuanYi(u.xuanYan)}”</p>` : ''}
        </div>
        <div class="profile-banner-btns">
          <button type="button" class="btn-secondary" data-tiao-zhuan="honors">🎖️ 荣誉墙</button>
          <button type="button" class="btn-secondary" data-tiao-zhuan="rank">🏆 五大排行榜</button>
          <button type="button" class="btn-secondary" data-tiao-zhuan="rules">📖 经验规则</button>
        </div>
        <div class="exp-box">
          <div class="exp-row"><span>地球 Online · 当前等级成长进度（每 200 经验升 1 级，改删记录实时重算）</span><strong>${u.dangQianJiJinDu} / 200 经验（累计总经验：${u.zongJingYan}）</strong></div>
          <div class="exp-track"><div class="exp-fill" style="width:${u.jinDuBaiFenBi}%;"></div></div>
        </div>
      </div>

      <div class="ui-section">
        <div class="ui-section-head"><h3>🧭 四维能力分布可视化</h3><span class="ui-badge-pill">点击卡片按钮可直达对应系统</span></div>
        <div class="viz-row">
          <div class="radar-wrap">
            <svg class="radar-svg" viewBox="0 0 180 180" aria-label="四维能力分布雷达图">
              <polygon points="90,22 158,90 90,158 22,90" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.2" />
              <polygon points="90,45 135,90 90,135 45,90" fill="none" stroke="rgba(255,255,255,0.1)" stroke-dasharray="3 3" />
              <polygon points="90,68 112,90 90,112 68,90" fill="none" stroke="rgba(255,255,255,0.08)" />
              <line x1="90" y1="22" x2="90" y2="158" stroke="rgba(255,255,255,0.12)" />
              <line x1="22" y1="90" x2="158" y2="90" stroke="rgba(255,255,255,0.12)" />
              <polygon points="${u.leiDaZuoBiao}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2" />
              <text x="90" y="14" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">学识</text>
              <text x="169" y="94" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">体能</text>
              <text x="90" y="174" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">探索</text>
              <text x="11" y="94" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">精力</text>
            </svg>
            <span style="font-size:11px; color:var(--text-muted);">四维能力动态雷达图</span>
          </div>
          <div class="stat-grid">
            <div class="stat-card accent-study"><div class="s-label"><span>💻 学识经验</span><button type="button" class="link-chip" data-tiao-zhuan="study">去打卡 →</button></div><div class="s-val">${u.xueXiJingYan} 经验</div><div class="s-hint">对应【学霸榜】 · 打卡 ${u.xueXiCiShu} 次</div><div class="mini-attr-bar"><i style="width:${u.xueXiBiLi}%; background:#38bdf8;"></i></div></div>
            <div class="stat-card accent-sport"><div class="s-label"><span>🏀 体能经验</span><button type="button" class="link-chip" data-tiao-zhuan="sport">去打卡 →</button></div><div class="s-val">${u.yunDongJingYan} 经验</div><div class="s-hint">对应【自由神榜】 · 累计 ${u.yunDongFenZhong} 分钟</div><div class="mini-attr-bar"><i style="width:${u.yunDongBiLi}%; background:#fb923c;"></i></div></div>
            <div class="stat-card accent-travel"><div class="s-label"><span>🎒 探索经验</span><button type="button" class="link-chip" data-tiao-zhuan="travel">去打卡 →</button></div><div class="s-val">${u.lvYouJingYan} 经验</div><div class="s-hint">对应【旅行家榜】 · 足迹 ${u.lvYouWanChengShu} 处</div><div class="mini-attr-bar"><i style="width:${u.lvYouBiLi}%; background:#34d399;"></i></div></div>
            <div class="stat-card accent-sleep"><div class="s-label"><span>🛏️ 精力经验</span><button type="button" class="link-chip" data-tiao-zhuan="sleep">去打卡 →</button></div><div class="s-val">${u.shuiMianJingYan} 经验</div><div class="s-hint">对应【睡神榜】 · 早睡达标 ${u.zaoShuiTianShu} 天</div><div class="mini-attr-bar"><i style="width:${u.shuiMianBiLi}%; background:#a78bfa;"></i></div></div>
          </div>
        </div>
      </div>

      <div class="ui-section">
        <div class="ui-section-head"><h3>📝 宿主档案资料设置</h3><span class="ui-badge-pill">修改后实时保存</span></div>
        <form class="form-grid" id="dangAnBiaoDan" novalidate>
          <div class="field"><label for="dangAnNiCheng">宿主昵称 *</label><input id="dangAnNiCheng" name="nickname" type="text" value="${zhuanYi(u.niCheng)}" required /><span class="field-error-msg" role="alert"></span></div>
          <div class="field"><label for="dangAnSuShe">宿舍编号</label><input id="dangAnSuShe" name="dormRoom" type="text" value="${zhuanYi(u.suSheHao)}" /></div>
          <div class="field"><label for="dangAnMuBiao">主攻榜单目标</label><select id="dangAnMuBiao" name="goal">${muBiaoOptions}</select></div>
          <div class="field span-2"><label for="dangAnXuanYan">个人成长宣言</label><input id="dangAnXuanYan" name="motto" type="text" value="${zhuanYi(u.xuanYan)}" /></div>
          <div class="form-actions"><button type="submit" class="btn-primary">保存档案资料</button></div>
        </form>
      </div>

      <div class="ui-section">
        <div class="ui-section-head"><h3>🏅 宿主成就徽章</h3><span class="ui-badge-pill">依据累计打卡自动解锁</span></div>
        <div class="badge-grid">
          <div class="ach-slot ${u.huiZhangChuRu ? 'unlocked' : ''}"><span class="ach-ico">🌱</span><div class="ach-info"><strong>初入地球 Online ${u.huiZhangChuRu ? '✓' : ''}</strong><small>完成任意系统第 1 次真实打卡</small><div class="ach-prog-track"><i style="display:block;height:100%;width:${u.jinDuChuRu}%;background:#fbbf24;border-radius:999px;"></i></div></div></div>
          <div class="ach-slot ${u.huiZhangXueBa ? 'unlocked' : ''}"><span class="ach-ico">📚</span><div class="ach-info"><strong>学霸起步 ${u.huiZhangXueBa ? '✓' : ''}</strong><small>累计学习打卡满 5 次（当前 ${u.xueXiCiShu}/5）</small><div class="ach-prog-track"><i style="display:block;height:100%;width:${u.jinDuXueBa}%;background:#38bdf8;border-radius:999px;"></i></div></div></div>
          <div class="ach-slot ${u.huiZhangZiYou ? 'unlocked' : ''}"><span class="ach-ico">⚡</span><div class="ach-info"><strong>自由之翼 ${u.huiZhangZiYou ? '✓' : ''}</strong><small>累计运动时长达 300 分钟（当前 ${u.yunDongFenZhong}m）</small><div class="ach-prog-track"><i style="display:block;height:100%;width:${u.jinDuZiYou}%;background:#fb923c;border-radius:999px;"></i></div></div></div>
          <div class="ach-slot ${u.huiZhangLvXing ? 'unlocked' : ''}"><span class="ach-ico">🧭</span><div class="ach-info"><strong>小小旅行家 ${u.huiZhangLvXing ? '✓' : ''}</strong><small>点亮 3 座以上探索城市（当前 ${u.lvYouWanChengShu}/3）</small><div class="ach-prog-track"><i style="display:block;height:100%;width:${u.jinDuLvXing}%;background:#34d399;border-radius:999px;"></i></div></div></div>
          <div class="ach-slot ${u.huiZhangShuiShen ? 'unlocked' : ''}"><span class="ach-ico">🌙</span><div class="ach-info"><strong>规律睡神 ${u.huiZhangShuiShen ? '✓' : ''}</strong><small>累计早睡达标满 7 天（当前 ${u.zaoShuiTianShu}/7）</small><div class="ach-prog-track"><i style="display:block;height:100%;width:${u.jinDuShuiShen}%;background:#a78bfa;border-radius:999px;"></i></div></div></div>
          <div class="ach-slot ${u.huiZhangQuanNeng ? 'unlocked' : ''}"><span class="ach-ico">🌟</span><div class="ach-info"><strong>全能宿主 ${u.huiZhangQuanNeng ? '✓' : ''}</strong><small>总成长经验突破 1000（当前 ${u.zongJingYan}）</small><div class="ach-prog-track"><i style="display:block;height:100%;width:${u.jinDuQuanNeng}%;background:#f59e0b;border-radius:999px;"></i></div></div></div>
        </div>
      </div>

      <div class="ui-section">
        <div class="table-toolbar">
          <h3>📜 我的全部成长记录</h3>
          <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="profile">
            <input type="text" class="search-input" name="guanJianCi" value="${zhuanYi(guanJianCi)}" placeholder="搜索记录名称..." />
            <select class="toolbar-select" name="shaiXuan">
              <option value="all" ${shaiXuan === 'all' ? 'selected' : ''}>全部系统</option>
              <option value="study" ${shaiXuan === 'study' ? 'selected' : ''}>学习系统</option>
              <option value="sport" ${shaiXuan === 'sport' ? 'selected' : ''}>运动系统</option>
              <option value="travel" ${shaiXuan === 'travel' ? 'selected' : ''}>旅游系统</option>
              <option value="sleep" ${shaiXuan === 'sleep' ? 'selected' : ''}>睡眠系统</option>
            </select>
            <select class="toolbar-select" name="paiXu">
              <option value="date_desc" ${paiXu === 'date_desc' ? 'selected' : ''}>按日期最新</option>
              <option value="exp_desc" ${paiXu === 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
              <option value="date_asc" ${paiXu === 'date_asc' ? 'selected' : ''}>按日期最早</option>
            </select>
            <button type="submit" class="btn-secondary">查询</button>
            <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="profile">重置</button>
          </form>
        </div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>来源系统</th><th>记录名称</th><th>核心指标</th><th>获得经验</th><th>打卡日期</th><th>直达管理</th></tr></thead><tbody>
          ${fenYeList.length ? fenYeList.map((r) => `<tr><td><span class="ui-badge-pill">${r.xiTongMing}</span></td><td>${zhuanYi(r.biaoTi)}</td><td>${zhuanYi(r.zhiBiao)}</td><td><b style="color:#fde68a;">+${r.jingYan} 经验</b></td><td>${r.riQi}</td><td><button type="button" class="link-chip" data-tiao-zhuan="${r.xiTongJian}">去管理 →</button></td></tr>`).join('') : '<tr><td colspan="6" class="empty-cell">暂无符合条件的成长记录。</td></tr>'}
        </tbody></table></div>
        <div class="pagination-bar">
          <span>共 ${zongTiaoShu} 条记录 · 第 ${yeShu} / ${zongYeShu} 页</span>
          <div class="page-btns">
            <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="profile" data-ye-ma="${yeShu - 1}" ${yeShu <= 1 ? 'disabled' : ''}>上一页</button>
            <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="profile" data-ye-ma="${yeShu + 1}" ${yeShu >= zongYeShu ? 'disabled' : ''}>下一页</button>
          </div>
        </div>
      </div>`;
  }

  function xuanRanPaiHang(canShu) {
    const bangDan = canShu.bangDan || dangQianBangDan || 'total';
    const guanJianCi = (canShu.guanJianCi || '').trim().toLowerCase();
    const paiXu = canShu.paiXu === 'recent_desc' ? 'recent_desc' : 'exp_desc';
    const peiZhi = {
      sleep:  { biaoTi: '睡神榜（睡眠管理系统）', guiZe: '对应【睡眠管理系统】，按规律作息达标天数、平均睡眠时长与精力恢复经验综合排行。', zhiBiao: '睡眠精力经验', fuLie: '作息与达标', rgb: '167, 139, 250', muBiao: 'sleep', muBiaoMing: '睡眠管理系统' },
      free:   { biaoTi: '自由神榜（运动系统）', guiZe: '对应【运动系统】，按累计运动时长与体能经验排行。', zhiBiao: '体能运动经验', fuLie: '累计运动时长', rgb: '251, 146, 60', muBiao: 'sport', muBiaoMing: '运动系统' },
      travel: { biaoTi: '旅行家榜（旅游系统）', guiZe: '对应【旅游系统】，按已点亮探索城市数与探索经验综合排行。', zhiBiao: '地球探索经验', fuLie: '已探索城市数', rgb: '52, 211, 153', muBiao: 'travel', muBiaoMing: '旅游系统' },
      study:  { biaoTi: '学霸榜（学习系统）', guiZe: '对应【学习系统】，按累计课程打卡、专注学习时长与学识经验综合排行。', zhiBiao: '学识修炼经验', fuLie: '累计专注时长', rgb: '56, 189, 248', muBiao: 'study', muBiaoMing: '学习系统' },
      total:  { biaoTi: '成长历史总榜', guiZe: '按宿主历史累计总经验值（学习 + 运动 + 旅游 + 睡眠）由高到低实时排行。', zhiBiao: '历史累计总经验', fuLie: '当前等级', rgb: '251, 191, 36', muBiao: 'profile', muBiaoMing: '个人档案' }
    }[bangDan];

    const quanLiang = benDiShuJu.yongHu.map((u) => {
      const t = huoQuYongHuTongJi(u.id);
      const xs = benDiShuJu.xueXi.filter((x) => x.yongHuId === u.id);
      const ys = benDiShuJu.yunDong.filter((x) => x.yongHuId === u.id);
      const ls = benDiShuJu.lvYou.filter((x) => x.yongHuId === u.id);
      const ss = benDiShuJu.shuiMian.filter((x) => x.yongHuId === u.id);
      const maxDate = (arr) => arr.length ? arr.map((x) => x.jiLuRiQi).sort().slice(-1)[0] : '暂无打卡';
      let zhu = t.zongJingYan, fu = `Lv.${t.dengJi}`, zuiJin = maxDate([...xs, ...ys, ...ls, ...ss]);
      if (bangDan === 'sleep') {
        const avg = ss.length ? (ss.reduce((a, b) => a + b.shuiMianXiaoShi, 0) / ss.length).toFixed(1) : '0';
        zhu = t.shuiMianJingYan; fu = `${avg}h · 早睡 ${t.zaoShuiTianShu}天`; zuiJin = maxDate(ss);
      } else if (bangDan === 'free') {
        zhu = t.yunDongJingYan; fu = `${t.yunDongFenZhong} 分钟`; zuiJin = maxDate(ys);
      } else if (bangDan === 'travel') {
        zhu = t.lvYouJingYan; fu = `${t.lvYouWanChengShu} 座城市`; zuiJin = maxDate(ls);
      } else if (bangDan === 'study') {
        const mins = xs.reduce((a, b) => a + b.shiChang, 0);
        zhu = t.xueXiJingYan; fu = `${mins} 分钟`; zuiJin = maxDate(xs);
      }
      return { yongHuId: u.id, niCheng: u.niCheng, suSheHao: u.suSheHao, fu, zhu, zuiJin };
    }).sort((a, b) => paiXu === 'recent_desc' ? (b.zuiJin.localeCompare(a.zuiJin) || b.zhu - a.zhu) : (b.zhu - a.zhu || b.zuiJin.localeCompare(a.zuiJin)))
      .map((x, i) => ({ ...x, paiMing: i + 1 }));

    const list = guanJianCi ? quanLiang.filter((x) => x.niCheng.toLowerCase().includes(guanJianCi) || x.suSheHao.toLowerCase().includes(guanJianCi)) : quanLiang;
    const [g1, g2, g3] = quanLiang;
    const wo = quanLiang.find((x) => x.yongHuId === benDiShuJu.dangQianYongHuId);

    const podium = (item, cls, ico, emptyName) => `
      <div class="podium-card ${cls}">
        <div class="podium-avatar">${ico}</div>
        <div class="podium-name">${item ? zhuanYi(item.niCheng) : emptyName}</div>
        <div class="podium-val">${peiZhi.zhiBiao}：<b ${cls === 'first' ? 'style="color:#fde68a;"' : ''}>${item ? item.zhu : '--'}</b>${item ? ` · ${zhuanYi(item.fu)}` : ''}</div>
      </div>`;

    return `
      <div class="rank-tabs" role="tablist">
        <button type="button" class="rank-tab ${bangDan === 'total' ? 'active' : ''}" data-qie-bang="total" style="--board-rgb:251, 191, 36;">🏆 成长历史总榜</button>
        <button type="button" class="rank-tab ${bangDan === 'sleep' ? 'active' : ''}" data-qie-bang="sleep" style="--board-rgb:167, 139, 250;">🌙 睡神榜</button>
        <button type="button" class="rank-tab ${bangDan === 'free' ? 'active' : ''}" data-qie-bang="free" style="--board-rgb:251, 146, 60;">⚡ 自由神榜</button>
        <button type="button" class="rank-tab ${bangDan === 'travel' ? 'active' : ''}" data-qie-bang="travel" style="--board-rgb:52, 211, 153;">🧭 旅行家榜</button>
        <button type="button" class="rank-tab ${bangDan === 'study' ? 'active' : ''}" data-qie-bang="study" style="--board-rgb:56, 189, 248;">📚 学霸榜</button>
      </div>
      <div class="ui-notice" style="border-color:rgba(${peiZhi.rgb},0.45); background:rgba(${peiZhi.rgb},0.1);">
        <span>📋 <b>${peiZhi.biaoTi}</b>：${peiZhi.guiZe}</span>
        <button type="button" class="btn-primary" data-tiao-zhuan="${peiZhi.muBiao}">去${peiZhi.muBiaoMing}冲榜 →</button>
      </div>
      <div class="podium-grid" style="--board-rgb:${peiZhi.rgb};">${podium(g2, 'second', '🥈', '亚军 · 虚位以待')}${podium(g1, 'first', '🥇', '冠军 · 虚位以待')}${podium(g3, 'third', '🥉', '季军 · 虚位以待')}</div>
      <div class="ui-section">
        <div class="table-toolbar">
          <h3>📊 ${peiZhi.biaoTi} · 榜单明细</h3>
          <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="rank" data-bang-dan="${bangDan}">
            <input type="text" class="search-input" name="guanJianCi" value="${zhuanYi(canShu.guanJianCi || '')}" placeholder="按宿主昵称/床位搜索..." />
            <select class="toolbar-select" name="paiXu">
              <option value="exp_desc" ${paiXu === 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
              <option value="recent_desc" ${paiXu === 'recent_desc' ? 'selected' : ''}>按最近活跃排序</option>
            </select>
            <button type="submit" class="btn-secondary">查询</button>
            <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="rank" data-bang-dan="${bangDan}">重置</button>
          </form>
        </div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>排名</th><th>宿主昵称</th><th>宿舍床位</th><th>${peiZhi.fuLie}</th><th>${peiZhi.zhiBiao}</th><th>最近活跃</th></tr></thead><tbody>
          ${list.length ? list.map((x) => `<tr style="${x.yongHuId === benDiShuJu.dangQianYongHuId ? 'background:rgba(56,189,248,0.12);' : ''}"><td><b>#${x.paiMing}</b></td><td>${zhuanYi(x.niCheng)}${x.yongHuId === benDiShuJu.dangQianYongHuId ? '<span class="ui-badge-pill" style="margin-left:6px;">我</span>' : ''}</td><td>${zhuanYi(x.suSheHao)}</td><td>${zhuanYi(x.fu)}</td><td><b style="color:#fde68a;">${x.zhu} 经验</b></td><td>${x.zuiJin}</td></tr>`).join('') : '<tr><td colspan="6" class="empty-cell">未搜索到匹配的宿主记录。</td></tr>'}
        </tbody></table></div>
      </div>
      <div class="my-rank-bar">
        <span>${wo ? `👤 我在【${peiZhi.biaoTi}】当前排名：<b>第 ${wo.paiMing} 名</b>（${wo.zhu} 经验 · ${zhuanYi(wo.fu)}）` : `👤 我的【${peiZhi.biaoTi}】排名：请登录后实时定位你的榜单席位`}</span>
        <div class="ui-notice-actions">
          ${!benDiShuJu.dangQianYongHuId ? '<button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 登录查看排名</button>' : ''}
          <button type="button" class="btn-secondary" data-tiao-zhuan="honors">🎖️ 打开荣誉墙</button>
          <button type="button" class="btn-secondary" data-tiao-zhuan="profile">返回个人档案</button>
        </div>
      </div>`;
  }

  function xuanRanRongYu(canShu) {
    const uid = benDiShuJu.dangQianYongHuId;
    if (!uid) return xuanRanWeiDengLu('登录后即可打开你的专属奖状相册，浏览、珍藏与管理全部竞赛奖状和赛事证书。');
    const quanBu = benDiShuJu.rongYu.filter((x) => x.yongHuId === uid);
    const shengJi = quanBu.filter((x) => x.jiBie === '省级').length;
    const xiaoJi = quanBu.filter((x) => x.jiBie === '校级').length;
    const yuanJi = quanBu.filter((x) => x.jiBie === '院级').length;
    const tiYu = quanBu.filter((x) => x.jiBie === '体育赛事').length;
    const shaiXuan = canShu.shaiXuan || 'all';
    const guanJianCi = (canShu.guanJianCi || '').trim();
    const paiXu = canShu.paiXu || 'date_desc';

    let list = quanBu.slice();
    if (shaiXuan !== 'all') list = list.filter((x) => x.jiBie === shaiXuan);
    if (guanJianCi) list = list.filter((x) => x.mingCheng.includes(guanJianCi) || x.faZhengDanWei.includes(guanJianCi) || x.shuoMing.includes(guanJianCi));
    const levelOrder = { '省级': 1, '校级': 2, '体育赛事': 3, '院级': 4 };
    list.sort((a, b) => paiXu === 'date_asc' ? a.huoJiangRiQi.localeCompare(b.huoJiangRiQi)
      : paiXu === 'level_desc' ? ((levelOrder[a.jiBie] || 9) - (levelOrder[b.jiBie] || 9) || b.huoJiangRiQi.localeCompare(a.huoJiangRiQi))
      : b.huoJiangRiQi.localeCompare(a.huoJiangRiQi));

    return `
      <div class="stat-grid">
        <div class="stat-card accent-honor-total"><div class="s-label">荣誉珍藏总数</div><div class="s-val">${quanBu.length} 项</div><div class="s-hint">点击任意奖状打开高清大图相册</div></div>
        <div class="stat-card accent-honor-prov"><div class="s-label">省级学科竞赛</div><div class="s-val">${shengJi} 项</div><div class="s-hint">传智杯 · 数模 · ISCC · 金融挑战赛</div></div>
        <div class="stat-card accent-honor-school"><div class="s-label">校级与院级荣誉</div><div class="s-val">${xiaoJi + yuanJi} 项</div><div class="s-hint">校级 ${xiaoJi} · 院级 ${yuanJi}</div></div>
        <div class="stat-card accent-sport"><div class="s-label">马拉松赛事证书</div><div class="s-val">${tiYu} 项</div><div class="s-hint">2025 & 2026 肇庆半程马拉松完赛</div></div>
      </div>

      <div class="honor-toolbar-box">
        <div class="rank-tabs" role="tablist">
          <button type="button" class="rank-tab ${shaiXuan === 'all' ? 'active' : ''}" data-rong-yu-ji-bie="all" style="--board-rgb:251, 191, 36;">🎖️ 全部 (${quanBu.length})</button>
          <button type="button" class="rank-tab ${shaiXuan === '省级' ? 'active' : ''}" data-rong-yu-ji-bie="省级" style="--board-rgb:192, 132, 252;">🏆 省级 (${shengJi})</button>
          <button type="button" class="rank-tab ${shaiXuan === '校级' ? 'active' : ''}" data-rong-yu-ji-bie="校级" style="--board-rgb:251, 191, 36;">🌟 校级 (${xiaoJi})</button>
          <button type="button" class="rank-tab ${shaiXuan === '院级' ? 'active' : ''}" data-rong-yu-ji-bie="院级" style="--board-rgb:56, 189, 248;">📜 院级 (${yuanJi})</button>
          <button type="button" class="rank-tab ${shaiXuan === '体育赛事' ? 'active' : ''}" data-rong-yu-ji-bie="体育赛事" style="--board-rgb:251, 146, 60;">🏃 体育赛事 (${tiYu})</button>
        </div>
        <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="honors">
          <input type="hidden" name="shaiXuan" value="${zhuanYi(shaiXuan)}" />
          <input type="text" class="search-input" name="guanJianCi" value="${zhuanYi(guanJianCi)}" placeholder="搜索奖项名称、赛事或备注..." />
          <select class="toolbar-select" name="paiXu">
            <option value="date_desc" ${paiXu === 'date_desc' ? 'selected' : ''}>按获奖时间最新</option>
            <option value="level_desc" ${paiXu === 'level_desc' ? 'selected' : ''}>按荣誉级别优先</option>
            <option value="date_asc" ${paiXu === 'date_asc' ? 'selected' : ''}>按获奖时间最早</option>
          </select>
          <button type="submit" class="btn-secondary">筛选</button>
          <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="honors">重置</button>
          <button type="button" class="btn-primary" id="anNiuZhanKaiXinZengRongYu">➕ 录入新荣誉</button>
        </form>
      </div>

      <div class="ui-section hidden" id="rongYuXinZengQu">
        <div class="ui-section-head">
          <h3 id="rongYuBiaoDanBiaoTi">➕ 收入一张新奖状 / 荣誉证书</h3>
          <button type="button" class="btn-secondary" id="anNiuShouQiXinZengRongYu">收起</button>
        </div>
        <form class="form-grid" id="rongYuBiaoDan" novalidate>
          <input type="hidden" name="caoZuo" id="rongYuCaoZuo" value="add" />
          <input type="hidden" name="id" id="rongYuJiLuId" value="" />
          <div class="field span-2"><label for="rongYuMingCheng">奖项 / 证书名称 *</label><input id="rongYuMingCheng" name="mingCheng" type="text" placeholder="例如：2026年全国大学生蓝桥杯省赛一等奖" required /><span class="field-error-msg" role="alert"></span></div>
          <div class="field"><label for="rongYuJiBie">荣誉级别</label><select id="rongYuJiBie" name="jiBie"><option value="省级">省级</option><option value="校级">校级</option><option value="院级">院级</option><option value="体育赛事">体育赛事</option></select></div>
          <div class="field"><label for="rongYuRiQi">获奖日期 *</label><input id="rongYuRiQi" name="huoJiangRiQi" type="date" value="${jinTianRiQi()}" required /></div>
          <div class="field"><label for="rongYuDanWei">发证单位 / 赛事</label><input id="rongYuDanWei" name="faZhengDanWei" type="text" placeholder="例如：广东省教育厅 / 广州商学院" /></div>
          <div class="field span-2"><label for="rongYuShuoMing">获奖详情 / 备注</label><input id="rongYuShuoMing" name="shuoMing" type="text" placeholder="选填，记录团队名称、指导老师或成绩亮点" /></div>
          <div class="form-actions"><button type="submit" class="btn-primary" id="rongYuTiJiaoAnNiu">保存到荣誉墙</button><button type="button" class="btn-secondary hidden" id="rongYuQuXiaoXiuGai">取消修改</button></div>
        </form>
      </div>

      ${list.length ? `<div class="honor-album-grid" id="rongYuXiangCeWangGe">${list.map((ry, idx) => `
        <article class="honor-card" data-xiang-ce-suo-yin="${idx}" data-id="${ry.id}" data-ming-cheng="${zhuanYi(ry.mingCheng)}" data-ji-bie="${zhuanYi(ry.jiBie)}" data-ri-qi="${ry.huoJiangRiQi}" data-dan-wei="${zhuanYi(ry.faZhengDanWei)}" data-shuo-ming="${zhuanYi(ry.shuoMing)}" data-tu-pian="${zhuanYi(ry.tuPianLuJing)}">
          <button type="button" class="honor-photo-btn" aria-label="点击查看大图：${zhuanYi(ry.mingCheng)}">
            <div class="honor-frame">
              ${ry.tuPianLuJing ? `<img src="${zhuanYi(ry.tuPianLuJing)}" alt="${zhuanYi(ry.mingCheng)}" loading="lazy" />` : '<div class="honor-placeholder"><span>🏆</span><small>荣誉证书</small></div>'}
              <span class="honor-lvl-badge ${jiBieYangShi(ry.jiBie)}">${zhuanYi(ry.jiBie)}</span>
              <span class="honor-zoom-hint">🔍 点击看大图</span>
            </div>
          </button>
          <div class="honor-meta">
            <h4 title="${zhuanYi(ry.mingCheng)}">${zhuanYi(ry.mingCheng)}</h4>
            <div class="honor-sub-row"><span class="honor-issuer">🏛️ ${zhuanYi(ry.faZhengDanWei || '官方颁发')}</span><span class="honor-date">${ry.huoJiangRiQi}</span></div>
            ${ry.shuoMing ? `<p class="honor-desc" title="${zhuanYi(ry.shuoMing)}">${zhuanYi(ry.shuoMing)}</p>` : ''}
            <div class="honor-card-foot">
              <button type="button" class="link-chip honor-open-lightbox-btn">📖 翻阅证书</button>
              <div class="honor-card-ops">
                <button type="button" class="honor-edit-btn an-niu-bian-ji-rong-yu" data-id="${ry.id}" data-ming-cheng="${zhuanYi(ry.mingCheng)}" data-ji-bie="${zhuanYi(ry.jiBie)}" data-ri-qi="${ry.huoJiangRiQi}" data-dan-wei="${zhuanYi(ry.faZhengDanWei)}" data-shuo-ming="${zhuanYi(ry.shuoMing)}">✏️ 修改</button>
                <button type="button" class="honor-del-btn an-niu-shan-chu-ji-lu" data-mo-kuai="honors" data-id="${ry.id}" data-biao-ti="${zhuanYi(ry.mingCheng)}">🗑️</button>
              </div>
            </div>
          </div>
        </article>`).join('')}</div>` : '<div class="ui-section"><div class="empty-cell">当前筛选条件下暂无荣誉证书，点击上方「➕ 录入新荣誉」即可收入相册！</div></div>'}`;
  }

  function xuanRanXueXi(canShu) {
    const uid = benDiShuJu.dangQianYongHuId;
    if (!uid) return xuanRanWeiDengLu('请先登录宿主账号以查看和管理你的学习记录。');
    const quanBu = benDiShuJu.xueXi.filter((x) => x.yongHuId === uid);
    const zongShiChang = quanBu.reduce((a, b) => a + b.shiChang, 0);
    const zongJingYan = quanBu.reduce((a, b) => a + b.jingYanZhi, 0);
    const guanJianCi = (canShu.guanJianCi || '').trim(), shaiXuan = canShu.shaiXuan || 'all', paiXu = canShu.paiXu || 'date_desc', yeMa = Math.max(1, Number(canShu.yeMa) || 1);
    let list = quanBu.slice();
    if (shaiXuan !== 'all') list = list.filter((x) => x.fenLei === shaiXuan);
    if (guanJianCi) list = list.filter((x) => x.keChengMing.includes(guanJianCi) || (x.beiZhu || '').includes(guanJianCi));
    list.sort((a, b) => paiXu === 'exp_desc' ? b.jingYanZhi - a.jingYanZhi : paiXu === 'dur_desc' ? b.shiChang - a.shiChang : b.jiLuRiQi.localeCompare(a.jiLuRiQi));
    const zongYeShu = Math.max(1, Math.ceil(list.length / MEI_YE_TIAO_SHU)), yeShu = Math.min(yeMa, zongYeShu);
    const rows = list.slice((yeShu - 1) * MEI_YE_TIAO_SHU, yeShu * MEI_YE_TIAO_SHU);

    return `
      <div class="stat-grid">
        <div class="stat-card accent-study"><div class="s-label">累计学习时长</div><div class="s-val">${zongShiChang} 分钟</div><div class="s-hint">关联【学霸榜】</div></div>
        <div class="stat-card accent-study"><div class="s-label">学习打卡次数</div><div class="s-val">${quanBu.length} 次</div><div class="s-hint">累计专注打卡</div></div>
        <div class="stat-card accent-study"><div class="s-label">累计学识经验</div><div class="s-val">${zongJingYan} 经验</div><div class="s-hint">规则：每 2 分钟约 +1 经验</div></div>
      </div>
      <div class="pomodoro-bar">
        <div><div style="font-size:12px; color:var(--text-sub); display:flex; align-items:center; gap:6px;">🍅 宿舍番茄专注计时器 <span class="pomo-status-pill" id="fanQieZhuangTaiBiaoQian">待开始</span></div><div class="pomo-clock" id="fanQieShiJianXianShi">25:00</div></div>
        <div class="pomo-btns"><button type="button" class="btn-primary" id="anNiuKaiShiFanQie">开始专注</button><button type="button" class="btn-secondary" id="anNiuZanTingFanQie">暂停</button><button type="button" class="btn-secondary" id="anNiuTianRuShiChang">填入时长</button><button type="button" class="btn-secondary" id="anNiuChongZhiFanQie">重置 25:00</button></div>
      </div>
      <div class="ui-section" id="xueXiBiaoDanQu">
        <div class="ui-section-head"><h3 id="xueXiBiaoDanBiaoTi">➕ 新增学习记录</h3><span class="exp-preview-chip" id="xueXiJingYanYuLan">预计获得：+30 经验</span></div>
        <form class="form-grid" id="xueXiBiaoDan" novalidate>
          <input type="hidden" name="caoZuo" id="xueXiCaoZuo" value="add" /><input type="hidden" name="id" id="xueXiJiLuId" value="" />
          <div class="field span-2"><label for="xueXiNeiRong">学习内容 / 课程名称 *</label><input id="xueXiNeiRong" name="title" type="text" placeholder="例如：Java Servlet 与 JDBC 复习" required /><span class="field-error-msg" role="alert"></span></div>
          <div class="field"><label for="xueXiFenLei">分类</label><select id="xueXiFenLei" name="category"><option value="专业课程">专业课程</option><option value="算法编程">算法编程</option><option value="英语外语">英语外语</option><option value="考证阅读">考证阅读</option></select></div>
          <div class="field"><label for="xueXiShiChang">学习时长（5~600分钟） *</label><input id="xueXiShiChang" name="duration" type="number" min="5" max="600" value="60" required /><span class="field-error-msg" role="alert"></span></div>
          <div class="field"><label for="xueXiRiQi">学习日期 *</label><input id="xueXiRiQi" name="studyDate" type="date" value="${jinTianRiQi()}" required /></div>
          <div class="field span-2"><label for="xueXiBeiZhu">学习备注 / 收获</label><input id="xueXiBeiZhu" name="note" type="text" placeholder="选填，记录重点收获" /></div>
          <div class="form-actions"><button type="submit" class="btn-primary" id="xueXiTiJiaoAnNiu">提交学习记录</button><button type="button" class="btn-secondary hidden" id="xueXiQuXiaoXiuGai">取消修改</button></div>
        </form>
      </div>
      <div class="ui-section">
        <div class="table-toolbar"><h3>📋 我的学习记录</h3>
          <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="study">
            <input type="text" class="search-input" name="guanJianCi" value="${zhuanYi(guanJianCi)}" placeholder="搜索学习内容..." />
            <select class="toolbar-select" name="shaiXuan"><option value="all" ${shaiXuan === 'all' ? 'selected' : ''}>全部分类</option><option value="专业课程" ${shaiXuan === '专业课程' ? 'selected' : ''}>专业课程</option><option value="算法编程" ${shaiXuan === '算法编程' ? 'selected' : ''}>算法编程</option><option value="英语外语" ${shaiXuan === '英语外语' ? 'selected' : ''}>英语外语</option><option value="考证阅读" ${shaiXuan === '考证阅读' ? 'selected' : ''}>考证阅读</option></select>
            <select class="toolbar-select" name="paiXu"><option value="date_desc" ${paiXu === 'date_desc' ? 'selected' : ''}>按日期最新</option><option value="exp_desc" ${paiXu === 'exp_desc' ? 'selected' : ''}>按经验值降序</option><option value="dur_desc" ${paiXu === 'dur_desc' ? 'selected' : ''}>按时长降序</option></select>
            <button type="submit" class="btn-secondary">查询</button><button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="study">重置</button>
          </form>
        </div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>学习内容</th><th>分类</th><th>时长</th><th>日期</th><th>学识经验</th><th>操作</th></tr></thead><tbody>
          ${rows.length ? rows.map((r) => `<tr><td><div><b>${zhuanYi(r.keChengMing)}</b></div>${r.beiZhu ? `<div style="font-size:11px;color:var(--text-muted);">${zhuanYi(r.beiZhu)}</div>` : ''}</td><td><span class="ui-badge-pill">${zhuanYi(r.fenLei)}</span></td><td>${r.shiChang} 分钟</td><td>${r.jiLuRiQi}</td><td><b style="color:#38bdf8;">+${r.jingYanZhi} 经验</b></td><td><div class="row-actions"><button type="button" class="btn-mini an-niu-bian-ji-xue-xi" data-id="${r.id}" data-title="${zhuanYi(r.keChengMing)}" data-category="${zhuanYi(r.fenLei)}" data-duration="${r.shiChang}" data-date="${r.jiLuRiQi}" data-note="${zhuanYi(r.beiZhu)}">✏️ 修改</button><button type="button" class="btn-mini danger an-niu-shan-chu-ji-lu" data-mo-kuai="study" data-id="${r.id}" data-biao-ti="${zhuanYi(r.keChengMing)}">🗑️ 删除</button></div></td></tr>`).join('') : '<tr><td colspan="6" class="empty-cell">暂无学习记录。</td></tr>'}
        </tbody></table></div>
        <div class="pagination-bar"><span>共 ${list.length} 条记录 · 第 ${yeShu} / ${zongYeShu} 页</span><div class="page-btns"><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="study" data-ye-ma="${yeShu - 1}" ${yeShu <= 1 ? 'disabled' : ''}>上一页</button><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="study" data-ye-ma="${yeShu + 1}" ${yeShu >= zongYeShu ? 'disabled' : ''}>下一页</button></div></div>
      </div>`;
  }

  function xuanRanYunDong(canShu) {
    const uid = benDiShuJu.dangQianYongHuId;
    if (!uid) return xuanRanWeiDengLu('请先登录宿主账号以查看和管理你的运动记录。');
    const quanBu = benDiShuJu.yunDong.filter((x) => x.yongHuId === uid);
    const zongShiChang = quanBu.reduce((a, b) => a + b.shiChang, 0), zongReLiang = quanBu.reduce((a, b) => a + b.reLiang, 0), zongJingYan = quanBu.reduce((a, b) => a + b.jingYanZhi, 0);
    const guanJianCi = (canShu.guanJianCi || '').trim(), shaiXuan = canShu.shaiXuan || 'all', paiXu = canShu.paiXu || 'date_desc', yeMa = Math.max(1, Number(canShu.yeMa) || 1);
    let list = quanBu.slice();
    if (shaiXuan !== 'all') list = list.filter((x) => x.xiangMu === shaiXuan);
    if (guanJianCi) list = list.filter((x) => x.xiangMu.includes(guanJianCi) || (x.beiZhu || '').includes(guanJianCi));
    list.sort((a, b) => paiXu === 'exp_desc' ? b.jingYanZhi - a.jingYanZhi : paiXu === 'dur_desc' ? b.shiChang - a.shiChang : b.jiLuRiQi.localeCompare(a.jiLuRiQi));
    const zongYeShu = Math.max(1, Math.ceil(list.length / MEI_YE_TIAO_SHU)), yeShu = Math.min(yeMa, zongYeShu);
    const rows = list.slice((yeShu - 1) * MEI_YE_TIAO_SHU, yeShu * MEI_YE_TIAO_SHU);

    return `
      <div class="stat-grid">
        <div class="stat-card accent-sport"><div class="s-label">累计运动时长</div><div class="s-val">${zongShiChang} 分钟</div><div class="s-hint">关联【自由神榜】</div></div>
        <div class="stat-card accent-sport"><div class="s-label">累计消耗热量</div><div class="s-val">${zongReLiang} kcal</div><div class="s-hint">按项目时长实时估算</div></div>
        <div class="stat-card accent-sport"><div class="s-label">累计体能经验</div><div class="s-val">${zongJingYan} 经验</div><div class="s-hint">规则：每分钟运动 +1 经验</div></div>
      </div>
      <div class="ui-section" id="yunDongBiaoDanQu">
        <div class="ui-section-head"><h3 id="yunDongBiaoDanBiaoTi">➕ 新增运动记录</h3><span class="exp-preview-chip" id="yunDongJingYanYuLan">预计获得：+45 经验 · 约 387 kcal</span></div>
        <form class="form-grid" id="yunDongBiaoDan" novalidate>
          <input type="hidden" name="caoZuo" id="yunDongCaoZuo" value="add" /><input type="hidden" name="id" id="yunDongJiLuId" value="" />
          <div class="field"><label for="yunDongXiangMu">运动项目 *</label><select id="yunDongXiangMu" name="sportType"><option value="篮球">🏀 篮球</option><option value="跑步">🏃 跑步</option><option value="羽毛球">🏸 羽毛球</option><option value="力量健身">💪 力量健身</option><option value="骑行">🚴 骑行</option></select></div>
          <div class="field"><label for="yunDongShiChang">运动时长（5~360分钟） *</label><input id="yunDongShiChang" name="duration" type="number" min="5" max="360" value="45" required /><span class="field-error-msg" role="alert"></span></div>
          <div class="field"><label for="yunDongRiQi">运动日期 *</label><input id="yunDongRiQi" name="sportDate" type="date" value="${jinTianRiQi()}" required /></div>
          <div class="field span-2"><label for="yunDongBeiZhu">运动感受 / 备注</label><input id="yunDongBeiZhu" name="note" type="text" placeholder="例如：操场 3v3 篮球、夜跑 5 公里" /></div>
          <div class="form-actions"><button type="submit" class="btn-primary" id="yunDongTiJiaoAnNiu">提交运动记录</button><button type="button" class="btn-secondary hidden" id="yunDongQuXiaoXiuGai">取消修改</button></div>
        </form>
      </div>
      <div class="ui-section">
        <div class="table-toolbar"><h3>📋 我的运动记录</h3>
          <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="sport">
            <input type="text" class="search-input" name="guanJianCi" value="${zhuanYi(guanJianCi)}" placeholder="搜索项目或备注..." />
            <select class="toolbar-select" name="shaiXuan"><option value="all" ${shaiXuan === 'all' ? 'selected' : ''}>全部项目</option><option value="篮球" ${shaiXuan === '篮球' ? 'selected' : ''}>篮球</option><option value="跑步" ${shaiXuan === '跑步' ? 'selected' : ''}>跑步</option><option value="羽毛球" ${shaiXuan === '羽毛球' ? 'selected' : ''}>羽毛球</option><option value="力量健身" ${shaiXuan === '力量健身' ? 'selected' : ''}>力量健身</option><option value="骑行" ${shaiXuan === '骑行' ? 'selected' : ''}>骑行</option></select>
            <select class="toolbar-select" name="paiXu"><option value="date_desc" ${paiXu === 'date_desc' ? 'selected' : ''}>按日期最新</option><option value="exp_desc" ${paiXu === 'exp_desc' ? 'selected' : ''}>按经验值降序</option><option value="dur_desc" ${paiXu === 'dur_desc' ? 'selected' : ''}>按时长降序</option></select>
            <button type="submit" class="btn-secondary">查询</button><button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="sport">重置</button>
          </form>
        </div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>运动项目</th><th>时长</th><th>消耗热量</th><th>日期</th><th>体能经验</th><th>操作</th></tr></thead><tbody>
          ${rows.length ? rows.map((r) => `<tr><td><div><b>${zhuanYi(r.xiangMu)}</b></div>${r.beiZhu ? `<div style="font-size:11px;color:var(--text-muted);">${zhuanYi(r.beiZhu)}</div>` : ''}</td><td>${r.shiChang} 分钟</td><td>${r.reLiang} kcal</td><td>${r.jiLuRiQi}</td><td><b style="color:#fb923c;">+${r.jingYanZhi} 经验</b></td><td><div class="row-actions"><button type="button" class="btn-mini an-niu-bian-ji-yun-dong" data-id="${r.id}" data-type="${zhuanYi(r.xiangMu)}" data-duration="${r.shiChang}" data-date="${r.jiLuRiQi}" data-note="${zhuanYi(r.beiZhu)}">✏️ 修改</button><button type="button" class="btn-mini danger an-niu-shan-chu-ji-lu" data-mo-kuai="sport" data-id="${r.id}" data-biao-ti="${zhuanYi(r.xiangMu)}">🗑️ 删除</button></div></td></tr>`).join('') : '<tr><td colspan="6" class="empty-cell">暂无运动记录。</td></tr>'}
        </tbody></table></div>
        <div class="pagination-bar"><span>共 ${list.length} 条记录 · 第 ${yeShu} / ${zongYeShu} 页</span><div class="page-btns"><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sport" data-ye-ma="${yeShu - 1}" ${yeShu <= 1 ? 'disabled' : ''}>上一页</button><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sport" data-ye-ma="${yeShu + 1}" ${yeShu >= zongYeShu ? 'disabled' : ''}>下一页</button></div></div>
      </div>`;
  }

  function xuanRanLvYou(canShu) {
    const uid = benDiShuJu.dangQianYongHuId;
    if (!uid) return xuanRanWeiDengLu('请先登录宿主账号以查看和管理你的旅行足迹。');
    const quanBu = benDiShuJu.lvYou.filter((x) => x.yongHuId === uid);
    const yiWanCheng = quanBu.filter((x) => x.zhuangTai === 'done').length, jiHuaZhong = quanBu.filter((x) => x.zhuangTai === 'plan').length, zongJingYan = quanBu.reduce((a, b) => a + b.jingYanZhi, 0);
    const guanJianCi = (canShu.guanJianCi || '').trim(), shaiXuan = canShu.shaiXuan || 'all', paiXu = canShu.paiXu || 'date_desc', yeMa = Math.max(1, Number(canShu.yeMa) || 1);
    let list = quanBu.slice();
    if (shaiXuan !== 'all') list = list.filter((x) => x.zhuangTai === shaiXuan);
    if (guanJianCi) list = list.filter((x) => x.muDiDi.includes(guanJianCi) || (x.beiZhu || '').includes(guanJianCi));
    list.sort((a, b) => paiXu === 'exp_desc' ? b.jingYanZhi - a.jingYanZhi : paiXu === 'cost_desc' ? b.feiYong - a.feiYong : b.jiLuRiQi.localeCompare(a.jiLuRiQi));
    const zongYeShu = Math.max(1, Math.ceil(list.length / MEI_YE_TIAO_SHU)), yeShu = Math.min(yeMa, zongYeShu);
    const rows = list.slice((yeShu - 1) * MEI_YE_TIAO_SHU, yeShu * MEI_YE_TIAO_SHU);

    return `
      <div class="stat-grid">
        <div class="stat-card accent-travel"><div class="s-label">已探索城市 / 景点</div><div class="s-val">${yiWanCheng} 处</div><div class="s-hint">关联【旅行家榜】</div></div>
        <div class="stat-card accent-travel"><div class="s-label">计划中行程</div><div class="s-val">${jiHuaZhong} 项</div><div class="s-hint">完成后解锁探索经验</div></div>
        <div class="stat-card accent-travel"><div class="s-label">累计探索经验</div><div class="s-val">${zongJingYan} 经验</div><div class="s-hint">规则：完成一次探索 +80 经验</div></div>
      </div>
      <div class="ui-section" id="lvYouBiaoDanQu">
        <div class="ui-section-head"><h3 id="lvYouBiaoDanBiaoTi">➕ 新增旅游足迹 / 计划</h3><span class="exp-preview-chip" id="lvYouJingYanYuLan">完成后立即奖励：+80 经验</span></div>
        <form class="form-grid" id="lvYouBiaoDan" novalidate>
          <input type="hidden" name="caoZuo" id="lvYouCaoZuo" value="add" /><input type="hidden" name="id" id="lvYouJiLuId" value="" />
          <div class="field"><label for="lvYouMuDiDi">目的地 *</label><input id="lvYouMuDiDi" name="destination" type="text" placeholder="例如：广州永庆坊 / 珠海情侣路" required /><span class="field-error-msg" role="alert"></span></div>
          <div class="field"><label for="lvYouZhuangTai">行程状态</label><select id="lvYouZhuangTai" name="status"><option value="done">已完成足迹（+80 经验）</option><option value="plan">计划中旅程（待完成）</option></select></div>
          <div class="field"><label for="lvYouRiQi">出发 / 计划日期 *</label><input id="lvYouRiQi" name="travelDate" type="date" value="${jinTianRiQi()}" required /></div>
          <div class="field"><label for="lvYouFeiYong">预算 / 费用（元，≥ 0）</label><input id="lvYouFeiYong" name="cost" type="number" min="0" step="0.01" placeholder="选填，例如：350" /><span class="field-error-msg" role="alert"></span></div>
          <div class="field span-2"><label for="lvYouBeiZhu">打卡亮点 / 攻略备注</label><input id="lvYouBeiZhu" name="note" type="text" placeholder="例如：必吃美食、交通方式或拍照机位" /></div>
          <div class="form-actions"><button type="submit" class="btn-primary" id="lvYouTiJiaoAnNiu">保存旅游记录</button><button type="button" class="btn-secondary hidden" id="lvYouQuXiaoXiuGai">取消修改</button></div>
        </form>
      </div>
      <div class="ui-section">
        <div class="table-toolbar"><h3>📋 我的旅行足迹与计划</h3>
          <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="travel">
            <input type="text" class="search-input" name="guanJianCi" value="${zhuanYi(guanJianCi)}" placeholder="搜索目的地..." />
            <select class="toolbar-select" name="shaiXuan"><option value="all" ${shaiXuan === 'all' ? 'selected' : ''}>全部状态</option><option value="done" ${shaiXuan === 'done' ? 'selected' : ''}>已完成足迹</option><option value="plan" ${shaiXuan === 'plan' ? 'selected' : ''}>计划中旅程</option></select>
            <select class="toolbar-select" name="paiXu"><option value="date_desc" ${paiXu === 'date_desc' ? 'selected' : ''}>按日期最新</option><option value="exp_desc" ${paiXu === 'exp_desc' ? 'selected' : ''}>按经验值降序</option><option value="cost_desc" ${paiXu === 'cost_desc' ? 'selected' : ''}>按费用降序</option></select>
            <button type="submit" class="btn-secondary">查询</button><button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="travel">重置</button>
          </form>
        </div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>目的地</th><th>状态</th><th>日期</th><th>费用</th><th>探索经验</th><th>操作</th></tr></thead><tbody>
          ${rows.length ? rows.map((r) => `<tr><td><div><b>${zhuanYi(r.muDiDi)}</b></div>${r.beiZhu ? `<div style="font-size:11px;color:var(--text-muted);">${zhuanYi(r.beiZhu)}</div>` : ''}</td><td><span class="ui-badge-pill">${r.zhuangTai === 'done' ? '已完成足迹' : '计划中旅程'}</span></td><td>${r.jiLuRiQi}</td><td>¥${Number(r.feiYong || 0).toFixed(1)}</td><td><b style="color:#34d399;">+${r.jingYanZhi} 经验</b></td><td><div class="row-actions"><button type="button" class="btn-mini an-niu-bian-ji-lv-you" data-id="${r.id}" data-dest="${zhuanYi(r.muDiDi)}" data-status="${r.zhuangTai}" data-date="${r.jiLuRiQi}" data-cost="${r.feiYong}" data-note="${zhuanYi(r.beiZhu)}">✏️ 修改</button><button type="button" class="btn-mini danger an-niu-shan-chu-ji-lu" data-mo-kuai="travel" data-id="${r.id}" data-biao-ti="${zhuanYi(r.muDiDi)}">🗑️ 删除</button></div></td></tr>`).join('') : '<tr><td colspan="6" class="empty-cell">暂无旅游足迹记录。</td></tr>'}
        </tbody></table></div>
        <div class="pagination-bar"><span>共 ${list.length} 条记录 · 第 ${yeShu} / ${zongYeShu} 页</span><div class="page-btns"><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="travel" data-ye-ma="${yeShu - 1}" ${yeShu <= 1 ? 'disabled' : ''}>上一页</button><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="travel" data-ye-ma="${yeShu + 1}" ${yeShu >= zongYeShu ? 'disabled' : ''}>下一页</button></div></div>
      </div>`;
  }

  function xuanRanShuiMian(canShu) {
    const uid = benDiShuJu.dangQianYongHuId;
    if (!uid) return xuanRanWeiDengLu('请先登录宿主账号以查看和管理你的睡眠记录与近 7 天趋势。');
    const quanBu = benDiShuJu.shuiMian.filter((x) => x.yongHuId === uid);
    const avg = quanBu.length ? (quanBu.reduce((a, b) => a + b.shuiMianXiaoShi, 0) / quanBu.length).toFixed(1) : '0.0';
    const zaoShui = quanBu.filter((x) => x.zaoShuiDaBiao).length;
    const zongJingYan = quanBu.reduce((a, b) => a + b.jingYanZhi, 0);
    const quShi = quanBu.slice().sort((a, b) => b.jiLuRiQi.localeCompare(a.jiLuRiQi)).slice(0, 7).reverse();

    const guanJianCi = (canShu.guanJianCi || '').trim(), shaiXuan = canShu.shaiXuan || 'all', paiXu = canShu.paiXu || 'date_desc', yeMa = Math.max(1, Number(canShu.yeMa) || 1);
    let list = quanBu.slice();
    if (shaiXuan !== 'all') list = list.filter((x) => x.zhiLiang === shaiXuan);
    if (guanJianCi) list = list.filter((x) => (x.beiZhu || '').includes(guanJianCi) || x.zhiLiang.includes(guanJianCi) || x.jiLuRiQi.includes(guanJianCi));
    list.sort((a, b) => paiXu === 'exp_desc' ? b.jingYanZhi - a.jingYanZhi : paiXu === 'hours_desc' ? b.shuiMianXiaoShi - a.shuiMianXiaoShi : b.jiLuRiQi.localeCompare(a.jiLuRiQi));
    const zongYeShu = Math.max(1, Math.ceil(list.length / MEI_YE_TIAO_SHU)), yeShu = Math.min(yeMa, zongYeShu);
    const rows = list.slice((yeShu - 1) * MEI_YE_TIAO_SHU, yeShu * MEI_YE_TIAO_SHU);

    return `
      <div class="stat-grid">
        <div class="stat-card accent-sleep"><div class="s-label">近期平均睡眠</div><div class="s-val">${avg} 小时</div><div class="s-hint">关联【睡神榜】</div></div>
        <div class="stat-card accent-sleep"><div class="s-label">早睡达标天数</div><div class="s-val">${zaoShui} 天</div><div class="s-hint">24:00 前入睡且 ≥ 7h</div></div>
        <div class="stat-card accent-sleep"><div class="s-label">累计精力经验</div><div class="s-val">${zongJingYan} 经验</div><div class="s-hint">规律好眠 +15~45 经验</div></div>
      </div>
      <div class="ui-section">
        <div class="ui-section-head"><h3>📈 近 7 次睡眠时长趋势图</h3><span class="ui-badge-pill">虚线为 7h 健康基准线</span></div>
        <div class="sleep-trend-skeleton">
          <div class="trend-goal-line"><span>7h</span></div>
          ${quShi.map((b) => {
            const h = Math.max(12, Math.min(82, Math.round((b.shuiMianXiaoShi / 10) * 76)));
            const bg = b.zaoShuiDaBiao ? 'linear-gradient(180deg,#a78bfa,#6366f1)' : 'linear-gradient(180deg,#94a3b8,#475569)';
            return `<div class="trend-col" title="${b.jiLuRiQi}：${b.shuiMianXiaoShi}小时（${b.zhiLiang}）"><span style="font-size:10px;color:#ddd6fe;font-weight:700;">${b.shuiMianXiaoShi}h</span><div class="trend-bar-empty" style="height:${h}px;border-style:solid;background:${bg};"></div><span class="trend-day">${b.jiLuRiQi.slice(5)}</span></div>`;
          }).join('')}
        </div>
      </div>
      <div class="ui-section" id="shuiMianBiaoDanQu">
        <div class="ui-section-head"><h3 id="shuiMianBiaoDanBiaoTi">➕ 新增睡眠记录</h3><span class="exp-preview-chip" id="shuiMianJingYanYuLan">预计时长：7.8 小时 · +45 经验</span></div>
        <form class="form-grid" id="shuiMianBiaoDan" novalidate>
          <input type="hidden" name="caoZuo" id="shuiMianCaoZuo" value="add" /><input type="hidden" name="id" id="shuiMianJiLuId" value="" />
          <div class="field"><label for="shuiMianRiQi">打卡日期 *</label><input id="shuiMianRiQi" name="sleepDate" type="date" value="${jinTianRiQi()}" required /></div>
          <div class="field"><label for="ruShuiShiJian">入睡时间 *</label><input id="ruShuiShiJian" name="bedTime" type="time" value="23:20" required /></div>
          <div class="field"><label for="qiChuangShiJian">起床时间 *</label><input id="qiChuangShiJian" name="wakeTime" type="time" value="07:10" required /><span class="field-error-msg" role="alert"></span></div>
          <div class="field"><label for="shuiMianZhiLiang">睡眠质量</label><select id="shuiMianZhiLiang" name="quality"><option value="深睡优质">深睡优质（+5 额外经验）</option><option value="良好安稳">良好安稳</option><option value="轻度浅眠">轻度浅眠</option><option value="熬夜疲惫">熬夜疲惫</option></select></div>
          <div class="field span-2"><label for="shuiMianBeiZhu">睡眠备注</label><input id="shuiMianBeiZhu" name="note" type="text" placeholder="例如：拉好深蓝床帘、睡前未刷手机" /></div>
          <div class="form-actions"><button type="submit" class="btn-primary" id="shuiMianTiJiaoAnNiu">提交睡眠记录</button><button type="button" class="btn-secondary hidden" id="shuiMianQuXiaoXiuGai">取消修改</button></div>
        </form>
      </div>
      <div class="ui-section">
        <div class="table-toolbar"><h3>📋 我的睡眠作息记录</h3>
          <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="sleep">
            <input type="text" class="search-input" name="guanJianCi" value="${zhuanYi(guanJianCi)}" placeholder="搜索日期或备注..." />
            <select class="toolbar-select" name="shaiXuan"><option value="all" ${shaiXuan === 'all' ? 'selected' : ''}>全部质量</option><option value="深睡优质" ${shaiXuan === '深睡优质' ? 'selected' : ''}>深睡优质</option><option value="良好安稳" ${shaiXuan === '良好安稳' ? 'selected' : ''}>良好安稳</option><option value="轻度浅眠" ${shaiXuan === '轻度浅眠' ? 'selected' : ''}>轻度浅眠</option><option value="熬夜疲惫" ${shaiXuan === '熬夜疲惫' ? 'selected' : ''}>熬夜疲惫</option></select>
            <select class="toolbar-select" name="paiXu"><option value="date_desc" ${paiXu === 'date_desc' ? 'selected' : ''}>按日期最新</option><option value="exp_desc" ${paiXu === 'exp_desc' ? 'selected' : ''}>按经验值降序</option><option value="hours_desc" ${paiXu === 'hours_desc' ? 'selected' : ''}>按时长降序</option></select>
            <button type="submit" class="btn-secondary">查询</button><button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="sleep">重置</button>
          </form>
        </div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>日期</th><th>入睡 ~ 起床</th><th>睡眠时长</th><th>质量评价</th><th>精力经验</th><th>操作</th></tr></thead><tbody>
          ${rows.length ? rows.map((r) => `<tr><td>${r.jiLuRiQi}</td><td>${r.ruShuiShiJian} ~ ${r.qiChuangShiJian}</td><td><b>${r.shuiMianXiaoShi} 小时</b></td><td><div>${zhuanYi(r.zhiLiang)} ${r.zaoShuiDaBiao ? '<span class="ui-badge-pill">早睡达标</span>' : ''}</div>${r.beiZhu ? `<div style="font-size:11px;color:var(--text-muted);">${zhuanYi(r.beiZhu)}</div>` : ''}</td><td><b style="color:#a78bfa;">+${r.jingYanZhi} 经验</b></td><td><div class="row-actions"><button type="button" class="btn-mini an-niu-bian-ji-shui-mian" data-id="${r.id}" data-date="${r.jiLuRiQi}" data-bed="${r.ruShuiShiJian}" data-wake="${r.qiChuangShiJian}" data-quality="${zhuanYi(r.zhiLiang)}" data-note="${zhuanYi(r.beiZhu)}">✏️ 修改</button><button type="button" class="btn-mini danger an-niu-shan-chu-ji-lu" data-mo-kuai="sleep" data-id="${r.id}" data-biao-ti="${r.jiLuRiQi} 睡眠记录">🗑️ 删除</button></div></td></tr>`).join('') : '<tr><td colspan="6" class="empty-cell">暂无睡眠记录。</td></tr>'}
        </tbody></table></div>
        <div class="pagination-bar"><span>共 ${list.length} 条记录 · 第 ${yeShu} / ${zongYeShu} 页</span><div class="page-btns"><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sleep" data-ye-ma="${yeShu - 1}" ${yeShu <= 1 ? 'disabled' : ''}>上一页</button><button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sleep" data-ye-ma="${yeShu + 1}" ${yeShu >= zongYeShu ? 'disabled' : ''}>下一页</button></div></div>
      </div>`;
  }

  function xuanRanGuiZe() {
    return `
      <div class="ui-notice"><span>🌍 <b>地球 Online · 宿主个人生活成长管理系统</b>：把真实宿舍映射为个人成长据点，每次学习、运动、旅行与规律睡眠都会沉淀为真实成长经验！</span></div>
      <div class="rules-grid">
        <div class="rule-card"><strong>💻 学习系统（电脑 → 学霸榜）</strong>每学习 2 分钟约获得 <b>+1 经验</b>（单次有效范围 5~600 分钟）。内置 25 分钟番茄专注计时器，结束后可一键回填时长。</div>
        <div class="rule-card"><strong>🏀 运动系统（篮球 → 自由神榜）</strong>每运动 1 分钟获得 <b>+1 经验</b>（单次有效范围 5~360 分钟），并自动按约 8.6 kcal/分钟估算热量消耗。</div>
        <div class="rule-card"><strong>🎒 旅游系统（书包 → 旅行家榜）</strong>支持「已完成足迹」与「计划中旅程」管理；每完成 1 次城市探索奖励 <b>+80 经验</b>。</div>
        <div class="rule-card"><strong>🛏️ 睡眠管理系统（上铺床 → 睡神榜）</strong>基础打卡 +15 经验；睡足 7~9h 额外 +15 经验（6h 以上 +8）；20:00~23:59 早睡额外 +10 经验；深睡优质 +5 经验（单日上限 +45 经验）。</div>
      </div>
      <div class="ui-section">
        <div class="ui-section-head"><h3>⬆️ 等级升级与称号阶梯（每 200 经验升 1 级）</h3><span class="ui-badge-pill">修改或删除记录时，总经验与等级实时重算</span></div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>等级</th><th>累计总经验门槛</th><th>宿主专属称号</th><th>说明</th></tr></thead><tbody>
          <tr><td>Lv. 1</td><td>0 ~ 199 经验</td><td>宿舍新手村</td><td>开启四大系统日常打卡</td></tr>
          <tr><td>Lv. 2</td><td>200 ~ 399 经验</td><td>晨曦探索者</td><td>参与五大排行榜角逐</td></tr>
          <tr><td>Lv. 3</td><td>400 ~ 599 经验</td><td>自律践行者</td><td>解锁进阶成长评价</td></tr>
          <tr><td>Lv. 4</td><td>600 ~ 799 经验</td><td>全能生活家</td><td>四维能力均衡评估</td></tr>
          <tr><td>Lv. 5+</td><td>800 经验及以上</td><td>地球漫游者 / 星辰领航员</td><td>冲击成长历史总榜前排</td></tr>
        </tbody></table></div>
      </div>`;
  }

  function xuanRanDengLu(canShu) {
    const tab = canShu.tab === 'register' ? 'register' : 'login';
    return `
      <div class="auth-tabs">
        <button type="button" class="auth-tab ${tab === 'login' ? 'active' : ''}" data-qie-ren-zheng="login">账号登录</button>
        <button type="button" class="auth-tab ${tab === 'register' ? 'active' : ''}" data-qie-ren-zheng="register">新宿主注册</button>
      </div>
      <form class="form-grid" id="renZhengBiaoDan" data-tab="${tab}" style="grid-template-columns:1fr;" novalidate>
        <div class="field"><label for="renZhengYongHuMing">宿主用户名 *</label><input id="renZhengYongHuMing" name="username" type="text" placeholder="请输入用户名（例如：奥特曼）" value="${tab === 'login' ? '奥特曼' : ''}" required /><span class="field-error-msg" role="alert"></span></div>
        ${tab === 'register' ? '<div class="field"><label for="renZhengNiCheng">宿主昵称</label><input id="renZhengNiCheng" name="nickname" type="text" placeholder="选填，默认与用户名一致" /></div>' : ''}
        <div class="field"><label for="renZhengMiMa">密码 *</label><input id="renZhengMiMa" name="password" type="password" placeholder="至少 6 位密码" required /><span class="field-error-msg" role="alert"></span></div>
        ${tab === 'register' ? '<div class="field"><label for="renZhengQueRenMiMa">确认密码 *</label><input id="renZhengQueRenMiMa" name="confirmPassword" type="password" placeholder="再次输入密码" required /><span class="field-error-msg" role="alert"></span></div>' : ''}
        <div class="form-actions"><button type="submit" class="btn-primary" style="width:100%;">${tab === 'login' ? '立即登录' : '注册并进入'}</button></div>
      </form>`;
  }

  // ================= 弹窗调度与事件绑定 =================
  function daKaiDanChuang(moKuaiJian, eWaiCanShu = {}) {
    const xinXi = MO_KUAI_XIN_XI[moKuaiJian];
    if (!xinXi) return;
    if (danChuangZheZhao.classList.contains('hidden')) shangCiJiaoDianYuanSu = document.activeElement;
    tingZhiFanQieZhong();
    if (moKuaiJian === 'rank' && eWaiCanShu.bangDan) dangQianBangDan = eWaiCanShu.bangDan;

    document.getElementById('danChuangTuBiao').textContent = xinXi.tuBiao;
    document.getElementById('danChuangBiaoTi').textContent = xinXi.biaoTi;
    document.getElementById('danChuangFuBiaoTi').textContent = xinXi.fuBiaoTi;
    danChuangKaPian.classList.toggle('compact', moKuaiJian === 'auth');
    danChuangKaPian.classList.toggle('wide-album', moKuaiJian === 'honors');

    document.querySelectorAll('.sticky-note[data-module], .host-profile-main[data-module]').forEach((a) => a.classList.toggle('active', a.dataset.module === moKuaiJian));

    const xuanRanQi = { profile: xuanRanDangAn, rank: xuanRanPaiHang, honors: xuanRanRongYu, study: xuanRanXueXi, sport: xuanRanYunDong, travel: xuanRanLvYou, sleep: xuanRanShuiMian, rules: xuanRanGuiZe, auth: xuanRanDengLu };
    danChuangNeiRong.innerHTML = xuanRanQi[moKuaiJian](eWaiCanShu);
    danChuangZheZhao.classList.remove('hidden');
    danChuangZheZhao.setAttribute('aria-hidden', 'false');
    bangDingShiTuShiJian(moKuaiJian);
    document.getElementById('anNiuGuanBiDanChuang').focus();
  }

  function guanBiDanChuang() {
    if (danChuangZheZhao.classList.contains('hidden')) return;
    tingZhiFanQieZhong();
    danChuangZheZhao.classList.add('hidden');
    danChuangZheZhao.setAttribute('aria-hidden', 'true');
    document.querySelectorAll('.sticky-note[data-module], .host-profile-main[data-module]').forEach((a) => a.classList.remove('active'));
    if (shangCiJiaoDianYuanSu && shangCiJiaoDianYuanSu.focus) shangCiJiaoDianYuanSu.focus();
  }

  function bangDingShiTuShiJian(moKuai) {
    danChuangNeiRong.querySelectorAll('[data-tiao-zhuan]').forEach((b) => b.addEventListener('click', () => daKaiDanChuang(b.dataset.tiaoZhuan)));
    danChuangNeiRong.querySelectorAll('[data-qie-bang]').forEach((t) => t.addEventListener('click', () => {
      dangQianBangDan = t.dataset.qieBang;
      const s = danChuangNeiRong.querySelector('.cha-xun-biao-dan input[name="guanJianCi"]');
      const p = danChuangNeiRong.querySelector('.cha-xun-biao-dan select[name="paiXu"]');
      daKaiDanChuang('rank', { bangDan: dangQianBangDan, guanJianCi: s ? s.value.trim() : '', paiXu: p ? p.value : 'exp_desc' });
    }));
    danChuangNeiRong.querySelectorAll('[data-qie-ren-zheng]').forEach((t) => t.addEventListener('click', () => daKaiDanChuang('auth', { tab: t.dataset.qieRenZheng })));
    danChuangNeiRong.querySelectorAll('.cha-xun-biao-dan').forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(f);
      const p = { guanJianCi: (fd.get('guanJianCi') || '').toString().trim(), shaiXuan: (fd.get('shaiXuan') || 'all').toString(), paiXu: (fd.get('paiXu') || 'date_desc').toString(), yeMa: 1 };
      if (f.dataset.bangDan) p.bangDan = f.dataset.bangDan;
      daKaiDanChuang(f.dataset.moKuai, p);
    }));
    danChuangNeiRong.querySelectorAll('.an-niu-chong-zhi').forEach((b) => b.addEventListener('click', () => daKaiDanChuang(b.dataset.moKuai, b.dataset.bangDan ? { bangDan: b.dataset.bangDan } : {})));
    danChuangNeiRong.querySelectorAll('.fen-ye-an-niu').forEach((b) => b.addEventListener('click', () => {
      if (b.disabled) return;
      const f = danChuangNeiRong.querySelector('.cha-xun-biao-dan');
      const fd = f ? new FormData(f) : new FormData();
      daKaiDanChuang(b.dataset.moKuai, { guanJianCi: (fd.get('guanJianCi') || '').toString().trim(), shaiXuan: (fd.get('shaiXuan') || 'all').toString(), paiXu: (fd.get('paiXu') || 'date_desc').toString(), yeMa: Number(b.dataset.yeMa) || 1 });
    }));

    // 删除记录二次确认
    danChuangNeiRong.querySelectorAll('.an-niu-shan-chu-ji-lu').forEach((b) => b.addEventListener('click', () => {
      const mk = b.dataset.moKuai, id = Number(b.dataset.id), bt = b.dataset.biaoTi || '该条记录';
      daKaiQueRenKuang({
        biaoTi: '🗑️ 确认删除这条记录？',
        shuoMing: `确定要删除「${bt}」吗？删除后将实时重算你的经验值、等级与排行榜排名。`,
        queDingWenZi: '确认删除',
        queDingHuiDiao: () => {
          const map = { study: 'xueXi', sport: 'yunDong', travel: 'lvYou', sleep: 'shuiMian', honors: 'rongYu' };
          const key = map[mk];
          if (key) {
            benDiShuJu[key] = benDiShuJu[key].filter((x) => !(x.id === id && x.yongHuId === benDiShuJu.dangQianYongHuId));
            baoCunShuJu();
            xianShiTiShi('记录已删除', 'success');
            shuaXinShouYeGaiKuang();
            daKaiDanChuang(mk);
          }
        }
      });
    }));

    // 登录 / 注册
    const rzForm = document.getElementById('renZhengBiaoDan');
    if (rzForm) {
      rzForm.addEventListener('submit', (e) => {
        e.preventDefault();
        qingChuBiaoDanCuoWu(rzForm);
        const tab = rzForm.dataset.tab;
        const uEl = document.getElementById('renZhengYongHuMing'), pEl = document.getElementById('renZhengMiMa'), cEl = document.getElementById('renZhengQueRenMiMa');
        const uname = uEl.value.trim(), pwd = pEl.value;
        if (uname.length < 2) { sheZhiZiDuanCuoWu(uEl, '请输入至少 2 位用户名'); return; }
        if (pwd.length < 6) { sheZhiZiDuanCuoWu(pEl, '密码长度至少 6 位'); return; }
        if (tab === 'register') {
          if (pwd !== cEl.value) { sheZhiZiDuanCuoWu(cEl, '两次输入的密码不一致'); return; }
          if (benDiShuJu.yongHu.some((x) => x.yongHuMing === uname)) { sheZhiZiDuanCuoWu(uEl, '该用户名已存在'); return; }
          const nid = ++benDiShuJu.xiaYiId;
          const nc = (document.getElementById('renZhengNiCheng').value || '').trim() || uname;
          benDiShuJu.yongHu.push({ id: nid, yongHuMing: uname, miMa: pwd, niCheng: nc, suSheHao: '新宿舍', muBiaoBang: '冲刺成长历史总榜', xuanYan: '开启地球 Online 成长之旅！' });
          benDiShuJu.dangQianYongHuId = nid;
          baoCunShuJu();
          xianShiTiShi(`注册成功，欢迎加入地球 Online，${nc}！`, 'success');
        } else {
          const found = benDiShuJu.yongHu.find((x) => x.yongHuMing === uname && x.miMa === pwd);
          if (!found) { sheZhiZiDuanCuoWu(pEl, '用户名或密码错误（默认密码 123456）'); return xianShiTiShi('用户名或密码错误', 'error'); }
          benDiShuJu.dangQianYongHuId = found.id;
          baoCunShuJu();
          xianShiTiShi(`欢迎回到地球 Online，${found.niCheng}！`, 'success');
        }
        shuaXinShouYeGaiKuang();
        daKaiDanChuang('profile');
      });
    }

    // 档案编辑
    const daForm = document.getElementById('dangAnBiaoDan');
    if (daForm) {
      daForm.addEventListener('submit', (e) => {
        e.preventDefault();
        qingChuBiaoDanCuoWu(daForm);
        const ncEl = document.getElementById('dangAnNiCheng'), nc = ncEl.value.trim();
        if (nc.length < 2 || nc.length > 20) { sheZhiZiDuanCuoWu(ncEl, '宿主昵称长度需在 2 ~ 20 个字符之间'); return; }
        const u = benDiShuJu.yongHu.find((x) => x.id === benDiShuJu.dangQianYongHuId);
        if (u) {
          u.niCheng = nc;
          u.suSheHao = document.getElementById('dangAnSuShe').value.trim() || '01号床位';
          u.muBiaoBang = document.getElementById('dangAnMuBiao').value;
          u.xuanYan = document.getElementById('dangAnXuanYan').value.trim();
          baoCunShuJu();
          xianShiTiShi('个人档案已保存更新！', 'success');
          shuaXinShouYeGaiKuang();
          daKaiDanChuang('profile');
        }
      });
    }

    if (moKuai === 'honors') bangDingRongYuXiangCe();
    if (moKuai === 'study') bangDingXueXi();
    if (moKuai === 'sport') bangDingYunDong();
    if (moKuai === 'travel') bangDingLvYou();
    if (moKuai === 'sleep') bangDingShuiMian();
  }

  function bangDingRongYuXiangCe() {
    danChuangNeiRong.querySelectorAll('[data-rong-yu-ji-bie]').forEach((t) => t.addEventListener('click', () => {
      const s = danChuangNeiRong.querySelector('.cha-xun-biao-dan input[name="guanJianCi"]');
      const p = danChuangNeiRong.querySelector('.cha-xun-biao-dan select[name="paiXu"]');
      daKaiDanChuang('honors', { shaiXuan: t.dataset.rongYuJiBie, guanJianCi: s ? s.value.trim() : '', paiXu: p ? p.value : 'date_desc' });
    }));
    const cards = Array.from(danChuangNeiRong.querySelectorAll('.honor-card'));
    xiangCeShuJu = cards.map((k) => ({ mingCheng: k.dataset.mingCheng, jiBie: k.dataset.jiBie, riQi: k.dataset.riQi, danWei: k.dataset.danWei, shuoMing: k.dataset.shuoMing, tuPian: k.dataset.tuPian }));
    cards.forEach((k, i) => {
      const open = () => daKaiRongYuDengXiang(i);
      k.querySelector('.honor-photo-btn')?.addEventListener('click', open);
      k.querySelector('.honor-open-lightbox-btn')?.addEventListener('click', open);
    });

    const box = document.getElementById('rongYuXinZengQu'), form = document.getElementById('rongYuBiaoDan'), qx = document.getElementById('rongYuQuXiaoXiuGai');
    const qieHuan = (shiXiuGai, d) => {
      box.classList.remove('hidden');
      box.classList.toggle('edit-mode', shiXiuGai);
      document.getElementById('rongYuBiaoDanBiaoTi').textContent = shiXiuGai ? '✏️ 修改荣誉名称与证书信息' : '➕ 收入一张新奖状 / 荣誉证书';
      document.getElementById('rongYuCaoZuo').value = shiXiuGai ? 'update' : 'add';
      document.getElementById('rongYuTiJiaoAnNiu').textContent = shiXiuGai ? '保存修改' : '保存到荣誉墙';
      qx.classList.toggle('hidden', !shiXiuGai);
      if (shiXiuGai && d) {
        document.getElementById('rongYuJiLuId').value = d.id;
        document.getElementById('rongYuMingCheng').value = d.mingCheng || '';
        document.getElementById('rongYuJiBie').value = d.jiBie || '校级';
        document.getElementById('rongYuRiQi').value = d.riQi || jinTianRiQi();
        document.getElementById('rongYuDanWei').value = d.danWei || '';
        document.getElementById('rongYuShuoMing').value = d.shuoMing || '';
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else { form.reset(); document.getElementById('rongYuJiLuId').value = ''; }
      document.getElementById('rongYuMingCheng').focus();
    };
    document.getElementById('anNiuZhanKaiXinZengRongYu')?.addEventListener('click', () => {
      if (!box.classList.contains('hidden') && document.getElementById('rongYuCaoZuo').value !== 'update') box.classList.add('hidden');
      else qieHuan(false);
    });
    document.getElementById('anNiuShouQiXinZengRongYu')?.addEventListener('click', () => box.classList.add('hidden'));
    qx?.addEventListener('click', () => { qieHuan(false); box.classList.add('hidden'); });
    danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-rong-yu').forEach((b) => b.addEventListener('click', () => qieHuan(true, b.dataset)));
    form?.addEventListener('submit', (e) => {
      e.preventDefault(); qingChuBiaoDanCuoWu(form);
      const mcEl = document.getElementById('rongYuMingCheng'), mc = mcEl.value.trim();
      if (!mc) { sheZhiZiDuanCuoWu(mcEl, '请填写奖项或荣誉证书名称'); return; }
      const caoZuo = document.getElementById('rongYuCaoZuo').value;
      const jb = document.getElementById('rongYuJiBie').value, rq = document.getElementById('rongYuRiQi').value || jinTianRiQi();
      const dw = document.getElementById('rongYuDanWei').value.trim(), sm = document.getElementById('rongYuShuoMing').value.trim();
      if (caoZuo === 'update') {
        const id = Number(document.getElementById('rongYuJiLuId').value);
        const item = benDiShuJu.rongYu.find((x) => x.id === id && x.yongHuId === benDiShuJu.dangQianYongHuId);
        if (item) { item.mingCheng = mc; item.jiBie = jb; item.huoJiangRiQi = rq; item.faZhengDanWei = dw; item.shuoMing = sm; }
        xianShiTiShi('荣誉证书信息已修改保存！', 'success');
      } else {
        benDiShuJu.rongYu.unshift({ id: ++benDiShuJu.xiaYiId, yongHuId: benDiShuJu.dangQianYongHuId, mingCheng: mc, jiBie: jb, huoJiangRiQi: rq, faZhengDanWei: dw, tuPianLuJing: '', shuoMing: sm });
        xianShiTiShi('新荣誉已收入奖状相册！', 'success');
      }
      baoCunShuJu();
      daKaiDanChuang('honors');
    });
  }

  function bangDingXueXi() {
    const form = document.getElementById('xueXiBiaoDan'), scEl = document.getElementById('xueXiShiChang'), ylEl = document.getElementById('xueXiJingYanYuLan');
    const gengXin = () => { const v = Number(scEl.value); ylEl.textContent = v >= 5 ? `预计获得：+${Math.round(Math.min(v, 600) * 0.5)} 经验` : '需 ≥ 5 分钟'; };
    scEl?.addEventListener('input', gengXin);
    const qie = (edit, d) => {
      document.getElementById('xueXiBiaoDanQu').classList.toggle('edit-mode', edit);
      document.getElementById('xueXiBiaoDanBiaoTi').textContent = edit ? '✏️ 修改学习记录' : '➕ 新增学习记录';
      document.getElementById('xueXiCaoZuo').value = edit ? 'update' : 'add';
      document.getElementById('xueXiTiJiaoAnNiu').textContent = edit ? '保存修改' : '提交学习记录';
      document.getElementById('xueXiQuXiaoXiuGai').classList.toggle('hidden', !edit);
      if (edit && d) {
        document.getElementById('xueXiJiLuId').value = d.id; document.getElementById('xueXiNeiRong').value = d.title;
        document.getElementById('xueXiFenLei').value = d.category; scEl.value = d.duration;
        document.getElementById('xueXiRiQi').value = d.date; document.getElementById('xueXiBeiZhu').value = d.note || '';
      } else { form.reset(); document.getElementById('xueXiJiLuId').value = ''; }
      gengXin();
    };
    danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-xue-xi').forEach((b) => b.addEventListener('click', () => qie(true, b.dataset)));
    document.getElementById('xueXiQuXiaoXiuGai')?.addEventListener('click', () => qie(false));
    form?.addEventListener('submit', (e) => {
      e.preventDefault(); qingChuBiaoDanCuoWu(form);
      const tEl = document.getElementById('xueXiNeiRong'), fen = Number(scEl.value);
      if (!tEl.value.trim()) { sheZhiZiDuanCuoWu(tEl, '请填写学习内容'); return; }
      if (!Number.isFinite(fen) || fen < 5 || fen > 600) { sheZhiZiDuanCuoWu(scEl, '学习时长需在 5 ~ 600 分钟之间'); return; }
      const obj = { keChengMing: tEl.value.trim(), fenLei: document.getElementById('xueXiFenLei').value, shiChang: fen, jingYanZhi: Math.round(fen * 0.5), jiLuRiQi: document.getElementById('xueXiRiQi').value || jinTianRiQi(), beiZhu: document.getElementById('xueXiBeiZhu').value.trim() };
      if (document.getElementById('xueXiCaoZuo').value === 'update') {
        const it = benDiShuJu.xueXi.find((x) => x.id === Number(document.getElementById('xueXiJiLuId').value));
        if (it) Object.assign(it, obj);
        xianShiTiShi(`学习记录修改成功（+${obj.jingYanZhi} 经验）`, 'success');
      } else {
        benDiShuJu.xueXi.unshift({ id: ++benDiShuJu.xiaYiId, yongHuId: benDiShuJu.dangQianYongHuId, ...obj });
        xianShiTiShi(`学习打卡成功，获得 +${obj.jingYanZhi} 学识经验！`, 'success');
      }
      baoCunShuJu(); shuaXinShouYeGaiKuang(); daKaiDanChuang('study');
    });
    // 番茄钟
    const xianShi = document.getElementById('fanQieShiJianXianShi'), bq = document.getElementById('fanQieZhuangTaiBiaoQian');
    fanQieShengYuMiao = 25 * 60;
    const shua = () => { xianShi.textContent = `${String(Math.floor(fanQieShengYuMiao / 60)).padStart(2, '0')}:${String(fanQieShengYuMiao % 60).padStart(2, '0')}`; };
    document.getElementById('anNiuKaiShiFanQie')?.addEventListener('click', () => {
      if (fanQieDingShiQi) return;
      bq.textContent = '专注中'; bq.classList.add('running');
      fanQieDingShiQi = setInterval(() => {
        if (fanQieShengYuMiao <= 0) { tingZhiFanQieZhong(); bq.textContent = '已完成'; bq.classList.remove('running'); scEl.value = 25; gengXin(); xianShiTiShi('🍅 25 分钟番茄专注完成！', 'success'); return; }
        fanQieShengYuMiao -= 1; shua();
      }, 1000);
    });
    document.getElementById('anNiuZanTingFanQie')?.addEventListener('click', () => { tingZhiFanQieZhong(); bq.textContent = '已暂停'; bq.classList.remove('running'); });
    document.getElementById('anNiuTianRuShiChang')?.addEventListener('click', () => { const m = Math.max(5, Math.round((25 * 60 - fanQieShengYuMiao) / 60) || 25); scEl.value = m; gengXin(); xianShiTiShi(`已填入 ${m} 分钟`, 'success'); });
    document.getElementById('anNiuChongZhiFanQie')?.addEventListener('click', () => { tingZhiFanQieZhong(); fanQieShengYuMiao = 25 * 60; shua(); bq.textContent = '待开始'; bq.classList.remove('running'); });
  }

  function bangDingYunDong() {
    const form = document.getElementById('yunDongBiaoDan'), scEl = document.getElementById('yunDongShiChang'), ylEl = document.getElementById('yunDongJingYanYuLan');
    const gengXin = () => { const v = Number(scEl.value); ylEl.textContent = v >= 5 ? `预计获得：+${Math.min(v, 360)} 经验 · 约 ${Math.round(Math.min(v, 360) * 8.6)} kcal` : '需 ≥ 5 分钟'; };
    scEl?.addEventListener('input', gengXin);
    const qie = (edit, d) => {
      document.getElementById('yunDongBiaoDanQu').classList.toggle('edit-mode', edit);
      document.getElementById('yunDongBiaoDanBiaoTi').textContent = edit ? '✏️ 修改运动记录' : '➕ 新增运动记录';
      document.getElementById('yunDongCaoZuo').value = edit ? 'update' : 'add';
      document.getElementById('yunDongTiJiaoAnNiu').textContent = edit ? '保存修改' : '提交运动记录';
      document.getElementById('yunDongQuXiaoXiuGai').classList.toggle('hidden', !edit);
      if (edit && d) {
        document.getElementById('yunDongJiLuId').value = d.id; document.getElementById('yunDongXiangMu').value = d.type;
        scEl.value = d.duration; document.getElementById('yunDongRiQi').value = d.date; document.getElementById('yunDongBeiZhu').value = d.note || '';
      } else { form.reset(); document.getElementById('yunDongJiLuId').value = ''; }
      gengXin();
    };
    danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-yun-dong').forEach((b) => b.addEventListener('click', () => qie(true, b.dataset)));
    document.getElementById('yunDongQuXiaoXiuGai')?.addEventListener('click', () => qie(false));
    form?.addEventListener('submit', (e) => {
      e.preventDefault(); qingChuBiaoDanCuoWu(form);
      const fen = Number(scEl.value);
      if (!Number.isFinite(fen) || fen < 5 || fen > 360) { sheZhiZiDuanCuoWu(scEl, '运动时长需在 5 ~ 360 分钟之间'); return; }
      const obj = { xiangMu: document.getElementById('yunDongXiangMu').value, shiChang: fen, reLiang: Math.round(fen * 8.6), jingYanZhi: fen, jiLuRiQi: document.getElementById('yunDongRiQi').value || jinTianRiQi(), beiZhu: document.getElementById('yunDongBeiZhu').value.trim() };
      if (document.getElementById('yunDongCaoZuo').value === 'update') {
        const it = benDiShuJu.yunDong.find((x) => x.id === Number(document.getElementById('yunDongJiLuId').value));
        if (it) Object.assign(it, obj);
        xianShiTiShi(`运动记录修改成功（+${obj.jingYanZhi} 经验）`, 'success');
      } else {
        benDiShuJu.yunDong.unshift({ id: ++benDiShuJu.xiaYiId, yongHuId: benDiShuJu.dangQianYongHuId, ...obj });
        xianShiTiShi(`运动打卡成功，获得 +${obj.jingYanZhi} 体能经验！`, 'success');
      }
      baoCunShuJu(); shuaXinShouYeGaiKuang(); daKaiDanChuang('sport');
    });
  }

  function bangDingLvYou() {
    const form = document.getElementById('lvYouBiaoDan'), ztEl = document.getElementById('lvYouZhuangTai'), ylEl = document.getElementById('lvYouJingYanYuLan');
    const gengXin = () => { ylEl.textContent = ztEl.value === 'done' ? '完成后立即奖励：+80 经验' : '计划中（标记完成后发放 +80 经验）'; };
    ztEl?.addEventListener('change', gengXin);
    const qie = (edit, d) => {
      document.getElementById('lvYouBiaoDanQu').classList.toggle('edit-mode', edit);
      document.getElementById('lvYouBiaoDanBiaoTi').textContent = edit ? '✏️ 修改旅游记录' : '➕ 新增旅游足迹 / 计划';
      document.getElementById('lvYouCaoZuo').value = edit ? 'update' : 'add';
      document.getElementById('lvYouTiJiaoAnNiu').textContent = edit ? '保存修改' : '保存旅游记录';
      document.getElementById('lvYouQuXiaoXiuGai').classList.toggle('hidden', !edit);
      if (edit && d) {
        document.getElementById('lvYouJiLuId').value = d.id; document.getElementById('lvYouMuDiDi').value = d.dest;
        ztEl.value = d.status; document.getElementById('lvYouRiQi').value = d.date;
        document.getElementById('lvYouFeiYong').value = d.cost; document.getElementById('lvYouBeiZhu').value = d.note || '';
      } else { form.reset(); document.getElementById('lvYouJiLuId').value = ''; }
      gengXin();
    };
    danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-lv-you').forEach((b) => b.addEventListener('click', () => qie(true, b.dataset)));
    document.getElementById('lvYouQuXiaoXiuGai')?.addEventListener('click', () => qie(false));
    form?.addEventListener('submit', (e) => {
      e.preventDefault(); qingChuBiaoDanCuoWu(form);
      const mdEl = document.getElementById('lvYouMuDiDi'), fyEl = document.getElementById('lvYouFeiYong');
      if (!mdEl.value.trim()) { sheZhiZiDuanCuoWu(mdEl, '请填写探索目的地名称'); return; }
      const fy = fyEl.value === '' ? 0 : Number(fyEl.value);
      if (fy < 0) { sheZhiZiDuanCuoWu(fyEl, '费用不能为负数'); return; }
      const zt = ztEl.value;
      const obj = { muDiDi: mdEl.value.trim(), zhuangTai: zt, jiLuRiQi: document.getElementById('lvYouRiQi').value || jinTianRiQi(), feiYong: fy, jingYanZhi: zt === 'done' ? 80 : 0, beiZhu: document.getElementById('lvYouBeiZhu').value.trim() };
      if (document.getElementById('lvYouCaoZuo').value === 'update') {
        const it = benDiShuJu.lvYou.find((x) => x.id === Number(document.getElementById('lvYouJiLuId').value));
        if (it) Object.assign(it, obj);
        xianShiTiShi('旅游记录修改成功！', 'success');
      } else {
        benDiShuJu.lvYou.unshift({ id: ++benDiShuJu.xiaYiId, yongHuId: benDiShuJu.dangQianYongHuId, ...obj });
        xianShiTiShi(`旅游足迹保存成功（+${obj.jingYanZhi} 经验）！`, 'success');
      }
      baoCunShuJu(); shuaXinShouYeGaiKuang(); daKaiDanChuang('travel');
    });
  }

  function bangDingShuiMian() {
    const form = document.getElementById('shuiMianBiaoDan'), ru = document.getElementById('ruShuiShiJian'), qi = document.getElementById('qiChuangShiJian'), zl = document.getElementById('shuiMianZhiLiang'), yl = document.getElementById('shuiMianJingYanYuLan');
    const gengXin = () => { const r = jiSuanShuiMian(ru.value, qi.value, zl.value); yl.textContent = r.heFa ? `预计时长：${r.xiaoShi} 小时 · +${r.jingYan} 经验` : r.tiShi; };
    [ru, qi, zl].forEach((e) => e?.addEventListener('change', gengXin));
    const qie = (edit, d) => {
      document.getElementById('shuiMianBiaoDanQu').classList.toggle('edit-mode', edit);
      document.getElementById('shuiMianBiaoDanBiaoTi').textContent = edit ? '✏️ 修改睡眠记录' : '➕ 新增睡眠记录';
      document.getElementById('shuiMianCaoZuo').value = edit ? 'update' : 'add';
      document.getElementById('shuiMianTiJiaoAnNiu').textContent = edit ? '保存修改' : '提交睡眠记录';
      document.getElementById('shuiMianQuXiaoXiuGai').classList.toggle('hidden', !edit);
      if (edit && d) {
        document.getElementById('shuiMianJiLuId').value = d.id; document.getElementById('shuiMianRiQi').value = d.date;
        ru.value = d.bed; qi.value = d.wake; zl.value = d.quality; document.getElementById('shuiMianBeiZhu').value = d.note || '';
      } else { form.reset(); document.getElementById('shuiMianJiLuId').value = ''; }
      gengXin();
    };
    danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-shui-mian').forEach((b) => b.addEventListener('click', () => qie(true, b.dataset)));
    document.getElementById('shuiMianQuXiaoXiuGai')?.addEventListener('click', () => qie(false));
    form?.addEventListener('submit', (e) => {
      e.preventDefault(); qingChuBiaoDanCuoWu(form);
      const r = jiSuanShuiMian(ru.value, qi.value, zl.value);
      if (!r.heFa) { sheZhiZiDuanCuoWu(qi, r.tiShi); return; }
      const obj = { jiLuRiQi: document.getElementById('shuiMianRiQi').value || jinTianRiQi(), ruShuiShiJian: ru.value, qiChuangShiJian: qi.value, shuiMianXiaoShi: r.xiaoShi, zhiLiang: zl.value, zaoShuiDaBiao: r.zaoShuiDaBiao, jingYanZhi: r.jingYan, beiZhu: document.getElementById('shuiMianBeiZhu').value.trim() };
      if (document.getElementById('shuiMianCaoZuo').value === 'update') {
        const it = benDiShuJu.shuiMian.find((x) => x.id === Number(document.getElementById('shuiMianJiLuId').value));
        if (it) Object.assign(it, obj);
        xianShiTiShi(`睡眠记录修改成功（${obj.shuiMianXiaoShi}h · +${obj.jingYanZhi} 经验）`, 'success');
      } else {
        benDiShuJu.shuiMian.unshift({ id: ++benDiShuJu.xiaYiId, yongHuId: benDiShuJu.dangQianYongHuId, ...obj });
        xianShiTiShi(`睡眠打卡成功，获得 +${obj.jingYanZhi} 精力经验！`, 'success');
      }
      baoCunShuJu(); shuaXinShouYeGaiKuang(); daKaiDanChuang('sleep');
    });
  }

  // ================= 荣誉墙全屏相册灯箱 =================
  function daKaiRongYuDengXiang(suoYin) {
    if (!xiangCeShuJu.length) return;
    dangQianDengXiangSuoYin = ((suoYin % xiangCeShuJu.length) + xiangCeShuJu.length) % xiangCeShuJu.length;
    const x = xiangCeShuJu[dangQianDengXiangSuoYin];
    if (x.tuPian) {
      dengXiangDaTu.src = x.tuPian; dengXiangDaTu.alt = x.mingCheng; dengXiangDaTu.style.display = 'block'; dengXiangWuTu.classList.add('hidden');
    } else {
      dengXiangDaTu.src = ''; dengXiangDaTu.style.display = 'none'; dengXiangWuTu.classList.remove('hidden');
    }
    dengXiangJiBie.className = `honor-lvl-badge ${jiBieYangShi(x.jiBie)}`;
    dengXiangJiBie.textContent = x.jiBie;
    dengXiangBiaoTi.textContent = x.mingCheng;
    dengXiangYeMa.textContent = `${dangQianDengXiangSuoYin + 1} / ${xiangCeShuJu.length}`;
    dengXiangDanWeiRiQi.textContent = `🏛️ ${x.danWei || '官方颁发'}   ·   📅 ${x.riQi}`;
    dengXiangShuoMing.textContent = x.shuoMing || '荣誉墙珍藏证书';
    rongYuDengXiang.classList.remove('hidden');
    rongYuDengXiang.setAttribute('aria-hidden', 'false');
    anNiuGuanBiDengXiang.focus();
  }
  function guanBiRongYuDengXiang() {
    rongYuDengXiang.classList.add('hidden');
    rongYuDengXiang.setAttribute('aria-hidden', 'true');
  }

  // ================= 全局事件绑定与初始化 =================
  document.querySelectorAll('[data-module]').forEach((el) => el.addEventListener('click', () => daKaiDanChuang(el.dataset.module)));
  document.querySelectorAll('.hotspot[data-system]').forEach((el) => el.addEventListener('click', () => daKaiDanChuang(el.dataset.system)));
  document.querySelectorAll('.sticky-note[data-module], .host-profile-main[data-module]').forEach((el) => {
    const rq = document.querySelector(`.hotspot[data-system="${el.dataset.module}"]`);
    if (rq) { el.addEventListener('mouseenter', () => rq.classList.add('highlight')); el.addEventListener('mouseleave', () => rq.classList.remove('highlight')); }
  });
  anNiuQieHuanReQu?.addEventListener('click', () => {
    const on = suSheWuTai.classList.toggle('show-hints');
    anNiuQieHuanReQu.classList.toggle('on', on);
    anNiuQieHuanReQu.setAttribute('aria-pressed', String(on));
    anNiuQieHuanReQu.textContent = on ? '🙈 隐热区' : '👁️ 热区';
  });
  anNiuQieHuanZhuTi?.addEventListener('click', () => {
    const night = !document.body.classList.contains('theme-night');
    yingYongZhuTi(night);
    try { localStorage.setItem(ZHU_TI_JIAN, night ? 'night' : 'day'); } catch (_) {}
    xianShiTiShi(night ? '已切换至宿舍夜灯模式' : '已切换回白天模式', 'info');
  });
  document.getElementById('anNiuHuiShouYe')?.addEventListener('click', guanBiDanChuang);
  document.getElementById('anNiuDaKaiDengLu')?.addEventListener('click', () => daKaiDanChuang('auth', { tab: 'login' }));
  document.getElementById('anNiuTuiChuDengLu')?.addEventListener('click', () => {
    daKaiQueRenKuang({
      biaoTi: '🚪 确认退出登录？', shuoMing: '退出后可切换其他宿舍账号或重新登录，是否继续？', queDingWenZi: '确认退出',
      queDingHuiDiao: () => { benDiShuJu.dangQianYongHuId = null; baoCunShuJu(); shuaXinShouYeGaiKuang(); guanBiDanChuang(); xianShiTiShi('已退出登录', 'success'); }
    });
  });
  document.getElementById('anNiuGuanBiDanChuang')?.addEventListener('click', guanBiDanChuang);
  danChuangZheZhao?.addEventListener('click', (e) => { if (e.target === danChuangZheZhao) guanBiDanChuang(); });
  anNiuQuXiaoQueRen?.addEventListener('click', guanBiQueRenKuang);
  queRenZheZhao?.addEventListener('click', (e) => { if (e.target === queRenZheZhao) guanBiQueRenKuang(); });
  anNiuQueDingZhiXing?.addEventListener('click', () => { const cb = queRenHuiDiao; guanBiQueRenKuang(); if (cb) cb(); });
  anNiuGuanBiDengXiang?.addEventListener('click', guanBiRongYuDengXiang);
  anNiuShangYiZhang?.addEventListener('click', () => daKaiRongYuDengXiang(dangQianDengXiangSuoYin - 1));
  anNiuXiaYiZhang?.addEventListener('click', () => daKaiRongYuDengXiang(dangQianDengXiangSuoYin + 1));
  rongYuDengXiang?.addEventListener('click', (e) => { if (e.target === rongYuDengXiang) guanBiRongYuDengXiang(); });

  document.addEventListener('keydown', (e) => {
    if (!rongYuDengXiang.classList.contains('hidden')) {
      if (e.key === 'Escape') guanBiRongYuDengXiang();
      else if (e.key === 'ArrowLeft') daKaiRongYuDengXiang(dangQianDengXiangSuoYin - 1);
      else if (e.key === 'ArrowRight') daKaiRongYuDengXiang(dangQianDengXiangSuoYin + 1);
      return;
    }
    if (e.key === 'Escape') { if (!queRenZheZhao.classList.contains('hidden')) guanBiQueRenKuang(); else guanBiDanChuang(); }
  });

  window.addEventListener('resize', shiPeiBuJu);
  document.getElementById('suSheBeiJingTu')?.addEventListener('load', shiPeiBuJu);

  try { if (localStorage.getItem(ZHU_TI_JIAN) === 'night') yingYongZhuTi(true); } catch (_) {}
  shuaXinShouYeGaiKuang();
  shiPeiBuJu();
  gengXinShiZhong();
  shiZhongDingShiQi = setInterval(gengXinShiZhong, 1000);
})();

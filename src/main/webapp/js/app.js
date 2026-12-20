/**
 * ============================================================================
 * 地球 Online · 宿主个人生活成长管理系统 —— 前端交互与后端请求调度脚本
 * ----------------------------------------------------------------------------
 * 核心请求链路（对齐课程《开发参考手册》）：
 *   1. 点击宿舍 6 处物品热区 / 左侧导航 / 查询 / 排序 / 分页
 *      -> 发送真实 GET /mianBan 请求 -> MianBanServlet 查 MySQL -> 转发 /WEB-INF/views/*.jsp
 *      -> 浏览器收到由 EL + JSTL 动态渲染的真实 HTML 并展示。
 *   2. 提交新增 / 修改 / 删除 / 登录 / 注册 / 退出 / 修改档案
 *      -> 发送真实 POST /jiLu 或 POST /yongHu 请求 -> JDBC 写入 MySQL
 *      -> 同步调用 GET /api/gaikuang 刷新左上角融合档案卡实时等级与经验条，并重新查库刷新视图。
 *   3. 点击左下角手绘壁挂开关 -> 发送 POST /zhuTi 写入 7 天 theme Cookie。
 * 命名规范：变量、常量、函数均采用清晰中文拼音，配以详尽中文注释。
 * ============================================================================
 */
(function () {
  'use strict';

  // ================= 一、基础常量与模块头部配置 =================

  /** 应用上下文路径（由 index.jsp 通过 EL ${pageContext.request.contextPath} 注入） */
  const YING_YONG_LU_JING = window.YING_YONG_LU_JING || '';

  /** 4K 漫画宿舍原图真实宽高比（3840 / 2868） */
  const TU_PIAN_BI_LI = 3840 / 2868;
  /** 宽屏下允许向上贴顶微裁的比例上限（仅裁剪顶部多余床帘，保留床灯、护栏与底部篮球） */
  const ZUI_DA_DING_BU_CAI_JIAN = 0.14;
  /** 宿舍原图底边木地板踢脚线高度占比（用于左侧扩展墙地板无缝对齐） */
  const DI_BAN_XIAN_BI_LI = 0.083;

  /** 各业务模块弹窗顶部图标、标题与副标题映射 */
  const MO_KUAI_XIN_XI = {
    profile: {
      tuBiao: '📚',
      biaoTi: '个人档案 · 地球 Online 宿主面板',
      fuBiaoTi: '场景入口：书桌上方书架 · 玩家信息、等级经验、四维能力与成就档案'
    },
    rank: {
      tuBiao: '🏅',
      biaoTi: '地球 Online · 宿主排行榜',
      fuBiaoTi: '场景入口：书桌左侧奖牌处 · 成长历史总榜 & 睡神 / 自由神 / 旅行家 / 学霸榜'
    },
    study: {
      tuBiao: '💻',
      biaoTi: '学习系统',
      fuBiaoTi: '场景入口：书桌笔记本电脑 · 课程打卡、番茄专注与学识经验（关联学霸榜）'
    },
    sport: {
      tuBiao: '🏀',
      biaoTi: '运动系统',
      fuBiaoTi: '场景入口：左下角篮球 · 球类/跑步/健身记录与体能经验（关联自由神榜）'
    },
    travel: {
      tuBiao: '🎒',
      biaoTi: '旅游系统',
      fuBiaoTi: '场景入口：桌下双肩书包 · 城市探索足迹与旅行计划（关联旅行家榜）'
    },
    sleep: {
      tuBiao: '🛏️',
      biaoTi: '睡眠管理系统',
      fuBiaoTi: '场景入口：01号上铺床位 · 入睡起床作息与近 7 天睡眠趋势（关联睡神榜）'
    },
    honors: {
      tuBiao: '🎖️',
      biaoTi: '荣誉墙 · 奖状相册',
      fuBiaoTi: '珍藏省级/校级/院级获奖证书与半程马拉松成绩证书，点击任意奖状即可大图翻阅'
    },
    rules: {
      tuBiao: '📖',
      biaoTi: '地球 Online · 玩法与经验值规则说明',
      fuBiaoTi: '宿舍互动指南、四大系统经验值结算公式、等级称号与五大榜单映射规则'
    },
    auth: {
      tuBiao: '🔐',
      biaoTi: '宿主身份认证',
      fuBiaoTi: '登录或注册宿主账号，记录你的成长轨迹'
    }
  };

  // ================= 二、缓存页面核心 DOM 节点 =================
  const wuTaiShiKou = document.getElementById('wuTaiShiKou');
  const suSheWuTai = document.getElementById('suSheWuTai');
  const zuoQiangDiBan = document.getElementById('zuoQiangDiBan');
  const danChuangZheZhao = document.getElementById('danChuangZheZhao');
  const danChuangKaPian = document.getElementById('danChuangKaPian');
  const danChuangNeiRong = document.getElementById('danChuangNeiRong');
  const anNiuQieHuanReQu = document.getElementById('anNiuQieHuanReQu');
  const anNiuQieHuanZhuTi = document.getElementById('anNiuQieHuanZhuTi');
  const tiShiRongQi = document.getElementById('tiShiRongQi');

  // 二次确认框节点
  const queRenZheZhao = document.getElementById('queRenZheZhao');
  const queRenBiaoTi = document.getElementById('queRenBiaoTi');
  const queRenShuoMing = document.getElementById('queRenShuoMing');
  const anNiuQuXiaoQueRen = document.getElementById('anNiuQuXiaoQueRen');
  const anNiuQueDingZhiXing = document.getElementById('anNiuQueDingZhiXing');

  // 荣誉墙全屏相册灯箱节点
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

  // ================= 三、运行态变量 =================
  let dangQianMoKuai = '';                  // 当前打开的模块键名
  let dangQianBangDan = 'total';            // 排行榜当前选中分榜
  let shangCiJiaoDianYuanSu = null;         // 关闭弹窗时恢复焦点的元素
  let queRenHuiDiao = null;                 // 二次确认框回调
  let shiZhongDingShiQi = null;             // 左侧挂钟每秒定时器
  let fanQieDingShiQi = null;               // 番茄钟倒计时定时器
  let fanQieShengYuMiao = 25 * 60;          // 番茄钟剩余秒数（默认 25 分钟）
  let xiangCeShuJu = [];                    // 当前荣誉墙相册卡片数据列表
  let dangQianDengXiangSuoYin = 0;          // 当前灯箱展示的奖状索引

  // ================= 四、宿舍主场景自适应与手绘挂钟 =================

  /** 实时计算右侧 4K 宿舍主图尺寸并同步左侧地板踢脚线高度，实现零留白一屏展示 */
  function shiPeiBuJu() {
    if (!wuTaiShiKou || !suSheWuTai) return;
    const shiKouKuan = wuTaiShiKou.clientWidth;
    const shiKouGao = wuTaiShiKou.clientHeight;
    if (shiKouKuan <= 0 || shiKouGao <= 0) return;

    const shiKouBiLi = shiKouKuan / shiKouGao;
    let wuTaiKuan;
    let wuTaiGao;

    if (shiKouBiLi > TU_PIAN_BI_LI) {
      const zuiDaGao = shiKouGao / (1 - ZUI_DA_DING_BU_CAI_JIAN);
      const zuiDaKuan = zuiDaGao * TU_PIAN_BI_LI;
      wuTaiKuan = Math.min(shiKouKuan, zuiDaKuan);
      wuTaiGao = wuTaiKuan / TU_PIAN_BI_LI;
    } else {
      wuTaiGao = shiKouGao;
      wuTaiKuan = wuTaiGao * TU_PIAN_BI_LI;
    }

    suSheWuTai.style.width = `${Math.round(wuTaiKuan)}px`;
    suSheWuTai.style.height = `${Math.round(wuTaiGao)}px`;
    if (zuoQiangDiBan) {
      zuoQiangDiBan.style.height = `${Math.round(wuTaiGao * DI_BAN_XIAN_BI_LI)}px`;
    }
  }

  /** 按当前系统真实时间驱动左侧手绘挂钟指针 */
  function gengXinShiZhong() {
    const xianZai = new Date();
    const miao = xianZai.getSeconds();
    const fen = xianZai.getMinutes() + miao / 60;
    const shi = (xianZai.getHours() % 12) + fen / 60;
    const shiZhen = document.getElementById('shiZhen');
    const fenZhen = document.getElementById('fenZhen');
    const miaoZhen = document.getElementById('miaoZhen');
    if (shiZhen) shiZhen.style.transform = `rotate(${shi * 30}deg)`;
    if (fenZhen) fenZhen.style.transform = `rotate(${fen * 6}deg)`;
    if (miaoZhen) miaoZhen.style.transform = `rotate(${miao * 6}deg)`;
  }

  // ================= 五、通用提示、二次确认框、表单错误高亮 =================

  /** 右上角三色轻提示 Toast（info / success / error，最多同时显示 3 条） */
  function xianShiTiShi(xiaoXi, leiXing = 'info') {
    if (!tiShiRongQi) return;
    while (tiShiRongQi.children.length >= 3) {
      tiShiRongQi.firstElementChild.remove();
    }
    const jieDian = document.createElement('div');
    jieDian.className = `toast-item ${leiXing}`;
    jieDian.textContent = xiaoXi;
    tiShiRongQi.appendChild(jieDian);
    setTimeout(() => {
      jieDian.style.opacity = '0';
      jieDian.style.transition = 'opacity 0.25s ease';
      setTimeout(() => jieDian.remove(), 260);
    }, 3000);
  }

  /** 打开独立二次确认框（用于删除数据库记录确认 / 退出登录确认） */
  function daKaiQueRenKuang(peiZhi) {
    if (!queRenZheZhao) return;
    queRenBiaoTi.textContent = peiZhi.biaoTi || '确认操作';
    queRenShuoMing.textContent = peiZhi.shuoMing || '请确认是否继续？';
    anNiuQueDingZhiXing.textContent = peiZhi.queDingWenZi || '确认';
    queRenHuiDiao = typeof peiZhi.queDingHuiDiao === 'function' ? peiZhi.queDingHuiDiao : null;
    queRenZheZhao.classList.remove('hidden');
    queRenZheZhao.setAttribute('aria-hidden', 'false');
    anNiuQuXiaoQueRen.focus();
  }

  function guanBiQueRenKuang() {
    if (!queRenZheZhao) return;
    queRenZheZhao.classList.add('hidden');
    queRenZheZhao.setAttribute('aria-hidden', 'true');
    queRenHuiDiao = null;
  }

  function qingChuBiaoDanCuoWu(biaoDan) {
    if (!biaoDan) return;
    biaoDan.querySelectorAll('.field.has-error').forEach((f) => f.classList.remove('has-error'));
    biaoDan.querySelectorAll('.field-error-msg').forEach((m) => { m.textContent = ''; });
  }

  function sheZhiZiDuanCuoWu(shuRuKuang, cuoWuWenAn) {
    if (!shuRuKuang) return;
    const field = shuRuKuang.closest('.field');
    if (field) {
      field.classList.add('has-error');
      const msg = field.querySelector('.field-error-msg');
      if (msg) msg.textContent = cuoWuWenAn;
    }
    shuRuKuang.focus();
  }

  // ================= 六、服务端主题 Cookie 与左上角宿主档案概况同步 =================

  /** 切换白天/宿舍夜灯模式，并发送 POST /zhuTi 让服务器端保存 7 天 theme Cookie */
  async function qieHuanZhuTi() {
    const xiaYiZhuTi = document.body.classList.contains('theme-night') ? 'day' : 'night';
    const shiYeWan = xiaYiZhuTi === 'night';
    document.body.classList.toggle('theme-night', shiYeWan);
    if (anNiuQieHuanZhuTi) {
      anNiuQieHuanZhuTi.setAttribute('aria-pressed', String(shiYeWan));
      const tuBiao = anNiuQieHuanZhuTi.querySelector('.switch-rocker');
      const wenZi = anNiuQieHuanZhuTi.querySelector('.switch-text');
      if (tuBiao) tuBiao.textContent = shiYeWan ? '🌙' : '☀️';
      if (wenZi) wenZi.textContent = shiYeWan ? '夜灯模式' : '白天模式';
    }
    try {
      await fetch(`${YING_YONG_LU_JING}/zhuTi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: `theme=${encodeURIComponent(xiaYiZhuTi)}`
      });
      xianShiTiShi(shiYeWan ? '已切换至宿舍夜灯模式' : '已切换回白天模式', 'info');
    } catch (_) {
      xianShiTiShi('主题切换请求失败，请检查 Tomcat 服务是否正常运行', 'error');
    }
  }

  /** 请求 GET /api/gaikuang，实时刷新主页左上角融合宿主档案卡的等级、经验条与登录状态 */
  async function shuaXinShouYeGaiKuang() {
    try {
      const resp = await fetch(`${YING_YONG_LU_JING}/api/gaikuang`, { cache: 'no-store' });
      if (!resp.ok) return;
      const shuJu = await resp.json();

      const dengJiEl = document.getElementById('shouYeDengJiWenBen');
      const jingYanEl = document.getElementById('shouYeJingYanWenBen');
      const tiaoEl = document.getElementById('shouYeJingYanTiao');
      const yongHuWenBen = document.getElementById('dengLuYongHuWenBen');
      const dengLuAnNiu = document.getElementById('anNiuDaKaiDengLu');
      const tuiChuAnNiu = document.getElementById('anNiuTuiChuDengLu');

      if (shuJu.yiDengLu) {
        if (dengJiEl) dengJiEl.textContent = `Lv. ${shuJu.dengJi}`;
        if (jingYanEl) jingYanEl.textContent = `${shuJu.dangQianJiJinDu} / 200 经验`;
        if (tiaoEl) tiaoEl.style.width = `${shuJu.jinDuBaiFenBi}%`;
        if (yongHuWenBen) {
          yongHuWenBen.innerHTML = '';
          const dian = document.createElement('i');
          dian.className = 'auth-status-dot online';
          dian.id = 'dengLuZhuangTaiDian';
          yongHuWenBen.appendChild(dian);
          yongHuWenBen.appendChild(document.createTextNode(shuJu.niCheng || shuJu.yongHuMing));
        }
        if (dengLuAnNiu) dengLuAnNiu.classList.add('hidden');
        if (tuiChuAnNiu) tuiChuAnNiu.classList.remove('hidden');
      } else {
        if (dengJiEl) dengJiEl.textContent = 'Lv. --';
        if (jingYanEl) jingYanEl.textContent = '-- / 200 经验';
        if (tiaoEl) tiaoEl.style.width = '0%';
        if (yongHuWenBen) {
          yongHuWenBen.innerHTML = '<i class="auth-status-dot" id="dengLuZhuangTaiDian"></i>未登录';
        }
        if (dengLuAnNiu) dengLuAnNiu.classList.remove('hidden');
        if (tuiChuAnNiu) tuiChuAnNiu.classList.add('hidden');
      }
    } catch (_) {
      // 忽略网络瞬断
    }
  }

  // ================= 七、核心：向 MianBanServlet 发 GET 请求查库并渲染返回的 JSP =================

  /**
   * 停止番茄钟定时器（关闭弹窗或切换面板时调用，防内存泄漏）
   */
  function tingZhiFanQieZhong() {
    if (fanQieDingShiQi) {
      clearInterval(fanQieDingShiQi);
      fanQieDingShiQi = null;
    }
  }

  /**
   * 打开弹窗并向后端 GET /mianBan 发起真实查库请求，展示 JSP(EL+JSTL) 动态生成的 HTML
   */
  async function daKaiDanChuang(moKuaiJian, eWaiCanShu = {}) {
    const xinXi = MO_KUAI_XIN_XI[moKuaiJian];
    if (!xinXi || !danChuangZheZhao) return;

    if (danChuangZheZhao.classList.contains('hidden')) {
      shangCiJiaoDianYuanSu = document.activeElement;
    }

    tingZhiFanQieZhong();
    dangQianMoKuai = moKuaiJian;
    if (moKuaiJian === 'rank' && eWaiCanShu.bangDan) {
      dangQianBangDan = eWaiCanShu.bangDan;
    }

    // 更新弹窗标题、图标与左侧激活状态
    document.getElementById('danChuangTuBiao').textContent = xinXi.tuBiao;
    document.getElementById('danChuangBiaoTi').textContent = xinXi.biaoTi;
    document.getElementById('danChuangFuBiaoTi').textContent = xinXi.fuBiaoTi;
    danChuangKaPian.classList.toggle('compact', moKuaiJian === 'auth');
    danChuangKaPian.classList.toggle('wide-album', moKuaiJian === 'honors');

    document.querySelectorAll('.sticky-note[data-module], .host-profile-main[data-module]').forEach((anNiu) => {
      anNiu.classList.toggle('active', anNiu.dataset.module === moKuaiJian);
    });

    // 先弹出窗口并显示查询中反馈，随后注入 JSP 返回的真实动态 HTML
    danChuangNeiRong.innerHTML = '<div class="ui-notice"><span>⏳ 正在加载数据...</span></div>';
    danChuangZheZhao.classList.remove('hidden');
    danChuangZheZhao.setAttribute('aria-hidden', 'false');

    const params = new URLSearchParams();
    params.set('moKuai', moKuaiJian);
    if (moKuaiJian === 'rank') {
      params.set('bangDan', eWaiCanShu.bangDan || dangQianBangDan || 'total');
    }
    Object.keys(eWaiCanShu).forEach((jian) => {
      if (eWaiCanShu[jian] !== undefined && eWaiCanShu[jian] !== null && eWaiCanShu[jian] !== '') {
        params.set(jian, String(eWaiCanShu[jian]));
      }
    });

    try {
      const resp = await fetch(`${YING_YONG_LU_JING}/mianBan?${params.toString()}`, {
        method: 'GET',
        cache: 'no-store'
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const html = await resp.text();
      danChuangNeiRong.innerHTML = html;
      // 绑定 JSP 动态视图内的所有按钮、表单校验、CRUD 与番茄钟交互
      bangDingDongTaiShiTuShiJian(moKuaiJian);
    } catch (err) {
      danChuangNeiRong.innerHTML = `<div class="ui-notice"><span>❌ 数据加载失败（${err.message}），请稍后重试。</span></div>`;
    }

    const guanBiBtn = document.getElementById('anNiuGuanBiDanChuang');
    if (guanBiBtn) guanBiBtn.focus();
  }

  /** 关闭主弹窗并归还焦点 */
  function guanBiDanChuang() {
    if (!danChuangZheZhao || danChuangZheZhao.classList.contains('hidden')) return;
    tingZhiFanQieZhong();
    danChuangZheZhao.classList.add('hidden');
    danChuangZheZhao.setAttribute('aria-hidden', 'true');
    document.querySelectorAll('.sticky-note[data-module], .host-profile-main[data-module]').forEach((anNiu) => {
      anNiu.classList.remove('active');
    });
    if (shangCiJiaoDianYuanSu && typeof shangCiJiaoDianYuanSu.focus === 'function') {
      shangCiJiaoDianYuanSu.focus();
    }
  }

  // ================= 八、JSP 动态视图内事件绑定（查询/分页/增删改/认证/番茄钟） =================

  function bangDingDongTaiShiTuShiJian(moKuai) {
    // 1. 通用模块内跳转按钮（去打卡、去冲榜、去登录、看规则等）
    danChuangNeiRong.querySelectorAll('[data-tiao-zhuan]').forEach((btn) => {
      btn.addEventListener('click', () => daKaiDanChuang(btn.dataset.tiaoZhuan));
    });

    // 2. 排行榜 5 个分榜切换标签（点击向 MianBanServlet 发 GET 请求实时聚合查库）
    danChuangNeiRong.querySelectorAll('[data-qie-bang]').forEach((tab) => {
      tab.addEventListener('click', () => {
        dangQianBangDan = tab.dataset.qieBang;
        const souSuoEl = danChuangNeiRong.querySelector('.cha-xun-biao-dan input[name="guanJianCi"]');
        const paiXuEl = danChuangNeiRong.querySelector('.cha-xun-biao-dan select[name="paiXu"]');
        daKaiDanChuang('rank', {
          bangDan: dangQianBangDan,
          guanJianCi: souSuoEl ? souSuoEl.value.trim() : '',
          paiXu: paiXuEl ? paiXuEl.value : 'exp_desc'
        });
      });
    });

    // 3. 登录 / 注册标签切换
    danChuangNeiRong.querySelectorAll('[data-qie-ren-zheng]').forEach((tab) => {
      tab.addEventListener('click', () => daKaiDanChuang('auth', { tab: tab.dataset.qieRenZheng }));
    });

    // 4. 查询 / 筛选 / 排序表单提交 -> 发送 GET /mianBan 查库
    danChuangNeiRong.querySelectorAll('.cha-xun-biao-dan').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const canShu = {
          guanJianCi: (fd.get('guanJianCi') || '').toString().trim(),
          shaiXuan: (fd.get('shaiXuan') || 'all').toString(),
          paiXu: (fd.get('paiXu') || 'date_desc').toString(),
          yeMa: 1
        };
        if (form.dataset.bangDan) canShu.bangDan = form.dataset.bangDan;
        daKaiDanChuang(form.dataset.moKuai, canShu);
      });
    });

    // 5. 重置查询条件按钮
    danChuangNeiRong.querySelectorAll('.an-niu-chong-zhi').forEach((btn) => {
      btn.addEventListener('click', () => {
        const canShu = {};
        if (btn.dataset.bangDan) canShu.bangDan = btn.dataset.bangDan;
        daKaiDanChuang(btn.dataset.moKuai, canShu);
      });
    });

    // 6. 上一页 / 下一页真实后端分页按钮
    danChuangNeiRong.querySelectorAll('.fen-ye-an-niu').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const form = danChuangNeiRong.querySelector('.cha-xun-biao-dan');
        const fd = form ? new FormData(form) : new FormData();
        daKaiDanChuang(btn.dataset.moKuai, {
          guanJianCi: (fd.get('guanJianCi') || '').toString().trim(),
          shaiXuan: (fd.get('shaiXuan') || 'all').toString(),
          paiXu: (fd.get('paiXu') || 'date_desc').toString(),
          yeMa: Number(btn.dataset.yeMa) || 1
        });
      });
    });

    // 7. 账号登录 / 注册表单（POST /yongHu）
    const renZhengBiaoDan = document.getElementById('renZhengBiaoDan');
    if (renZhengBiaoDan) {
      renZhengBiaoDan.addEventListener('submit', async (e) => {
        e.preventDefault();
        qingChuBiaoDanCuoWu(renZhengBiaoDan);
        const yongHuKuang = document.getElementById('renZhengYongHuMing');
        const miMaKuang = document.getElementById('renZhengMiMa');
        const queRenKuang = document.getElementById('renZhengQueRenMiMa');

        if (!yongHuKuang.value.trim() || yongHuKuang.value.trim().length < 3) {
          sheZhiZiDuanCuoWu(yongHuKuang, '请输入 3~20 位用户名');
          return xianShiTiShi('请输入有效的用户名', 'error');
        }
        if (!miMaKuang.value || miMaKuang.value.length < 6) {
          sheZhiZiDuanCuoWu(miMaKuang, '密码至少需要 6 位');
          return xianShiTiShi('密码长度至少 6 位', 'error');
        }
        if (queRenKuang && miMaKuang.value !== queRenKuang.value) {
          sheZhiZiDuanCuoWu(queRenKuang, '两次输入的密码不一致');
          return xianShiTiShi('两次输入的密码不一致', 'error');
        }

        const jieGuo = await faSongPostBiaoDan(renZhengBiaoDan);
        if (jieGuo && jieGuo.chengGong) {
          xianShiTiShi(jieGuo.xiaoXi, 'success');
          await shuaXinShouYeGaiKuang();
          // 登录/注册成功后自动跳转个人档案展示当前宿主的真实 MySQL 数据
          daKaiDanChuang('profile');
        }
      });
    }

    // 8. 个人档案资料编辑表单（POST /yongHu?caoZuo=updateProfile）
    const dangAnBiaoDan = document.getElementById('dangAnBiaoDan');
    if (dangAnBiaoDan) {
      dangAnBiaoDan.addEventListener('submit', async (e) => {
        e.preventDefault();
        qingChuBiaoDanCuoWu(dangAnBiaoDan);
        const niChengKuang = document.getElementById('dangAnNiCheng');
        const zhi = niChengKuang.value.trim();
        if (zhi.length < 2 || zhi.length > 20) {
          sheZhiZiDuanCuoWu(niChengKuang, '宿主昵称长度需在 2 ~ 20 个字符之间');
          return xianShiTiShi('请填写合法的宿主昵称', 'error');
        }
        const jieGuo = await faSongPostBiaoDan(dangAnBiaoDan);
        if (jieGuo && jieGuo.chengGong) {
          xianShiTiShi(jieGuo.xiaoXi, 'success');
          await shuaXinShouYeGaiKuang();
          daKaiDanChuang('profile');
        }
      });
    }

    // 9. 四大业务系统新增 / 修改表单（POST /jiLu）+ 实时经验预估 + 表格修改/删除按钮
    bangDingSiDaXiTongJiaoHu(moKuai);

    // 10. 荣誉墙（奖状相册）级别筛选、相册灯箱大图浏览与录入表单
    if (moKuai === 'honors') {
      bangDingRongYuXiangCe();
    }
  }

  /** 通用 POST 表单提交工具（发送 application/x-www-form-urlencoded 给 Servlet） */
  async function faSongPostBiaoDan(biaoDan) {
    const body = new URLSearchParams(new FormData(biaoDan));
    try {
      const resp = await fetch(biaoDan.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString()
      });
      const jieGuo = await resp.json();
      if (!jieGuo.chengGong) {
        xianShiTiShi(jieGuo.xiaoXi || '提交失败', 'error');
      }
      return jieGuo;
    } catch (_) {
      xianShiTiShi('请求提交失败，请检查后端服务状态', 'error');
      return null;
    }
  }

  /** 绑定四大系统专属逻辑：经验实时预估、校验提交、点击行修改回填、点击行二次确认真删库、番茄钟 */
  function bangDingSiDaXiTongJiaoHu(moKuai) {
    // 统一绑定表格每一行的「🗑️ 删除」按钮 -> 弹出独立二次确认框 -> POST /jiLu?caoZuo=delete
    danChuangNeiRong.querySelectorAll('.an-niu-shan-chu-ji-lu').forEach((btn) => {
      btn.addEventListener('click', () => {
        const muBiaoMoKuai = btn.dataset.moKuai;
        const jiLuId = btn.dataset.id;
        const biaoTi = btn.dataset.biaoTi || '该条记录';
        daKaiQueRenKuang({
          biaoTi: '🗑️ 确认删除这条记录？',
          shuoMing: `确定要删除「${biaoTi}」吗？删除后将实时重算你的经验值、等级与排行榜排名。`,
          queDingWenZi: '确认删除',
          queDingHuiDiao: async () => {
            try {
              const resp = await fetch(`${YING_YONG_LU_JING}/jiLu`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
                body: `moKuai=${encodeURIComponent(muBiaoMoKuai)}&caoZuo=delete&id=${encodeURIComponent(jiLuId)}`
              });
              const jieGuo = await resp.json();
              if (jieGuo.chengGong) {
                xianShiTiShi(jieGuo.xiaoXi, 'success');
                await shuaXinShouYeGaiKuang();
                daKaiDanChuang(muBiaoMoKuai);
              } else {
                xianShiTiShi(jieGuo.xiaoXi || '删除失败', 'error');
              }
            } catch (_) {
              xianShiTiShi('删除请求失败，请检查后端服务', 'error');
            }
          }
        });
      });
    });

    // 学习系统专属：番茄计时器 + 经验预估 + 修改回填 + 表单校验提交
    if (moKuai === 'study') {
      const biaoDan = document.getElementById('xueXiBiaoDan');
      const shiChangEl = document.getElementById('xueXiShiChang');
      const yuLanEl = document.getElementById('xueXiJingYanYuLan');
      const gengXinYuLan = () => {
        const fen = Number(shiChangEl.value);
        if (!Number.isFinite(fen) || fen < 5) {
          yuLanEl.textContent = '需 ≥ 5 分钟（预计 +0 经验）';
        } else {
          yuLanEl.textContent = `预计获得：+${Math.round(Math.min(fen, 600) * 0.5)} 经验`;
        }
      };
      if (shiChangEl) shiChangEl.addEventListener('input', gengXinYuLan);

      const qieHuanMoShi = (shiXiuGai, row) => {
        document.getElementById('xueXiBiaoDanQu').classList.toggle('edit-mode', shiXiuGai);
        document.getElementById('xueXiBiaoDanBiaoTi').textContent = shiXiuGai ? '✏️ 修改学习记录' : '➕ 新增学习记录';
        document.getElementById('xueXiCaoZuo').value = shiXiuGai ? 'update' : 'add';
        document.getElementById('xueXiTiJiaoAnNiu').textContent = shiXiuGai ? '保存修改' : '提交学习记录';
        document.getElementById('xueXiQuXiaoXiuGai').classList.toggle('hidden', !shiXiuGai);
        if (shiXiuGai && row) {
          document.getElementById('xueXiJiLuId').value = row.id;
          document.getElementById('xueXiNeiRong').value = row.title;
          document.getElementById('xueXiFenLei').value = row.category;
          document.getElementById('xueXiShiChang').value = row.duration;
          document.getElementById('xueXiRiQi').value = row.date;
          document.getElementById('xueXiBeiZhu').value = row.note || '';
          gengXinYuLan();
          document.getElementById('xueXiBiaoDanQu').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          biaoDan.reset();
          document.getElementById('xueXiJiLuId').value = '';
          gengXinYuLan();
        }
      };

      danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-xue-xi').forEach((btn) => {
        btn.addEventListener('click', () => qieHuanMoShi(true, btn.dataset));
      });
      const quXiaoBtn = document.getElementById('xueXiQuXiaoXiuGai');
      if (quXiaoBtn) quXiaoBtn.addEventListener('click', () => qieHuanMoShi(false));

      if (biaoDan) {
        biaoDan.addEventListener('submit', async (e) => {
          e.preventDefault();
          qingChuBiaoDanCuoWu(biaoDan);
          const neiRong = document.getElementById('xueXiNeiRong');
          const fen = Number(shiChangEl.value);
          if (!neiRong.value.trim()) {
            sheZhiZiDuanCuoWu(neiRong, '请填写学习内容或课程名称');
            return xianShiTiShi('请填写学习内容', 'error');
          }
          if (!Number.isFinite(fen) || fen < 5 || fen > 600) {
            sheZhiZiDuanCuoWu(shiChangEl, '学习时长需在 5 ~ 600 分钟之间');
            return xianShiTiShi('学习时长需在 5 ~ 600 分钟之间', 'error');
          }
          const jieGuo = await faSongPostBiaoDan(biaoDan);
          if (jieGuo && jieGuo.chengGong) {
            xianShiTiShi(jieGuo.xiaoXi, 'success');
            await shuaXinShouYeGaiKuang();
            daKaiDanChuang('study');
          }
        });
      }

      // 绑定 25 分钟番茄计时器
      bangDingFanQieZhong(shiChangEl, gengXinYuLan);
    }

    // 运动系统专属
    if (moKuai === 'sport') {
      const biaoDan = document.getElementById('yunDongBiaoDan');
      const shiChangEl = document.getElementById('yunDongShiChang');
      const yuLanEl = document.getElementById('yunDongJingYanYuLan');
      const gengXinYuLan = () => {
        const fen = Number(shiChangEl.value);
        if (!Number.isFinite(fen) || fen < 5) {
          yuLanEl.textContent = '需 ≥ 5 分钟（预计 +0 经验）';
        } else {
          const v = Math.min(fen, 360);
          yuLanEl.textContent = `预计获得：+${Math.round(v)} 经验 · 约 ${Math.round(v * 8.6)} kcal`;
        }
      };
      if (shiChangEl) shiChangEl.addEventListener('input', gengXinYuLan);

      const qieHuanMoShi = (shiXiuGai, row) => {
        document.getElementById('yunDongBiaoDanQu').classList.toggle('edit-mode', shiXiuGai);
        document.getElementById('yunDongBiaoDanBiaoTi').textContent = shiXiuGai ? '✏️ 修改运动记录' : '➕ 新增运动记录';
        document.getElementById('yunDongCaoZuo').value = shiXiuGai ? 'update' : 'add';
        document.getElementById('yunDongTiJiaoAnNiu').textContent = shiXiuGai ? '保存修改' : '提交运动记录';
        document.getElementById('yunDongQuXiaoXiuGai').classList.toggle('hidden', !shiXiuGai);
        if (shiXiuGai && row) {
          document.getElementById('yunDongJiLuId').value = row.id;
          document.getElementById('yunDongXiangMu').value = row.type;
          document.getElementById('yunDongShiChang').value = row.duration;
          document.getElementById('yunDongRiQi').value = row.date;
          document.getElementById('yunDongBeiZhu').value = row.note || '';
          gengXinYuLan();
          document.getElementById('yunDongBiaoDanQu').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          biaoDan.reset();
          document.getElementById('yunDongJiLuId').value = '';
          gengXinYuLan();
        }
      };

      danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-yun-dong').forEach((btn) => {
        btn.addEventListener('click', () => qieHuanMoShi(true, btn.dataset));
      });
      const quXiaoBtn = document.getElementById('yunDongQuXiaoXiuGai');
      if (quXiaoBtn) quXiaoBtn.addEventListener('click', () => qieHuanMoShi(false));

      if (biaoDan) {
        biaoDan.addEventListener('submit', async (e) => {
          e.preventDefault();
          qingChuBiaoDanCuoWu(biaoDan);
          const fen = Number(shiChangEl.value);
          if (!Number.isFinite(fen) || fen < 5 || fen > 360) {
            sheZhiZiDuanCuoWu(shiChangEl, '运动时长需在 5 ~ 360 分钟之间');
            return xianShiTiShi('运动时长需在 5 ~ 360 分钟之间', 'error');
          }
          const jieGuo = await faSongPostBiaoDan(biaoDan);
          if (jieGuo && jieGuo.chengGong) {
            xianShiTiShi(jieGuo.xiaoXi, 'success');
            await shuaXinShouYeGaiKuang();
            daKaiDanChuang('sport');
          }
        });
      }
    }

    // 旅游系统专属
    if (moKuai === 'travel') {
      const biaoDan = document.getElementById('lvYouBiaoDan');
      const zhuangTaiEl = document.getElementById('lvYouZhuangTai');
      const yuLanEl = document.getElementById('lvYouJingYanYuLan');
      const gengXinYuLan = () => {
        yuLanEl.textContent = zhuangTaiEl.value === 'done'
          ? '完成后立即奖励：+80 经验'
          : '计划中（标记完成后发放 +80 经验）';
      };
      if (zhuangTaiEl) zhuangTaiEl.addEventListener('change', gengXinYuLan);

      const qieHuanMoShi = (shiXiuGai, row) => {
        document.getElementById('lvYouBiaoDanQu').classList.toggle('edit-mode', shiXiuGai);
        document.getElementById('lvYouBiaoDanBiaoTi').textContent = shiXiuGai ? '✏️ 修改旅游记录' : '➕ 新增旅游足迹 / 计划';
        document.getElementById('lvYouCaoZuo').value = shiXiuGai ? 'update' : 'add';
        document.getElementById('lvYouTiJiaoAnNiu').textContent = shiXiuGai ? '保存修改' : '保存旅游记录';
        document.getElementById('lvYouQuXiaoXiuGai').classList.toggle('hidden', !shiXiuGai);
        if (shiXiuGai && row) {
          document.getElementById('lvYouJiLuId').value = row.id;
          document.getElementById('lvYouMuDiDi').value = row.dest;
          document.getElementById('lvYouZhuangTai').value = row.status;
          document.getElementById('lvYouRiQi').value = row.date;
          document.getElementById('lvYouFeiYong').value = row.cost;
          document.getElementById('lvYouBeiZhu').value = row.note || '';
          gengXinYuLan();
          document.getElementById('lvYouBiaoDanQu').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          biaoDan.reset();
          document.getElementById('lvYouJiLuId').value = '';
          gengXinYuLan();
        }
      };

      danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-lv-you').forEach((btn) => {
        btn.addEventListener('click', () => qieHuanMoShi(true, btn.dataset));
      });
      const quXiaoBtn = document.getElementById('lvYouQuXiaoXiuGai');
      if (quXiaoBtn) quXiaoBtn.addEventListener('click', () => qieHuanMoShi(false));

      if (biaoDan) {
        biaoDan.addEventListener('submit', async (e) => {
          e.preventDefault();
          qingChuBiaoDanCuoWu(biaoDan);
          const muDiDi = document.getElementById('lvYouMuDiDi');
          const feiYong = document.getElementById('lvYouFeiYong');
          if (!muDiDi.value.trim()) {
            sheZhiZiDuanCuoWu(muDiDi, '请填写探索目的地名称');
            return xianShiTiShi('请填写目的地', 'error');
          }
          if (feiYong.value !== '' && Number(feiYong.value) < 0) {
            sheZhiZiDuanCuoWu(feiYong, '费用预算不能为负数');
            return xianShiTiShi('费用不能为负数', 'error');
          }
          const jieGuo = await faSongPostBiaoDan(biaoDan);
          if (jieGuo && jieGuo.chengGong) {
            xianShiTiShi(jieGuo.xiaoXi, 'success');
            await shuaXinShouYeGaiKuang();
            daKaiDanChuang('travel');
          }
        });
      }
    }

    // 睡眠系统专属
    if (moKuai === 'sleep') {
      const biaoDan = document.getElementById('shuiMianBiaoDan');
      const ruShuiEl = document.getElementById('ruShuiShiJian');
      const qiChuangEl = document.getElementById('qiChuangShiJian');
      const zhiLiangEl = document.getElementById('shuiMianZhiLiang');
      const yuLanEl = document.getElementById('shuiMianJingYanYuLan');

      const jiSuanYuLan = () => {
        if (!ruShuiEl.value || !qiChuangEl.value) return { heFa: false, tiShi: '请填写完整入睡与起床时间' };
        const [rh, rm] = ruShuiEl.value.split(':').map(Number);
        const [qh, qm] = qiChuangEl.value.split(':').map(Number);
        if (rh * 60 + rm === qh * 60 + qm) return { heFa: false, tiShi: '入睡时间与起床时间不能相同' };
        let zongFen = (qh * 60 + qm) - (rh * 60 + rm);
        if (zongFen < 0) zongFen += 1440;
        const xiaoShi = Number((zongFen / 60).toFixed(1));
        if (xiaoShi < 1 || xiaoShi > 18) return { heFa: false, tiShi: '单次睡眠时长需在 1 ~ 18 小时之间' };
        let jingYan = 15 + (xiaoShi >= 7 && xiaoShi <= 9 ? 15 : xiaoShi >= 6 ? 8 : 0)
          + (rh >= 20 && rh <= 23 ? 10 : 0) + (zhiLiangEl.value === '深睡优质' ? 5 : 0);
        jingYan = Math.min(45, jingYan);
        return { heFa: true, xiaoShi, jingYan };
      };

      const gengXinYuLan = () => {
        const res = jiSuanYuLan();
        yuLanEl.textContent = res.heFa ? `预计时长：${res.xiaoShi} 小时 · +${res.jingYan} 经验` : res.tiShi;
      };
      [ruShuiEl, qiChuangEl, zhiLiangEl].forEach((el) => { if (el) el.addEventListener('change', gengXinYuLan); });

      const qieHuanMoShi = (shiXiuGai, row) => {
        document.getElementById('shuiMianBiaoDanQu').classList.toggle('edit-mode', shiXiuGai);
        document.getElementById('shuiMianBiaoDanBiaoTi').textContent = shiXiuGai ? '✏️ 修改睡眠记录' : '➕ 新增睡眠记录';
        document.getElementById('shuiMianCaoZuo').value = shiXiuGai ? 'update' : 'add';
        document.getElementById('shuiMianTiJiaoAnNiu').textContent = shiXiuGai ? '保存修改' : '提交睡眠记录';
        document.getElementById('shuiMianQuXiaoXiuGai').classList.toggle('hidden', !shiXiuGai);
        if (shiXiuGai && row) {
          document.getElementById('shuiMianJiLuId').value = row.id;
          document.getElementById('shuiMianRiQi').value = row.date;
          ruShuiEl.value = row.bed;
          qiChuangEl.value = row.wake;
          zhiLiangEl.value = row.quality;
          document.getElementById('shuiMianBeiZhu').value = row.note || '';
          gengXinYuLan();
          document.getElementById('shuiMianBiaoDanQu').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          biaoDan.reset();
          document.getElementById('shuiMianJiLuId').value = '';
          gengXinYuLan();
        }
      };

      danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-shui-mian').forEach((btn) => {
        btn.addEventListener('click', () => qieHuanMoShi(true, btn.dataset));
      });
      const quXiaoBtn = document.getElementById('shuiMianQuXiaoXiuGai');
      if (quXiaoBtn) quXiaoBtn.addEventListener('click', () => qieHuanMoShi(false));

      if (biaoDan) {
        biaoDan.addEventListener('submit', async (e) => {
          e.preventDefault();
          qingChuBiaoDanCuoWu(biaoDan);
          const res = jiSuanYuLan();
          if (!res.heFa) {
            sheZhiZiDuanCuoWu(qiChuangEl, res.tiShi);
            return xianShiTiShi(res.tiShi, 'error');
          }
          const jieGuo = await faSongPostBiaoDan(biaoDan);
          if (jieGuo && jieGuo.chengGong) {
            xianShiTiShi(jieGuo.xiaoXi, 'success');
            await shuaXinShouYeGaiKuang();
            daKaiDanChuang('sleep');
          }
        });
      }
    }
  }

  /** 绑定荣誉墙（奖状相册）交互：级别筛选标签、点击卡片弹出高清灯箱、录入新荣誉 */
  function bangDingRongYuXiangCe() {
    // 1. 级别筛选标签切换
    danChuangNeiRong.querySelectorAll('[data-rong-yu-ji-bie]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const souSuoEl = danChuangNeiRong.querySelector('.cha-xun-biao-dan input[name="guanJianCi"]');
        const paiXuEl = danChuangNeiRong.querySelector('.cha-xun-biao-dan select[name="paiXu"]');
        daKaiDanChuang('honors', {
          shaiXuan: tab.dataset.rongYuJiBie,
          guanJianCi: souSuoEl ? souSuoEl.value.trim() : '',
          paiXu: paiXuEl ? paiXuEl.value : 'date_desc'
        });
      });
    });

    // 2. 收集当前视图内全部奖状相册卡片数据，点击卡片图片或“翻阅证书”弹出全屏灯箱
    const kaPianLieBiao = Array.from(danChuangNeiRong.querySelectorAll('.honor-card'));
    xiangCeShuJu = kaPianLieBiao.map((ka) => ({
      mingCheng: ka.dataset.mingCheng || '荣誉证书',
      jiBie: ka.dataset.jiBie || '校级',
      riQi: ka.dataset.riQi || '',
      danWei: ka.dataset.danWei || '',
      shuoMing: ka.dataset.shuoMing || '',
      tuPian: ka.dataset.tuPian || ''
    }));

    kaPianLieBiao.forEach((ka, suoYin) => {
      const daKai = () => daKaiRongYuDengXiang(suoYin);
      const tuBtn = ka.querySelector('.honor-photo-btn');
      const fanBtn = ka.querySelector('.honor-open-lightbox-btn');
      if (tuBtn) tuBtn.addEventListener('click', daKai);
      if (fanBtn) fanBtn.addEventListener('click', daKai);
    });

    // 3. 折叠式“录入 / 修改荣誉”双模式表单开关、卡片回填与校验提交
    const xinZengQu = document.getElementById('rongYuXinZengQu');
    const zhanKaiBtn = document.getElementById('anNiuZhanKaiXinZengRongYu');
    const shouQiBtn = document.getElementById('anNiuShouQiXinZengRongYu');
    const quXiaoXiuGaiBtn = document.getElementById('rongYuQuXiaoXiuGai');
    const rongYuBiaoDan = document.getElementById('rongYuBiaoDan');

    const qieHuanRongYuMoShi = (shiXiuGai, shuJu) => {
      if (!xinZengQu || !rongYuBiaoDan) return;
      xinZengQu.classList.remove('hidden');
      xinZengQu.classList.toggle('edit-mode', shiXiuGai);
      document.getElementById('rongYuBiaoDanBiaoTi').textContent = shiXiuGai
        ? '✏️ 修改荣誉名称与证书信息'
        : '➕ 收入一张新奖状 / 荣誉证书';
      document.getElementById('rongYuCaoZuo').value = shiXiuGai ? 'update' : 'add';
      document.getElementById('rongYuTiJiaoAnNiu').textContent = shiXiuGai ? '保存修改' : '保存到荣誉墙';
      if (quXiaoXiuGaiBtn) quXiaoXiuGaiBtn.classList.toggle('hidden', !shiXiuGai);

      if (shiXiuGai && shuJu) {
        document.getElementById('rongYuJiLuId').value = shuJu.id || '';
        document.getElementById('rongYuMingCheng').value = shuJu.mingCheng || '';
        document.getElementById('rongYuJiBie').value = shuJu.jiBie || '校级';
        document.getElementById('rongYuRiQi').value = shuJu.riQi || '';
        document.getElementById('rongYuDanWei').value = shuJu.danWei || '';
        document.getElementById('rongYuShuoMing').value = shuJu.shuoMing || '';
        xinZengQu.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        rongYuBiaoDan.reset();
        document.getElementById('rongYuJiLuId').value = '';
      }
      const mingChengEl = document.getElementById('rongYuMingCheng');
      if (mingChengEl) mingChengEl.focus();
    };

    if (zhanKaiBtn && xinZengQu) {
      zhanKaiBtn.addEventListener('click', () => {
        const dangQianXiuGai = document.getElementById('rongYuCaoZuo')?.value === 'update';
        if (!xinZengQu.classList.contains('hidden') && !dangQianXiuGai) {
          xinZengQu.classList.add('hidden');
        } else {
          qieHuanRongYuMoShi(false);
        }
      });
    }
    if (shouQiBtn && xinZengQu) {
      shouQiBtn.addEventListener('click', () => {
        xinZengQu.classList.add('hidden');
        xinZengQu.classList.remove('edit-mode');
      });
    }
    if (quXiaoXiuGaiBtn && xinZengQu) {
      quXiaoXiuGaiBtn.addEventListener('click', () => {
        qieHuanRongYuMoShi(false);
        xinZengQu.classList.add('hidden');
      });
    }

    // 绑定每张奖状卡片的「✏️ 修改」按钮 -> 展开表单并回填当前证书信息
    danChuangNeiRong.querySelectorAll('.an-niu-bian-ji-rong-yu').forEach((btn) => {
      btn.addEventListener('click', () => qieHuanRongYuMoShi(true, btn.dataset));
    });

    if (rongYuBiaoDan) {
      rongYuBiaoDan.addEventListener('submit', async (e) => {
        e.preventDefault();
        qingChuBiaoDanCuoWu(rongYuBiaoDan);
        const mingChengEl = document.getElementById('rongYuMingCheng');
        if (!mingChengEl.value.trim()) {
          sheZhiZiDuanCuoWu(mingChengEl, '请填写奖项或荣誉证书名称');
          return xianShiTiShi('请填写奖项名称', 'error');
        }
        const jieGuo = await faSongPostBiaoDan(rongYuBiaoDan);
        if (jieGuo && jieGuo.chengGong) {
          xianShiTiShi(jieGuo.xiaoXi, 'success');
          daKaiDanChuang('honors');
        }
      });
    }
  }

  /** 打开荣誉墙全屏相册灯箱并渲染指定索引的高清奖状 */
  function daKaiRongYuDengXiang(suoYin) {
    if (!rongYuDengXiang || !xiangCeShuJu.length) return;
    dangQianDengXiangSuoYin = ((suoYin % xiangCeShuJu.length) + xiangCeShuJu.length) % xiangCeShuJu.length;
    xuanRanRongYuDengXiang();
    rongYuDengXiang.classList.remove('hidden');
    rongYuDengXiang.setAttribute('aria-hidden', 'false');
    if (anNiuGuanBiDengXiang) anNiuGuanBiDengXiang.focus();
  }

  /** 根据当前索引刷新灯箱内的图片、级别角标、标题、颁奖单位与页码 */
  function xuanRanRongYuDengXiang() {
    const xiang = xiangCeShuJu[dangQianDengXiangSuoYin];
    if (!xiang) return;
    if (xiang.tuPian) {
      dengXiangDaTu.src = xiang.tuPian;
      dengXiangDaTu.alt = xiang.mingCheng;
      dengXiangDaTu.style.display = 'block';
      dengXiangWuTu.classList.add('hidden');
    } else {
      dengXiangDaTu.src = '';
      dengXiangDaTu.style.display = 'none';
      dengXiangWuTu.classList.remove('hidden');
    }

    const yangShi = xiang.jiBie === '省级' ? 'honor-lvl-prov'
      : xiang.jiBie === '校级' ? 'honor-lvl-school'
      : xiang.jiBie === '体育赛事' ? 'honor-lvl-sport'
      : 'honor-lvl-college';
    dengXiangJiBie.className = `honor-lvl-badge ${yangShi}`;
    dengXiangJiBie.textContent = xiang.jiBie;
    dengXiangBiaoTi.textContent = xiang.mingCheng;
    dengXiangYeMa.textContent = `${dangQianDengXiangSuoYin + 1} / ${xiangCeShuJu.length}`;
    dengXiangDanWeiRiQi.textContent = `🏛️ ${xiang.danWei || '官方颁发'}   ·   📅 ${xiang.riQi}`;
    dengXiangShuoMing.textContent = xiang.shuoMing || '荣誉墙珍藏证书';
  }

  function guanBiRongYuDengXiang() {
    if (!rongYuDengXiang || rongYuDengXiang.classList.contains('hidden')) return;
    rongYuDengXiang.classList.add('hidden');
    rongYuDengXiang.setAttribute('aria-hidden', 'true');
  }

  /** 绑定学习系统 25 分钟番茄专注计时器 */
  function bangDingFanQieZhong(shiChangEl, gengXinYuLan) {
    const xianShi = document.getElementById('fanQieShiJianXianShi');
    const biaoQian = document.getElementById('fanQieZhuangTaiBiaoQian');
    const kaiShiBtn = document.getElementById('anNiuKaiShiFanQie');
    const zanTingBtn = document.getElementById('anNiuZanTingFanQie');
    const tianRuBtn = document.getElementById('anNiuTianRuShiChang');
    const chongZhiBtn = document.getElementById('anNiuChongZhiFanQie');
    if (!xianShi) return;

    fanQieShengYuMiao = 25 * 60;
    const shuaXin = () => {
      const m = String(Math.floor(fanQieShengYuMiao / 60)).padStart(2, '0');
      const s = String(fanQieShengYuMiao % 60).padStart(2, '0');
      xianShi.textContent = `${m}:${s}`;
    };
    const sheZhuangTai = (wenAn, yunXing) => {
      if (!biaoQian) return;
      biaoQian.textContent = wenAn;
      biaoQian.classList.toggle('running', Boolean(yunXing));
    };

    kaiShiBtn.addEventListener('click', () => {
      if (fanQieDingShiQi) return;
      sheZhuangTai('专注中', true);
      fanQieDingShiQi = setInterval(() => {
        if (fanQieShengYuMiao <= 0) {
          tingZhiFanQieZhong();
          sheZhuangTai('已完成', false);
          if (shiChangEl) { shiChangEl.value = 25; gengXinYuLan(); }
          xianShiTiShi('🍅 25 分钟番茄专注完成，已自动回填时长！', 'success');
          return;
        }
        fanQieShengYuMiao -= 1;
        shuaXin();
      }, 1000);
    });

    zanTingBtn.addEventListener('click', () => {
      if (!fanQieDingShiQi) return xianShiTiShi('计时器当前未运行', 'info');
      tingZhiFanQieZhong();
      sheZhuangTai('已暂停', false);
    });

    tianRuBtn.addEventListener('click', () => {
      const yiZhuanZhuFen = Math.max(5, Math.round((25 * 60 - fanQieShengYuMiao) / 60) || 25);
      if (shiChangEl) { shiChangEl.value = yiZhuanZhuFen; gengXinYuLan(); }
      xianShiTiShi(`已填入 ${yiZhuanZhuFen} 分钟到学习表单`, 'success');
    });

    chongZhiBtn.addEventListener('click', () => {
      tingZhiFanQieZhong();
      fanQieShengYuMiao = 25 * 60;
      shuaXin();
      sheZhuangTai('待开始', false);
    });
  }

  /** 弹窗焦点循环约束（键盘 Tab 无障碍体验） */
  function chuLiJiaoDianXunHuan(shiJian) {
    if (shiJian.key !== 'Tab') return;
    const rongQi = !queRenZheZhao.classList.contains('hidden')
      ? queRenZheZhao
      : !danChuangZheZhao.classList.contains('hidden')
      ? danChuangKaPian
      : null;
    if (!rongQi) return;
    const list = Array.from(rongQi.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled])'));
    if (!list.length) return;
    if (shiJian.shiftKey && document.activeElement === list[0]) {
      shiJian.preventDefault();
      list[list.length - 1].focus();
    } else if (!shiJian.shiftKey && document.activeElement === list[list.length - 1]) {
      shiJian.preventDefault();
      list[0].focus();
    }
  }

  // ================= 九、全局事件监听绑定与页面初始化 =================

  // 1. 左侧融合档案卡、软木板便利贴及规则按钮 -> 发送 GET /mianBan 请求打开对应模块
  document.querySelectorAll('[data-module]').forEach((yuanSu) => {
    yuanSu.addEventListener('click', () => daKaiDanChuang(yuanSu.dataset.module));
  });

  // 2. 右侧 4K 宿舍背景图上的 6 处物品热区 -> 发送 GET /mianBan 请求查库返回 JSP
  document.querySelectorAll('.hotspot[data-system]').forEach((reQu) => {
    reQu.addEventListener('click', () => daKaiDanChuang(reQu.dataset.system));
  });

  // 3. 悬停左侧融合档案卡或软木板便利贴时，同步点亮右侧宿舍图对应物品热区
  document.querySelectorAll('.sticky-note[data-module], .host-profile-main[data-module]').forEach((daoHang) => {
    const duiYingReQu = document.querySelector(`.hotspot[data-system="${daoHang.dataset.module}"]`);
    if (!duiYingReQu) return;
    daoHang.addEventListener('mouseenter', () => duiYingReQu.classList.add('highlight'));
    daoHang.addEventListener('mouseleave', () => duiYingReQu.classList.remove('highlight'));
  });

  // 4. 显示 / 隐藏全部 6 处场景热区框
  if (anNiuQieHuanReQu) {
    anNiuQieHuanReQu.addEventListener('click', () => {
      const kaiQi = suSheWuTai.classList.toggle('show-hints');
      anNiuQieHuanReQu.classList.toggle('on', kaiQi);
      anNiuQieHuanReQu.setAttribute('aria-pressed', String(kaiQi));
      anNiuQieHuanReQu.textContent = kaiQi ? '🙈 隐热区' : '👁️ 热区';
    });
  }

  // 5. 壁挂开关切换白天 / 夜灯模式（发送 POST /zhuTi 写入 Cookie）
  if (anNiuQieHuanZhuTi) {
    anNiuQieHuanZhuTi.addEventListener('click', qieHuanZhuTi);
  }

  // 6. 顶部铭牌、登录、退出、关闭弹窗及二次确认框事件
  const huiShouYeBtn = document.getElementById('anNiuHuiShouYe');
  if (huiShouYeBtn) huiShouYeBtn.addEventListener('click', guanBiDanChuang);

  const daKaiDengLuBtn = document.getElementById('anNiuDaKaiDengLu');
  if (daKaiDengLuBtn) daKaiDengLuBtn.addEventListener('click', () => daKaiDanChuang('auth', { tab: 'login' }));

  const tuiChuDengLuBtn = document.getElementById('anNiuTuiChuDengLu');
  if (tuiChuDengLuBtn) {
    tuiChuDengLuBtn.addEventListener('click', () => {
      daKaiQueRenKuang({
        biaoTi: '🚪 确认退出登录？',
        shuoMing: '退出后将返回未登录状态，是否继续？',
        queDingWenZi: '确认退出',
        queDingHuiDiao: async () => {
          try {
            const resp = await fetch(`${YING_YONG_LU_JING}/yongHu`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
              body: 'caoZuo=logout'
            });
            const jieGuo = await resp.json();
            xianShiTiShi(jieGuo.xiaoXi || '已退出登录', 'success');
            await shuaXinShouYeGaiKuang();
            guanBiDanChuang();
          } catch (_) {
            xianShiTiShi('退出登录请求失败', 'error');
          }
        }
      });
    });
  }

  const guanBiBtn = document.getElementById('anNiuGuanBiDanChuang');
  if (guanBiBtn) guanBiBtn.addEventListener('click', guanBiDanChuang);
  if (danChuangZheZhao) {
    danChuangZheZhao.addEventListener('click', (e) => {
      if (e.target === danChuangZheZhao) guanBiDanChuang();
    });
  }
  if (anNiuQuXiaoQueRen) anNiuQuXiaoQueRen.addEventListener('click', guanBiQueRenKuang);
  if (queRenZheZhao) {
    queRenZheZhao.addEventListener('click', (e) => {
      if (e.target === queRenZheZhao) guanBiQueRenKuang();
    });
  }
  if (anNiuQueDingZhiXing) {
    anNiuQueDingZhiXing.addEventListener('click', () => {
      const cb = queRenHuiDiao;
      guanBiQueRenKuang();
      if (cb) cb();
    });
  }

  if (anNiuGuanBiDengXiang) anNiuGuanBiDengXiang.addEventListener('click', guanBiRongYuDengXiang);
  if (anNiuShangYiZhang) anNiuShangYiZhang.addEventListener('click', () => daKaiRongYuDengXiang(dangQianDengXiangSuoYin - 1));
  if (anNiuXiaYiZhang) anNiuXiaYiZhang.addEventListener('click', () => daKaiRongYuDengXiang(dangQianDengXiangSuoYin + 1));
  if (rongYuDengXiang) {
    rongYuDengXiang.addEventListener('click', (e) => {
      if (e.target === rongYuDengXiang) guanBiRongYuDengXiang();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (rongYuDengXiang && !rongYuDengXiang.classList.contains('hidden')) {
      if (e.key === 'Escape') { guanBiRongYuDengXiang(); return; }
      if (e.key === 'ArrowLeft') { daKaiRongYuDengXiang(dangQianDengXiangSuoYin - 1); return; }
      if (e.key === 'ArrowRight') { daKaiRongYuDengXiang(dangQianDengXiangSuoYin + 1); return; }
      return;
    }
    if (e.key === 'Escape') {
      if (queRenZheZhao && !queRenZheZhao.classList.contains('hidden')) guanBiQueRenKuang();
      else guanBiDanChuang();
      return;
    }
    chuLiJiaoDianXunHuan(e);
  });

  window.addEventListener('resize', shiPeiBuJu);
  const beiJingTuEl = document.getElementById('suSheBeiJingTu');
  if (beiJingTuEl) beiJingTuEl.addEventListener('load', shiPeiBuJu);

  // 初始化页面布局与实时挂钟
  shiPeiBuJu();
  gengXinShiZhong();
  shiZhongDingShiQi = setInterval(gengXinShiZhong, 1000);

  window.addEventListener('pagehide', () => {
    if (shiZhongDingShiQi) clearInterval(shiZhongDingShiQi);
    tingZhiFanQieZhong();
  });
})();

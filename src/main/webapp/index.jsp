<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>地球 Online · 宿主个人成长系统</title>
  <!-- 网站地球主题标签页图标 -->
  <link rel="icon" type="image/svg+xml" href="${pageContext.request.contextPath}/images/favicon.svg" />
  <!-- 引入外部 CSS 样式文件（使用 EL 上下文路径保证跨路径加载正常） -->
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css?v=7" />
</head>
<body class="${dangQianZhuTi eq 'night' ? 'theme-night' : ''}">
  <!-- ================= 整页一屏左右全景容器（不滚动、不留白） ================= -->
  <div class="room-panorama">

    <!-- ================= 左侧区域：紧凑漫画扩展墙面（同时作为全站导航栏） ================= -->
    <aside class="wing-left" id="zuoQiangDaoHang" aria-label="宿主宿舍墙面导航栏">
      <!-- 底部木地板装饰条：高度会由 JS 根据右侧宿舍主图实时对齐 -->
      <div class="wing-floor" id="zuoQiangDiBan" aria-hidden="true"></div>

      <div class="wing-nav-content">
        <!-- 1. 墙面顶部：手绘挂钟 + 宿主铭牌 + 融合个人档案与登录登记一体卡（动态读取 Session 与 MySQL 数据） -->
        <div class="wall-top">
          <!-- 实时走时的手绘石英挂钟 -->
          <div class="comic-clock" title="宿主现实时间">
            <span class="clock-mark" style="transform: translateX(-50%) rotate(0deg);"></span>
            <span class="clock-mark" style="transform: translateX(-50%) rotate(90deg);"></span>
            <span class="clock-mark" style="transform: translateX(-50%) rotate(180deg);"></span>
            <span class="clock-mark" style="transform: translateX(-50%) rotate(270deg);"></span>
            <span class="clock-hand hour" id="shiZhen"></span>
            <span class="clock-hand minute" id="fenZhen"></span>
            <span class="clock-hand second" id="miaoZhen"></span>
            <span class="clock-center"></span>
          </div>

          <div class="host-plate-wrap">
            <!-- 点击铭牌关闭弹窗、返回宿舍主场景 -->
            <button type="button" class="host-plate" id="anNiuHuiShouYe" title="回到宿舍主场景">
              <strong>🌍 地球 Online</strong>
              <span>宿主</span>
            </button>

            <!-- 融合卡片：上半点击直达个人档案（关联右侧书架），下半内嵌账号登录/注册/退出状态 -->
            <div class="host-profile-card" id="suZhuDangAnKa">
              <button
                type="button"
                class="host-profile-main"
                id="anNiuGeRenDangAn"
                data-module="profile"
                title="点击打开个人档案（对应右侧书架）"
              >
                <div class="host-profile-head">
                  <span class="host-profile-title">👤 个人档案</span>
                  <span class="host-profile-tag">书架</span>
                </div>
                <div class="mini-exp-top">
                  <span id="shouYeDengJiWenBen">
                    <c:choose>
                      <c:when test="${not empty dangQianYongHu}">Lv. ${dangQianYongHu.dengJi}</c:when>
                      <c:otherwise>Lv. --</c:otherwise>
                    </c:choose>
                  </span>
                  <span id="shouYeJingYanWenBen">
                    <c:choose>
                      <c:when test="${not empty dangQianYongHu}">${dangQianYongHu.dangQianJiJinDu} / 200 经验</c:when>
                      <c:otherwise>-- / 200 经验</c:otherwise>
                    </c:choose>
                  </span>
                </div>
                <div class="mini-exp-track">
                  <div
                    class="mini-exp-fill"
                    id="shouYeJingYanTiao"
                    style="width: ${not empty dangQianYongHu ? dangQianYongHu.jinDuBaiFenBi : 0}%;"
                  ></div>
                </div>
              </button>

              <!-- 融合在档案卡底部的 Session 登录状态与操作按钮 -->
              <div class="host-auth-row">
                <span class="host-auth-status" id="dengLuYongHuWenBen">
                  <i class="auth-status-dot ${not empty dangQianYongHu ? 'online' : ''}" id="dengLuZhuangTaiDian"></i>
                  <c:choose>
                    <c:when test="${not empty dangQianYongHu}"><c:out value="${dangQianYongHu.niCheng}" /></c:when>
                    <c:otherwise>未登录</c:otherwise>
                  </c:choose>
                </span>
                <div class="host-auth-actions">
                  <button
                    type="button"
                    class="auth-link-btn ${not empty dangQianYongHu ? 'hidden' : ''}"
                    id="anNiuDaKaiDengLu"
                    title="账号登录与注册"
                  >登录 / 注册 →</button>
                  <button
                    type="button"
                    class="auth-logout-mini ${empty dangQianYongHu ? 'hidden' : ''}"
                    id="anNiuTuiChuDengLu"
                    title="退出登录"
                  >退出</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. 墙面中部：手绘软木板主导航（排行榜关联奖牌 + 四大业务系统 + 双工具按钮） -->
        <nav class="cork-board" aria-label="系统主导航">
          <div class="cork-title">宿主系统导览</div>
          <div class="sticky-list">
            <div class="cork-pair-row">
              <button type="button" class="sticky-note n-rank" data-module="rank" title="查看宿主排行榜（对应右侧奖牌）">
                <span>🏆 排行榜</span>
              </button>
              <button type="button" class="sticky-note n-honors" data-module="honors" title="打开奖状相册荣誉墙">
                <span>🎖️ 荣誉墙</span>
              </button>
            </div>

            <div class="cork-divider" aria-hidden="true"></div>

            <button type="button" class="sticky-note n-study" data-module="study">
              <span>💻 学习系统</span>
              <small>电脑</small>
            </button>
            <button type="button" class="sticky-note n-sport" data-module="sport">
              <span>🏀 运动系统</span>
              <small>篮球</small>
            </button>
            <button type="button" class="sticky-note n-travel" data-module="travel">
              <span>🎒 旅游系统</span>
              <small>书包</small>
            </button>
            <button type="button" class="sticky-note n-sleep" data-module="sleep">
              <span>🛏️ 睡眠管理</span>
              <small>上铺床</small>
            </button>
          </div>

          <div class="cork-tools-row">
            <button type="button" class="sticky-tool-btn" id="anNiuQieHuanReQu" aria-pressed="false" title="显示或隐藏右侧图片上的可点击区域">
              👁️ 热区
            </button>
            <button type="button" class="sticky-tool-btn" data-module="rules" title="查看玩法与经验值计算规则">
              📖 规则
            </button>
          </div>
        </nav>

        <!-- 3. 墙面底部：可点击的手绘壁挂开关（发送 POST /zhuTi 写入 Cookie）+ 地板小盆栽 -->
        <div class="wall-bottom">
          <button
            type="button"
            class="wall-switch-btn"
            id="anNiuQieHuanZhuTi"
            aria-pressed="${dangQianZhuTi eq 'night' ? 'true' : 'false'}"
            title="点击切换白天/深夜台灯模式"
          >
            <span class="switch-rocker">${dangQianZhuTi eq 'night' ? '🌙' : '☀️'}</span>
            <span class="switch-text">${dangQianZhuTi eq 'night' ? '夜灯模式' : '白天模式'}</span>
          </button>

          <svg class="potted-plant" viewBox="0 0 120 125" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M60 76 C58 50 40 34 26 30 C28 48 42 64 56 76Z" fill="#6ea56e" stroke="#3c2f29" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M62 76 C65 46 84 30 98 28 C94 48 79 64 65 76Z" fill="#5e9661" stroke="#3c2f29" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M60 75 C55 44 57 20 62 12 C69 24 68 48 63 75Z" fill="#7cb779" stroke="#3c2f29" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M56 77 C44 62 24 56 14 58 C22 70 38 77 54 80Z" fill="#78b176" stroke="#3c2f29" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M65 77 C78 62 96 56 106 58 C98 70 82 77 67 80Z" fill="#689f69" stroke="#3c2f29" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M35 78 H85 L78 118 H42 L35 78Z" fill="#d9895b" stroke="#3c2f29" stroke-width="2.8" stroke-linejoin="round"/>
            <rect x="30" y="71" width="60" height="10" rx="3" fill="#e59a6e" stroke="#3c2f29" stroke-width="2.8"/>
            <path d="M44 92 H76" stroke="#3c2f29" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.45"/>
          </svg>
        </div>
      </div>
    </aside>

    <!-- ================= 右侧区域：4K 漫画宿舍主场景与六大物品交互热区 ================= -->
    <main class="stage-viewport" id="wuTaiShiKou">
      <div class="dorm-stage" id="suSheWuTai">
        <img src="${pageContext.request.contextPath}/images/dorm-bg.jpg?v=3" alt="漫画风宿舍主场景背景图" id="suSheBeiJingTu" draggable="false" />

        <div class="night-glow-layer" aria-hidden="true">
          <div class="lamp-halo bunk"></div>
          <div class="lamp-halo desk"></div>
        </div>

        <!-- 六个精准对齐图中物品的交互热区（点击后发送真实 HTTP 请求至 MianBanServlet 查库返回 JSP） -->
        <div class="hotspot-layer">
          <!-- 热区 1：01号上铺床位 -> 睡眠管理系统 -->
          <button type="button" class="hotspot" data-system="sleep" style="left: 11%; top: 15.5%; width: 78%; height: 17.5%;" aria-label="点击上铺床位进入睡眠管理系统">
            <span class="hotspot-outline"></span>
            <span class="beacon" style="left: 38%; top: 48%;"><span class="beacon-ring"></span><span class="beacon-dot">🛏️</span></span>
            <span class="hotspot-label" style="left: 38%; top: 76%;">
              <strong>上铺床位 · 睡眠管理系统</strong>
              <span>点击查看睡眠记录与近 7 天趋势</span>
            </span>
          </button>

          <!-- 热区 2：书桌上方书架 -> 个人档案 -->
          <button type="button" class="hotspot" data-system="profile" style="left: 37.6%; top: 37.2%; width: 28.5%; height: 11%;" aria-label="点击书架打开个人档案">
            <span class="hotspot-outline"></span>
            <span class="beacon" style="left: 42%; top: 50%;"><span class="beacon-ring"></span><span class="beacon-dot">📚</span></span>
            <span class="hotspot-label pos-top" style="left: 42%; top: -8%;">
              <strong>宿舍书架 · 个人档案</strong>
              <span>点击查看宿主成长档案、四维雷达与成就</span>
            </span>
          </button>

          <!-- 热区 3：书桌左侧奖牌处 -> 五大排行榜 -->
          <button type="button" class="hotspot" data-system="rank" style="left: 33.0%; top: 37.5%; width: 4.5%; height: 22.5%;" aria-label="点击奖牌处打开排行榜">
            <span class="hotspot-outline"></span>
            <span class="beacon" style="left: 52%; top: 74%;"><span class="beacon-ring"></span><span class="beacon-dot">🏅</span></span>
            <span class="hotspot-label pos-top" style="left: 52%; top: -6%;">
              <strong>荣誉奖牌 · 宿主排行榜</strong>
              <span>点击查看成长总榜与四大系统专项榜</span>
            </span>
          </button>

          <!-- 热区 4：书桌笔记本电脑 -> 学习系统 -->
          <button type="button" class="hotspot" data-system="study" style="left: 44.5%; top: 49.5%; width: 16.2%; height: 20.5%;" aria-label="点击电脑进入学习系统">
            <span class="hotspot-outline"></span>
            <span class="beacon" style="left: 50%; top: 46%;"><span class="beacon-ring"></span><span class="beacon-dot">💻</span></span>
            <span class="hotspot-label pos-top" style="left: 50%; top: -4%;">
              <strong>笔记本电脑 · 学习系统</strong>
              <span>点击查看学习记录与番茄专注打卡</span>
            </span>
          </button>

          <!-- 热区 5：左下角篮球 -> 运动系统 -->
          <button type="button" class="hotspot" data-system="sport" style="left: 18%; top: 85%; width: 11.5%; height: 14%;" aria-label="点击篮球进入运动系统">
            <span class="hotspot-outline"></span>
            <span class="beacon" style="left: 50%; top: 48%;"><span class="beacon-ring"></span><span class="beacon-dot">🏀</span></span>
            <span class="hotspot-label pos-top-right" style="left: 50%; top: -10%;">
              <strong>篮球 · 运动系统</strong>
              <span>点击查看运动打卡与体能经验</span>
            </span>
          </button>

          <!-- 热区 6：桌下黑色双肩书包 -> 旅游系统 -->
          <button type="button" class="hotspot" data-system="travel" style="left: 31.8%; top: 71.5%; width: 13.5%; height: 24.5%;" aria-label="点击书包进入旅游系统">
            <span class="hotspot-outline"></span>
            <span class="beacon" style="left: 48%; top: 42%;"><span class="beacon-ring"></span><span class="beacon-dot">🎒</span></span>
            <span class="hotspot-label pos-top" style="left: 50%; top: -6%;">
              <strong>双肩书包 · 旅游系统</strong>
              <span>点击查看城市探索足迹与旅行计划</span>
            </span>
          </button>
        </div>
      </div>
    </main>
  </div>

  <!-- ================= 通用业务弹窗容器（正文由 Servlet 查询 MySQL 后转发 JSP 动态返回） ================= -->
  <div class="modal-mask hidden" id="danChuangZheZhao" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="danChuangBiaoTi" aria-describedby="danChuangFuBiaoTi">
    <div class="modal-card" id="danChuangKaPian">
      <div class="modal-head">
        <div class="modal-title-wrap">
          <div class="modal-icon" id="danChuangTuBiao">📚</div>
          <div>
            <h2 id="danChuangBiaoTi">个人档案</h2>
            <p id="danChuangFuBiaoTi">地球 Online 宿主信息面板</p>
          </div>
        </div>
        <button type="button" class="close-btn" id="anNiuGuanBiDanChuang" aria-label="关闭窗口">✕</button>
      </div>
      <div class="modal-body" id="danChuangNeiRong"></div>
    </div>
  </div>

  <!-- ================= 独立二次确认对话框（删除数据库记录确认 / 退出登录确认） ================= -->
  <div class="confirm-mask hidden" id="queRenZheZhao" role="alertdialog" aria-modal="true" aria-hidden="true" aria-labelledby="queRenBiaoTi" aria-describedby="queRenShuoMing">
    <div class="confirm-card">
      <h3 id="queRenBiaoTi">确认操作</h3>
      <p id="queRenShuoMing">请确认是否继续执行此操作。</p>
      <div class="confirm-actions">
        <button type="button" class="btn-secondary" id="anNiuQuXiaoQueRen">取消</button>
        <button type="button" class="btn-danger" id="anNiuQueDingZhiXing">确认</button>
      </div>
    </div>
  </div>

  <!-- ================= 荣誉墙全屏相册灯箱（点击奖状卡片放大浏览、支持左右翻页） ================= -->
  <div class="honor-lightbox-mask hidden" id="rongYuDengXiang" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="dengXiangBiaoTi">
    <div class="honor-lightbox-stage">
      <button type="button" class="lightbox-close-btn" id="anNiuGuanBiDengXiang" aria-label="关闭大图相册">✕</button>
      <button type="button" class="lightbox-nav-btn prev" id="anNiuShangYiZhang" aria-label="上一张奖状">‹</button>
      <figure class="honor-lightbox-figure">
        <div class="lightbox-img-wrap">
          <img id="dengXiangDaTu" src="" alt="荣誉证书高清大图" />
          <div class="lightbox-no-img hidden" id="dengXiangWuTu">🏆 暂无证书扫描图</div>
        </div>
        <figcaption class="lightbox-caption">
          <div class="lightbox-cap-head">
            <span class="honor-lvl-badge" id="dengXiangJiBie">省级</span>
            <h3 id="dengXiangBiaoTi">荣誉证书</h3>
            <span class="lightbox-counter" id="dengXiangYeMa">1 / 1</span>
          </div>
          <p class="lightbox-cap-meta" id="dengXiangDanWeiRiQi"></p>
          <p class="lightbox-cap-desc" id="dengXiangShuoMing"></p>
        </figcaption>
      </figure>
      <button type="button" class="lightbox-nav-btn next" id="anNiuXiaYiZhang" aria-label="下一张奖状">›</button>
    </div>
  </div>

  <!-- 右上角三色轻提示 Toast 容器 -->
  <div class="toast-box" id="tiShiRongQi" aria-live="polite"></div>

  <!-- 传递应用上下文路径给前端脚本，确保所有 Servlet 请求路径跨部署名可用 -->
  <script>
    window.YING_YONG_LU_JING = '${pageContext.request.contextPath}';
  </script>
  <script src="${pageContext.request.contextPath}/js/app.js?v=8"></script>
</body>
</html>

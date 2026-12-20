<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<%-- ================= 荣誉墙（奖状相册）动态视图 ================= --%>
<c:choose>
  <%-- 未登录状态引导 --%>
  <c:when test="${not yiDengLu}">
    <div class="ui-notice">
      <span>🎖️ 登录后即可打开你的专属奖状相册，浏览、珍藏与管理全部竞赛奖状和赛事证书。</span>
      <div class="ui-notice-actions">
        <button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 立即登录 / 注册</button>
        <button type="button" class="btn-secondary" data-tiao-zhuan="rank">🏆 查看排行榜</button>
      </div>
    </div>
  </c:when>

  <c:otherwise>
    <!-- 1. 荣誉墙统计概览卡片 -->
    <div class="stat-grid">
      <div class="stat-card accent-honor-total">
        <div class="s-label">荣誉珍藏总数</div>
        <div class="s-val">${not empty tongJi ? tongJi.zongShu : 0} 项</div>
        <div class="s-hint">点击任意奖状打开高清大图相册</div>
      </div>
      <div class="stat-card accent-honor-prov">
        <div class="s-label">省级学科竞赛</div>
        <div class="s-val">${not empty tongJi ? tongJi.shengJi : 0} 项</div>
        <div class="s-hint">传智杯 · 数模 · ISCC · 金融挑战赛</div>
      </div>
      <div class="stat-card accent-honor-school">
        <div class="s-label">校级与院级荣誉</div>
        <div class="s-val">${not empty tongJi ? (tongJi.xiaoJi + tongJi.yuanJi) : 0} 项</div>
        <div class="s-hint">校级 ${not empty tongJi ? tongJi.xiaoJi : 0} · 院级 ${not empty tongJi ? tongJi.yuanJi : 0}</div>
      </div>
      <div class="stat-card accent-sport">
        <div class="s-label">马拉松赛事证书</div>
        <div class="s-val">${not empty tongJi ? tongJi.tiYu : 0} 项</div>
        <div class="s-hint">2025 & 2026 肇庆半程马拉松完赛</div>
      </div>
    </div>

    <!-- 2. 级别筛选标签 + 搜索排序 + 新增按钮 -->
    <div class="honor-toolbar-box">
      <div class="rank-tabs" role="tablist" aria-label="奖状级别筛选">
        <button type="button" role="tab" class="rank-tab ${shaiXuan eq 'all' ? 'active' : ''}" data-rong-yu-ji-bie="all" style="--board-rgb:251, 191, 36;">
          🎖️ 全部 (${not empty tongJi ? tongJi.zongShu : 0})
        </button>
        <button type="button" role="tab" class="rank-tab ${shaiXuan eq '省级' ? 'active' : ''}" data-rong-yu-ji-bie="省级" style="--board-rgb:192, 132, 252;">
          🏆 省级 (${not empty tongJi ? tongJi.shengJi : 0})
        </button>
        <button type="button" role="tab" class="rank-tab ${shaiXuan eq '校级' ? 'active' : ''}" data-rong-yu-ji-bie="校级" style="--board-rgb:251, 191, 36;">
          🌟 校级 (${not empty tongJi ? tongJi.xiaoJi : 0})
        </button>
        <button type="button" role="tab" class="rank-tab ${shaiXuan eq '院级' ? 'active' : ''}" data-rong-yu-ji-bie="院级" style="--board-rgb:56, 189, 248;">
          📜 院级 (${not empty tongJi ? tongJi.yuanJi : 0})
        </button>
        <button type="button" role="tab" class="rank-tab ${shaiXuan eq '体育赛事' ? 'active' : ''}" data-rong-yu-ji-bie="体育赛事" style="--board-rgb:251, 146, 60;">
          🏃 体育赛事 (${not empty tongJi ? tongJi.tiYu : 0})
        </button>
      </div>

      <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="honors">
        <input type="hidden" name="shaiXuan" value="<c:out value='${shaiXuan}' />" />
        <input type="text" class="search-input" name="guanJianCi" value="<c:out value='${guanJianCi}' />" placeholder="搜索奖项名称、赛事或备注..." />
        <select class="toolbar-select" name="paiXu">
          <option value="date_desc" ${paiXu eq 'date_desc' ? 'selected' : ''}>按获奖时间最新</option>
          <option value="level_desc" ${paiXu eq 'level_desc' ? 'selected' : ''}>按荣誉级别优先</option>
          <option value="date_asc" ${paiXu eq 'date_asc' ? 'selected' : ''}>按获奖时间最早</option>
        </select>
        <button type="submit" class="btn-secondary">筛选</button>
        <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="honors">重置</button>
        <button type="button" class="btn-primary" id="anNiuZhanKaiXinZengRongYu">➕ 录入新荣誉</button>
      </form>
    </div>

    <!-- 3. 折叠式录入 / 修改荣誉双模式表单（默认收起，点击录入或卡片修改自动展开） -->
    <div class="ui-section hidden" id="rongYuXinZengQu">
      <div class="ui-section-head">
        <h3 id="rongYuBiaoDanBiaoTi">➕ 收入一张新奖状 / 荣誉证书</h3>
        <button type="button" class="btn-secondary" id="anNiuShouQiXinZengRongYu">收起</button>
      </div>
      <form class="form-grid" id="rongYuBiaoDan" action="${pageContext.request.contextPath}/jiLu" method="post" novalidate>
        <input type="hidden" name="moKuai" value="honors" />
        <input type="hidden" name="caoZuo" id="rongYuCaoZuo" value="add" />
        <input type="hidden" name="id" id="rongYuJiLuId" value="" />
        <div class="field span-2">
          <label for="rongYuMingCheng">奖项 / 证书名称 *</label>
          <input id="rongYuMingCheng" name="mingCheng" type="text" placeholder="例如：2026年全国大学生蓝桥杯省赛一等奖" required />
          <span class="field-error-msg" role="alert"></span>
        </div>
        <div class="field">
          <label for="rongYuJiBie">荣誉级别</label>
          <select id="rongYuJiBie" name="jiBie">
            <option value="省级">省级</option>
            <option value="校级">校级</option>
            <option value="院级">院级</option>
            <option value="体育赛事">体育赛事</option>
          </select>
        </div>
        <div class="field">
          <label for="rongYuRiQi">获奖日期 *</label>
          <input id="rongYuRiQi" name="huoJiangRiQi" type="date" value="${jinTian}" required />
        </div>
        <div class="field">
          <label for="rongYuDanWei">发证单位 / 赛事</label>
          <input id="rongYuDanWei" name="faZhengDanWei" type="text" placeholder="例如：广东省教育厅 / 广州商学院" />
        </div>
        <div class="field span-2">
          <label for="rongYuShuoMing">获奖详情 / 备注</label>
          <input id="rongYuShuoMing" name="shuoMing" type="text" placeholder="选填，记录团队名称、指导老师或成绩亮点" />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn-primary" id="rongYuTiJiaoAnNiu">保存到荣誉墙</button>
          <button type="button" class="btn-secondary hidden" id="rongYuQuXiaoXiuGai">取消修改</button>
        </div>
      </form>
    </div>

    <!-- 4. 奖状相册墙主体网格（像真实装裱相册一样展示，点击任意卡片打开高清灯箱） -->
    <div class="honor-album-grid" id="rongYuXiangCeWangGe">
      <c:forEach var="ry" items="${rongYuLieBiao}" varStatus="st">
        <article
          class="honor-card"
          data-xiang-ce-suo-yin="${st.index}"
          data-id="${ry.id}"
          data-ming-cheng="<c:out value='${ry.mingCheng}' />"
          data-ji-bie="<c:out value='${ry.jiBie}' />"
          data-ri-qi="<c:out value='${ry.huoJiangRiQi}' />"
          data-dan-wei="<c:out value='${ry.faZhengDanWei}' />"
          data-shuo-ming="<c:out value='${ry.shuoMing}' />"
          data-tu-pian="${not empty ry.tuPianLuJing ? pageContext.request.contextPath.concat('/').concat(ry.tuPianLuJing) : ''}"
        >
          <button type="button" class="honor-photo-btn" aria-label="点击查看大图：${ry.mingCheng}">
            <div class="honor-frame">
              <c:choose>
                <c:when test="${not empty ry.tuPianLuJing}">
                  <img
                    src="${pageContext.request.contextPath}/${ry.tuPianLuJing}"
                    alt="<c:out value='${ry.mingCheng}' />"
                    loading="lazy"
                  />
                </c:when>
                <c:otherwise>
                  <div class="honor-placeholder">
                    <span>🏆</span>
                    <small>荣誉证书</small>
                  </div>
                </c:otherwise>
              </c:choose>
              <span class="honor-lvl-badge ${ry.jiBieYangShi}"><c:out value="${ry.jiBie}" /></span>
              <span class="honor-zoom-hint">🔍 点击看大图</span>
            </div>
          </button>

          <div class="honor-meta">
            <h4 title="<c:out value='${ry.mingCheng}' />"><c:out value="${ry.mingCheng}" /></h4>
            <div class="honor-sub-row">
              <span class="honor-issuer" title="<c:out value='${ry.faZhengDanWei}' />">
                🏛️ <c:out value="${not empty ry.faZhengDanWei ? ry.faZhengDanWei : '官方颁发'}" />
              </span>
              <span class="honor-date"><c:out value="${ry.huoJiangRiQi}" /></span>
            </div>
            <c:if test="${not empty ry.shuoMing}">
              <p class="honor-desc" title="<c:out value='${ry.shuoMing}' />"><c:out value="${ry.shuoMing}" /></p>
            </c:if>
            <div class="honor-card-foot">
              <button type="button" class="link-chip honor-open-lightbox-btn">📖 翻阅证书</button>
              <div class="honor-card-ops">
                <button
                  type="button"
                  class="honor-edit-btn an-niu-bian-ji-rong-yu"
                  data-id="${ry.id}"
                  data-ming-cheng="<c:out value='${ry.mingCheng}' />"
                  data-ji-bie="<c:out value='${ry.jiBie}' />"
                  data-ri-qi="<c:out value='${ry.huoJiangRiQi}' />"
                  data-dan-wei="<c:out value='${ry.faZhengDanWei}' />"
                  data-shuo-ming="<c:out value='${ry.shuoMing}' />"
                  title="修改荣誉名称与信息"
                >✏️ 修改</button>
                <button
                  type="button"
                  class="honor-del-btn an-niu-shan-chu-ji-lu"
                  data-mo-kuai="honors"
                  data-id="${ry.id}"
                  data-biao-ti="<c:out value='${ry.mingCheng}' />"
                  title="移出相册"
                >🗑️</button>
              </div>
            </div>
          </div>
        </article>
      </c:forEach>
    </div>

    <c:if test="${empty rongYuLieBiao}">
      <div class="ui-section">
        <div class="empty-cell">当前筛选条件下暂无荣誉证书，点击上方「➕ 录入新荣誉」即可收入相册！</div>
      </div>
    </c:if>
  </c:otherwise>
</c:choose>

<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<c:set var="shiDengLu" value="${moRenTab ne 'register'}" />

<div class="auth-tabs" role="tablist" aria-label="登录与注册切换">
  <button type="button" role="tab" aria-selected="${shiDengLu}" class="auth-tab ${shiDengLu ? 'active' : ''}" data-qie-ren-zheng="login">账号登录</button>
  <button type="button" role="tab" aria-selected="${not shiDengLu}" class="auth-tab ${not shiDengLu ? 'active' : ''}" data-qie-ren-zheng="register">新用户注册</button>
</div>

<form id="renZhengBiaoDan" action="${pageContext.request.contextPath}/yongHu" method="post" style="display:flex; flex-direction:column; gap:10px;" novalidate>
  <input type="hidden" name="caoZuo" value="${shiDengLu ? 'login' : 'register'}" />
  <div class="field">
    <label for="renZhengYongHuMing">用户名 *</label>
    <input id="renZhengYongHuMing" name="username" type="text" autocomplete="username" value="" placeholder="请输入 3~20 位中英文、数字或下划线" required />
    <span class="field-error-msg" role="alert"></span>
  </div>
  <div class="field">
    <label for="renZhengMiMa">密码 *</label>
    <input id="renZhengMiMa" name="password" type="password" autocomplete="${shiDengLu ? 'current-password' : 'new-password'}" placeholder="${shiDengLu ? '请输入登录密码' : '请设置至少 6 位密码'}" required />
    <span class="field-error-msg" role="alert"></span>
  </div>
  <c:if test="${not shiDengLu}">
    <div class="field">
      <label for="renZhengQueRenMiMa">确认密码 *</label>
      <input id="renZhengQueRenMiMa" name="confirmPassword" type="password" autocomplete="new-password" placeholder="请再次输入密码" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="renZhengNiCheng">宿主昵称</label>
      <input id="renZhengNiCheng" name="nickname" type="text" placeholder="例如：04号宿舍探险家（不填默认使用用户名）" />
    </div>
    <div class="field">
      <label for="renZhengSuShe">宿舍编号</label>
      <input id="renZhengSuShe" name="dormRoom" type="text" value="01号床位" placeholder="例如：01号床位" />
    </div>
  </c:if>
  <button type="submit" class="btn-primary" style="margin-top:4px;">
    ${shiDengLu ? '登录进入地球 Online' : '注册并自动登录'}
  </button>
</form>

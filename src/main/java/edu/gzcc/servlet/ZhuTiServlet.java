package edu.gzcc.servlet;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

/**
 * 主题偏好 Cookie 保存 Servlet（呼应开发参考手册第 9.2 节）
 * ------------------------------------------------------------
 * POST /zhuTi?theme=night|day -> 服务器通过 response.addCookie 下发 7 天有效期的 theme Cookie
 */
@WebServlet("/zhuTi")
public class ZhuTiServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException {
        String zhuTi = "night".equals(request.getParameter("theme")) ? "night" : "day";
        Cookie cookie = new Cookie("theme", zhuTi);
        cookie.setMaxAge(7 * 24 * 60 * 60);
        String luJing = request.getContextPath();
        cookie.setPath(luJing == null || luJing.isEmpty() ? "/" : luJing);
        response.addCookie(cookie);

        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write("{\"chengGong\":true,\"zhuTi\":\"" + zhuTi + "\"}");
    }
}

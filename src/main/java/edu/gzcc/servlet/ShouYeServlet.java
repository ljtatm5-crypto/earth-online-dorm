package edu.gzcc.servlet;

import edu.gzcc.dao.YongHuDao;
import edu.gzcc.model.YongHu;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.sql.SQLException;

/**
 * 首页加载与左上角宿主档案概况刷新 Servlet
 * ------------------------------------------------------------
 * GET /shouye      -> 读取 Session 与 Cookie，查库获取宿主实时等级经验后转发至 /index.jsp
 * GET /api/gaikuang -> 返回当前登录宿主实时概况 JSON，便于增删改后同步左上角融合档案卡
 */
@WebServlet(urlPatterns = {"/shouye", "/api/gaikuang"})
public class ShouYeServlet extends HttpServlet {

    private final YongHuDao yongHuDao = new YongHuDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");

        // 1. 从服务器端 Session 读取当前登录宿主编号
        HttpSession session = request.getSession(false);
        Integer yongHuId = (session != null) ? (Integer) session.getAttribute("yongHuId") : null;
        YongHu dangQianYongHu = null;
        if (yongHuId != null) {
            try {
                dangQianYongHu = yongHuDao.anIdChaXunDaiTongJi(yongHuId);
                if (dangQianYongHu != null) {
                    // 保持 Session 昵称与最新数据库资料一致
                    session.setAttribute("yongHuMing", dangQianYongHu.getYongHuMing());
                    session.setAttribute("niCheng", dangQianYongHu.getNiCheng());
                }
            } catch (SQLException e) {
                throw new ServletException("查询当前登录宿主概况失败", e);
            }
        }

        // 2. 如果是前端局部概况同步请求，返回轻量 JSON
        if ("/api/gaikuang".equals(request.getServletPath())) {
            response.setContentType("application/json;charset=UTF-8");
            if (dangQianYongHu == null) {
                response.getWriter().write("{\"yiDengLu\":false}");
            } else {
                String json = "{"
                        + "\"yiDengLu\":true,"
                        + "\"yongHuMing\":\"" + zhuanYiJson(dangQianYongHu.getYongHuMing()) + "\","
                        + "\"niCheng\":\"" + zhuanYiJson(dangQianYongHu.getNiCheng()) + "\","
                        + "\"dengJi\":" + dangQianYongHu.getDengJi() + ","
                        + "\"dangQianJiJinDu\":" + dangQianYongHu.getDangQianJiJinDu() + ","
                        + "\"jinDuBaiFenBi\":" + dangQianYongHu.getJinDuBaiFenBi() + ","
                        + "\"zongJingYan\":" + dangQianYongHu.getZongJingYan() + ","
                        + "\"chengHao\":\"" + zhuanYiJson(dangQianYongHu.getChengHao()) + "\""
                        + "}";
                response.getWriter().write(json);
            }
            return;
        }

        // 3. 按参考手册第 9.3 节读取 theme Cookie（白天 day / 宿舍夜灯 night）
        String dangQianZhuTi = "day";
        Cookie[] cookies = request.getCookies();
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if ("theme".equals(cookie.getName())) {
                    if ("night".equals(cookie.getValue())) {
                        dangQianZhuTi = "night";
                    }
                    break;
                }
            }
        }

        request.setAttribute("dangQianYongHu", dangQianYongHu);
        request.setAttribute("dangQianZhuTi", dangQianZhuTi);
        request.getRequestDispatcher("/index.jsp").forward(request, response);
    }

    private String zhuanYiJson(String wenBen) {
        if (wenBen == null) return "";
        return wenBen.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n").replace("\r", "");
    }
}

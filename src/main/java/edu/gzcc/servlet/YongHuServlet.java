package edu.gzcc.servlet;

import edu.gzcc.dao.YongHuDao;
import edu.gzcc.model.YongHu;
import edu.gzcc.util.ShuJuKuGongJu;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.sql.SQLException;

/**
 * 用户身份管理 Servlet（登录 / 注册 / 退出 / 个人档案修改）
 * ------------------------------------------------------------
 * 使用 POST 请求提交，结合 JDBC 校验 MySQL yong_hu 表并通过 HttpSession 维护登录态。
 */
@WebServlet("/yongHu")
public class YongHuServlet extends HttpServlet {

    private final YongHuDao yongHuDao = new YongHuDao();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        String caoZuo = quZhi(request, "caoZuo");
        try {
            switch (caoZuo) {
                case "login":
                    chuLiDengLu(request, response);
                    break;
                case "register":
                    chuLiZhuCe(request, response);
                    break;
                case "logout":
                    chuLiTuiChu(request, response);
                    break;
                case "updateProfile":
                    chuLiGengXinDangAn(request, response);
                    break;
                default:
                    fanHuiJson(response, false, "不支持的用户操作：" + caoZuo);
            }
        } catch (SQLException e) {
            throw new ServletException("用户数据库操作异常", e);
        }
    }

    /** 账号登录：查询数据库校验 SHA-256 密码，验证通过后建立 HttpSession */
    private void chuLiDengLu(HttpServletRequest request, HttpServletResponse response) throws SQLException, IOException {
        String yongHuMing = quZhi(request, "username");
        String miMa = quZhi(request, "password");
        if (yongHuMing.length() < 3 || yongHuMing.length() > 20) {
            fanHuiJson(response, false, "请输入 3~20 位用户名");
            return;
        }
        if (miMa.length() < 6) {
            fanHuiJson(response, false, "请输入至少 6 位登录密码");
            return;
        }

        YongHu yongHu = yongHuDao.anYongHuMingChaXun(yongHuMing);
        String shuRuHaXi = ShuJuKuGongJu.jiSuanSha256(miMa);
        if (yongHu == null || !shuRuHaXi.equalsIgnoreCase(yongHu.getMiMaHaXi())) {
            fanHuiJson(response, false, "用户名或密码错误");
            return;
        }

        HttpSession session = request.getSession(true);
        session.setAttribute("yongHuId", yongHu.getId());
        session.setAttribute("yongHuMing", yongHu.getYongHuMing());
        session.setAttribute("niCheng", yongHu.getNiCheng());
        fanHuiJson(response, true, "欢迎回到地球 Online，" + yongHu.getNiCheng() + "！");
    }

    /** 新用户注册：查重后写入 MySQL，并自动建立登录 Session */
    private void chuLiZhuCe(HttpServletRequest request, HttpServletResponse response) throws SQLException, IOException {
        String yongHuMing = quZhi(request, "username");
        String miMa = quZhi(request, "password");
        String queRenMiMa = quZhi(request, "confirmPassword");
        String niCheng = quZhi(request, "nickname");
        String suSheHao = quZhi(request, "dormRoom");

        if (!yongHuMing.matches("^[\\u4e00-\\u9fa5A-Za-z0-9_]{3,20}$")) {
            fanHuiJson(response, false, "用户名需为 3~20 位中英文、数字或下划线");
            return;
        }
        if (miMa.length() < 6) {
            fanHuiJson(response, false, "密码长度至少需要 6 位");
            return;
        }
        if (!miMa.equals(queRenMiMa)) {
            fanHuiJson(response, false, "两次输入的密码不一致");
            return;
        }
        if (yongHuDao.anYongHuMingChaXun(yongHuMing) != null) {
            fanHuiJson(response, false, "该用户名已被注册，请换一个试试");
            return;
        }

        String shiJiNiCheng = niCheng.isEmpty() ? yongHuMing : niCheng;
        String shiJiSuShe = suSheHao.isEmpty() ? "01号床位" : suSheHao;
        int xinId = yongHuDao.zhuCeYongHu(yongHuMing, miMa, shiJiNiCheng, shiJiSuShe);
        if (xinId <= 0) {
            fanHuiJson(response, false, "注册写入数据库失败，请稍后重试");
            return;
        }

        HttpSession session = request.getSession(true);
        session.setAttribute("yongHuId", xinId);
        session.setAttribute("yongHuMing", yongHuMing);
        session.setAttribute("niCheng", shiJiNiCheng);
        fanHuiJson(response, true, "注册成功并已自动登录，欢迎 " + shiJiNiCheng + "！");
    }

    /** 退出登录：销毁服务器端 HttpSession */
    private void chuLiTuiChu(HttpServletRequest request, HttpServletResponse response) throws IOException {
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        fanHuiJson(response, true, "已安全退出登录");
    }

    /** 更新个人档案资料（仅允许修改当前 Session 登录用户自己的资料） */
    private void chuLiGengXinDangAn(HttpServletRequest request, HttpServletResponse response) throws SQLException, IOException {
        HttpSession session = request.getSession(false);
        Integer yongHuId = (session != null) ? (Integer) session.getAttribute("yongHuId") : null;
        if (yongHuId == null) {
            fanHuiJson(response, false, "请先登录宿主账号后再修改个人档案");
            return;
        }

        String niCheng = quZhi(request, "nickname");
        String suSheHao = quZhi(request, "dormRoom");
        String muBiaoBang = quZhi(request, "goal");
        String xuanYan = quZhi(request, "motto");

        if (niCheng.length() < 2 || niCheng.length() > 20) {
            fanHuiJson(response, false, "宿主昵称需为 2~20 个字符");
            return;
        }
        if (suSheHao.isEmpty()) suSheHao = "01号床位";
        if (muBiaoBang.isEmpty()) muBiaoBang = "冲刺成长历史总榜";

        boolean ok = yongHuDao.gengXinDangAn(yongHuId, niCheng, suSheHao, muBiaoBang, xuanYan);
        if (ok) {
            session.setAttribute("niCheng", niCheng);
            fanHuiJson(response, true, "宿主个人档案已保存");
        } else {
            fanHuiJson(response, false, "档案保存失败，未找到当前用户记录");
        }
    }

    private String quZhi(HttpServletRequest request, String name) {
        String v = request.getParameter(name);
        return v == null ? "" : v.trim();
    }

    private void fanHuiJson(HttpServletResponse response, boolean chengGong, String xiaoXi) throws IOException {
        String safeMsg = xiaoXi.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", " ");
        response.getWriter().write("{\"chengGong\":" + chengGong + ",\"xiaoXi\":\"" + safeMsg + "\"}");
    }
}

package edu.gzcc.servlet;

import edu.gzcc.dao.YeWuJiLuDao;
import edu.gzcc.dao.YongHuDao;
import edu.gzcc.model.LvYouJiLu;
import edu.gzcc.model.PaiHangXiang;
import edu.gzcc.model.RongYuJiLu;
import edu.gzcc.model.ShuiMianJiLu;
import edu.gzcc.model.XueXiJiLu;
import edu.gzcc.model.YongHu;
import edu.gzcc.model.YunDongJiLu;
import edu.gzcc.model.ZongHeJiLu;
import edu.gzcc.util.ShuJuKuGongJu;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.Map;

/**
 * 业务面板查询与 JSP 请求转发核心控制器（MVC 中的 Controller）
 * ------------------------------------------------------------
 * 浏览器点击宿舍热区、左侧导航、查询、排序、翻页按钮时，发送 GET /mianBan 请求；
 * 本 Servlet 根据 Session 识别身份 -> 调用 DAO 执行 JDBC 查询 MySQL -> 封装 JavaBean/List
 * -> 存入 Request 属性 -> 请求转发至受保护的 /WEB-INF/views/*.jsp（由 EL + JSTL 渲染返回）。
 */
@WebServlet("/mianBan")
public class MianBanServlet extends HttpServlet {

    private static final int MEI_YE_TIAO_SHU = 6;
    private final YongHuDao yongHuDao = new YongHuDao();
    private final YeWuJiLuDao jiLuDao = new YeWuJiLuDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        response.setCharacterEncoding("UTF-8");

        String moKuai = quCanShu(request, "moKuai", "profile");
        String guanJianCi = quCanShu(request, "guanJianCi", "");
        String shaiXuan = quCanShu(request, "shaiXuan", "all");
        String paiXu = quCanShu(request, "paiXu", "date_desc");
        int yeMa = Math.max(1, ShuJuKuGongJu.jieXiZhengShu(request.getParameter("yeMa"), 1));

        // 从 Session 获取当前登录用户 ID（绝不信任前端传入的 userId）
        HttpSession session = request.getSession(false);
        Integer yongHuId = (session != null) ? (Integer) session.getAttribute("yongHuId") : null;

        // 公共属性传递给 JSP（供表单默认值、查询条件回显、分页按钮使用）
        request.setAttribute("jinTian", LocalDate.now().toString());
        request.setAttribute("guanJianCi", guanJianCi);
        request.setAttribute("shaiXuan", shaiXuan);
        request.setAttribute("paiXu", paiXu);
        request.setAttribute("yeMa", yeMa);
        request.setAttribute("yiDengLu", yongHuId != null);

        try {
            switch (moKuai) {
                case "profile":
                    chuLiGeRenDangAn(request, yongHuId, guanJianCi, shaiXuan, paiXu, yeMa);
                    request.getRequestDispatcher("/WEB-INF/views/dangAn.jsp").forward(request, response);
                    break;
                case "rank":
                    chuLiPaiHangBang(request, yongHuId, guanJianCi, paiXu);
                    request.getRequestDispatcher("/WEB-INF/views/paiHang.jsp").forward(request, response);
                    break;
                case "study":
                    chuLiXueXi(request, yongHuId, guanJianCi, shaiXuan, paiXu, yeMa);
                    request.getRequestDispatcher("/WEB-INF/views/xueXi.jsp").forward(request, response);
                    break;
                case "sport":
                    chuLiYunDong(request, yongHuId, guanJianCi, shaiXuan, paiXu, yeMa);
                    request.getRequestDispatcher("/WEB-INF/views/yunDong.jsp").forward(request, response);
                    break;
                case "travel":
                    chuLiLvYou(request, yongHuId, guanJianCi, shaiXuan, paiXu, yeMa);
                    request.getRequestDispatcher("/WEB-INF/views/lvYou.jsp").forward(request, response);
                    break;
                case "sleep":
                    chuLiShuiMian(request, yongHuId, guanJianCi, shaiXuan, paiXu, yeMa);
                    request.getRequestDispatcher("/WEB-INF/views/shuiMian.jsp").forward(request, response);
                    break;
                case "honors":
                    chuLiRongYuQiang(request, yongHuId, guanJianCi, shaiXuan, paiXu);
                    request.getRequestDispatcher("/WEB-INF/views/rongYu.jsp").forward(request, response);
                    break;
                case "rules":
                    request.getRequestDispatcher("/WEB-INF/views/guiZe.jsp").forward(request, response);
                    break;
                case "auth":
                    request.setAttribute("moRenTab", quCanShu(request, "tab", "login"));
                    request.getRequestDispatcher("/WEB-INF/views/dengLu.jsp").forward(request, response);
                    break;
                default:
                    response.sendError(HttpServletResponse.SC_NOT_FOUND, "未知模块：" + moKuai);
            }
        } catch (SQLException e) {
            throw new ServletException("查询数据库失败：" + e.getMessage(), e);
        }
    }

    /** 1. 个人档案面板：查询宿主档案、四维能力统计、6 枚成就状态、个人全部成长明细 */
    private void chuLiGeRenDangAn(HttpServletRequest request, Integer yongHuId,
                                  String guanJianCi, String shaiXuan, String paiXu, int yeMa) throws SQLException {
        if (yongHuId == null) {
            request.setAttribute("zongTiaoShu", 0);
            request.setAttribute("zongYeShu", 1);
            request.setAttribute("zongMingXi", Collections.emptyList());
            return;
        }
        YongHu yongHu = yongHuDao.anIdChaXunDaiTongJi(yongHuId);
        int[] zongShu = new int[1];
        List<ZongHeJiLu> zongMingXi = yongHuDao.chaXunGeRenZongMingXi(
                yongHuId, guanJianCi, shaiXuan, paiXu, yeMa, MEI_YE_TIAO_SHU, zongShu);
        int zongYeShu = Math.max(1, (int) Math.ceil(zongShu[0] * 1.0 / MEI_YE_TIAO_SHU));

        request.setAttribute("yongHu", yongHu);
        request.setAttribute("zongMingXi", zongMingXi);
        request.setAttribute("zongTiaoShu", zongShu[0]);
        request.setAttribute("zongYeShu", zongYeShu);
    }

    /** 2. 五大排行榜面板：聚合所有宿主记录生成榜单，并找出当前登录宿主的实时排名 */
    private void chuLiPaiHangBang(HttpServletRequest request, Integer yongHuId,
                                  String guanJianCi, String paiXu) throws SQLException {
        String bangDan = quCanShu(request, "bangDan", "total");
        if (!"sleep".equals(bangDan) && !"free".equals(bangDan)
                && !"travel".equals(bangDan) && !"study".equals(bangDan)) {
            bangDan = "total";
        }
        String bangPaiXu = "recent_desc".equals(paiXu) ? "recent_desc" : "exp_desc";

        List<PaiHangXiang> bangDanLieBiao = jiLuDao.chaXunPaiHangBang(bangDan, guanJianCi, bangPaiXu);
        // 查全量无关键词榜单用于领奖台与我的排名展示
        List<PaiHangXiang> quanLiangBang = guanJianCi.isEmpty()
                ? bangDanLieBiao
                : jiLuDao.chaXunPaiHangBang(bangDan, "", "exp_desc");

        PaiHangXiang guanJun = quanLiangBang.size() >= 1 ? quanLiangBang.get(0) : null;
        PaiHangXiang yaJun = quanLiangBang.size() >= 2 ? quanLiangBang.get(1) : null;
        PaiHangXiang jiJun = quanLiangBang.size() >= 3 ? quanLiangBang.get(2) : null;

        PaiHangXiang woDePaiMing = null;
        if (yongHuId != null) {
            for (PaiHangXiang xiang : quanLiangBang) {
                if (xiang.getYongHuId() == yongHuId) {
                    woDePaiMing = xiang;
                    break;
                }
            }
        }

        request.setAttribute("bangDan", bangDan);
        request.setAttribute("paiXu", bangPaiXu);
        request.setAttribute("bangDanLieBiao", bangDanLieBiao);
        request.setAttribute("guanJun", guanJun);
        request.setAttribute("yaJun", yaJun);
        request.setAttribute("jiJun", jiJun);
        request.setAttribute("woDePaiMing", woDePaiMing);
    }

    /** 3. 学习系统面板 */
    private void chuLiXueXi(HttpServletRequest request, Integer yongHuId,
                            String guanJianCi, String shaiXuan, String paiXu, int yeMa) throws SQLException {
        if (yongHuId == null) {
            request.setAttribute("jiLuLieBiao", Collections.emptyList());
            request.setAttribute("zongTiaoShu", 0);
            request.setAttribute("zongYeShu", 1);
            return;
        }
        Map<String, Integer> tongJi = jiLuDao.tongJiXueXi(yongHuId);
        int[] zongShu = new int[1];
        List<XueXiJiLu> lieBiao = jiLuDao.chaXunXueXi(yongHuId, guanJianCi, shaiXuan, paiXu, yeMa, MEI_YE_TIAO_SHU, zongShu);
        int zongYeShu = Math.max(1, (int) Math.ceil(zongShu[0] * 1.0 / MEI_YE_TIAO_SHU));

        request.setAttribute("tongJi", tongJi);
        request.setAttribute("jiLuLieBiao", lieBiao);
        request.setAttribute("zongTiaoShu", zongShu[0]);
        request.setAttribute("zongYeShu", zongYeShu);
    }

    /** 4. 运动系统面板 */
    private void chuLiYunDong(HttpServletRequest request, Integer yongHuId,
                              String guanJianCi, String shaiXuan, String paiXu, int yeMa) throws SQLException {
        if (yongHuId == null) {
            request.setAttribute("jiLuLieBiao", Collections.emptyList());
            request.setAttribute("zongTiaoShu", 0);
            request.setAttribute("zongYeShu", 1);
            return;
        }
        Map<String, Integer> tongJi = jiLuDao.tongJiYunDong(yongHuId);
        int[] zongShu = new int[1];
        List<YunDongJiLu> lieBiao = jiLuDao.chaXunYunDong(yongHuId, guanJianCi, shaiXuan, paiXu, yeMa, MEI_YE_TIAO_SHU, zongShu);
        int zongYeShu = Math.max(1, (int) Math.ceil(zongShu[0] * 1.0 / MEI_YE_TIAO_SHU));

        request.setAttribute("tongJi", tongJi);
        request.setAttribute("jiLuLieBiao", lieBiao);
        request.setAttribute("zongTiaoShu", zongShu[0]);
        request.setAttribute("zongYeShu", zongYeShu);
    }

    /** 5. 旅游系统面板 */
    private void chuLiLvYou(HttpServletRequest request, Integer yongHuId,
                            String guanJianCi, String shaiXuan, String paiXu, int yeMa) throws SQLException {
        if (yongHuId == null) {
            request.setAttribute("jiLuLieBiao", Collections.emptyList());
            request.setAttribute("zongTiaoShu", 0);
            request.setAttribute("zongYeShu", 1);
            return;
        }
        Map<String, Integer> tongJi = jiLuDao.tongJiLvYou(yongHuId);
        int[] zongShu = new int[1];
        List<LvYouJiLu> lieBiao = jiLuDao.chaXunLvYou(yongHuId, guanJianCi, shaiXuan, paiXu, yeMa, MEI_YE_TIAO_SHU, zongShu);
        int zongYeShu = Math.max(1, (int) Math.ceil(zongShu[0] * 1.0 / MEI_YE_TIAO_SHU));

        request.setAttribute("tongJi", tongJi);
        request.setAttribute("jiLuLieBiao", lieBiao);
        request.setAttribute("zongTiaoShu", zongShu[0]);
        request.setAttribute("zongYeShu", zongYeShu);
    }

    /** 6. 睡眠管理系统面板（含近 7 天睡眠趋势柱状图数据） */
    private void chuLiShuiMian(HttpServletRequest request, Integer yongHuId,
                               String guanJianCi, String shaiXuan, String paiXu, int yeMa) throws SQLException {
        if (yongHuId == null) {
            request.setAttribute("jiLuLieBiao", Collections.emptyList());
            request.setAttribute("quShiLieBiao", Collections.emptyList());
            request.setAttribute("zongTiaoShu", 0);
            request.setAttribute("zongYeShu", 1);
            return;
        }
        Map<String, Object> tongJi = jiLuDao.tongJiShuiMian(yongHuId);
        List<ShuiMianJiLu> quShiLieBiao = jiLuDao.chaXunJinQiShuiMianQuShi(yongHuId);
        int[] zongShu = new int[1];
        List<ShuiMianJiLu> lieBiao = jiLuDao.chaXunShuiMian(yongHuId, guanJianCi, shaiXuan, paiXu, yeMa, MEI_YE_TIAO_SHU, zongShu);
        int zongYeShu = Math.max(1, (int) Math.ceil(zongShu[0] * 1.0 / MEI_YE_TIAO_SHU));

        request.setAttribute("tongJi", tongJi);
        request.setAttribute("quShiLieBiao", quShiLieBiao);
        request.setAttribute("jiLuLieBiao", lieBiao);
        request.setAttribute("zongTiaoShu", zongShu[0]);
        request.setAttribute("zongYeShu", zongYeShu);
    }

    /** 7. 荣誉墙（奖状相册）面板：查询宿主全部获奖证书与赛事成绩相册 */
    private void chuLiRongYuQiang(HttpServletRequest request, Integer yongHuId,
                                  String guanJianCi, String shaiXuan, String paiXu) throws SQLException {
        if (yongHuId == null) {
            request.setAttribute("rongYuLieBiao", Collections.emptyList());
            return;
        }
        String rongYuPaiXu = ("date_asc".equals(paiXu) || "level_desc".equals(paiXu)) ? paiXu : "date_desc";
        Map<String, Integer> tongJi = jiLuDao.tongJiRongYu(yongHuId);
        List<RongYuJiLu> lieBiao = jiLuDao.chaXunRongYu(yongHuId, guanJianCi, shaiXuan, rongYuPaiXu);
        request.setAttribute("paiXu", rongYuPaiXu);
        request.setAttribute("tongJi", tongJi);
        request.setAttribute("rongYuLieBiao", lieBiao);
    }

    private String quCanShu(HttpServletRequest request, String mingCheng, String moRen) {
        String zhi = request.getParameter(mingCheng);
        return (zhi == null || zhi.trim().isEmpty()) ? moRen : zhi.trim();
    }
}

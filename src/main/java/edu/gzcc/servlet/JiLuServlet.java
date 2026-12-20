package edu.gzcc.servlet;

import edu.gzcc.dao.YeWuJiLuDao;
import edu.gzcc.model.LvYouJiLu;
import edu.gzcc.model.RongYuJiLu;
import edu.gzcc.model.ShuiMianJiLu;
import edu.gzcc.model.XueXiJiLu;
import edu.gzcc.model.YunDongJiLu;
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

/**
 * 四大核心生活系统业务记录写入控制器（POST /jiLu）
 * ------------------------------------------------------------
 * 统一处理学习、运动、旅游、睡眠的：新增(add)、修改(update)、删除(delete)。
 * 严格从 HttpSession 获取当前登录 yongHuId，防止越权操作他人记录；
 * 每次写入均实时按统一规则重算经验值并持久化到 MySQL。
 */
@WebServlet("/jiLu")
public class JiLuServlet extends HttpServlet {

    private final YeWuJiLuDao jiLuDao = new YeWuJiLuDao();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        // 1. 强校验 Session 登录状态（参考手册 5.3 / 6.1 节）
        HttpSession session = request.getSession(false);
        Integer yongHuId = (session != null) ? (Integer) session.getAttribute("yongHuId") : null;
        if (yongHuId == null) {
            fanHuiJson(response, false, "请先登录后再新增、修改或删除记录");
            return;
        }

        String moKuai = quZhi(request, "moKuai");
        String caoZuo = quZhi(request, "caoZuo"); // add / update / delete

        try {
            switch (moKuai) {
                case "study":
                    chuLiXueXi(request, response, yongHuId, caoZuo);
                    break;
                case "sport":
                    chuLiYunDong(request, response, yongHuId, caoZuo);
                    break;
                case "travel":
                    chuLiLvYou(request, response, yongHuId, caoZuo);
                    break;
                case "sleep":
                    chuLiShuiMian(request, response, yongHuId, caoZuo);
                    break;
                case "honors":
                    chuLiRongYu(request, response, yongHuId, caoZuo);
                    break;
                default:
                    fanHuiJson(response, false, "未知业务模块：" + moKuai);
            }
        } catch (SQLException e) {
            throw new ServletException("写入 MySQL 业务记录失败：" + e.getMessage(), e);
        }
    }

    /** 学习记录 增/改/删 */
    private void chuLiXueXi(HttpServletRequest req, HttpServletResponse resp, int yongHuId, String caoZuo)
            throws SQLException, IOException {
        if ("delete".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            boolean ok = id > 0 && jiLuDao.shanChuXueXi(id, yongHuId);
            fanHuiJson(resp, ok, ok ? "学习记录已删除，经验值与排名已同步重算" : "删除失败，记录不存在或无权限");
            return;
        }

        String keChengMing = quZhi(req, "title");
        String fenLei = quZhi(req, "category");
        int shiChang = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("duration"), -1);
        String riQi = quRiQi(req, "studyDate");
        String beiZhu = quZhi(req, "note");

        if (keChengMing.isEmpty()) { fanHuiJson(resp, false, "请填写学习内容或课程名称"); return; }
        if (shiChang < 5 || shiChang > 600) { fanHuiJson(resp, false, "学习时长需在 5 ~ 600 分钟之间"); return; }

        XueXiJiLu jiLu = new XueXiJiLu();
        jiLu.setYongHuId(yongHuId);
        jiLu.setKeChengMing(keChengMing);
        jiLu.setFenLei(fenLei.isEmpty() ? "专业课程" : fenLei);
        jiLu.setShiChang(shiChang);
        jiLu.setJingYanZhi(ShuJuKuGongJu.jiSuanXueXiJingYan(shiChang));
        jiLu.setJiLuRiQi(riQi);
        jiLu.setBeiZhu(beiZhu);

        if ("update".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            jiLu.setId(id);
            boolean ok = id > 0 && jiLuDao.xiuGaiXueXi(jiLu);
            fanHuiJson(resp, ok, ok ? "学习记录修改成功（学识经验 +" + jiLu.getJingYanZhi() + "）" : "修改失败，记录不存在或无权限");
        } else {
            boolean ok = jiLuDao.xinZengXueXi(jiLu);
            fanHuiJson(resp, ok, ok ? "学习打卡成功，获得 +" + jiLu.getJingYanZhi() + " 学识经验！" : "新增学习记录失败");
        }
    }

    /** 运动记录 增/改/删 */
    private void chuLiYunDong(HttpServletRequest req, HttpServletResponse resp, int yongHuId, String caoZuo)
            throws SQLException, IOException {
        if ("delete".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            boolean ok = id > 0 && jiLuDao.shanChuYunDong(id, yongHuId);
            fanHuiJson(resp, ok, ok ? "运动记录已删除，体能经验已同步重算" : "删除失败，记录不存在或无权限");
            return;
        }

        String xiangMu = quZhi(req, "sportType");
        int shiChang = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("duration"), -1);
        String riQi = quRiQi(req, "sportDate");
        String beiZhu = quZhi(req, "note");

        if (shiChang < 5 || shiChang > 360) { fanHuiJson(resp, false, "运动时长需在 5 ~ 360 分钟之间"); return; }

        YunDongJiLu jiLu = new YunDongJiLu();
        jiLu.setYongHuId(yongHuId);
        jiLu.setXiangMu(xiangMu.isEmpty() ? "篮球" : xiangMu);
        jiLu.setShiChang(shiChang);
        jiLu.setReLiang(ShuJuKuGongJu.jiSuanYunDongReLiang(shiChang));
        jiLu.setJingYanZhi(ShuJuKuGongJu.jiSuanYunDongJingYan(shiChang));
        jiLu.setJiLuRiQi(riQi);
        jiLu.setBeiZhu(beiZhu);

        if ("update".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            jiLu.setId(id);
            boolean ok = id > 0 && jiLuDao.xiuGaiYunDong(jiLu);
            fanHuiJson(resp, ok, ok ? "运动记录修改成功（体能经验 +" + jiLu.getJingYanZhi() + "）" : "修改失败，记录不存在或无权限");
        } else {
            boolean ok = jiLuDao.xinZengYunDong(jiLu);
            fanHuiJson(resp, ok, ok ? "运动打卡成功，获得 +" + jiLu.getJingYanZhi() + " 体能经验！" : "新增运动记录失败");
        }
    }

    /** 旅游记录 增/改/删 */
    private void chuLiLvYou(HttpServletRequest req, HttpServletResponse resp, int yongHuId, String caoZuo)
            throws SQLException, IOException {
        if ("delete".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            boolean ok = id > 0 && jiLuDao.shanChuLvYou(id, yongHuId);
            fanHuiJson(resp, ok, ok ? "旅游记录已删除，探索经验已同步重算" : "删除失败，记录不存在或无权限");
            return;
        }

        String muDiDi = quZhi(req, "destination");
        String zhuangTai = "plan".equals(quZhi(req, "status")) ? "plan" : "done";
        String riQi = quRiQi(req, "travelDate");
        String beiZhu = quZhi(req, "note");
        double feiYong = 0;
        String feiYongStr = quZhi(req, "cost");
        if (!feiYongStr.isEmpty()) {
            try {
                feiYong = Double.parseDouble(feiYongStr);
            } catch (NumberFormatException e) {
                fanHuiJson(resp, false, "旅行预算/费用请输入有效数字");
                return;
            }
            if (feiYong < 0) {
                fanHuiJson(resp, false, "旅行预算/费用不能为负数");
                return;
            }
        }
        if (muDiDi.isEmpty()) { fanHuiJson(resp, false, "请填写旅游目的地"); return; }

        LvYouJiLu jiLu = new LvYouJiLu();
        jiLu.setYongHuId(yongHuId);
        jiLu.setMuDiDi(muDiDi);
        jiLu.setZhuangTai(zhuangTai);
        jiLu.setJiLuRiQi(riQi);
        jiLu.setFeiYong(feiYong);
        jiLu.setJingYanZhi(ShuJuKuGongJu.jiSuanLvYouJingYan(zhuangTai));
        jiLu.setBeiZhu(beiZhu);

        if ("update".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            jiLu.setId(id);
            boolean ok = id > 0 && jiLuDao.xiuGaiLvYou(jiLu);
            fanHuiJson(resp, ok, ok ? "旅游记录修改成功（探索经验 +" + jiLu.getJingYanZhi() + "）" : "修改失败，记录不存在或无权限");
        } else {
            boolean ok = jiLuDao.xinZengLvYou(jiLu);
            fanHuiJson(resp, ok, ok ? "旅游足迹保存成功（探索经验 +" + jiLu.getJingYanZhi() + "）！" : "新增旅游记录失败");
        }
    }

    /** 睡眠记录 增/改/删 */
    private void chuLiShuiMian(HttpServletRequest req, HttpServletResponse resp, int yongHuId, String caoZuo)
            throws SQLException, IOException {
        if ("delete".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            boolean ok = id > 0 && jiLuDao.shanChuShuiMian(id, yongHuId);
            fanHuiJson(resp, ok, ok ? "睡眠记录已删除，精力经验与趋势图已同步更新" : "删除失败，记录不存在或无权限");
            return;
        }

        String riQi = quRiQi(req, "sleepDate");
        String ruShui = quZhi(req, "bedTime");
        String qiChuang = quZhi(req, "wakeTime");
        String zhiLiang = quZhi(req, "quality");
        String beiZhu = quZhi(req, "note");

        ShuJuKuGongJu.ShuiMianJiSuanJieGuo jiSuan = ShuJuKuGongJu.jiSuanShuiMian(ruShui, qiChuang, zhiLiang);
        if (!jiSuan.heFa) {
            fanHuiJson(resp, false, jiSuan.cuoWuTiShi);
            return;
        }

        ShuiMianJiLu jiLu = new ShuiMianJiLu();
        jiLu.setYongHuId(yongHuId);
        jiLu.setJiLuRiQi(riQi);
        jiLu.setRuShuiShiJian(ruShui);
        jiLu.setQiChuangShiJian(qiChuang);
        jiLu.setShuiMianXiaoShi(jiSuan.xiaoShi);
        jiLu.setZhiLiang(zhiLiang.isEmpty() ? "良好安稳" : zhiLiang);
        jiLu.setZaoShuiDaBiao(jiSuan.zaoShuiDaBiao);
        jiLu.setJingYanZhi(jiSuan.jingYan);
        jiLu.setBeiZhu(beiZhu);

        if ("update".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            jiLu.setId(id);
            boolean ok = id > 0 && jiLuDao.xiuGaiShuiMian(jiLu);
            fanHuiJson(resp, ok, ok ? "睡眠记录修改成功（" + jiLu.getShuiMianXiaoShi() + "h · +" + jiLu.getJingYanZhi() + " 经验）" : "修改失败，记录不存在或无权限");
        } else {
            boolean ok = jiLuDao.xinZengShuiMian(jiLu);
            fanHuiJson(resp, ok, ok ? "睡眠打卡成功，获得 +" + jiLu.getJingYanZhi() + " 精力经验！" : "新增睡眠记录失败");
        }
    }

    /** 荣誉墙（奖状相册）新增 / 删除 */
    private void chuLiRongYu(HttpServletRequest req, HttpServletResponse resp, int yongHuId, String caoZuo)
            throws SQLException, IOException {
        if ("delete".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            boolean ok = id > 0 && jiLuDao.shanChuRongYu(id, yongHuId);
            fanHuiJson(resp, ok, ok ? "荣誉记录已从相册中移除" : "删除失败，记录不存在或无权限");
            return;
        }

        String mingCheng = quZhi(req, "mingCheng");
        String jiBie = quZhi(req, "jiBie");
        String riQi = quRiQi(req, "huoJiangRiQi");
        String danWei = quZhi(req, "faZhengDanWei");
        String tuPian = quZhi(req, "tuPianLuJing");
        String shuoMing = quZhi(req, "shuoMing");

        if (mingCheng.isEmpty()) {
            fanHuiJson(resp, false, "请填写奖项或荣誉证书名称");
            return;
        }
        if (!"省级".equals(jiBie) && !"校级".equals(jiBie) && !"院级".equals(jiBie) && !"体育赛事".equals(jiBie)) {
            jiBie = "校级";
        }
        // 安全校验图片相对路径，防止注入非法协议或越级路径
        if (!tuPian.isEmpty() && (!tuPian.startsWith("images/") || tuPian.contains(".."))) {
            tuPian = "";
        }

        RongYuJiLu jiLu = new RongYuJiLu();
        jiLu.setYongHuId(yongHuId);
        jiLu.setMingCheng(mingCheng);
        jiLu.setJiBie(jiBie);
        jiLu.setHuoJiangRiQi(riQi);
        jiLu.setFaZhengDanWei(danWei);
        jiLu.setTuPianLuJing(tuPian);
        jiLu.setShuoMing(shuoMing);

        if ("update".equals(caoZuo)) {
            int id = ShuJuKuGongJu.jieXiZhengShu(req.getParameter("id"), -1);
            jiLu.setId(id);
            boolean ok = id > 0 && jiLuDao.xiuGaiRongYu(jiLu);
            fanHuiJson(resp, ok, ok ? "荣誉证书信息已修改保存！" : "修改失败，记录不存在或无权限");
        } else {
            boolean ok = jiLuDao.xinZengRongYu(jiLu);
            fanHuiJson(resp, ok, ok ? "新荣誉已收入奖状相册！" : "保存荣誉记录失败");
        }
    }

    private String quZhi(HttpServletRequest req, String name) {
        String v = req.getParameter(name);
        return v == null ? "" : v.trim();
    }

    private String quRiQi(HttpServletRequest req, String name) {
        String v = quZhi(req, name);
        return v.matches("^\\d{4}-\\d{2}-\\d{2}$") ? v : LocalDate.now().toString();
    }

    private void fanHuiJson(HttpServletResponse resp, boolean chengGong, String xiaoXi) throws IOException {
        String safeMsg = xiaoXi.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", " ");
        resp.getWriter().write("{\"chengGong\":" + chengGong + ",\"xiaoXi\":\"" + safeMsg + "\"}");
    }
}

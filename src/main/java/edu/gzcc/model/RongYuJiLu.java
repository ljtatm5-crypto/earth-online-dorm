package edu.gzcc.model;

/**
 * 荣誉墙（奖状相册）实体 JavaBean（对应数据表 rong_yu_qiang）
 */
public class RongYuJiLu {

    private int id;
    private int yongHuId;
    private String mingCheng;       // 奖项或证书名称
    private String jiBie;           // 级别：省级 / 校级 / 院级 / 体育赛事
    private String huoJiangRiQi;    // 获奖日期（YYYY-MM-DD）
    private String faZhengDanWei;   // 颁奖单位或赛事名称
    private String tuPianLuJing;    // 证书图片相对路径（例如 images/honors/honor_01.jpg）
    private String shuoMing;        // 获奖详情与备注

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getYongHuId() {
        return yongHuId;
    }

    public void setYongHuId(int yongHuId) {
        this.yongHuId = yongHuId;
    }

    public String getMingCheng() {
        return mingCheng;
    }

    public void setMingCheng(String mingCheng) {
        this.mingCheng = mingCheng;
    }

    public String getJiBie() {
        return jiBie;
    }

    public void setJiBie(String jiBie) {
        this.jiBie = jiBie;
    }

    public String getHuoJiangRiQi() {
        return huoJiangRiQi;
    }

    public void setHuoJiangRiQi(String huoJiangRiQi) {
        this.huoJiangRiQi = huoJiangRiQi;
    }

    public String getFaZhengDanWei() {
        return faZhengDanWei;
    }

    public void setFaZhengDanWei(String faZhengDanWei) {
        this.faZhengDanWei = faZhengDanWei;
    }

    public String getTuPianLuJing() {
        return tuPianLuJing;
    }

    public void setTuPianLuJing(String tuPianLuJing) {
        this.tuPianLuJing = tuPianLuJing;
    }

    public String getShuoMing() {
        return shuoMing;
    }

    public void setShuoMing(String shuoMing) {
        this.shuoMing = shuoMing;
    }

    /** 根据荣誉级别返回对应的标签样式类名（供 JSP EL 动态着色） */
    public String getJiBieYangShi() {
        if ("省级".equals(jiBie)) return "honor-lvl-prov";
        if ("校级".equals(jiBie)) return "honor-lvl-school";
        if ("体育赛事".equals(jiBie)) return "honor-lvl-sport";
        return "honor-lvl-college";
    }
}

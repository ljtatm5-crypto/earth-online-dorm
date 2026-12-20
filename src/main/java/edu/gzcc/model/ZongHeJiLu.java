package edu.gzcc.model;

/**
 * 个人档案「全部成长记录总表」汇总行 JavaBean（由四大业务表 UNION ALL 查出）
 */
public class ZongHeJiLu {
    private String xiTongJian;
    private String xiTongMing;
    private String neiRongBiaoTi;
    private String liangHuaZhiBiao;
    private int jingYanZhi;
    private String jiLuRiQi;

    public String getXiTongJian() { return xiTongJian; }
    public void setXiTongJian(String xiTongJian) { this.xiTongJian = xiTongJian; }

    public String getXiTongMing() { return xiTongMing; }
    public void setXiTongMing(String xiTongMing) { this.xiTongMing = xiTongMing; }

    public String getNeiRongBiaoTi() { return neiRongBiaoTi; }
    public void setNeiRongBiaoTi(String neiRongBiaoTi) { this.neiRongBiaoTi = neiRongBiaoTi; }

    public String getLiangHuaZhiBiao() { return liangHuaZhiBiao; }
    public void setLiangHuaZhiBiao(String liangHuaZhiBiao) { this.liangHuaZhiBiao = liangHuaZhiBiao; }

    public int getJingYanZhi() { return jingYanZhi; }
    public void setJingYanZhi(int jingYanZhi) { this.jingYanZhi = jingYanZhi; }

    public String getJiLuRiQi() { return jiLuRiQi; }
    public void setJiLuRiQi(String jiLuRiQi) { this.jiLuRiQi = jiLuRiQi; }
}

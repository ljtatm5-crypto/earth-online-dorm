package edu.gzcc.model;

import edu.gzcc.util.ShuJuKuGongJu;

/**
 * 宿主排行榜单行 JavaBean（适用于成长历史总榜、睡神榜、自由神榜、旅行家榜、学霸榜）
 */
public class PaiHangXiang {
    private int paiMing;
    private int yongHuId;
    private String niCheng;
    private String suSheHao;
    private String fuZhiBiaoWenAn;
    private int zhuJingYan;
    private String zuiJinHuoYue;

    public int getPaiMing() { return paiMing; }
    public void setPaiMing(int paiMing) { this.paiMing = paiMing; }

    public int getYongHuId() { return yongHuId; }
    public void setYongHuId(int yongHuId) { this.yongHuId = yongHuId; }

    public String getNiCheng() { return niCheng; }
    public void setNiCheng(String niCheng) { this.niCheng = niCheng; }

    public String getSuSheHao() { return suSheHao; }
    public void setSuSheHao(String suSheHao) { this.suSheHao = suSheHao; }

    public String getFuZhiBiaoWenAn() { return fuZhiBiaoWenAn; }
    public void setFuZhiBiaoWenAn(String fuZhiBiaoWenAn) { this.fuZhiBiaoWenAn = fuZhiBiaoWenAn; }

    public int getZhuJingYan() { return zhuJingYan; }
    public void setZhuJingYan(int zhuJingYan) { this.zhuJingYan = zhuJingYan; }

    public String getZuiJinHuoYue() { return zuiJinHuoYue; }
    public void setZuiJinHuoYue(String zuiJinHuoYue) { this.zuiJinHuoYue = zuiJinHuoYue; }

    public int getDengJi() { return ShuJuKuGongJu.jiSuanDengJi(zhuJingYan); }
    public String getChengHao() { return ShuJuKuGongJu.huoQuChengHao(getDengJi()); }
}

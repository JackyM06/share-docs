"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Source = {
  title: string;
  url?: string;
};

type Slide = {
  id: string;
  section: string;
  label: string;
  sources?: Source[];
  content: React.ReactNode;
};

const asset = (name: string) => `/assets/jingyitong/${name}`;

const officialLaunch =
  "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1173903.html";
const official114Selection =
  "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1174492.html";
const official2016 =
  "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1171287.html";
const bankReport2015 =
  "https://static.cninfo.com.cn/finalpage/2015-08-26/1201495218.PDF";
const bankReport2016 =
  "https://static.cninfo.com.cn/finalpage/2017-04-26/1203390254.PDF";
const bankReport2019 =
  "https://static.cninfo.com.cn/finalpage/2020-04-28/1207648514.PDF";
const bankReport2020 =
  "https://static.cninfo.com.cn/finalpage/2021-04-30/1209879624.PDF";
const capitalInfo2011 =
  "https://www.hkexnews.hk/listedco/listconews/sehk/2012/0426/ltn201204261081.pdf";
const capitalInfo2018 =
  "https://www1.hkexnews.hk/listedco/listconews/sehk/2019/0429/ltn20190429515_c.pdf";
const healthCommission2022 =
  "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/202204/t20220419_2680571.html";
const medicalAccount2022 =
  "https://ybj.beijing.gov.cn/2020_zwfw/2020_cjwt/202208/t20220819_2796267.html";
const offline2023 =
  "https://www.bjmy.gov.cn/zwgk/ztbd/bmfw/bmxx/202304/t20230417_175336.html";
const platform114 =
  "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202304/t20230413_3031431.html";
const medicalFund2001 =
  "https://m.cpic.com.cn/c/2021-05-31/1813224.shtml";
const budget114 =
  "https://czj.beijing.gov.cn/zwxx/czyw/201912/t20191209_971200.html";
const budget114Report =
  "https://news.ifeng.com/a/20160304/47683946_0.shtml";
const chinaCityNews114 =
  "https://paper.people.com.cn/zgcsb/images/2022-05/02/20/zgcsb2022050220.pdf";
const sinaOperatingFee =
  "https://finance.sina.cn/2022-04-20/detail-imcwipii5334085.d.html";
const hospital114Integration =
  "https://zyj.beijing.gov.cn/zyyxw/201912/t20191219_1333609.html";
const hospitalMiniProgram =
  "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202012/t20201204_2157296.html";
const outpatientRules =
  "https://www.beijing.gov.cn/zhengce/zhengcefagui/202301/t20230131_2909194.html";
const zhihuFunding = "https://zhuanlan.zhihu.com/p/501948876";
const zhihuBank = "https://zhuanlan.zhihu.com/p/503275891";
const zhihuHospital = "https://zhuanlan.zhihu.com/p/619009460";
const nbdInvestigation = "https://www.nbd.com.cn/rss/toutiao/articles/2228631.html";
const stcnInvestigation = "https://stcn.com/article/detail/565998.html";

function Arrow() {
  return <span className="flow-arrow" aria-hidden="true">→</span>;
}

function SlideImage({
  src,
  alt,
  className = "",
  position,
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
}) {
  return (
    <img
      className={`slide-image ${className}`}
      src={src}
      alt={alt}
      draggable={false}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const slides: Slide[] = [
  {
    id: "cover",
    section: "开场",
    label: "封面",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="cover-grid cover-minimal">
        <div className="cover-copy">
          <h1>京医通</h1>
        </div>
        <div className="cover-photo image-shell">
          <SlideImage
            src={asset("kiosks-current.jpg")}
            alt="医院自助服务区内排列的京医通终端"
            position="54% center"
          />
          <span className="photo-index">01</span>
        </div>
      </div>
    ),
  },
  {
    id: "personal-opening",
    section: "入口变化",
    label: "入口悄悄变了",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="personal-opening">
        <SlideImage
          src={asset("kiosks-current.jpg")}
          alt="医院内的京医通自助终端"
          className="personal-photo"
        />
        <div className="personal-shade" />
        <div className="personal-copy">
          <p className="eyebrow eyebrow-light">2021 年，办了北京社保卡以后</p>
          <h2>我经历的<br />挂号入口变了</h2>
          <p>手机里的京医通逐渐消失，医院小程序和 114 接了上来。</p>
          <div className="personal-route" aria-label="我经历的挂号入口变化">
            <span>京医通</span><Arrow /><span>医院小程序</span><Arrow /><span>114</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "still-here",
    section: "一个疑问",
    label: "机器为什么还在",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="full-photo-question">
        <SlideImage
          src={asset("kiosks-current.jpg")}
          alt="仍摆放在医院内的京医通自助终端"
          className="full-bleed"
        />
        <div className="photo-shade" />
        <div className="question-copy">
          <p className="eyebrow eyebrow-light">直到我再次看到这些机器</p>
          <h2>京医通不是已经关停了吗？</h2>
          <p>为什么医院里还有这么多京医通设备？</p>
        </div>
      </div>
    ),
  },
  {
    id: "not-the-same-layer",
    section: "现场谜题",
    label: "下线的是哪一层",
    sources: [
      { title: "2023 年京医通线上预约挂号下线信息", url: offline2023 },
      { title: "设备照片：用户提供素材" },
    ],
    content: (
      <div className="slide-pad">
        <header className="slide-header">
          <p className="eyebrow">第一层答案</p>
          <h2>下线的是线上预约，不是整套京医通</h2>
        </header>
        <div className="evidence-split">
          <figure className="notice-card">
            <SlideImage
              src={asset("offline-notice-2023.png")}
              alt="2023年京医通线上预约挂号服务停止通知"
            />
            <figcaption>2023.04.24 · 线上预约挂号服务停止</figcaption>
          </figure>
          <div className="evidence-divider" aria-hidden="true">
            <span>但</span>
          </div>
          <figure className="kiosk-detail image-shell">
            <SlideImage
              src={asset("kiosk-card-selection.png")}
              alt="自助机仍提供社保卡与京医通卡选择"
              position="center 21%"
            />
            <figcaption>实体卡仍可继续在线下使用</figcaption>
          </figure>
        </div>
      </div>
    ),
  },
  {
    id: "layers",
    section: "认识系统",
    label: "京医通的四层结构",
    sources: [
      { title: "2012 年京医通启动资料", url: officialLaunch },
      { title: "原京医通平台架构图：用户提供素材" },
    ],
    content: (
      <div className="slide-pad layer-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">理解“为什么还在”</p>
          <h2>京医通从来都不只是一个 App</h2>
        </header>
        <div className="layer-stack" aria-label="京医通的四层结构">
          <div className="system-layer layer-online">
            <span className="layer-no">04</span>
            <strong>线上入口</strong>
            <span>公众号 · 预约挂号 · 报告查询</span>
          </div>
          <div className="system-layer layer-platform">
            <span className="layer-no">03</span>
            <strong>平台服务</strong>
            <span>账户 · 清算 · 客服 · 持续运营</span>
          </div>
          <div className="system-layer layer-hospital">
            <span className="layer-no">02</span>
            <strong>医院连接</strong>
            <span>HIS · 排班 · 收费 · 医保接口</span>
          </div>
          <div className="system-layer layer-physical">
            <span className="layer-no">01</span>
            <strong>物理设施</strong>
            <span>实体卡 · 自助机 · 读卡终端</span>
          </div>
        </div>
        <p className="layer-conclusion">
          App 可以一年内消失，装进医院的机器和接口可能再活十年。
        </p>
      </div>
    ),
  },
  {
    id: "problem-2012",
    section: "认识系统",
    label: "回到 2012",
    sources: [
      { title: "北京市医院管理局：启动京医通，优化医院服务流程", url: officialLaunch },
      { title: "历史排队照片：用户提供素材" },
    ],
    content: (
      <div className="history-grid">
        <figure className="history-photo image-shell">
          <SlideImage
            src={asset("hospital-queue.jpg")}
            alt="医院挂号收费窗口前排队的患者"
          />
          <figcaption>那时，看一次病往往意味着反复排队</figcaption>
        </figure>
        <div className="history-copy">
          <p className="eyebrow">回到 2012</p>
          <h2>它最先解决的，是反复排队</h2>
          <div className="journey-line" aria-label="传统就医流程">
            <span>建卡</span><Arrow /><span>挂号</span><Arrow /><span>缴费</span>
            <Arrow /><span>检查</span><Arrow /><span>再缴费</span>
          </div>
          <p className="body-large">
            面向非北京医保和外地患者，一张卡尝试解决跨院登记、就诊与支付。
          </p>
          <p className="fact-note">官方当时估算：约 40% 的门诊患者可能从中受益。</p>
        </div>
      </div>
    ),
  },
  {
    id: "success",
    section: "规模高点",
    label: "它曾成为主入口",
    sources: [
      { title: "北京银行 2019 年社会责任报告，第 25 页", url: bankReport2019 },
      { title: "西苑医院上线照片：用户提供素材" },
    ],
    content: (
      <div className="slide-pad success-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">2019 · 规模高点</p>
          <h2>它不是没人用，甚至一度成了主入口</h2>
        </header>
        <div className="metrics-layout">
          <div className="metrics">
            <div className="metric metric-primary">
              <strong>1,690<span>万</span></strong>
              <p>累计发卡</p>
            </div>
            <div className="metric">
              <strong>27<span>家</span></strong>
              <p>三甲医院</p>
            </div>
            <div className="metric">
              <strong>35<span>个</span></strong>
              <p>院部</p>
            </div>
          </div>
          <figure className="launch-photo image-shell">
            <SlideImage
              src={asset("launch-xiyuan-2013.jpg")}
              alt="西苑医院京医通项目上线仪式"
            />
            <figcaption>从一张卡，扩展为跨医院的统一入口</figcaption>
          </figure>
        </div>
        <p className="source-line">北京银行《2019 年社会责任报告》</p>
      </div>
    ),
  },
  {
    id: "who-pays",
    section: "第一次转折",
    label: "谁承担长期成本",
    content: (
      <div className="transition-slide">
        <div className="transition-orbit orbit-one" />
        <div className="transition-orbit orbit-two" />
        <p className="eyebrow eyebrow-light">用户规模解释不了它的退场</p>
        <h2>这么成功的系统，<br />为什么会没人继续买单？</h2>
        <p className="transition-answer">问题从“产品好不好用”，转向了“谁承担长期成本”。</p>
      </div>
    ),
  },
  {
    id: "actors",
    section: "谁在买单",
    label: "价值和成本的分布",
    sources: [
      { title: "2012 年京医通启动资料", url: officialLaunch },
      { title: "2022 年北京市卫健委回应", url: healthCommission2022 },
    ],
    content: (
      <div className="slide-pad actor-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">先看系统里的角色</p>
          <h2>它的价值和成本，被分散在不同主体手里</h2>
        </header>
        <div className="actor-map">
          <div className="actor-node actor-government">
            <span>公共部门 / 医院体系</span>
            <small>政策推动 · 医院入口 · 公共服务</small>
          </div>
          <div className="actor-node actor-bank">
            <span>北京银行</span>
            <small>出资建设 · 金融结算 · 医疗场景</small>
          </div>
          <div className="actor-center">
            <span className="actor-logo">京</span>
            <strong>京医通</strong>
          </div>
          <div className="actor-node actor-operator">
            <span>技术与运营方</span>
            <small>系统建设 · 医院接入 · 持续运维</small>
          </div>
          <div className="actor-node actor-patient">
            <span>患者</span>
            <small>使用服务 · 充值缴费 · 形成依赖</small>
          </div>
          <div className="actor-line line-one" />
          <div className="actor-line line-two" />
          <div className="actor-line line-three" />
          <div className="actor-line line-four" />
        </div>
        <p className="actor-footnote">
          技术角色也随阶段变化：2012 年早期 IT 服务商为首都信息；怡合春天后来负责线上系统运营。
        </p>
      </div>
    ),
  },
  {
    id: "bank-logic",
    section: "谁在买单",
    label: "北京银行的视角",
    sources: [
      { title: "2001 年医疗保险基金银行账户通知转载", url: medicalFund2001 },
      { title: "北京银行 2019 年社会责任报告", url: bankReport2019 },
      { title: "医保专用存折照片：用户提供素材" },
    ],
    content: (
      <div className="bank-grid">
        <div className="bank-copy">
          <p className="eyebrow">换到银行视角</p>
          <h2>北京银行买的，可能不只是软件</h2>
          <p className="body-large">
            基础设施投入可以换来医院结算、支付场景、对公关系，以及长期的客户触点。
          </p>
          <p className="inference-note">
            这是从公开合作结构得到的解释框架，不是北京银行公开披露的内部决策。
          </p>
        </div>
        <div className="bank-visual">
          <div className="value-ring ring-top">医院结算</div>
          <div className="value-ring ring-right">支付入口</div>
          <div className="value-ring ring-bottom">长期触点</div>
          <div className="value-ring ring-left">对公关系</div>
          <figure className="passbook image-shell">
            <SlideImage
              src={asset("medical-passbook.jpg")}
              alt="北京银行医保专用存折"
            />
          </figure>
        </div>
      </div>
    ),
  },
  {
    id: "timeline",
    section: "医疗金融主线",
    label: "一条更长的时间线",
    sources: [
      { title: "2001 年北京市基本医疗保险规定", url: "https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/201912/t20191218_1266138.html" },
      { title: "2001 年医疗保险基金银行账户通知转载", url: medicalFund2001 },
      { title: "2012 年京医通启动资料", url: officialLaunch },
      { title: "北京银行 2019 年社会责任报告", url: bankReport2019 },
    ],
    content: (
      <div className="slide-pad timeline-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">一条更长的时间线</p>
          <h2>京医通不是一次突然的跨界赞助</h2>
        </header>
        <div className="timeline" aria-label="北京银行参与北京医疗金融服务时间线">
          <div className="timeline-track" />
          <article className="timeline-event event-2001">
            <time>2001</time>
            <strong>医保金融基础设施</strong>
            <p>北京市商业银行参与医保基金结算、存储与个人账户服务</p>
          </article>
          <article className="timeline-event event-2012">
            <time>2012</time>
            <strong>京医通实体卡启动</strong>
            <p>医院、银行与技术服务共同改造线下就医流程</p>
          </article>
          <article className="timeline-event event-2015">
            <time>2015</time>
            <strong>进入移动互联网</strong>
            <p>“互联网+京医通”把预约和支付带到微信端</p>
          </article>
          <article className="timeline-event event-2019">
            <time>2019</time>
            <strong>成为重要入口</strong>
            <p>覆盖 27 家三甲医院，累计发卡 1,690 万张</p>
          </article>
        </div>
        <p className="timeline-thesis">它更像北京医疗金融基础设施长期演化中的一环。</p>
      </div>
    ),
  },
  {
    id: "erosion",
    section: "闭环失效",
    label: "入口分流与成本留存",
    sources: [
      { title: "北京市医保局：2022 年个人账户热点问题", url: medicalAccount2022 },
      { title: "2023 年北京 114 预约挂号平台升级", url: platform114 },
    ],
    content: (
      <div className="slide-pad erosion-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">环境变了</p>
          <h2>入口价值下降，维护责任却没有变轻</h2>
        </header>
        <div className="worlds">
          <section className="old-world">
            <span className="world-label">早期路径</span>
            <div className="old-path">
              <span>患者</span><Arrow /><span>京医通</span><Arrow /><span>医院</span>
            </div>
            <p>入口集中，资金与服务链路相对清晰</p>
          </section>
          <section className="new-world">
            <span className="world-label">后来的路径</span>
            <div className="channel-cloud">
              <span>微信支付</span><span>支付宝</span><span>医保电子凭证</span>
              <span>114</span><span>京通</span><span>医院平台</span>
            </div>
            <p>入口被拆散，金融与战略价值被持续分流</p>
          </section>
        </div>
        <div className="cost-rail">
          <span>医院接口</span><span>安全</span><span>客服</span><span>政策适配</span><span>7×24 运维</span>
          <strong>这些成本没有消失</strong>
        </div>
      </div>
    ),
  },
  {
    id: "conflict-2022",
    section: "冲突公开化",
    label: "商业纠纷公开化",
    sources: [
      { title: "北京市卫健委：网传京医通将停运回应", url: healthCommission2022 },
      { title: "停运通知与新闻画面：用户提供素材" },
    ],
    content: (
      <div className="slide-pad conflict-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">2022 · 风险第一次暴露</p>
          <h2>商业纠纷，撞上了公共服务底线</h2>
        </header>
        <div className="conflict-layout">
          <div className="conflict-images">
            <figure className="notice-tall image-shell">
              <SlideImage
                src={asset("crisis-notice-2022.png")}
                alt="怡合春天2022年京医通停运通知"
              />
            </figure>
            <figure className="news-frame image-shell">
              <SlideImage
                src={asset("cctv-crisis-2022.jpg")}
                alt="央视报道京医通线上系统将保障正常运行"
              />
            </figure>
          </div>
          <div className="evidence-levels">
            <article className="evidence-level confirmed">
              <span>已确认</span>
              <p>线上运营方怡合春天与出资建设方北京银行存在纠纷。</p>
            </article>
            <article className="evidence-level claimed">
              <span>当事方主张</span>
              <p>“七年未获得资金支持、垫资数亿元”来自怡合春天一方。</p>
            </article>
            <article className="evidence-level unknown">
              <span>公开资料不足</span>
              <p>完整合同、具体金额与最终法律责任并未公开确认。</p>
            </article>
          </div>
        </div>
        <blockquote>先保证公众还能就医，再推动双方依法解决纠纷。</blockquote>
      </div>
    ),
  },
  {
    id: "migration-2023",
    section: "服务迁移",
    label: "新入口承接服务",
    sources: [
      { title: "2023 年京医通线上预约挂号下线信息", url: offline2023 },
      { title: "北京 114 预约挂号平台升级", url: platform114 },
      { title: "京通挂号指引截图：用户提供素材" },
    ],
    content: (
      <div className="slide-pad migration-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">2023 · 旧模式没有被继续修补</p>
          <h2>线上入口被迁移，院内资产继续留下</h2>
        </header>
        <div className="migration-flow">
          <figure className="migration-notice image-shell">
            <SlideImage
              src={asset("offline-notice-2023.png")}
              alt="京医通线上预约挂号停止通知"
            />
          </figure>
          <div className="migration-arrow" aria-hidden="true">
            <span>服务迁移</span>
            <b>→</b>
          </div>
          <div className="new-entry">
            <figure className="phone-shot image-shell">
              <SlideImage
                src={asset("mini-program-guide.png")}
                alt="京通小程序挂号指引"
              />
            </figure>
            <div className="entry-list">
              <span>北京 114</span>
              <span>京通</span>
              <span>医院公众号 / App / 小程序</span>
            </div>
          </div>
        </div>
        <div className="migration-footer">
          <span>线上统一预约退出</span>
          <span className="still">实体卡与部分院内设施仍继续使用</span>
        </div>
      </div>
    ),
  },
  {
    id: "ending",
    section: "回到技术团队",
    label: "基础设施问题",
    content: (
      <div className="ending-slide">
        <p className="eyebrow">最后留下的，不只是几台机器</p>
        <h2>越成功，越不像一个普通产品</h2>
        <div className="paradox-flow" aria-label="公共基础设施悖论">
          <span>用户变多</span><Arrow /><span>依赖变强</span><Arrow />
          <span>越来越不能停</span><Arrow /><span>维护成本上升</span>
        </div>
        <div className="ending-question">
          <strong>我们维护的哪些系统，已经悄悄变成了基础设施？</strong>
          <div className="question-list">
            <span>谁为长期维护买单？</span>
            <span>核心团队消失后怎么办？</span>
            <span>退出和迁移机制在哪里？</span>
          </div>
        </div>
      </div>
    ),
  },
];

const storySlides: Slide[] = [
  {
    id: "cover",
    section: "开场",
    label: "京医通",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="cover-grid cover-minimal">
        <div className="cover-copy"><h1>京医通</h1></div>
        <div className="cover-photo image-shell">
          <SlideImage src={asset("kiosks-current.jpg")} alt="医院内排列的京医通终端" position="54% center" />
          <span className="photo-index">01</span>
        </div>
      </div>
    ),
  },
  {
    id: "personal-opening",
    section: "入口变化",
    label: "入口悄悄变了",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="personal-opening">
        <SlideImage src={asset("kiosks-current.jpg")} alt="医院内的京医通自助终端" className="personal-photo" />
        <div className="personal-shade" />
        <div className="personal-copy">
          <p className="eyebrow eyebrow-light">2021 年，我办了北京社保卡</p>
          <h2>手机里的<br />挂号入口也换了</h2>
          <p>后来每次看病，京医通越来越少出现，医院小程序和 114 接了上来。</p>
          <div className="personal-route" aria-label="我经历的手机挂号入口变化">
            <span>京医通</span><Arrow /><span>医院小程序</span><Arrow /><span>114</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "still-here",
    section: "一个疑问",
    label: "机器为什么还在",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="full-photo-question">
        <SlideImage src={asset("kiosks-current.jpg")} alt="仍摆放在医院内的京医通自助终端" className="full-bleed" />
        <div className="photo-shade" />
        <div className="question-copy">
          <p className="eyebrow eyebrow-light">直到后来，我又在医院里见到它</p>
          <h2>京医通不是已经关停了吗？</h2>
          <p>为什么医院里还有这么多京医通设备？</p>
        </div>
      </div>
    ),
  },
  {
    id: "not-the-same-layer",
    section: "第一层答案",
    label: "关停的是哪一层",
    sources: [
      { title: "2023 年京医通线上预约挂号下线信息", url: offline2023 },
      { title: "设备照片：用户提供素材" },
    ],
    content: (
      <div className="slide-pad">
        <header className="slide-header"><p className="eyebrow">我先找到 2023 年的下线通知</p><h2>通知里停的是线上预约，不是整套京医通</h2></header>
        <div className="evidence-split">
          <figure className="notice-card">
            <SlideImage src={asset("offline-notice-2023.png")} alt="京医通线上预约挂号服务停止通知" />
            <figcaption>公众号中的预约服务正式下线</figcaption>
          </figure>
          <div className="evidence-divider" aria-hidden="true"><span>但</span></div>
          <figure className="kiosk-detail image-shell">
            <SlideImage src={asset("kiosk-card-selection.png")} alt="自助机仍显示社保卡与京医通卡入口" position="center 21%" />
            <figcaption>实体卡、机器和院内接口仍在</figcaption>
          </figure>
        </div>
      </div>
    ),
  },
  {
    id: "two-systems",
    section: "从头理解",
    label: "114 与京医通",
    sources: [
      { title: "北京市卫生部门：114 平台遴选说明", url: official114Selection },
      { title: "北京市医院管理局：京医通启动资料", url: officialLaunch },
    ],
    content: (
      <div className="slide-pad dual-system-slide">
        <header className="slide-header compact-header"><p className="eyebrow">我原以为：114 取代了京医通</p><h2>但它们一开始解决的是两件事</h2></header>
        <div className="dual-system-grid">
          <section className="system-card system-114">
            <div className="system-copy"><time>2011</time><strong>114</strong><p>把不同医院的号源放到一个入口</p><div className="system-question">先解决：去哪里看？</div></div>
            <figure className="system-visual phone-visual"><SlideImage src={asset("114-platform-official.jpg")} alt="北京市统一预约挂号平台页面" /></figure>
          </section>
          <div className="system-plus">+</div>
          <section className="system-card system-jyt">
            <div className="system-copy"><time>2012</time><strong>京医通</strong><p>让非北京医保患者跨院建卡与支付</p><div className="system-question">再解决：到了医院怎么办？</div></div>
            <figure className="system-visual card-visual"><SlideImage src={asset("jingyitong-card.jpg")} alt="京医通实体卡" /></figure>
          </section>
        </div>
        <p className="dual-conclusion">一次就医，原本可以先用 114 找号，再用京医通完成院内流程。</p>
      </div>
    ),
  },
  {
    id: "card-2012",
    section: "第一套京医通",
    label: "它最早是一张卡",
    sources: [
      { title: "北京市医院管理局：京医通启动资料", url: officialLaunch },
      { title: "历史排队与实体卡照片：用户提供素材" },
    ],
    content: (
      <div className="card-history-grid">
        <figure className="card-history-photo image-shell"><SlideImage src={asset("hospital-queue.jpg")} alt="医院窗口前排队的患者" /></figure>
        <div className="card-history-copy">
          <p className="eyebrow">2012 · 北京友谊医院</p>
          <h2>京医通最早是一张卡</h2>
          <div className="journey-line"><span>建卡</span><Arrow /><span>挂号</span><Arrow /><span>缴费</span><Arrow /><span>检查</span></div>
          <p className="body-large">主要面向非北京医保和外地患者，让一张实名卡在不同市属医院使用。</p>
          <div className="card-fact"><b>约 40%</b><span>当时市属医院门诊患者可能从中受益</span></div>
        </div>
        <figure className="floating-card image-shell"><SlideImage src={asset("jingyitong-card.jpg")} alt="京医通实体卡" /></figure>
      </div>
    ),
  },
  {
    id: "bank-prehistory",
    section: "为什么是银行",
    label: "更早的医保关系",
    sources: [
      { title: "2001 年医疗保险基金银行账户通知转载", url: medicalFund2001 },
      { title: "北京银行 2020 年社会责任报告", url: bankReport2020 },
      { title: "医保专用存折照片：用户提供素材" },
    ],
    content: (
      <div className="bank-grid">
        <div className="bank-copy">
          <p className="eyebrow">接着，我有了第二个问题</p>
          <h2>为什么一张就诊卡，要由北京银行来做？</h2>
          <p className="body-large">答案要往前追到 2001 年：北京市商业银行被委托承担医保基金结算和存储。医保存折、社保卡和医院实时结算，早已把银行、患者与医院连接在一起。</p>
          <p className="inference-note">京医通更像这条医疗金融基础设施向非医保患者的一次外延。</p>
        </div>
        <div className="bank-visual">
          <div className="value-ring ring-top">医保基金</div><div className="value-ring ring-right">医院结算</div>
          <div className="value-ring ring-bottom">居民账户</div><div className="value-ring ring-left">社保卡</div>
          <figure className="passbook image-shell"><SlideImage src={asset("medical-passbook.jpg")} alt="北京银行医保专用存折" /></figure>
        </div>
      </div>
    ),
  },
  {
    id: "first-generation",
    section: "第一套京医通",
    label: "一张卡怎样落进医院",
    sources: [
      { title: "首都信息 2011 年年报", url: capitalInfo2011 },
      { title: "北京市医院管理局：京医通启动资料", url: officialLaunch },
    ],
    content: (
      <div className="slide-pad generation-slide">
        <header className="slide-header compact-header"><p className="eyebrow">我继续查 2012 年的合作名单</p><h2>最初的技术服务商，其实不是怡合春天</h2></header>
        <div className="generation-flow">
          <article><div className="actor-mark actor-medical">医</div><span>医疗管理部门</span><p>组织市属医院<br />推动流程统一</p></article><Arrow />
          <article><div className="actor-logo bank-actor"><SlideImage src={asset("logo-bank-of-beijing.png")} alt="北京银行标志" /></div><span>北京银行</span><p>项目与金融支持<br />账户和结算</p></article><Arrow />
          <article><div className="actor-logo capinfo-actor"><SlideImage src={asset("logo-capinfo.png")} alt="首都信息标志" /></div><span>首都信息</span><p>卡系统、后台<br />医院接口</p></article><Arrow />
          <article><div className="actor-photo"><SlideImage src={asset("hospital-queue.jpg")} alt="医院窗口与现场人员" /></div><span>医院</span><p>HIS、收费、药房<br />设备与现场人员</p></article>
        </div>
        <div className="generation-note"><strong>这里还没有怡合春天。</strong><span>首都信息负责卡系统、后台和医院接口；线上运营方要到 2015 年才进入。</span></div>
      </div>
    ),
  },
  {
    id: "second-generation",
    section: "第二套京医通",
    label: "2015 年进入微信",
    sources: [
      { title: "北京银行 2015 年半年度报告", url: bankReport2015 },
      { title: "企业公开材料：怡合春天与京医通智慧医疗项目", url: "https://pdf.dfcfw.com/pdf/H2_AN201601290013320223_1.pdf" },
      { title: "知乎调查：京医通停运的背后，北京银行的算盘", url: zhihuBank },
    ],
    content: (
      <div className="slide-pad web-era-slide">
        <header className="slide-header compact-header"><p className="eyebrow">2015 · 第二套京医通</p><h2>我熟悉的微信京医通，这时才出现</h2></header>
        <div className="web-era-grid">
          <div className="phone-product"><span>微信公众号</span><strong>申领 / 绑定</strong><strong>预约 / 支付</strong><strong>提醒 / 查询</strong></div>
          <div className="web-era-right">
            <div className="web-era-actors">
              <article><div className="web-actor-logo"><SlideImage src={asset("logo-tencent.png")} alt="腾讯标志" /></div><b>腾讯</b><span>微信与支付能力</span></article>
              <article><div className="web-actor-wordmark"><strong>本木医疗</strong><small>怡合春天</small></div><b>怡合春天</b><span>线上产品与运营</span></article>
              <article><div className="web-actor-logo"><SlideImage src={asset("logo-bank-of-beijing.png")} alt="北京银行标志" /></div><b>北京银行</b><span>项目、结算与资金支持</span></article>
            </div>
            <p className="person-note"><b>马骏怎样把三方牵到一起？</b>媒体和项目参与者口述：腾讯提供微信和支付，北京银行扩大医疗覆盖，怡合春天负责产品与运营；具体牵线过程未见公开合同。</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "hospital-work",
    section: "成为公共入口",
    label: "医院实际做了什么",
    sources: [
      { title: "北京市医院管理局：2016 年非急诊全面预约", url: official2016 },
      { title: "医院接入 114 的 HIS 改造与现场安排", url: hospital114Integration },
      { title: "知乎《亲历京医通》：医院侧场景线索", url: zhihuHospital },
    ],
    content: (
      <div className="slide-pad hospital-work-slide">
        <header className="slide-header compact-header"><p className="eyebrow">线上入口一扩张，我又遇到一个问题</p><h2>同一个入口，怎么接进不同的医院？</h2></header>
        <div className="hospital-work-layout">
          <figure className="hospital-work-sketch"><SlideImage src={asset("sketch-hospital-work.png")} alt="医院接入统一预约和院内服务时需要完成的工作简笔画" /></figure>
          <div className="work-exchange">
            <section><span>医院 → 平台</span><strong>把真实诊疗流程接出来</strong><p>排班与号源 · HIS / 收费接口 · 停诊与退号状态</p></section>
            <div className="exchange-arrow" aria-hidden="true">⇅</div>
            <section><span>平台 → 医院</span><strong>把线上订单落回现场</strong><p>预约订单 · 支付退款对账 · 设备、人员与客服</p></section>
          </div>
        </div>
        <p className="scene-conclusion">统一入口的难点不在页面，而在每家医院都要完成这组双向改造。</p>
      </div>
    ),
  },
  {
    id: "success",
    section: "规模高点",
    label: "它确实成功过",
    sources: [
      { title: "北京银行 2016 年年报", url: bankReport2016 },
      { title: "北京银行 2019 年社会责任报告", url: bankReport2019 },
      { title: "西苑医院上线照片：用户提供素材" },
    ],
    content: (
      <div className="slide-pad success-slide">
        <header className="slide-header compact-header"><p className="eyebrow">查到 2019 年，它已经成了公共入口</p><h2>京医通的问题，从来不是没人用</h2></header>
        <div className="metrics-layout">
          <div className="metrics">
            <div className="metric metric-primary"><strong>1,690<span>万</span></strong><p>累计发卡</p></div>
            <div className="metric"><strong>27<span>家</span></strong><p>三甲医院</p></div>
            <div className="metric"><strong>35<span>个</span></strong><p>院部</p></div>
          </div>
          <figure className="launch-photo image-shell"><SlideImage src={asset("launch-xiyuan-2013.jpg")} alt="西苑医院京医通项目上线" /><figcaption>从一张卡，扩展为跨医院入口</figcaption></figure>
        </div>
        <p className="source-line">北京银行《2019 年社会责任报告》</p>
      </div>
    ),
  },
  {
    id: "business-loop",
    section: "早期的账",
    label: "北京银行为什么愿意投入",
    sources: [
      { title: "北京银行 2020 年社会责任报告", url: bankReport2020 },
      { title: "八点健闻：京医通商业模式调查", url: "https://www.tmtpost.com/6084540.html" },
    ],
    content: (
      <div className="slide-pad business-loop-slide">
        <header className="slide-header compact-header"><p className="eyebrow">于是我开始找它的账</p><h2>对患者免费的京医通，银行为什么愿意投？</h2></header>
        <div className="business-loop-visual">
          <figure><SlideImage src={asset("sketch-bank-loop.png")} alt="银行投入、医院使用、患者进入和价值回流的简笔画循环" /></figure>
          <div className="loop-captions"><span><b>银行投入</b>系统 · 卡片 · 设备</span><span><b>医院使用</b>结算 · 支付 · 服务</span><span><b>患者进入</b>预存 · 缴费 · 账户</span><span><b>价值回流</b>资金沉淀 · 客户关系</span></div>
        </div>
        <p className="loop-conclusion">早期这笔账能跑通：银行以基础设施投入，换取医疗场景、资金沉淀和长期客户关系。</p>
      </div>
    ),
  },
  {
    id: "erosion",
    section: "环境变化",
    label: "原来的回报变薄了",
    sources: [
      { title: "北京市医保局：2022 年个人账户热点问题", url: medicalAccount2022 },
      { title: "八点健闻：银医合作模式调查", url: "https://www.tmtpost.com/6084540.html" },
    ],
    content: (
      <div className="slide-pad erosion-slide">
        <header className="slide-header compact-header"><p className="eyebrow">可这笔账，后来慢慢变了</p><h2>入口价值被分流，维护成本却留了下来</h2></header>
        <div className="erosion-visual">
          <figure><SlideImage src={asset("sketch-entry-fragmentation.png")} alt="早期单一入口与后来多渠道分流、但运维成本仍然存在的简笔画" /></figure>
          <div className="erosion-labels"><span><b>早期</b>患者 → 京医通 → 医院</span><span><b>后来</b>微信 · 支付宝 · 医保码 · 114 · 医院平台</span></div>
        </div>
        <div className="cost-rail"><span>医院接口</span><span>客服</span><span>安全</span><span>政策适配</span><span>7×24 运维</span><strong>入口变多了，成本没有同步减少</strong></div>
      </div>
    ),
  },
  {
    id: "three-yuan",
    section: "114 的三元钱",
    label: "免费服务由谁支付",
    sources: [
      { title: "2016 年 114 运行补助预算报道", url: budget114Report },
      { title: "北京市财政局：统一预约挂号平台运行预算", url: budget114 },
      { title: "中国城市报：114 与京医通预约量和补贴口径", url: chinaCityNews114 },
    ],
    content: (
      <div className="slide-pad payment-compare-slide">
        <header className="slide-header compact-header"><p className="eyebrow">然后，我查到 114 背后有一笔明确的钱</p><h2>对患者免费，不等于没人付钱</h2></header>
        <div className="payment-compare">
          <section className="payment-card paid"><div className="payment-copy"><span className="payment-name">114</span><strong>3 元 / 次</strong><p>每成功预约一次，财政购买服务</p><div className="payer">财政购买服务 → 北京联通运营</div></div><figure className="payment-visual"><SlideImage src={asset("114-platform-official.jpg")} alt="北京市统一预约挂号平台官方页面" /></figure></section>
          <section className="payment-card unclear"><div className="payment-copy"><span className="payment-name">京医通</span><strong>未见</strong><p>没有公开的同类按量补贴</p><div className="payer">北京银行出资框架 → 怡合春天运营</div></div><figure className="payment-visual jyt-payment-visual"><SlideImage src={asset("kiosk-card-selection.png")} alt="京医通院内自助机与卡入口" /></figure></section>
        </div>
        <p className="payment-note">差别不在患者付不付费，而在平台背后有没有稳定的公共购买方。</p>
      </div>
    ),
  },
  {
    id: "subsidy-attempt",
    section: "想拿到三元钱",
    label: "一次反事实估算",
    sources: [
      { title: "中国城市报：京医通约 3,500 万次预约 / 年", url: chinaCityNews114 },
      { title: "媒体披露：运营费曾提出暂定 500 万元 / 月", url: sinaOperatingFee },
      { title: "知乎调查：京医通长期付费争议", url: zhihuFunding },
    ],
    content: (
      <div className="slide-pad subsidy-slide">
        <header className="slide-header compact-header"><p className="eyebrow">于是我试着算了一笔账</p><h2>如果京医通也按 3 元 / 次购买服务呢？</h2></header>
        <div className="subsidy-math">
          <section><span>按 114 的购买标准</span><div><b>3,500 万次</b><i>×</i><b>3 元</b><i>=</i><strong>1.05 亿元 / 年</strong></div></section>
          <section><span>运营方提出的服务费</span><div><b>500 万 / 月</b><i>×</i><b>12</b><i>=</i><strong>6,000 万元 / 年</strong></div></section>
        </div>
        <div className="subsidy-result"><span>理论差额</span><strong>约 4,500 万元 / 年</strong><p>如果京医通拿到与 114 同口径的按量购买，按这两组数字估算，不只可以补贴运维，还可能形成利润。</p></div>
        <p className="subsidy-footer">这是媒体披露数字的对照估算，不是政府承诺，也不是经审计的利润表。</p>
      </div>
    ),
  },
  {
    id: "seven-years",
    section: "七年怎样维持",
    label: "临时资金与长期缺口",
    sources: [
      { title: "首都信息 2018 年年报", url: capitalInfo2018 },
      { title: "每日经济新闻：怡合春天增资纠纷", url: nbdInvestigation },
      { title: "证券时报：京医通停运风波调查", url: stcnInvestigation },
      { title: "知乎相关调查", url: zhihuFunding },
    ],
    content: (
      <div className="slide-pad survival-slide">
        <header className="slide-header compact-header"><p className="eyebrow">可这笔长期购买并没有落地</p><h2>没有稳定补贴，它为什么还能跑七年？</h2></header>
        <div className="survival-track">
          <article><time>2015</time><b>约 500 万</b><p>媒体称北京银行提供过渡资金<br /><small>未见公开合同</small></p></article>
          <article><time>2015</time><b>1,530 万</b><p>早期投资人取得 6% 股权</p></article>
          <article><time>2017</time><b>国资进入</b><p>工商口径约 1.02 亿元入股<br /><small>之后发生出资与控制权纠纷</small></p></article>
          <article><time>持续</time><b>多种支持</b><p>股东借款、局部采购、首都信息运维</p></article>
        </div>
        <p className="survival-conclusion">答案是过渡资金、股权、借款和局部采购的拼接；它们能把时间往后推，却不能替代稳定、可预算的长期购买方。</p>
      </div>
    ),
  },
  {
    id: "hospital-miniapps",
    section: "医院自建",
    label: "为什么都做小程序",
    sources: [
      { title: "清华大学第一附属医院互联网诊疗流程", url: hospitalMiniProgram },
      { title: "北京市门诊预约诊疗服务管理规范", url: outpatientRules },
      { title: "小程序指引截图：用户提供素材" },
    ],
    content: (
      <div className="slide-pad miniapp-slide">
        <header className="slide-header compact-header"><p className="eyebrow">这也解释了我后来遇到的小程序</p><h2>医院把更深的诊疗服务，接回了自己手里</h2></header>
        <div className="miniapp-layout">
          <div className="miniapp-services"><span>预约挂号</span><span>报告查询</span><span>候诊提醒</span><span>医保结算</span><span>视频复诊</span><span>电子处方</span><span>药品配送</span><span>随访</span></div>
          <figure className="miniapp-phone image-shell"><SlideImage src={asset("mini-program-guide.png")} alt="医院及京通小程序挂号指引" /></figure>
        </div>
        <div className="miniapp-rule"><strong>新的分工</strong><span>全市平台管理公共号源；医院平台负责更深的诊疗服务。</span></div>
      </div>
    ),
  },
  {
    id: "conflict-2022",
    section: "关停风波",
    label: "商业纠纷公开化",
    sources: [
      { title: "北京市卫健委：网传京医通将停运回应", url: healthCommission2022 },
      { title: "停运通知与新闻画面：用户提供素材" },
    ],
    content: (
      <div className="slide-pad conflict-slide">
        <header className="slide-header compact-header"><p className="eyebrow">答案最终在 2022 年公开裂开</p><h2>商业纠纷，撞上了公共服务连续性</h2></header>
        <div className="conflict-layout">
          <div className="conflict-images"><figure className="notice-tall image-shell"><SlideImage src={asset("crisis-notice-2022.png")} alt="怡合春天停运通知" /></figure><figure className="news-frame image-shell"><SlideImage src={asset("cctv-crisis-2022.jpg")} alt="新闻报道京医通将保障运行" /></figure></div>
          <div className="evidence-levels">
            <article className="evidence-level confirmed"><span>官方确认</span><p>怡合春天是线上运营方，北京银行是出资建设方，双方存在纠纷。</p></article>
            <article className="evidence-level claimed"><span>一方主张</span><p>“七年垫资数亿元、出资方未履约”来自怡合春天。</p></article>
            <article className="evidence-level unknown"><span>仍未公开</span><p>完整合同、具体金额与最终法律责任。</p></article>
          </div>
        </div>
        <blockquote>2022 年没有立即停运；主管部门先要求保持服务，再推动双方协商。</blockquote>
      </div>
    ),
  },
  {
    id: "account-shift",
    section: "同一年",
    label: "医保存折也变了",
    sources: [
      { title: "北京市医保局：2022 年个人账户定向使用", url: medicalAccount2022 },
      { title: "北京银行 2020 年社会责任报告", url: bankReport2020 },
    ],
    content: (
      <div className="slide-pad account-shift-slide">
        <header className="slide-header compact-header"><p className="eyebrow">沿着“为什么是北京银行”，我还看到一条旁证</p><h2>2022 年，医保个人账户不再进入医保存折</h2></header>
        <div className="account-shift">
          <section><span>过去</span><div className="account-path"><b>医保个人账户</b><Arrow /><b>北京银行医保存折</b><Arrow /><b>可支取</b></div></section>
          <section><span>改革后</span><div className="account-path new"><b>医保个人账户</b><Arrow /><b>医保系统内部记账</b><Arrow /><b>定向使用</b></div></section>
        </div>
        <p className="causal-note"><strong>不能直接画等号：</strong>没有证据证明医保存折改革导致京医通关停；它说明医疗入口已经从“折、卡、银行账户”转向“码、公共身份、多渠道”。</p>
      </div>
    ),
  },
  {
    id: "migration-2023",
    section: "正式下线",
    label: "公共服务迁移",
    sources: [
      { title: "2023 年京医通线上预约挂号下线信息", url: offline2023 },
      { title: "北京 114 预约挂号平台升级", url: platform114 },
    ],
    content: (
      <div className="slide-pad migration-slide">
        <header className="slide-header compact-header"><p className="eyebrow">直到 2023 年，线上入口才正式退出</p><h2>京医通退出线上预约，服务没有跟着消失</h2></header>
        <div className="migration-flow">
          <figure className="migration-notice image-shell"><SlideImage src={asset("offline-notice-2023.png")} alt="京医通线上预约停止通知" /></figure>
          <div className="migration-arrow" aria-hidden="true"><span>承接</span><b>→</b></div>
          <div className="new-entry"><figure className="phone-shot image-shell"><SlideImage src={asset("mini-program-guide.png")} alt="京通小程序挂号指引" /></figure><div className="entry-list"><span>北京 114</span><span>京通</span><span>医院公众号 / App / 小程序</span></div></div>
        </div>
        <div className="migration-footer"><span>线上入口迁移</span><span className="still">公共预约服务继续</span></div>
      </div>
    ),
  },
  {
    id: "layers",
    section: "回到机器",
    label: "为什么设备仍然存在",
    sources: [
      { title: "2023 年京医通线上预约挂号下线信息", url: offline2023 },
      { title: "现场照片：用户提供素材" },
    ],
    content: (
      <div className="slide-pad layer-slide">
        <header className="slide-header compact-header"><p className="eyebrow">讲到这里，再回到最初那台机器</p><h2>为什么线上关了，机器还在？</h2></header>
        <div className="layer-sketch" aria-label="京医通线上入口、院内系统与实体终端的退出顺序">
          <figure><SlideImage src={asset("sketch-system-layers.png")} alt="线上入口关闭、接口迁移和实体终端继续使用的简笔画" /></figure>
          <div className="layer-steps"><span><b>线上预约</b>2023 年下线</span><span><b>账户、数据、接口</b>随医院改造逐步迁移</span><span><b>机器与卡</b>存量资产继续服务</span></div>
        </div>
        <p className="layer-conclusion">所以医院里留下的机器，不等于线上平台还在运行。</p>
      </div>
    ),
  },
  {
    id: "four-ledgers",
    section: "四方的账",
    label: "每一方看到的问题不同",
    sources: [
      { title: "北京市卫健委 2022 年回应", url: healthCommission2022 },
      { title: "北京银行历年报告与媒体调查", url: bankReport2020 },
    ],
    content: (
      <div className="slide-pad ledger-slide">
        <header className="slide-header compact-header"><p className="eyebrow">最后，把四条线放回一张图</p><h2>四方都参与了，但算的不是同一本账</h2></header>
        <div className="party-sketch" aria-label="服务商、银行、医疗部门和监管部门围绕京医通形成的四方关系">
          <figure><SlideImage src={asset("sketch-four-parties.png")} alt="服务商、银行、医疗部门和监管部门围绕京医通的简笔画" /></figure>
          <div className="party-label party-service"><strong>服务商</strong><span>建设、产品与运维成本</span></div>
          <div className="party-label party-bank"><strong>银行</strong><span>投入、结算与医疗金融价值</span></div>
          <div className="party-label party-medical"><strong>医院 / 医疗部门</strong><span>号源、接口与现场流程</span></div>
          <div className="party-label party-regulator"><strong>监管部门</strong><span>公平、合规与服务连续性</span></div>
        </div>
      </div>
    ),
  },
  {
    id: "answer",
    section: "最后",
    label: "回到最初的问题",
    content: (
      <div className="answer-slide">
        <p className="eyebrow">我从一台还在工作的旧机器开始</p>
        <h2>挂号入口消失了，<br />基础设施不会同时消失。</h2>
        <div className="answer-path"><span>一张卡</span><Arrow /><span>统一入口</span><Arrow /><span>公共依赖</span><Arrow /><span>服务迁移</span></div>
        <p className="answer-body">我在手机里看到的是京医通变成了医院小程序和 114；一路追下去，真正变化的是资金、系统、医院和公共服务的关系。</p>
        <div className="discussion-question"><span>留给我们的讨论</span><strong>当一个技术项目变成基础设施，谁为它的长期维护和退出负责？</strong></div>
      </div>
    ),
  },
];

const storySlideOrder = [
  "cover",
  "personal-opening",
  "still-here",
  "not-the-same-layer",
  "two-systems",
  "card-2012",
  "bank-prehistory",
  "first-generation",
  "second-generation",
  "hospital-work",
  "success",
  "business-loop",
  "erosion",
  "hospital-miniapps",
  "account-shift",
  "three-yuan",
  "subsidy-attempt",
  "seven-years",
  "conflict-2022",
  "migration-2023",
  "layers",
  "four-ledgers",
  "answer",
] as const;

const presentationSlides = storySlideOrder.map((id) => {
  const slide = storySlides.find((item) => item.id === id);
  if (!slide) throw new Error(`Missing story slide: ${id}`);
  return slide;
});

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [showSources, setShowSources] = useState(false);
  const [overview, setOverview] = useState(false);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent(Math.max(0, Math.min(presentationSlides.length - 1, index)));
    setShowSources(false);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const previous = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        previous();
      } else if (event.key === "Home") {
        goTo(0);
      } else if (event.key === "End") {
        goTo(presentationSlides.length - 1);
      } else if (event.key.toLowerCase() === "o") {
        setOverview((value) => !value);
      } else if (event.key === "Escape") {
        setShowSources(false);
        setOverview(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, next, previous]);

  const activeSlide = presentationSlides[current];
  const progress = useMemo(() => ((current + 1) / presentationSlides.length) * 100, [current]);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  return (
    <main
      className="presentation-shell"
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const distance = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
        if (Math.abs(distance) > 48) {
          if (distance < 0) next();
          else previous();
        }
        touchStart.current = null;
      }}
    >
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="slide-canvas" aria-live="polite" aria-label={`第 ${current + 1} 页：${activeSlide.section}`}>
        <div key={activeSlide.id} className={`slide-content slide-${activeSlide.id}`}>
          {activeSlide.content}
        </div>

        <div className="slide-chrome">
          <span className="section-name">{activeSlide.section}</span>
          <span className="slide-number">{String(current + 1).padStart(2, "0")} / {presentationSlides.length}</span>
        </div>

        {showSources && activeSlide.sources && (
          <aside className="source-panel" aria-label="本页资料来源">
            <div className="source-panel-head">
              <strong>本页资料来源</strong>
              <button type="button" onClick={() => setShowSources(false)} aria-label="关闭资料来源">×</button>
            </div>
            <ol>
              {activeSlide.sources.map((source) => (
                <li key={source.title}>
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
                  ) : source.title}
                </li>
              ))}
            </ol>
          </aside>
        )}
      </section>

      <nav className="deck-controls" aria-label="演示控制">
        <button type="button" onClick={previous} disabled={current === 0} aria-label="上一页">←</button>
        <div className="progress-track" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
        <button type="button" onClick={next} disabled={current === presentationSlides.length - 1} aria-label="下一页">→</button>
        <button type="button" className="text-control" onClick={() => setOverview(true)}>总览</button>
        {activeSlide.sources && (
          <button type="button" className="text-control" onClick={() => setShowSources((value) => !value)}>来源</button>
        )}
        <button type="button" className="text-control" onClick={toggleFullscreen}>全屏</button>
      </nav>

      {overview && (
        <div className="overview" role="dialog" aria-modal="true" aria-label="幻灯片总览">
          <div className="overview-head">
            <div><span>SLIDE MAP</span><strong>{presentationSlides.length} 页叙事总览</strong></div>
            <button type="button" onClick={() => setOverview(false)} aria-label="关闭总览">×</button>
          </div>
          <div className="overview-grid">
            {presentationSlides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                className={index === current ? "active" : ""}
                onClick={() => { goTo(index); setOverview(false); }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{slide.section}</strong>
                <small>{slide.label}</small>
              </button>
            ))}
          </div>
          <p className="overview-tip">键盘 ← → 翻页 · O 打开总览 · Esc 关闭</p>
        </div>
      )}
    </main>
  );
}

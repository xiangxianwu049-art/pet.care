import EnvironmentSlider from "./components/EnvironmentSlider";
import LeadForm from "./components/LeadForm";

export default function Home() {
  return (
    <>
      <nav className="nav" aria-label="主导航">
          <div className="nav-inner">
            <a className="logo" href="#">
              <span className="logo-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12.8 10.4 18 19 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              企银管家
            </a>
            <div className="links">
              <a href="#scenario">适用场景</a>
              <a href="#products">方案范围</a>
              <a href="#process">办理流程</a>
              <a href="#environment">公司环境</a>
              <a href="#store">门店位置</a>
            </div>
            <a className="nav-action" href="#apply">获取方案</a>
          </div>
        </nav>
      
        <main>
          <header className="hero">
            <div className="hero-inner">
              <div>
                <span className="eyebrow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 3 4 7v6c0 4.2 3 6.9 8 8 5-1.1 8-3.8 8-8V7l-8-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                  助贷咨询与融资方案匹配
                </span>
                <h1>为个人与小微经营者匹配更清晰的资金方案</h1>
                <p>结合资质、用途、期限和还款能力，筛选银行及持牌机构产品，输出可比较的额度、周期、费用和材料清单。</p>
                <div className="hero-actions">
                  <a className="primary-btn" href="#apply">
                    立即测算
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a className="ghost-btn" href="#compliance">查看合规说明</a>
                </div>
                <div className="metrics" aria-label="服务指标">
                  <div className="metric">
                    <strong>1 对 1</strong>
                    <span>顾问梳理资质与用途</span>
                  </div>
                  <div className="metric">
                    <strong>30+</strong>
                    <span>合作产品方向可比选</span>
                  </div>
                  <div className="metric">
                    <strong>0 前置费</strong>
                    <span>未明示费用不收取</span>
                  </div>
                </div>
              </div>
      
              <LeadForm />
            </div>
          </header>
      
          <section id="scenario">
            <div className="container">
              <div className="section-title">
                <h2>常见资金场景</h2>
                <p>先明确真实用途和还款来源，再匹配合适产品类型，减少重复申请带来的征信压力。</p>
              </div>
              <div className="scenario-grid">
                <article className="scenario">
                  <div className="icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3>小微经营</h3>
                  <p>适合门店、个体工商户、贸易及服务业短期周转。</p>
                </article>
                <article className="scenario">
                  <div className="icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M4 7h16v12H4zM8 7V5h8v2M8 12h8M8 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3>薪资信用</h3>
                  <p>适合稳定收入人群，以收入、社保、公积金等资料评估。</p>
                </article>
                <article className="scenario">
                  <div className="icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M4 11 12 4l8 7v9H4v-9ZM9 20v-6h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3>房产相关</h3>
                  <p>适合有房产资质的客户，匹配抵押、装修及相关消费方案。</p>
                </article>
                <article className="scenario">
                  <div className="icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M5 17h14l-1.4-7A4 4 0 0 0 13.7 7H10.3a4 4 0 0 0-3.9 3L5 17ZM7 17v2m10-2v2M8 13h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3>车辆资产</h3>
                  <p>适合名下有车辆或购车需求的人群，兼顾额度与用款效率。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section className="band" id="products">
            <div className="container">
              <div className="section-title">
                <h2>让方案可以被比较</h2>
                <p>把复杂口径拆成额度、期限、成本、材料和放款周期，避免只看单一数字。</p>
              </div>
              <div className="product-layout">
                <div className="visual-panel">
                  <div className="visual-caption">
                    <strong>资质先行，方案后置</strong>
                    <span>顾问会根据征信、收入、资产、经营流水和负债结构，判断更适合的申请顺序。</span>
                  </div>
                </div>
                <div className="compare">
                  <article className="loan-row">
                    <div>
                      <h3>信用类方案</h3>
                      <p>材料相对轻，审批节奏快，适合短期消费或小额周转。</p>
                    </div>
                    <span className="tag">轻材料</span>
                  </article>
                  <article className="loan-row">
                    <div>
                      <h3>经营类方案</h3>
                      <p>关注营业执照、流水、纳税、收款数据和真实经营情况。</p>
                    </div>
                    <span className="tag">看经营</span>
                  </article>
                  <article className="loan-row">
                    <div>
                      <h3>抵押类方案</h3>
                      <p>适合有房产、车辆等资产资质的人群，额度与期限空间更大。</p>
                    </div>
                    <span className="tag">额度高</span>
                  </article>
                  <article className="loan-row">
                    <div>
                      <h3>组合类方案</h3>
                      <p>多产品分层匹配，兼顾放款效率、综合成本与还款节奏。</p>
                    </div>
                    <span className="tag">可组合</span>
                  </article>
                </div>
              </div>
            </div>
          </section>
      
          <section id="process">
            <div className="container">
              <div className="section-title">
                <h2>四步完成初步匹配</h2>
                <p>每一步都围绕信息透明和风险控制展开，合适再申请，不合适先调整。</p>
              </div>
              <div className="steps">
                <article className="step">
                  <h3>需求确认</h3>
                  <p>明确额度、用途、期限、可接受月供和期望到账时间。</p>
                </article>
                <article className="step">
                  <h3>资质评估</h3>
                  <p>梳理征信、收入、资产、经营数据和现有负债。</p>
                </article>
                <article className="step">
                  <h3>方案比选</h3>
                  <p>对比不同机构的申请条件、材料、费用和审批周期。</p>
                </article>
                <article className="step">
                  <h3>进度协助</h3>
                  <p>协助准备材料并同步节点，最终结果由金融机构审核确定。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section className="band" id="compliance">
            <div className="container">
              <div className="trust-grid">
                <article className="notice">
                  <h2>合规与风险提示</h2>
                  <p>企银管家不是贷款发放机构，不直接审批、承诺额度或保证放款。任何贷款申请都应基于真实用途、真实资料和可承受的还款能力。</p>
                  <div className="checks">
                    <div className="check">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      不收取未明确告知的前置费用。
                    </div>
                    <div className="check">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      不协助包装资料、虚构流水或隐瞒负债。
                    </div>
                    <div className="check">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      不以“黑户包过”“无视征信”等话术诱导申请。
                    </div>
                  </div>
                </article>
                <aside className="rate-box">
                  <h3>方案展示口径</h3>
                  <div className="rate-item">
                    <span>额度范围</span>
                    <strong>以审批为准</strong>
                  </div>
                  <div className="rate-item">
                    <span>年化成本</span>
                    <strong>明示比较</strong>
                  </div>
                  <div className="rate-item">
                    <span>还款方式</span>
                    <strong>逐项说明</strong>
                  </div>
                  <div className="rate-item">
                    <span>材料清单</span>
                    <strong>一次梳理</strong>
                  </div>
                  <div className="rate-item">
                    <span>审批进度</span>
                    <strong>节点同步</strong>
                  </div>
                </aside>
              </div>
            </div>
          </section>
      
          <section id="environment">
            <div className="container">
              <div className="section-title">
                <h2>公司环境</h2>
                <p>开放接待区、独立洽谈室与资料整理区配合使用，让方案沟通、材料确认和进度同步更清晰。</p>
              </div>
              <EnvironmentSlider />
            </div>
          </section>
      
          <section className="band" id="store">
            <div className="container">
              <div className="section-title">
                <h2>门店信息</h2>
                <p>门店位于乌鲁木齐高铁新城片区，支持提前预约到店沟通融资方案与材料清单。</p>
              </div>
              <div className="store-layout">
                <article className="store-card">
                  <h3>企银管家服务中心</h3>
                  <ul className="store-list">
                    <li>
                      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                        <path d="M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      <span>新疆乌鲁木齐市沙依巴克区高铁北一路 489 号</span>
                    </li>
                    <li>
                      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M4 6h16v14H4zM8 4v4m8-4v4M4 10h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>周一至周六 09:30-18:30，到店前建议提前预约。</span>
                    </li>
                    <li>
                      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 16.9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>到店预约：提交需求后由顾问确认沟通时间。</span>
                    </li>
                  </ul>
                  <div className="map-actions">
                    <a className="map-link" href="https://uri.amap.com/search?keyword=%E6%96%B0%E7%96%86%E4%B9%8C%E9%B2%81%E6%9C%A8%E9%BD%90%E5%B8%82%E6%B2%99%E4%BE%9D%E5%B7%B4%E5%85%8B%E5%8C%BA%E9%AB%98%E9%93%81%E5%8C%97%E4%B8%80%E8%B7%AF489%E5%8F%B7" target="_blank" rel="noreferrer">
                      打开导航
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <a className="map-link secondary" href="#apply">预约到店</a>
                  </div>
                </article>
                <div className="map-card" aria-label="企银管家门店位置示意地图">
                  <img className="store-map-image" src="/assets/store-map.png" alt="企银管家位于新疆乌鲁木齐市沙依巴克区高铁北一路489号的专业地图标注" />
                </div>
              </div>
            </div>
          </section>
      
          <section className="cta">
            <div className="cta-inner">
              <div>
                <h2>先看资质，再谈方案</h2>
                <p>提交需求后，我们会优先判断是否适合申请、适合哪类申请，以及当前材料是否需要补充。</p>
              </div>
              <a className="primary-btn" href="#apply">开始测算</a>
            </div>
          </section>
        </main>
      
        <footer>
          <div className="footer-inner">
            <span>© 2026 企银管家助贷咨询服务</span>
            <span>页面模板仅供业务展示，具体服务范围、资质信息和备案信息请按实际主体补充。</span>
          </div>
        </footer>
    </>
  );
}

<template>
    <div>
      <div class="experienced-hire"></div>
      <div class="content">
        <div class="line"></div>
        <p class="title_big">我们期待您的加入，用我们的热情改变世界</p>
        <p class="sm_title">目前我们提供的职位如下 / 发送简历至 service@sxmugu.com</p>
        <div class="content_img">
          <img src="@/assets/img/join_us/center_img.png" alt="">
          <div class="somemsg">
            坚信人才助力山西牧谷发展 <br>
            坚持为员工创造更大发展平台
          </div>
        </div>
        <div class="main">
          <div class="title">
            <img draggable="false" src="@/assets/img/join_us/join_us.png" alt="">
          </div>

          <div class="cont">
            <div class="cont_title">
              <span>招贤纳士</span>
            </div>
            <div class="cont_main">
              <div class="cont_main_g">
                <div class="cont_main_g_tit">
                  软件技术
                </div>
                <div class="cont_main_item" ref="item0">
                  <div class="cont_main_item_top">
                    <div class="cont_main_item_top_title">
                      前端工程师
                    </div>
                    <div class="cont_main_item_top_more">
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon1.png" alt="">
                        职位级别: 开发
                      </div>
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon2.png" alt="">
                        工作经验: 3-5年
                      </div>
                    </div>
                    <div class="cont_main_down" @click="showMore('item0')">
                      <img draggable="false" src="@/assets/img/join_us/down.png" alt="">
                    </div>
                  </div>
                  <div class="cont_main_item_bottom">
                    <p class="item_bottom_title">岗位职责</p>
                    <ol>
                      <li>负责前端技术选型和开发工作；</li>
                      <li>优化前端功能设计，解决各种浏览器和终端设备的兼容性问题；</li>
                      <li>通过技术手段，提升用户体验并满足高性能要求；</li>
                      <li>通用组件、类库编写，提升开发效率和质量。</li>
                    </ol>
                    <p class="item_bottom_title">技能要求</p>
                    <ol>
                      <li>本科及以上学历，计算机相关专业；</li>
                      <li>精通HTML、CSS、JS，熟悉页面架构和布局，熟悉HTML5/CSS3等常用技术；</li>
                      <li>熟悉常用UI框架（如bootstrap/pure/kendo等);</li>
                      <li>精通JavaScript、AJAX、DOM、jQuery等技术；</li>
                      <li>熟悉NodeJS，熟练使用Grunt、Gulp、Webpack等构建工具；</li>
                      <li>具备MVVM框架开发经验，如React、VueJS、AngularJS等；</li>
                      <li>良好的沟通和团队协作能力、热爱技术、责任心强、能推动技术框架的落地使用。</li>
                    </ol>
                    <p class="email_msg">发送简历至： service@sxmugu.com</p>
                  </div>
                </div>


                 <div class="cont_main_item" ref="item-java">
                  <div class="cont_main_item_top">
                    <div class="cont_main_item_top_title">
                      JAVA后端工程师
                    </div>
                    <div class="cont_main_item_top_more">
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon1.png" alt="">
                        职位级别: 开发
                      </div>
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon2.png" alt="">
                        工作经验: 3-5年
                      </div>
                    </div>
                    <div class="cont_main_down" @click="showMore('item-java')">
                      <img draggable="false" src="@/assets/img/join_us/down.png" alt="">
                    </div>
                  </div>
                  <div class="cont_main_item_bottom">
                    <p class="item_bottom_title">岗位职责</p>
                    <ol>
                      <li>负责平台系统的后端研发工作, 保障代码质量和可重用性；</li>
                      <li>负责平台相关模块和API接口的开发与维护；</li>
                      <li>负责平台底层分布式数据库的建设和维护、部署；</li>
                      <li>通过架构优化，提升产品整体的运行效率与稳定性，降低代码错误。</li>
                      <li>通过使用自动化测试工具，自动化集成工具，自动化配置工具（Jenkins），推动CI/CD的自动化持续集成、持续交付的实现；</li>
                      <li>参与并推动基于SDLC（Scrum Development Life-Cycle）和DevOps的开发流程的优化。</li>
                    </ol>
                    <p class="item_bottom_title">技能要求</p>
                    <ol>
                      <li>本科以上学历，必须3年以上Java实际开发经验，有Python开发经验优先；</li>
                      <li>可熟练整理Java工作内容文档 ；</li>
                      <li>了解常用设计模式、对Java中常用常见的数据结构、算法有了解。 熟练使用集合、io以及多线程等操作；</li>
                      <li>了解分布式应用和分布式引起的问题避免方式；</li>
                      <li>熟练使用SpringMVC、SpringBoot、Mybatis，需要其原理理。</li>
                      <li>熟练使用Dubbo、RabbitMQ、ActiveMQ、Tomcat，能够独⽴立安装和使用。</li>
                      <li>会使用如下 工具:Jenkins、Git、SVN、Maven、Swagger、Postman或其他代替工具；</li>
                      <li>可熟练操作数据库:Mysql、Oracle、SQL Server、NoSQL、Redis；</li>
                      <li>需要熟悉Centos或其他Linux发行版；</li>
                      <li>了解Kubernetes、Docker、Nginx、Python基本使用；</li>
                      <li>有快速学习和持续自学能力，主动性强，有持续优化自身知识体系和专业水平的欲望；</li>
                      <li>欢迎有创业思维和动力的工程师加入我们乐观活泼的大数据平台产品研发团队</li>
                    </ol>
                    <p class="email_msg">发送简历至： service@sxmugu.com</p>
                  </div>
                </div>


                 <div class="cont_main_item" ref="item-cp">
                  <div class="cont_main_item_top">
                    <div class="cont_main_item_top_title">
                      产品经理
                    </div>
                    <div class="cont_main_item_top_more">
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon1.png" alt="">
                        职位级别: 产品经理
                      </div>
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon2.png" alt="">
                        工作经验: 3-5年
                      </div>
                    </div>
                    <div class="cont_main_down" @click="showMore('item-cp')">
                      <img draggable="false" src="@/assets/img/join_us/down.png" alt="">
                    </div>
                  </div>
                  <div class="cont_main_item_bottom">
                    <p class="item_bottom_title">岗位职责</p>
                    <ol>
                      <li>协助进行产品规划，完成产品设计，如有必要需进行需求调研；</li>
                      <li>编写需求文档，绘制产品原型图，与设计师和工程师进行需求沟通；</li>
                      <li>推进项目，确保设计的准确落地；</li>
                      <li>跟进验收和测试环节，包括：功能测试，性能测试，前端的交互和设计走查等。</li>
                    </ol>
                    <p class="item_bottom_title">技能要求</p>
                    <ol>
                      <li>人机交互，工业设计，或计算机相关专业，统招全日制本科及以上的学历（硬性要求）；</li>
                      <li>做事细致认真，对产出的细节有强迫症般的要求（硬性要求）；</li>
                      <li>了解常用设计模式、对Java中常用常见的数据结构、算法有了解。 熟练使用集合、io以及多线程等操作；</li>
                      <li>了具备扎实的产品技能：绘制产品交互原型图，清晰的思考和准确的表达，专业文档写作等；</li>
                      <li>对产品和设计有优良的直觉；</li>
                      <li>对互联网行业和创造产品有热情，能驱动持续的学习；</li>
                    </ol>
                    <p class="email_msg">发送简历至： service@sxmugu.com</p>
                  </div>
                </div>

                  <div class="cont_main_item" ref="item-jg">
                  <div class="cont_main_item_top">
                    <div class="cont_main_item_top_title">
                      架构师
                    </div>
                    <div class="cont_main_item_top_more">
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon1.png" alt="">
                        职位级别: 架构师
                      </div>
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon2.png" alt="">
                        工作经验: 10年以上
                      </div>
                    </div>
                    <div class="cont_main_down" @click="showMore('item-jg')">
                      <img draggable="false" src="@/assets/img/join_us/down.png" alt="">
                    </div>
                  </div>
                  <div class="cont_main_item_bottom">
                    <p class="item_bottom_title">岗位职责</p>
                    <ol>
                      <li>深入理解并精通C/C++/Java/Python/Go等一种或多种语言的开发应用，具备大型软件产品设计和开发经验</li>
                      <li>负责软件架构优化以及整改，微服务流程逻辑的高层设计和开发、服务级测试，提升产品的竞争力；</li>
                      <li>参与虚拟化、云化、运营商领域软件系统核心模块的技术竞争力构建，架构设计，跟踪分析业界发展趋势，完成技术竞争力识别，标杆分析和指标设定。</li>
                      <li>4、5年及以上项目开发经验，独立承担过模块开发、架构设计工作。</li>
                      <li>对技术有激情，喜欢钻研，能快速接受和掌握新技术，有较强的独立、主动的学习能力。</li>
                    </ol>
                    <p class="item_bottom_title">技能要求</p>
                    <ol>
                      <li>理工科背景，211、985统招本科毕业，博士优先。</li>
                      <li>五年以上服务系统相关实战经验，一线互联网架构师经验3年以上。</li>
                      <li>至少有8年以上研发技术管理工作经验，知名企业研发负责人/研发领域分管领导/新科技带头人/首席技术专家背景/(优先考虑)</li>
                      <li>独立组织实施过大型信息项目，熟悉企业内部信息系统的架构、运作和管理。具有优秀的IT基础架构平台的规划设计能力和业务需求分析及整合规划能力；</li>
                      <li>较强的战略思维及推动变革的能力，善于激发团队工作热情，具有很强的领导力和执行力；</li>
                      <li>能独立解决问题，能够负责重要业务模块的需求分析及设计实现，且对线上部署环境比较熟悉，能够独立分析和快速排查线上故障。</li>
                      <li>具有强烈的工作责任心，对工作富有热情，良好的职业化素养；</li>
                    </ol>
                    <p class="email_msg">发送简历至： service@sxmugu.com</p>
                  </div>
                </div>

                <div class="cont_main_item" ref="item-yj">
                  <div class="cont_main_item_top">
                    <div class="cont_main_item_top_title">
                      硬件工程师
                    </div>
                    <div class="cont_main_item_top_more">
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon1.png" alt="">
                        职位级别: 开发
                      </div>
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon2.png" alt="">
                        工作经验: 3-5年
                      </div>
                    </div>
                    <div class="cont_main_down" @click="showMore('item-yj')">
                      <img draggable="false" src="@/assets/img/join_us/down.png" alt="">
                    </div>
                  </div>
                  <div class="cont_main_item_bottom">
                    <p class="item_bottom_title">岗位职责</p>
                    <ol>
                      <li>编写需求分析及设计文档的编写，验证相关开发的可行性；参与硬件架构的设计，确保硬件能够按照需求准确相应的功能；</li>
                      <li>负责硬件部分的开发，模块设计，设备维护，仿真及硬件调试。配合完成系统测试和联调；</li>
                      <li>负责硬件方案的元器件选型、原理图设计、PCB设计；生产流程参与；产品各阶段故障规避，确保一致性。</li>
                    </ol>
                    <p class="item_bottom_title">技能要求</p>
                    <ol>
                      <li>本科及以上学历，计算机、电子、通信工程等相关专业，3年以上电子系统开发经验，有相关管理经验者优先；</li>
                      <li>熟悉相关ARM硬件平台开发，海思、瑞芯微，STM32等均可；熟悉各类接口（USB，以太网，RS232，SDcard，HDMI，GPIO等）和总线设计；熟悉4G、wifi等，能独立完成传感器（CCD、CMOS、陀螺仪等）设计；熟悉Flash，DDR、SDRAM外接储存器等；</li>
                      <li>能独立应用Cadence和Allegro完成原理图设计和PCB设计，精通6层板以下的PCB设计；熟悉Matlab、Mathcad等软件，能熟练应用示波器、频谱仪、多点数据采集仪等仪器仪表；</li>
                      <li>熟悉产品EMC和ESD设计、接口防护设计，熟悉相关认证体系和标准；熟知信号完整性和电源完整性设计，阻抗连续性控制、信号的反射和端接、防串扰等设计；熟悉产品的安规设计，及相关的测试标准；</li>
                      <li>熟悉相关研发流程，并极具流程和质量意识。能建立基本的研发流程，规范和标准，并贯彻和落实相关流程；</li>
                      <li>主动积极、激情自信，有团队协作精神和良好的沟通能力。</li>
                    </ol>
                    <p class="email_msg">发送简历至： service@sxmugu.com</p>
                  </div>
                </div>
              </div>

              <div class="cont_main_g">
                <div class="cont_main_g_tit">
                  市场拓展
                </div>
                <div class="cont_main_item" ref="item1">
                  <div class="cont_main_item_top">
                    <div class="cont_main_item_top_title">
                      市场合伙人（经纪人）
                    </div>
                    <div class="cont_main_item_top_more">
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon1.png" alt="">
                        职位类别：市场合伙人
                      </div>
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon2.png" alt="">
                        工作经验: 10年以上
                      </div>
                    </div>

                  </div>

                </div>

              </div>

              <div class="cont_main_g">
                <div class="cont_main_g_tit">
                  公司管理
                </div>
                <div class="cont_main_item" ref="item1">
                  <div class="cont_main_item_top">
                    <div class="cont_main_item_top_title">
                      平台管理合伙人
                    </div>
                    <div class="cont_main_item_top_more">
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon1.png" alt="">
                        职位类别：平台管理合伙人
                      </div>
                      <div class="cont_main_item_top_more_cont">
                        <img src="@/assets/img/join_us/icon2.png" alt="">
                        工作经验: 10年以上
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
</template>

<script>
import Footer from '@components/Footer'
export default {
  name: 'Experienced-Hire',
  components: {
    Footer
  },
  methods: {
    showMore (ref) {
      const down = this.$refs[ref].querySelector('.cont_main_down')
      const more = this.$refs[ref].querySelector('.cont_main_item_bottom')
      down.classList.toggle('show')
      more.classList.toggle('show')
    }
  }
}
</script>

<style scoped lang="scss">
  .experienced-hire {
    width: 100%;
    height: 500px;
    background: url('~@assets/img/join_us/experienced_hire_banner.png') center no-repeat;
    margin: 0 auto;
  }
  .content{
    width: 1400px;
    margin: 0 auto;
    padding-bottom: 50px;
    .line{
      width: 300px;
      height: 2px;
      margin: 30px auto;
      background: #28955E;
    }
    .title_big{
      font-size: 24px;
      color: #333333;
      text-align: center;
      margin-bottom: 22px;
    }
    .sm_title{
      font-size: 14px;
      color: #999999;
      margin-bottom: 22px;
      text-align: center;
    }
    .content_img{
      position: relative;
      width: 100%;
      height: 576px;
      margin: 0 auto;
      .somemsg{
        width: 568px;
        height: 215px;
        position: absolute;
        background: url("~@/assets/img/join_us/center_img_float.png") no-repeat left top/100% 100%;
        top: 333px;
        left: 818px;
        font-size: 28px;
        color: #FFFFFF;
        box-sizing: border-box;
        padding-top: 60px;
        padding-left: 95px;
        line-height: 60px;
      }
    }

    .main{
      width: 100%;
      margin-top: 70px;
      .title{
        text-align: center;
        margin-bottom: 50px;
      }

      .cont{
        width: 100%;
        .cont_title{
          width: 100%;
          border-bottom: 1px solid #26945c;
          span{
            display: block;
            width: max-content;
            font-size: 24px;
            color: #333333;
            height: 45px;
            line-height: 45px;
            padding: 0 20px;
            border-bottom: 4px solid #26945C;
          }
        }
        .cont_main{
          .cont_main_g_tit{
            width: 100%;
            height: 60px;
            background: #28955E;
            box-sizing: border-box;
            padding-left: 22px;
            line-height: 60px;
            font-size: 20px;
            color: #FFFFFF;
            margin-top: 20px;
          }
          .cont_main_item{
            margin-top: 23px;
            box-sizing: border-box;
            padding: 28px 23px;
            width: 100%;
            background: #FFFFFF;
            box-shadow: 0px 2px 24px 0px rgba(0, 0, 0, 0.06);
            .cont_main_item_top{
              position: relative;
              .cont_main_item_top_title{
                font-size: 18px;
                color: #333333;
                margin-bottom: 30px;

                &::before{
                  content: "";
                  display: inline-block;
                  width: 4px;
                  height: 12px;
                  margin-right: 5px;
                  background: #26945C;
                  border-radius: 2px;
                }
              }
              .cont_main_item_top_more{
                display: flex;
                font-size: 16px;
                color: #333333;
                img{
                  width: 24px;
                  height: 22px;
                  margin-right: 9px;
                  vertical-align: middle;
                }
                .cont_main_item_top_more_cont{
                  margin-right: 33px;
                }
              }

              .cont_main_down{
                position: absolute;
                right: 53px;
                top: 50%;
                transform: translateY(-50%);
                transition: all 1.2s;
                cursor: pointer;
                &.show{
                  transform: translateY(-50%) rotate(180deg);
                }
              }

            }

            .cont_main_item_bottom{
              max-height: 0;
              transition: transform 0.5s 0.5s,max-height 1.5s;
              overflow: hidden;
              transform-origin: center top;
              /*transform: scale(1,0);*/
              &.show{
                max-height: 800px;
                /*transform: none;*/

              }
              .item_bottom_title{
                font-size: 18px;
                color: #666666;
                margin-bottom: 21px;
                margin-top: 45px;
              }

              .email_msg{
                margin-top: 39px;
                font-size: 18px;
                line-height: 60px;
                color: #333333;
              }

              ol{
                font-size: 16px;
                color: #666666;
                counter-reset:num 0;

                li{
                  counter-increment: num;
                  &::before{
                    display: inline;
                    content: counter(num)". ";
                  }
                }
              }
            }
          }
        }
      }
    }
  }
</style>

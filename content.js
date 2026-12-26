const contactEmail='haojy26@mails.tsinghua.edu.cn';
const personalEmail='ql2763435258@163.com';
const linkedIn='https://www.linkedin.com/in/junyu-hao-007956432';
const portrait='profile.jpg';
const photos=[
 ['sigs.jpg','At Tsinghua SIGS','在清华深研院'],
 ['friends.jpg','Graduation day with friends','毕业那天，在楼梯间'],
 ['talk.jpg','Presenting my undergraduate thesis','分享我的本科毕设'],
 ['river.jpg','By the river','江边散步'],
 ['campusdrive.jpg','Campus blood drive','校园无偿献血'],
 ['visit.jpg','On a company visit','企业参访'],
 ['podium.jpg','A campus talk','校园宣讲'],
 ['graduate.jpg','Looking ahead · DUT','毕业季的大工']
];
const sections={intro:['About','关于我'],news:['News','动态'],research:['Research','研究'],experience:['Experience','经历'],awards:['Awards','荣誉'],gallery:['Gallery','相册']};
const bio=[
 ['I’m a master’s student at Tsinghua Shenzhen International Graduate School, pursuing a dual degree in Ocean Engineering and Civil and Hydraulic Engineering. I studied Ocean Technology at Dalian University of Technology before moving to Shenzhen.','我在清华大学深圳国际研究生院攻读海洋工程与土木水利双学位硕士，本科就读于大连理工大学海洋技术专业。'],
 ['I study floating offshore wind turbines. My undergraduate thesis started with a practical question. If we shrink a turbine to one hundredth of its size, which aspects of its motion can we still predict? That led me from drawing rotor blades in SolidWorks to comparing wave responses in OpenFAST.','我研究浮式海上风机。本科做毕设时，我想弄清楚一个问题：把风机缩小到原来的百分之一，哪些运动特征还能保留下来？从在 SolidWorks 里画第一片叶片，到用 OpenFAST 对比不同波浪下的平台运动，我一直在找这个问题的答案。'],
 ['My current interests include extreme loads, structural response and the connections between global platform motion and local stresses. Outside the lab, I write and edit stories about student life at Tsinghua.','现在我更关注极端载荷下平台的结构响应，尤其是平台整体运动如何影响局部应力。研究之外，我也在清华深研院做学生采编，写同学们的校园故事。']
];
const updates=[
 ['2026.12','Compared two OC4 platform configurations under combined loading for my finite element course.','完成有限元课程项目，比较两种 OC4 平台构型在组合载荷下的响应。'],
 ['2026.11','Built Floating Wind Radar to keep research papers, project updates and policy announcements in a searchable archive.','搭建“浮式风电雷达”，把论文、工程项目进展和政策公告整理成可以按主题检索的周报。'],
 ['2026.09','Started my master’s studies at Tsinghua University in Shenzhen.','来到深圳，在清华大学开始硕士阶段的学习。'],
 ['2026.06','Graduated from Dalian University of Technology after completing my thesis on floating wind turbine scaling.','完成浮式风机缩比模型设计与动力响应验证研究，本科毕业于大连理工大学。']
];
const projects=[
 {meta:['Course project · 2026','课程项目 · 2026'],title:['How much do diagonal braces change platform stiffness?','斜撑如何影响半潜式平台的刚度？'],tool:'Abaqus',photo:'unbraced.png',second:'braced.png',
 labels:[['Without diagonal braces','无斜撑'],['With diagonal braces','有斜撑']],
 desc:['I compared two finite element models of an OC4 semisubmersible under the same axial force, horizontal thrust and overturning moment.','我建立了两组 OC4 半潜式平台有限元模型，在相同轴压、水平推力和倾覆弯矩下，对比有无斜撑时的结构响应。'],
 detail:['At the peak of the prescribed load path, the horizontal displacement at the reference point was 856.56 mm without braces and 372.02 mm with braces. I also tracked equivalent plastic strain and compared the unloaded state with an axial-load-only baseline. These are results for simplified, equivalent static loads used in the course.','在课程设定的加载路径下，峰值工况时无斜撑模型参考点的水平位移为 856.56 mm，有斜撑模型为 372.02 mm。我还跟踪了等效塑性应变，并以纯轴压工况为基准计算卸载后的残余位移。以上数值仅对应课程模型的等效静载条件。']},
 {meta:['Undergraduate thesis · 2026','本科毕业设计 · 2026'],title:['A 1:100 model of a floating wind turbine','浮式风机的 1∶100 缩比设计与动力响应'],tool:'OpenFAST · SolidWorks',photo:'oc4.png',second:'frequency.png',
 labels:[['OC4 platform and turbine','OC4 平台与风机'],['Prototype pitch response spectrum','原型平台纵摇响应谱']],
 desc:['I designed a scaled version of the NREL 5 MW turbine on the OC4 DeepCwind platform and compared its simulated motion with the full-scale system.','以 NREL 5 MW 风机和 OC4 DeepCwind 平台为原型，我完成了缩比设计与三维建模，并在 OpenFAST 中对比两个尺度的运动响应。'],
 detail:['I ran still-water, regular-wave, irregular-wave and white-noise cases. After converting frequencies using Froude scaling, I compared surge, heave and pitch across the two models. The simulations capture the main response trends, but aerodynamic and mooring simplifications limit direct comparisons of absolute loads.','我设置了静水、规则波、不规则波和白噪声激励工况，按弗劳德相似关系换算频率后，对比纵荡、垂荡与纵摇。仿真能够反映主要运动趋势，但气动和系泊简化限制了载荷绝对值的直接比较。']},
 {meta:['Physics experiment · 2024','物理实验 · 2024'],title:['The ruler trick','一张纸为什么能压住尺子？'],tool:'MATLAB',photo:'ruler.svg',labels:[['Experimental setup · schematic','实验装置示意图']],
 desc:['I led a team investigating how a sheet of paper changes the motion of a ruler struck by a falling object.','我带队研究一张纸如何改变尺子受撞击后的运动，并用 MATLAB 将模型预测与实验观察逐一对照。'],
 detail:['We varied the drop height and the length of the ruler extending beyond the table. We kept the measurement procedure consistent across trials and used a suction model to investigate the role of the air trapped between the paper and the tabletop.','实验中，我们改变落物高度和尺子伸出桌面的长度，统一每次测量的观察标准，再用吸盘模型分析纸面与桌面之间的空气对尺子运动的影响。项目获得辽宁省大学生物理实验竞赛二等奖。']}
];
projects[0].field=projects[1].field='wind';
projects[2].field='mechanics';
projects.push(
 {field:'mechanics',meta:['Multibody dynamics · 2025','多体动力学 · 2025'],title:['How a gripper closes and a worm drives a wheel','从机械手开合到蜗轮蜗杆传动'],tool:'MSC Adams',photo:'gripper.png',second:'worm.png',
 labels:[['Gripper linkage and joints','机械手连杆与运动副'],['Worm and wheel','蜗杆与蜗轮']],
 desc:['In a marine equipment design course, I worked with three mechanisms in Adams. Each one turned a different set of constraints into a visible motion.','海洋装备虚拟设计课上，我在 Adams 里模拟了牛头刨床的往复运动，又用课程提供的机械手和蜗轮蜗杆模型研究传动。'],
 detail:['I built the shaper linkage from its dimensions, positioned the crank and rocker, added joints and a drive, then plotted the motion. For the gripper, I followed the motion from the central shaft through the links to the two jaws. In the worm drive, I set up the gear constraint and examined the driven wheel’s rotation.','我先根据给定尺寸搭建牛头刨床机构，确定曲柄和摇杆的位置，添加运动副与驱动，再用后处理曲线检查往复行程。机械手的练习让我把注意力转到传动路径上，沿着中间推杆和两侧连杆，观察两爪怎样开合。换到蜗轮蜗杆模型后，我通过设置齿轮副和驱动，查看从动轮的转动。']},
 {field:'mechanics',meta:['Finite element analysis · 2025','有限元分析 · 2025'],title:['Where does a steel frame deflect most?','钢框架的最大位移出现在何处？'],tool:'ANSYS · BEAM188 · SHELL181',photo:'frame.png',second:'mesh.png',
 labels:[['Total displacement in mm','合位移云图（mm）'],['Beam and shell mesh','梁与壳单元网格']],
 desc:['I modeled a steel frame with tubular members and perforated plates, then traced how a distributed load at the top displaced the structure.','我用梁单元模拟管状杆件，用壳单元模拟带孔板件，将两者组合成钢框架模型，分析顶部均布载荷下的变形。'],
 detail:['The frame spans 11.10 m and stands 7.48 m tall. With its base fixed, I compared the total displacement with individual components. The maximum displacement in this static model was 19.82 mm, near the top edge of the large end plate.','这座框架长 11.10 米、高 7.48 米。我固定底部节点，在顶部施加均布载荷，分别查看合位移和各方向的位移分量。图中红色区域集中在端部大板上缘附近，最大合位移约为 19.82 毫米。这个数值对应课程设定的静力工况。']},
 {field:'electronics',meta:['Marine instrumentation · Course review','海洋测试技术 · 课程研究'],title:['What should an offshore platform measure?','怎样监测一座海洋平台的健康状态？'],tool:'Strain gauges · Accelerometers · FBG',photo:'sensing.svg',labels:[['Platform monitoring concept','平台监测方案示意']],
 desc:['I compared strain gauges, accelerometers and fiber-optic sensors for monitoring offshore structures. I was especially interested in how to tell a change in loading from a change in the structure itself.','在《海洋测试技术实验》的课程报告中，我梳理了应变、振动、温度和腐蚀监测方法，比较无线传感网络与光纤传感在海上平台上的应用。'],
 detail:['Strain at a joint describes local loading, while an accelerometer picks up motion across a wider part of the platform. I explored how to use temperature as a reference when interpreting strain and how to compare changes in vibration with a finite element model. The report outlines a monitoring scheme and reviews the literature.','节点附近的应变能反映局部受力，加速度信号则有助于识别平台的整体振动。分析应变变化时，还要参考同一时段的温度记录。报告从传感器选型写到数据传输与信号处理，讨论如何结合有限元模型判断异常，工作范围为文献综述和监测方案设计。']},
 {field:'electronics',demo:true,meta:['Interactive demo · Signal processing','交互演示 · 信号处理'],title:['When a 12 Hz vibration looks like 4 Hz','为什么 12 Hz 的振动会看起来只有 4 Hz？'],tool:'JavaScript · SVG',photo:'sampling.svg',labels:[['Waveform and sample points','振动波形与采样点']],
 desc:['Change the sampling rate and see how the same vibration can appear at a different frequency. The plot uses a synthetic signal.','试着调节采样率，观察同一段模拟振动信号如何呈现出不同的频率。图中的亮点代表采集到的样本。'],
 detail:['A 12 Hz cosine and a 4 Hz cosine give identical samples at 16 samples per second. To distinguish the original signal from lower frequencies, increase the sampling rate above 24 Hz. In an actual measurement, a filter ahead of the converter also limits high-frequency interference.','每秒采集 16 个点时，12 Hz 和 4 Hz 的余弦波在采样时刻恰好重合。把采样率调到 24 Hz 以上，就能分辨出这个单频信号的原始频率。实际测量中，采集前还需要用抗混叠滤波器限制高频干扰。']}
);
const radarURL='https://floating-wind-radar.haojunyu0724.chatgpt.site/';
const fields={all:['All','全部'],wind:['Offshore wind','海上风电'],mechanics:['Mechanics','机械与结构'],electronics:['Electronics & sensing','电子与测量']};
const positions=[
 ['2026 — 2029','Tsinghua University','清华大学','Master’s student · Shenzhen International Graduate School · Expected June 2029','深圳国际研究生院 · 海洋工程与土木水利双学位硕士 · 预计 2029 年 6 月毕业'],
 ['2026.09 —','Student editorial team','清华深研院团委宣传部 · 文稿组小组长','I lead a student writing team at Tsinghua SIGS, editing campus stories and covering programs such as the Spotlight series.','负责文稿组日常分工与审稿，撰写“聚光”计划活动报道，参与“笃实”计划和 APEC 主题推送。'],
 ['2025.07 — 08','Molten salt energy storage','北化机 · 熔盐储能工程实习','Engineering intern at 北化机. I reviewed technical literature and helped record and analyze experimental data.','查阅储能系统相关技术文献，参与实验数据记录、分析和技术总结。'],
 ['2025.01','Manufacturing fieldwork in Suzhou and Wuxi','苏州、无锡装备制造业调研','I led a team of 15 students on factory visits and interviews. Our report won first prize at Dalian University of Technology.','带领 15 人支队走访装备制造企业，结合访谈与问卷完成调研报告，获大连理工大学优秀调研报告一等奖。'],
 ['2022 — 2026','Dalian University of Technology','大连理工大学','Bachelor’s degree in Ocean Technology · Panjin Campus','盘锦校区 · 海洋技术专业本科']
];
const awards=[
 ['Third Prize','三等奖','Challenge Cup · Open Challenge Track (揭榜挂帅) · 2026','“挑战杯”揭榜挂帅 · 2026'], 
 ['Honorable Mention','优秀奖','Zhou Peiyuan Mechanics Competition for College Students','全国周培源大学生力学竞赛'],
 ['Third Prize','三等奖','Chinese Mathematics Competitions','全国大学生数学竞赛'],
 ['Outstanding Graduate','优秀毕业生','Liaoning Province','辽宁省'],
 ['Yulan Scholarship','玉兰奖学金','Dalian University of Technology · 2024–25','大连理工大学自立自强标兵 · 2024—2025 学年'],
 ['Third Prize','三等奖','Asia and Pacific Mathematical Contest in Modeling · 2024','亚太地区大学生数学建模竞赛 · 2024'],
 ['Second Prize','二等奖','China Undergraduate Mathematical Contest in Modeling · Liaoning','全国大学生数学建模竞赛辽宁赛区'],
 ['Second Prize','二等奖','Liaoning Undergraduate Physics Experiment Competition','辽宁省大学生物理实验竞赛'],
 ['Silver Award','银奖','CUPT event · Harbin Institute of Technology','哈尔滨工业大学 CUPT 赛事']
];

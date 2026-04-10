const quizQuestions = [
    {
        id: 1,
        text: "你的恋爱对象是一个尊老爱幼，温柔敦厚，洁身自好，光明磊落的大义凛然，能言善辩，心细如丝的人，此时你会？",
        options: [
            { id: "A", text: "就算ta再优秀我也不会陷入太深。", dimension: "S1", weight: 2 },
            { id: "B", text: "会介于A和C之间。", dimension: "S1", weight: 1 },
            { id: "C", text: "会非常珍惜ta，也许会变成恋爱脑。", dimension: "S1", weight: 0 }
        ]
    },
    {
        id: 2,
        text: "我渴望和我信任的人关系密切，熟得像失散多年的亲戚。",
        options: [
            { id: "A", text: "认同", dimension: "S2", weight: 2 },
            { id: "B", text: "中立", dimension: "S2", weight: 1 },
            { id: "C", text: "不认同", dimension: "S2", weight: 0 }
        ]
    },
    {
        id: 3,
        text: "当你在团队中遇到一个完全相反意见的人时，你通常会怎样反应？",
        options: [
            { id: "A", text: "据理力争，认为总有一个绝对正确的答案。", dimension: "Ac1", weight: 2 },
            { id: "B", text: "听取对方观点，寻找折中方案。", dimension: "Ac1", weight: 1 },
            { id: "C", text: "避免冲突，默默保持自己的想法即可。", dimension: "Ac1", weight: 0 }
        ]
    },
    {
        id: 4,
        text: "周末终于来临，你更倾向于如何度过？",
        options: [
            { id: "A", text: "参加热烈的派对或社交活动，结识新朋友。", dimension: "Ac2", weight: 2 },
            { id: "B", text: "和三两知己喝喝咖啡，聊聊近况。", dimension: "Ac2", weight: 1 },
            { id: "C", text: "一个人窝在家里看书、打游戏，享受独处时光。", dimension: "Ac2", weight: 0 }
        ]
    },
    {
        id: 5,
        text: "面对突然激增的工作/学习压力，你的第一反应是：",
        options: [
            { id: "A", text: "感到兴奋，认为这是展现自己能力的绝佳机会。", dimension: "S1", weight: 2 },
            { id: "B", text: "按部就班，列出计划逐步解决。", dimension: "S1", weight: 1 },
            { id: "C", text: "感到焦虑，想逃避或者寻求他人的强烈帮助。", dimension: "S1", weight: 0 }
        ]
    },
    {
        id: 6,
        text: "你的好朋友突然在群里发了一个惊天地泣鬼神的超级大八卦，你会？",
        options: [
            { id: "A", text: "光速冲锋，立刻发表三千字小作文分析局势。", dimension: "Ac1", weight: 2 },
            { id: "B", text: "默默潜水，火速保存所有的梗图和表情包。", dimension: "Ac1", weight: 1 },
            { id: "C", text: "内心毫无波澜，甚至想睡觉。", dimension: "Ac1", weight: 0 }
        ]
    },
    {
        id: 7,
        text: "走在街上，突然有个网红举着手机冲过来要直播采访你，你的第一反应是？",
        options: [
            { id: "A", text: "狂喜！立刻摆出最酷的pose，抢麦开始整活。", dimension: "S1", weight: 2 },
            { id: "B", text: "礼貌微笑回答两句，然后赶紧溜走。", dimension: "S1", weight: 1 },
            { id: "C", text: "戴上痛苦面具，一边喊“别拍我”一边百米冲刺逃走。", dimension: "S1", weight: 0 }
        ]
    },
    {
        id: 8,
        text: "到了深夜11点，发现明天有个很重要的报告或作业连一个字都没动，你会？",
        options: [
            { id: "A", text: "垂死病中惊坐起，开启极限微操模式，爆肝到天亮。", dimension: "Ac2", weight: 2 },
            { id: "B", text: "定个凌晨4点的闹钟，洗脑自己明天早起能创造奇迹。", dimension: "Ac2", weight: 1 },
            { id: "C", text: "只要我不写，明天就不会来，先刷会手机压压惊。", dimension: "Ac2", weight: 0 }
        ]
    },
    {
        id: 9,
        text: "如果意外抢到一个超大的群红包，你的处理方式通常是：",
        options: [
            { id: "A", text: "立刻截图炫耀，然后去买点好东西犒劳自己。", dimension: "S2", weight: 2 },
            { id: "B", text: "发个[谢谢老板]的表情包，偷偷存进小金库。", dimension: "S2", weight: 1 },
            { id: "C", text: "顺手就发个小红包退回去，不喜欢亏欠别人。", dimension: "S2", weight: 0 }
        ]
    },
    {
        id: 10,
        text: "玩狼人杀、剧本杀这类的多人社交游戏时，你最常见的状态是？",
        options: [
            { id: "A", text: "全场最跳，疯狂带节奏，哪怕是平民也要装大神。", dimension: "Ac2", weight: 2 },
            { id: "B", text: "认真认真当个好人或者狼，规规矩矩讲逻辑。", dimension: "Ac2", weight: 1 },
            { id: "C", text: "我是谁？我在哪？早点出局好去旁边玩手机。", dimension: "Ac2", weight: 0 }
        ]
    }
];

/* Helper for clean binary personality matching:
 * Bit 3: S1 (Self-esteem) >= 3 (Max 6)
 * Bit 2: S2 (Self-clarity) >= 2 (Max 4)
 * Bit 1: Ac1 (Motivation) >= 2 (Max 4)
 * Bit 0: Ac2 (Decision) >= 3 (Max 6)
 */
const match = (scores, targetStr) => {
    const bit3 = scores.S1 >= 3 ? '1' : '0';
    const bit2 = scores.S2 >= 2 ? '1' : '0';
    const bit1 = scores.Ac1 >= 2 ? '1' : '0';
    const bit0 = scores.Ac2 >= 3 ? '1' : '0';
    return targetStr === (bit3 + bit2 + bit1 + bit0);
};

const personalities = [
    { id: "XIANYU", type: "咸鱼", subtitle: "SALTED FISH", avatar: "assets/xianyu.png", description: "彻底摆烂的咸鱼！你的梦想就是没有梦想。没有物质世俗的欲望，只要能躺着绝不坐着。面对压力，你会深吸一口气，然后继续躺平。", condition: (s) => match(s, "0000") },
    { id: "GEWANG", type: "鸽王", subtitle: "PIGEON KING", avatar: "assets/gewang.png", description: "名副其实的鸽王！答应出门的时候比谁都爽快，临到出门的时候比谁都能找借口。你的座右铭是：下次一定。其实你只是突然觉得家里的床太舒服了。", condition: (s) => match(s, "0001") },
    { id: "NIUMA", type: "当代牛马", subtitle: "CORPORATE SLAVE", avatar: "assets/niuma.png", description: "当代理想牛马！勤勤恳恳，任劳任怨。虽然嘴上经常喊累，但一旦有任务分配下来，你又能迅速进入状态。你是公司和老板最坚实的基石，但也记得给自己放个假。", condition: (s) => match(s, "0010") },
    { id: "CUIPI", type: "脆皮大学牲", subtitle: "FRAGILE POTATO", avatar: "assets/cuipi.png", description: "脆皮大学牲！你就像一个刚出土的土豆，浑身绑满绷带。跑个步能崴脚，吃个辣条能进医院。生命力犹如风中残烛，但偏偏又要为了期末考试熬最晚的夜。", condition: (s) => match(s, "0011") },
    { id: "TIANGOU", type: "纯爱舔狗", subtitle: "SIMP DOG", avatar: "assets/tiangou.png", description: "深情爆棚的纯爱舔狗！你一旦认准了某个人或某件事，就会毫无保留地付出。手机里总是守着对方的消息。虽然偶尔显得有些卑微，但你的真诚让人感动。", condition: (s) => match(s, "0100") },
    { id: "JINGSHEN", type: "精神小伙", subtitle: "SPIRITED YOUTH", avatar: "assets/jingshen.png", description: "花手摇起来的精神小伙！你有着用不完的精力和极强的展现欲。在人群中你总是最耀眼（或者最吵闹）的那一个。土到极致就是潮，你深谙此道。", condition: (s) => match(s, "0101") },
    { id: "ZUOTIJIA", type: "小镇做题家", subtitle: "TEST TAKER", avatar: "assets/zuotijia.png", description: "坚韧不拔的做题家！你崇尚通过努力和规则来改变命运。面对难题，你会开启狂热模式。你的逻辑能力极强，但在复杂的人情世故中可能会显得有些笨拙。", condition: (s) => match(s, "0110") },
    { id: "CHIGUA", type: "吃瓜群众", subtitle: "MELON EATER", avatar: "assets/chigua.png", description: "第一线吃瓜群众！哪里有八卦，哪里就有你拿着西瓜的身影。你极少下场站队，只是默默地关注着事态发展，并暗中从大群里保存各种搞笑表情包。", condition: (s) => match(s, "0111") },
    { id: "TANGPING", type: "躺平青年", subtitle: "ZEN YOUTH", avatar: "assets/tangping.png", description: "佛系躺平青年！你其实很有主见，只是看透了内卷的本质，选择了一种与世无争的生活方式。物欲极低，精神世界却很丰富，在自己的小天地里怡然自得。", condition: (s) => match(s, "1000") },
    { id: "SHUIGUI", type: "阴湿水鬼", subtitle: "WATER GHOST", avatar: "assets/shuigui.png", description: "阴湿水鬼！平时大群潜水一言不发，像一团长满水草的果冻。到了半夜，你就会浮出水面，幽幽地说一句惊天动地的话继续下潜，是个神秘又搞笑的暗中观察者。", condition: (s) => match(s, "1001") },
    { id: "JIANPANXIA", type: "键盘侠", subtitle: "KEYBOARD WARRIOR", avatar: "assets/jianpanxia.png", description: "无敌键盘侠！在网络世界里重拳出击，路见不平必须敲打键盘输出。你的打字速度无人能及，逻辑严密（自认为的）。尽管现实中是个社恐，网线上你就是神。", condition: (s) => match(s, "1010") },
    { id: "GANGJING", type: "无敌杠精", subtitle: "CONTRARIAN", avatar: "assets/gangjing.png", description: "不管怎样先反驳的杠精！你的口头禅是“难道只有我觉得……”。不论别人说什么，你都能找到一个清奇的角度进行反驳，享受在辩论中碾压别人的快感。", condition: (s) => match(s, "1011") },
    { id: "MALOU", type: "打工吗喽", subtitle: "EXHAUSTED MONKEY", avatar: "assets/malou.png", description: "这破班是一天也上不下去了的打工吗喽！黑眼圈是你的本体，咖啡是你流淌的血液。虽然累得像狗，但依然心系香蕉。马喽的命也是命！", condition: (s) => match(s, "1100") },
    { id: "HANFEI", type: "社交悍匪", subtitle: "SOCIAL BANDIT", avatar: "assets/hanfei.png", description: "只要你不尴尬，尴尬的就是别人的社交悍匪！极度渴望表现，可以在大街上随机拉路人跳舞。有你在场，场子就绝对不会冷下来，是纯纯的显眼包！", condition: (s) => match(s, "1101") },
    { id: "JUANWANG", type: "卷王之王", subtitle: "INVOLUTION KING", avatar: "assets/juanwang.png", description: "生命不息内卷不止的卷王！你一个人干三个人的活，眼睛里闪烁着奋斗的火焰。别人的终点只是你的起点。当大家以为你在休息的时候，你其实在暗中背单词！", condition: (s) => match(s, "1110") },
    { id: "LAODENG", type: "互联网老登", subtitle: "INTERNET BOOMER", avatar: "assets/laodeng.png", description: "看透一切的互联网老登！手里保温杯里泡着枸杞，即使面对最新的梗，你也能用极具年代感的方式化解。喜欢教育小年轻，但其实心地善良，随时准备发个拼刀刀链接。", condition: (s) => match(s, "1111") }
];

// Fallback personality
const defaultPersonality = personalities[12]; // default to Malou

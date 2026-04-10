const questionPool = {
    S1: [
        { id: 1, text: "你的恋爱对象是一个尊老爱幼，温柔敦厚，洁身自好，光明磊落的大义凛然，能言善辩，心细如丝的人，此时你会？", options: [ { id: "A", text: "就算ta再优秀我也不会陷入太深。", dimension: "S1", weight: 2 }, { id: "B", text: "会介于A和C之间。", dimension: "S1", weight: 1 }, { id: "C", text: "会非常珍惜ta，也许会变成恋爱脑。", dimension: "S1", weight: 0 } ] },
        { id: 2, text: "面对突然激增的工作/学习压力，你的第一反应是：", options: [ { id: "A", text: "感到兴奋，认为这是展现自己能力的绝佳机会。", dimension: "S1", weight: 2 }, { id: "B", text: "按部就班，列出计划逐步解决。", dimension: "S1", weight: 1 }, { id: "C", text: "感到焦虑，想逃避逃回被窝或者发疯。", dimension: "S1", weight: 0 } ] },
        { id: 3, text: "走在街上，突然有个网红举着手机冲过来要直播采访你，你的第一反应是？", options: [ { id: "A", text: "狂喜！立刻摆出最酷的pose，抢麦开始整活。", dimension: "S1", weight: 2 }, { id: "B", text: "礼貌微笑回答两句，然后赶紧溜走。", dimension: "S1", weight: 1 }, { id: "C", text: "戴上痛苦面具，一边喊“别拍我”一边百米冲刺逃走。", dimension: "S1", weight: 0 } ] },
        { id: 4, text: "和朋友去KTV飙歌，你最典型的表现是：", options: [ { id: "A", text: "化身无敌麦霸，哪怕破音也要制霸全场。", dimension: "S1", weight: 2 }, { id: "B", text: "偶尔点一两首自己拿手的歌，平时跟着假唱。", dimension: "S1", weight: 1 }, { id: "C", text: "我是来蹭空调的，顺便疯狂清盘桌上的免费果盘。", dimension: "S1", weight: 0 } ] },
        { id: 5, text: "好朋友不小心在万人大群发了极度社死的日记，你会：", options: [ { id: "A", text: "毫不留情地大声嘲笑，并在下面排队发梗图起哄。", dimension: "S1", weight: 2 }, { id: "B", text: "偷偷私信问他是不是被盗号了。", dimension: "S1", weight: 1 }, { id: "C", text: "替人尴尬的毛病犯了，默默装死假装没看见。", dimension: "S1", weight: 0 } ] },
        { id: 6, text: "在一个数十人的大会上，即使你突然有个绝妙的好点子，你会？", options: [ { id: "A", text: "毫不犹豫直接抢话筒，绘声绘色地安利出来。", dimension: "S1", weight: 2 }, { id: "B", text: "等大家都说得差不多了，见缝插针地提一下。", dimension: "S1", weight: 1 }, { id: "C", text: "算了，懒得出头，点子烂在肚子里不说也罢。", dimension: "S1", weight: 0 } ] }
    ],
    S2: [
        { id: 7, text: "我渴望和我信任的人关系密切，熟得像失散多年的亲戚。", options: [ { id: "A", text: "认同，我需要非常紧密的死党。", dimension: "S2", weight: 2 }, { id: "B", text: "中立，关系好顺其自然。", dimension: "S2", weight: 1 }, { id: "C", text: "不认同，大家都需要私人边界感。", dimension: "S2", weight: 0 } ] },
        { id: 8, text: "如果意外抢到一个超大的群红包，你的处理方式通常是：", options: [ { id: "A", text: "立刻截图满世界炫耀自己是天选之子。", dimension: "S2", weight: 2 }, { id: "B", text: "发个[谢谢老板]表情包，偷偷存进小金库。", dimension: "S2", weight: 1 }, { id: "C", text: "顺手就发个小红包退回去，不想总欠人情。", dimension: "S2", weight: 0 } ] },
        { id: 9, text: "当你最近极度迷茫不知道下一步选择什么时，你会：", options: [ { id: "A", text: "关起门来谁都不理，自己闭关绝对独立地消化。", dimension: "S2", weight: 2 }, { id: "B", text: "给父母或最铁的好友打两小时电话。", dimension: "S2", weight: 1 }, { id: "C", text: "找个神婆算算塔罗牌或者抽个签决定命运。", dimension: "S2", weight: 0 } ] },
        { id: 10, text: "买奶茶的时候，店员问你要几分加料，你通常：", options: [ { id: "A", text: "我有极其严格的偏好定式，不容一点马虎。", dimension: "S2", weight: 2 }, { id: "B", text: "微糖少冰加个波霸，基本每次都这么说。", dimension: "S2", weight: 1 }, { id: "C", text: "当然是全糖！看到哪个限定顺眼就加啥！", dimension: "S2", weight: 0 } ] },
        { id: 11, text: "你电脑手机上的回收站里的废弃文件，你会怎么处理：", options: [ { id: "A", text: "绝对受不了垃圾存在，每天睡前必须彻底清零。", dimension: "S2", weight: 2 }, { id: "B", text: "想起来的时候或者内存红了顺理成章地清空一下。", dimension: "S2", weight: 1 }, { id: "C", text: "存了好几百个G，永远懒得点开那只垃圾桶。", dimension: "S2", weight: 0 } ] },
        { id: 12, text: "看到网上那种极度催泪的电影或者煽情文章时，你通常：", options: [ { id: "A", text: "面部神经坏死，非常淡定觉得全是工业糖精套路。", dimension: "S2", weight: 2 }, { id: "B", text: "眼眶微湿，但在人前强忍着。", dimension: "S2", weight: 1 }, { id: "C", text: "哭得像个泪人，纸巾抽了整整半包。", dimension: "S2", weight: 0 } ] }
    ],
    Ac1: [
        { id: 13, text: "当你在团队中遇到一个完全相反意见的人时，你通常会怎样反应？", options: [ { id: "A", text: "据理力争，认为世界非黑即白有绝对正确的答案。", dimension: "Ac1", weight: 2 }, { id: "B", text: "听取对方的观点，希望能求同存异寻找折中方案。", dimension: "Ac1", weight: 1 }, { id: "C", text: "避免正面冲突，默默保持自己心里的想法即可。", dimension: "Ac1", weight: 0 } ] },
        { id: 14, text: "你的好朋友突然在群里发了一个惊天地泣鬼神的超级大八卦，你会？", options: [ { id: "A", text: "光速冲锋，化身福尔摩斯发表三千字小作文分析局势。", dimension: "Ac1", weight: 2 }, { id: "B", text: "默默潜水，火速保存所有的相关黑图和吃瓜表情包。", dimension: "Ac1", weight: 1 }, { id: "C", text: "内心毫无波澜，甚至想睡觉。", dimension: "Ac1", weight: 0 } ] },
        { id: 15, text: "手机突然弹出一个“系统重要版本升级”的提示，你会：", options: [ { id: "A", text: "看到红点就难受浑身蚂蚁爬，立刻点更新！", dimension: "Ac1", weight: 2 }, { id: "B", text: "等群里别人更了看没bug再选择更新。", dimension: "Ac1", weight: 1 }, { id: "C", text: "点个“稍后”，假装没看见，两年都没升过级。", dimension: "Ac1", weight: 0 } ] },
        { id: 16, text: "下班路上遇到一家排了长队百转千回的网红新餐厅：", options: [ { id: "A", text: "直接加入队伍，充满好奇一定要尝尝有什么牛逼的！", dimension: "Ac1", weight: 2 }, { id: "B", text: "拍个门头照，想着哪天不火人少了再来吃。", dimension: "Ac1", weight: 1 }, { id: "C", text: "极度鄙视排队这种浪费生命的行为，直接转身走人。", dimension: "Ac1", weight: 0 } ] },
        { id: 17, text: "玩某个大型单机沉浸式游戏的时候，你会怎么规划通关路线：", options: [ { id: "A", text: "必须收集所有隐秘要素和线索日志，打出白金全成就！", dimension: "Ac1", weight: 2 }, { id: "B", text: "按照主线剧情走就行，中途顺手清一清支线任务。", dimension: "Ac1", weight: 1 }, { id: "C", text: "没耐心看狗屁剧情，一路无脑乱砍跳过动画通关再说。", dimension: "Ac1", weight: 0 } ] },
        { id: 18, text: "有朋友说你最近肉眼可见地长胖了，并且递上了镜子，你会：", options: [ { id: "A", text: "立刻感到极其紧绷，制定极限减肥计划明天就去健身房。", dimension: "Ac1", weight: 2 }, { id: "B", text: "深表赞同，然后决定今晚少吃两口碳水甚至奖励个沙拉。", dimension: "Ac1", weight: 1 }, { id: "C", text: "啊对对对，然后反手再点一杯炸鸡奶茶套餐压压惊。", dimension: "Ac1", weight: 0 } ] }
    ],
    Ac2: [
        { id: 19, text: "周末终于来临，如果没人强行拉你出门，你更倾向于如何度过？", options: [ { id: "A", text: "主动摇人！满心欢喜参加热烈的派对去结识新朋友。", dimension: "Ac2", weight: 2 }, { id: "B", text: "和三两知根知底的死党喝喝老咖啡，聊聊近况。", dimension: "Ac2", weight: 1 }, { id: "C", text: "一个人窝在家里看书、打游戏，享受神仙般的独处时光。", dimension: "Ac2", weight: 0 } ] },
        { id: 20, text: "到了深夜11点，发现明天有个很重要的报告或作业连一个字都没动，你会？", options: [ { id: "A", text: "垂死病中惊坐起，开启极限微操模式爆肝到黎明。", dimension: "Ac2", weight: 2 }, { id: "B", text: "绝望叹气，定个凌晨4点的闹钟洗脑自己明天能创造奇迹。", dimension: "Ac2", weight: 1 }, { id: "C", text: "只要我不写，明天就不会来，先刷会儿洗脑视频压压惊。", dimension: "Ac2", weight: 0 } ] },
        { id: 21, text: "玩狼人杀、剧本杀这类的多人社交辩论游戏时，你最常见的状态是？", options: [ { id: "A", text: "全场最跳！疯狂带节奏，哪怕是个发呆平民也要装出预言家的架势。", dimension: "Ac2", weight: 2 }, { id: "B", text: "认真当个隐形好人或者狼，规规矩矩在公屏盘逻辑。", dimension: "Ac2", weight: 1 }, { id: "C", text: "我是谁？我在哪？早点被首刀出局好去旁边专心玩手机。", dimension: "Ac2", weight: 0 } ] },
        { id: 22, text: "难得的七天长假准备去外地旅游，你做攻略的画风是：", options: [ { id: "A", text: "Excel表格精确到十五分钟，每天特种兵行程塞得满满当当！", dimension: "Ac2", weight: 2 }, { id: "B", text: "大概定个经典机酒，剩下的主要景点去哪算哪吧。", dimension: "Ac2", weight: 1 }, { id: "C", text: "攻略是什么？我只是一件带呼吸的并且被带飞的行李箱。", dimension: "Ac2", weight: 0 } ] },
        { id: 23, text: "到了饭点纠结点外卖的时候，你点餐的行为一般是怎样的：", options: [ { id: "A", text: "翻看足足半个小时各家店，必须找到满减最极致的省钱套餐。", dimension: "Ac2", weight: 2 }, { id: "B", text: "看看常吃的那五六家老店，换着花样随便点一点。", dimension: "Ac2", weight: 1 }, { id: "C", text: "打开APP，如果首页看到第一眼有顺眼的盖饭就直接买单。", dimension: "Ac2", weight: 0 } ] },
        { id: 24, text: "只要几天没管，你的房间乱得像被炸过一样，遇到这种时刻：", options: [ { id: "A", text: "完全受不了一点点脏乱！立刻放下所有事进行一场彻底的大扫除。", dimension: "Ac2", weight: 2 }, { id: "B", text: "至少保证衣柜和书桌表面是整洁的，犄角旮旯眼不见为净。", dimension: "Ac2", weight: 1 }, { id: "C", text: "把床上清理出一块刚好够平躺入睡的区域就行，乱是不羁的艺术。", dimension: "Ac2", weight: 0 } ] }
    ]
};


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

const palettes = [
  {
    id: 1,
    title: 'The Grand Budapest Hotel',
    titleZh: '布达佩斯大饭店',
    director: 'Wes Anderson',
    year: 2014,
    style: 'retro',
    colors: ['#E8A0BF', '#D35C8C', '#F5E6D3', '#C4A882', '#8B4513'],
    icon: '\u{1F3AC}',
    poster: 'https://image.tmdb.org/t/p/w342/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
    likes: 142,
    description: '故事发生在20世纪30年代到60年代的欧洲，布达佩斯大饭店的门童零·穆斯塔法与传奇门房古斯塔夫先生共同经历了一段非凡冒险。古斯塔夫先生因意外继承了一位年迈贵族夫人的遗产，引发了一系列荒诞而惊险的事件。影片以粉彩童话般的视觉风格，讲述了一个关于欧洲文明消逝、优雅与尊严永存的伤感寓言。',
  },
  {
    id: 2,
    title: 'Am\u00e9lie',
    titleZh: '天使爱美丽',
    director: 'Jean-Pierre Jeunet',
    year: 2001,
    style: 'retro',
    colors: ['#4A7C59', '#D4442A', '#E8C84A', '#2C1810', '#F0E0C8'],
    icon: '\u{1F33B}',
    poster: 'https://image.tmdb.org/t/p/w342/nSxDa3M9aMvGVLoItzWTepQ5h5d.jpg',
    likes: 97,
    description: '艾米莉有着别人看来不幸的童年——父亲误诊她患有心脏病，母亲意外去世。但这毫不影响她对生活的豁达乐观。1997年，戴安娜王妃的去世让她倍感人生的孤独脆弱，艾米莉从此开始了一系列助人计划，帮助自闭忧郁的邻居老人、被老板刻薄的菜摊伙计、遗失了童年器物的旧房东、爱情失意的咖啡店同事。但她万万想不到，成人录像带商店店员尼诺竟成为她的棘手对象，艾米莉开始了令人哭笑不得的另类计划……',
  },
  {
    id: 3,
    title: 'La La Land',
    titleZh: '爱乐之城',
    director: 'Damien Chazelle',
    year: 2016,
    style: 'retro',
    colors: ['#2A4B7C', '#E8436E', '#F0C050', '#1A1A2E', '#E8DCC8'],
    icon: '\u{1F3B5}',
    poster: 'https://image.tmdb.org/t/p/w342/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    likes: 113,
    description: '米娅渴望成为一名演员，但至今她仍旧只是片场咖啡厅里的一名平凡咖啡师，尽管不停地参加着大大小小的试镜，收获的只有失败。某日，在一场派对之中，米娅邂逅了名为塞巴斯汀的男子，两人坠入爱河。在塞巴斯汀的鼓励下，米娅辞职专心写剧本，而塞巴斯汀为了稳定收入加入流行乐队，却逐渐偏离初心。在理想和感情之间，他们必须做出选择。多年后重逢，相视一笑，只剩遗憾与释然。',
  },
  {
    id: 4,
    title: 'Moonrise Kingdom',
    titleZh: '月升王国',
    director: 'Wes Anderson',
    year: 2012,
    style: 'retro',
    colors: ['#D4A853', '#8B7355', '#F5E6D3', '#6B8E6B', '#4A6B3A'],
    icon: '\u{1F3D8}',
    poster: 'https://image.tmdb.org/t/p/w342/y4SXcbNl6CEF2t36icuzuBioj7K.jpg',
    likes: 78,
    description: '1965年夏天，美国东岸新英格兰的一个远离陆地的小岛上，两名12岁的小孩山姆和苏茜在童军旅行中邂逅，擦出火花并堕入爱河，计划一起私奔。与此同时，一场史无前例的暴风雨即将来袭。整个小镇被动员起来寻找这对小恋人，童军队长、警察、社工、家长全员出动，誓要在风暴来临前寻回一对怪鸡小情人。',
  },
  {
    id: 5,
    title: 'Blade Runner 2049',
    titleZh: '银翼杀手2049',
    director: 'Denis Villeneuve',
    year: 2017,
    style: 'cyber',
    colors: ['#FF6B35', '#00B4D8', '#7209B7', '#0A0A0A', '#E0E0E0'],
    icon: '\u{1F4A1}',
    poster: 'https://image.tmdb.org/t/p/w342/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    likes: 156,
    description: '故事发生在大断电30年后。复制人K是新一代的银翼杀手。某日，一具女性复制人的遗骨被挖掘了出来，令军方震惊的是，这名女性复制人生前不仅怀过孕，还将孩子生了下来。K奉命找出这个孩子并将其杀死。在一间废弃的农场里，K发现了一些线索，然而这些线索竟然和他被植入的过去记忆有着千丝万缕的关联。一场关于身份与人性的深刻探寻由此展开。',
  },
  {
    id: 6,
    title: 'The Matrix',
    titleZh: '黑客帝国',
    director: 'The Wachowskis',
    year: 1999,
    style: 'cyber',
    colors: ['#00C853', '#1A1A1A', '#2E7D32', '#E8E8E8', '#0D4715'],
    icon: '\u{1F578}',
    poster: 'https://image.tmdb.org/t/p/w342/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    likes: 134,
    description: '年轻的网络黑客尼奥发现看似正常的现实世界实际上是由一个名为"矩阵"的计算机人工智能系统控制的。在神秘女郎崔妮蒂的引导下，尼奥见到了黑客组织的首领墨菲斯。墨菲斯告诉他真相：人类被机器奴役，活在虚拟世界中。尼奥在三人的携手努力下，走上了抗争矩阵的征途，最终觉醒为"救世主"，重写矩阵规则。',
  },
  {
    id: 7,
    title: 'Ghost in the Shell',
    titleZh: '攻壳机动队',
    director: 'Mamoru Oshii',
    year: 1995,
    style: 'cyber',
    colors: ['#00BCD4', '#FF4081', '#7C4DFF', '#1A1A2E', '#E8E0D0'],
    icon: '\u{1F916}',
    poster: 'https://image.tmdb.org/t/p/w342/9gC88zYUBARRSThcG93MvW14sqx.jpg',
    likes: 89,
    description: '2029年，在高度义体化的未来世界，公安九课——攻壳机动队专门打击新型网络犯罪。队长草薙素子是全身义体化的最强战士，在一次追捕黑客"傀儡师"的任务中，她发现自己面对的是一个在网络信息海洋中产生了自我意识的人工智能。影片深刻探讨了何为人类、何为灵魂的哲学命题，被誉为赛博朋克动画的巅峰之作。',
  },
  {
    id: 8,
    title: 'Tron: Legacy',
    titleZh: '创：战纪',
    director: 'Joseph Kosinski',
    year: 2010,
    style: 'cyber',
    colors: ['#00BFFF', '#FF6B35', '#0A0A2E', '#1A1A4E', '#E0E0FF'],
    icon: '\u{1F7E5}',
    poster: 'https://image.tmdb.org/t/p/w342/8Nc6R8k7bG8frSiDJo0oLucF7dN.jpg',
    likes: 71,
    description: '20世纪80年代，电子软体天才凯文·弗林创建了英康公司，却在辉煌时代开创不久后神秘失踪。20年后，凯文的儿子萨姆进入一个全数字化的虚拟世界，发现父亲被囚禁于此。这个世界的掌控者克鲁与父亲有着同样的容貌，却野心勃勃、邪恶无比。萨姆被迫卷入一场充满阴谋的电子争霸战中，父子联手展开生死大冒险。',
  },
  {
    id: 9,
    title: '\u3068\u306a\u308a\u306e\u30c8\u30c8\u30ed',
    titleZh: '龙猫',
    director: 'Hayao Miyazaki',
    year: 1988,
    style: 'healing',
    colors: ['#7CB342', '#4CAF50', '#81D4FA', '#FFF8E1', '#8D6E63'],
    icon: '\u{1F43B}',
    poster: 'https://image.tmdb.org/t/p/w342/rtGDOeG9L87kKcfT5BzM6eKoRwn.jpg',
    likes: 201,
    description: '为了方便妻子治病，草壁达郎带着两个女儿小月和小梅搬到乡下居住。在一次偶然的探险中，小梅发现了森林中的守护者——毛茸茸的大龙猫。姐妹俩与龙猫之间展开了一段充满童真与温情的夏日故事。从雨夜车站的相遇，到种子破土而出的魔法之夜，龙猫用最温柔的方式治愈了每一个人的心灵。',
  },
  {
    id: 10,
    title: 'Little Forest',
    titleZh: '小森林',
    director: 'Yim Soon-rye',
    year: 2018,
    style: 'healing',
    colors: ['#8BC34A', '#795548', '#A5D6A7', '#FFF3E0', '#4E342E'],
    icon: '\u{1F33F}',
    poster: 'https://image.tmdb.org/t/p/w342/fk50vSCDmAKC1r2o4V8F1AtR9pK.jpg',
    likes: 65,
    description: '厌烦了大城市生活的女孩惠媛，脱离都市回到家乡。她亲自种植农作物，为自己烹饪健康的食物，享受与儿时玩伴重新在一起的快乐时光。通过这段温馨的乡间生活，惠媛在四季更迭中重新找到了面对人生的勇气。影片以温柔细腻的视角，描绘了韩国美丽的自然风景与多样的食物，带来治愈人心的力量。',
  },
  {
    id: 11,
    title: 'Kiki\u2019s Delivery Service',
    titleZh: '魔女宅急便',
    director: 'Hayao Miyazaki',
    year: 1989,
    style: 'healing',
    colors: ['#FF80AB', '#80DEEA', '#FFD54F', '#F3E5F5', '#6A1B9A'],
    icon: '\u{1F4E6}',
    poster: 'https://image.tmdb.org/t/p/w342/inT0i5KsH7B6nPCiEoF8XQYnsrU.jpg',
    likes: 118,
    description: '13岁的小魔女琪琪带着黑猫吉吉，在家人的祝福下离开家乡进行为期一年的独立修行。她选择了一个靠海的城市落脚，在面包店老板娘的帮助下，利用飞行魔法开始了快递业务。然而某天，她的魔法突然消失，无法顺利飞行。在朋友的开解和关怀下，琪琪终于重拾信心，恢复魔法。一段关于成长、独立与自我认同的温暖旅程。',
  },
  {
    id: 12,
    title: 'Call Me By Your Name',
    titleZh: '请以你的名字呼唤我',
    director: 'Luca Guadagnino',
    year: 2017,
    style: 'healing',
    colors: ['#4FC3F7', '#FFB300', '#81C784', '#FFF8E1', '#5D4037'],
    icon: '\u{1F334}',
    poster: 'https://image.tmdb.org/t/p/w342/nPTXXGi8WjyDWHIKEs7SUGRYCHe.jpg',
    likes: 87,
    description: '故事发生在20世纪80年代的意大利里维埃拉，17岁少年艾利欧爱上了大他7岁、来意大利游历的美国大学生奥利弗。两人对彼此着迷、犹疑、试探，让情欲在涌动中迸发，成就了一段仅仅为时六周的初恋。这段美好的夏日之恋，在两人心中留下了不可磨灭的印记。影片以细腻温柔的笔触，描绘了初恋的悸动与告别的忧伤。',
  },
  {
    id: 13,
    title: 'In the Mood for Love',
    titleZh: '花样年华',
    director: 'Wong Kar-wai',
    year: 2000,
    style: 'retro',
    colors: ['#8B0000', '#2E8B57', '#DAA520', '#1A3A3A', '#F5E6CA'],
    icon: '\u{1F4F7}',
    poster: 'https://image.tmdb.org/t/p/w342/jaDUv4plC8WHAJESXSs7eVNWQAB.jpg',
    likes: 164,
    description: '1962年的香港，周慕云和苏丽珍因发现各自的伴侣有染而渐渐走近。在狭窄的走廊、昏暗的街灯和淅沥的雨夜中，两人在试探与克制之间萌生了微妙的情感。旗袍的每一次变换、楼梯间的每一次擦肩，都诉说着隐忍与失落。最终，周慕云将秘密封存在吴哥窟的石洞中，留下了一段欲说还休的未竟之爱。',
  },
  {
    id: 14,
    title: 'Her',
    titleZh: '她',
    director: 'Spike Jonze',
    year: 2013,
    style: 'retro',
    colors: ['#E8734A', '#F4A460', '#FFDAB9', '#C4A882', '#7B68EE'],
    icon: '\u{2764}\u{FE0F}',
    poster: 'https://image.tmdb.org/t/p/w342/eCOtqtfvn7mxGl6nfmq4b1exJRc.jpg',
    likes: 131,
    description: '在不久的将来，孤独内向的西奥多刚结束与妻子凯瑟琳的婚姻，还没走出心碎的阴影。一次偶然的机会，他接触到最新的人工智能系统OS1，其化身萨曼莎拥有迷人的声线、温柔体贴又幽默风趣。西奥多与萨曼莎发现他们如此投缘，人机友谊最终发展成为一段不被世俗理解的奇异爱情。影片融合了科幻设定与浪漫气息，深刻探讨了亲密关系的本质。',
  },
  {
    id: 15,
    title: 'Pulp Fiction',
    titleZh: '低俗小说',
    director: 'Quentin Tarantino',
    year: 1994,
    style: 'retro',
    colors: ['#C41E3A', '#F5E6CA', '#8B6914', '#D4A574', '#2C1810'],
    icon: '\u{1F3AC}',
    poster: 'https://image.tmdb.org/t/p/w342/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    likes: 106,
    description: '由"文森特和马沙的妻子""金表""邦妮的处境"三个故事以及序幕和尾声五个部分组成。黑帮杀手、拳击手、抢劫犯等各色人物在洛杉矶的地下世界交织成一幅时空交错的拼图。影片以非线性叙事结构和大量黑色幽默对白，颠覆了传统犯罪电影的叙事模式，成为后现代电影的代表作。',
  },
  {
    id: 16,
    title: 'Chungking Express',
    titleZh: '重庆森林',
    director: 'Wong Kar-wai',
    year: 1994,
    style: 'retro',
    colors: ['#2E8B57', '#FF8C00', '#1A1A4E', '#FF4500', '#F0E68C'],
    icon: '\u{1F335}',
    poster: 'https://image.tmdb.org/t/p/w342/nAKOHeJ5O3BxsUqJ4qFuKFbPQUA.jpg',
    likes: 119,
    description: '失恋警察223在街头与金发女杀手擦肩而过，两人在酒吧偶遇并共度一晚。快餐店女孩阿菲爱上了常来光顾的警察663，偷偷拿到他家的钥匙，潜入他的家中悄悄改变他的生活。两段发生在香港都市中的爱情故事，交织着孤独、等待与擦肩而过。王家卫以迷离的镜头和诗意的旁白，捕捉都市森林中人们渴望靠近又害怕受伤的微妙心理。',
  },
  {
    id: 17,
    title: 'Blade Runner',
    titleZh: '银翼杀手',
    director: 'Ridley Scott',
    year: 1982,
    style: 'cyber',
    colors: ['#00BCD4', '#E91E63', '#0D0D2B', '#FFD700', '#1A1A3E'],
    icon: '\u{1F30C}',
    poster: 'https://image.tmdb.org/t/p/w342/p64TzGf9N47fTk4OPBFBmMkFfT2.jpg',
    likes: 173,
    description: '2019年的洛杉矶，阴雨连绵、霓虹闪烁。退休银翼杀手戴克奉命追捕四名从外星逃回地球的复制人。在调查过程中，他与泰瑞公司的员工瑞秋相遇，却发现瑞秋也是一名复制人，而她自己对此一无所知。随着追捕的深入，戴克开始质疑人类与复制人之间的界限。复制人首领罗伊在雨中的临终独白，成为影史上最为动人的时刻之一。',
  },
  {
    id: 18,
    title: 'Alita: Battle Angel',
    titleZh: '阿丽塔：战斗天使',
    director: 'Robert Rodriguez',
    year: 2019,
    style: 'cyber',
    colors: ['#FF6B35', '#00B4D8', '#F5E6CA', '#1A1A2A', '#C0A060'],
    icon: '\u{1F9B8}',
    poster: 'https://image.tmdb.org/t/p/w342/xRWht48C2V8u0O9X5SP7Nen2WZ1.jpg',
    likes: 83,
    description: '在26世纪的世界中，上等人住在悬浮半空的撒冷空间站，平民则在废土一般的钢铁城中生活。改造人医生依德在垃圾场发现了一个半机械少女的残躯，将其改造后取名阿丽塔。失去记忆的阿丽塔偶然发现自己拥有超强的战斗能力，在接连不断的战斗中迅速成长，并开启探寻身世之谜的史诗级冒险。',
  },
  {
    id: 19,
    title: 'Ready Player One',
    titleZh: '头号玩家',
    director: 'Steven Spielberg',
    year: 2018,
    style: 'cyber',
    colors: ['#00E5FF', '#FF4081', '#76FF03', '#1A1A2E', '#E0E0E0'],
    icon: '\u{1F3AE}',
    poster: 'https://image.tmdb.org/t/p/w342/pU1ULUqkD3V4v1P2D5eF8Wz7tWm.jpg',
    likes: 95,
    description: '故事发生在2045年，虚拟现实技术已经渗透到了人类生活的每一个角落。詹姆斯·哈利迪建造了名为"绿洲"的虚拟现实游戏世界，临终前他宣布在游戏中设置了一个彩蛋，找到它的人即可成为绿洲的继承人。韦德与游戏中的好友一起踏上寻找彩蛋的征程，他们所要对抗的是企图控制绿洲的大资本家。',
  },
  {
    id: 20,
    title: 'Akira',
    titleZh: '阿基拉',
    director: 'Katsuhiro Otomo',
    year: 1988,
    style: 'cyber',
    colors: ['#D32F2F', '#00BCD4', '#FFD700', '#1A1A1A', '#E8E0D0'],
    icon: '\u{1F4A5}',
    poster: 'https://image.tmdb.org/t/p/w342/xU9NgeciViB7qCgK4S7m1KjYzL4.jpg',
    likes: 147,
    description: '1988年东京发生大爆炸，31年后的新东京，暴走族少年铁雄在一次意外中开启了超常神秘力量，他的意志力强大到足以和军队抗衡。军方一直在秘密进行名为"阿基拉"的超能力研究项目。铁雄一心寻找所有秘密的关键——阿基拉，却没想到这种无法控制的力量最终将他送上毁灭之路。大友克洋的这部赛博朋克动画巨作，以惊人的作画和深邃的主题震撼了世界。',
  },
  {
    id: 21,
    title: 'Only Yesterday',
    titleZh: '岁月的童话',
    director: 'Isao Takahata',
    year: 1991,
    style: 'healing',
    colors: ['#7CB342', '#FFF8E1', '#A5D6A7', '#8D6E63', '#E8D5B7'],
    icon: '\u{1F342}',
    poster: 'https://image.tmdb.org/t/p/w342/cXkMlQMMK1kX5VgZnKJ4Zz3v3sV.jpg',
    likes: 72,
    description: '27岁的东京上班族妙子向公司请假，前往山形县的乡村度假。在路途中和田野里，她不断回忆起小学五年级时的点滴往事——第一次吃凤梨、不及格的数学考试、父亲的责骂、男生的爱慕。在宁静的乡村生活中，她渐渐了解自己，找到了生活的真谛。最终，她做出了留在乡村的人生选择，与过去的自己和解。',
  },
  {
    id: 22,
    title: 'Little Women',
    titleZh: '小妇人',
    director: 'Greta Gerwig',
    year: 2019,
    style: 'healing',
    colors: ['#6D8B74', '#C4A882', '#D4A574', '#F5E6CA', '#4A3F35'],
    icon: '\u{1F490}',
    poster: 'https://image.tmdb.org/t/p/w342/dgAhOHteskhnMPyceRRspcVUMiJ.jpg',
    likes: 91,
    description: '改编自路易莎·梅·奥尔科特的经典小说。19世纪美国南北战争时期，马奇家的四姐妹——梅格、乔、贝丝和艾米——在父亲参战期间，与母亲一起过着清贫而温馨的生活。她们各自怀揣梦想，经历成长的喜悦与伤痛。乔·马奇热爱写作，不愿被世俗的婚姻观念束缚，在追求独立与自我实现的路上不断探索。',
  },
  {
    id: 23,
    title: 'Our Little Sister',
    titleZh: '海街日记',
    director: 'Hirokazu Kore-eda',
    year: 2015,
    style: 'healing',
    colors: ['#FFB6C1', '#87CEEB', '#90EE90', '#FFDAB9', '#F5F5DC'],
    icon: '\u{1F308}',
    poster: 'https://image.tmdb.org/t/p/w342/3VoUzeSISMFPzSRMDl2BcVDXGn5.jpg',
    likes: 78,
    description: '临海古都镰仓，香田家三姐妹收到离家多年的父亲去世的消息。在葬礼上，她们遇到了同父异母的妹妹浅野铃。大姐幸邀请铃搬来镰仓同住。四季流转，四个性格迥异的姐妹在同一屋檐下共同生活，一起做梅子酒、放烟花、分享美食。在周而复始的海街日常中，生命中的艰难与无奈渐渐隐去，温暖与亲情弥合了所有伤痕。',
  },
  {
    id: 24,
    title: 'Natsume\u2019s Book of Friends',
    titleZh: '夏目友人帐',
    director: 'Takahiro Omori',
    year: 2008,
    style: 'healing',
    colors: ['#81C784', '#FFD54F', '#CE93D8', '#E8D5B7', '#4A7C59'],
    icon: '\u{1F98C}',
    poster: 'https://image.tmdb.org/t/p/w342/3TQnb2UwNwWFOlPbmH9yLQVSmwv.jpg',
    likes: 66,
    description: '每天在人与妖怪之间过着忙碌日子的夏目贵志，偶然与过去的同学结城重逢，想起了与妖怪有关的苦涩记忆。此时，夏目认识了在归还名字的妖怪记忆中出现的女性津村容莉枝。她和独子椋雄一起平静地生活着，但这对母子所居住的城镇却似乎潜伏着神秘的妖怪。一段关于相遇与别离、记忆与遗忘的温暖奇幻故事。',
  },
];

const gallery = document.getElementById('gallery');
const toast = document.getElementById('toast');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';
let toastTimer = null;

function getLikes() {
  try {
    return JSON.parse(localStorage.getItem('film_palette_likes') || '{}');
  } catch {
    return {};
  }
}

function setLikes(likes) {
  localStorage.setItem('film_palette_likes', JSON.stringify(likes));
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2000);
}

function copyColor(hex) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(hex).then(() => {
      showToast(`\u2713 已复制 ${hex}`);
    }).catch(() => fallbackCopy(hex));
  } else {
    fallbackCopy(hex);
  }
}

function fallbackCopy(hex) {
  const el = document.createElement('textarea');
  el.value = hex;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand('copy');
    showToast(`\u2713 已复制 ${hex}`);
  } catch {
    showToast('\u2717 复制失败');
  }
  document.body.removeChild(el);
}

function handleLike(id, btn) {
  const likes = getLikes();
  const liked = !likes[id];
  likes[id] = liked;
  setLikes(likes);
  updateLikeUI(id, btn, liked);
}

function updateLikeUI(id, btn, liked) {
  const countEl = btn.querySelector('.like-count');
  let count = parseInt(countEl.dataset.count || '0', 10);
  btn.classList.toggle('liked', liked);
  count += liked ? 1 : -1;
  countEl.dataset.count = count;
  countEl.textContent = count;
}

function createCard(palette) {
  const likes = getLikes();
  const liked = !!likes[palette.id];
  const likeCount = palette.likes + (liked ? 1 : 0);

  const card = document.createElement('div');
  card.className = 'card entering';
  card.dataset.style = palette.style;
  card.style.setProperty('--dominant', palette.colors[0]);

  card.innerHTML = `
    <div class="card-scene">
      <img class="card-poster" src="${palette.poster}" alt="${palette.titleZh}" loading="lazy" onerror="this.parentElement.classList.add('poster-fail')">
      <span class="card-scene-icon">${palette.icon}</span>
    </div>
    <div class="card-body">
      <div class="card-header">
        <div>
          <div class="card-title">${palette.titleZh}</div>
          <div class="card-title-original">${palette.title}</div>
          <div class="card-meta">${palette.director} \u00b7 ${palette.year}</div>
        </div>
        <button class="card-like${liked ? ' liked' : ''}" data-id="${palette.id}">
          <svg class="heart-icon" viewBox="0 0 24 24" fill="${liked ? '#E04040' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span class="like-count" data-count="${palette.likes}">${likeCount}</span>
        </button>
      </div>
      <div class="swatch-row">
        ${palette.colors.map(c => `
          <div class="swatch" style="background:${c}" data-color="${c}">
            <span class="swatch-tooltip">${c}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  card.addEventListener('click', () => openModal(palette));
  card.style.cursor = 'pointer';

  card.querySelectorAll('.swatch').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      copyColor(el.dataset.color);
    });
  });

  const likeBtn = card.querySelector('.card-like');
  likeBtn.addEventListener('click', e => {
    e.stopPropagation();
    handleLike(palette.id, likeBtn);
  });

  return card;
}

function render(filter = 'all') {
  const filtered = filter === 'all'
    ? palettes
    : palettes.filter(p => p.style === filter);

  gallery.innerHTML = '';

  filtered.forEach((palette, i) => {
    const card = createCard(palette);
    card.style.animationDelay = `${i * 60}ms`;
    gallery.appendChild(card);
  });
}

function switchFilter(filter) {
  currentFilter = filter;
  filterBtns.forEach(btn => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive);
  });
  render(filter);
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.filter === currentFilter) return;
    switchFilter(btn.dataset.filter);
  });
});

// ---------- Modal ----------
const modal = document.getElementById('modal');
const modalPoster = document.getElementById('modalPoster');
const modalTitle = document.getElementById('modalTitle');
const modalTitleOriginal = document.getElementById('modalTitleOriginal');
const modalMeta = document.getElementById('modalMeta');
const modalDescription = document.getElementById('modalDescription');
const modalSwatches = document.getElementById('modalSwatches');

function openModal(palette) {
  modalPoster.src = palette.poster;
  modalPoster.alt = palette.titleZh;
  modalTitle.textContent = palette.titleZh;
  modalTitleOriginal.textContent = `${palette.title} (${palette.year})`;
  modalMeta.textContent = `${palette.director} \u00b7 ${palette.icon} ${palette.style === 'retro' ? '\u590D\u53E4' : palette.style === 'cyber' ? '\u8D5B\u535A' : '\u6CBB\u6108'}`;
  modalDescription.textContent = palette.description || '\u6682\u65E0\u7B80\u4ECB';

  modalSwatches.innerHTML = palette.colors.map(c => `
    <div class="swatch" style="background:${c}" data-color="${c}">
      <span class="swatch-tooltip">${c}</span>
    </div>
  `).join('');

  modalSwatches.querySelectorAll('.swatch').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      copyColor(el.dataset.color);
    });
  });

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

document.querySelector('.modal-close').addEventListener('click', closeModal);

modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

render('all');

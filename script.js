// 测试题目数据
const questions = [
    {
        question: "世界是一片茂密的森林，你选择成为？",
        options: [
            { text: "A. 森林本身，感受每一片树叶。", animal: "deer" },
            { text: "B. 在林间漫跑的麋火。", animal: "fox" },
            { text: "C. 隐藏在古树根下深不见底的古井。", animal: "owl" },
            { text: "D. 一片穿过所有树梢的风。", animal: "bird" }
        ]
    },
    {
        question: "如果可以拥有一项超能力，你会选择？",
        options: [
            { text: "A. 读懂所有人的内心想法。", animal: "owl" },
            { text: "B. 让所有人都喜欢你。", animal: "dog" },
            { text: "C. 隐身，想去哪就去哪。", animal: "cat" },
            { text: "D. 时间暂停，多出更多时间。", animal: "fox" }
        ]
    },
    {
        question: "深夜独自走在空无一人的街道上，你的感觉是？",
        options: [
            { text: "A. 享受这份难得的宁静。", animal: "cat" },
            { text: "B. 有点害怕，加快脚步。", animal: "rabbit" },
            { text: "C. 观察周围，保持警觉。", animal: "fox" },
            { text: "D. 希望有人陪伴。", animal: "dog" }
        ]
    },
    {
        question: "在一个陌生的聚会上，你通常会？",
        options: [
            { text: "A. 主动和大家打招呼，很快融入。", animal: "dog" },
            { text: "B. 找个角落安静待着，观察别人。", animal: "owl" },
            { text: "C. 和一两个人深入交谈。", animal: "cat" },
            { text: "D. 跟着朋友，不会主动社交。", animal: "rabbit" }
        ]
    },
    {
        question: "如果要选一个地方独处一天，你会选？",
        options: [
            { text: "A. 热闹的咖啡馆，看人来人往。", animal: "fox" },
            { text: "B. 安静的图书馆，沉浸在书海中。", animal: "owl" },
            { text: "C. 大自然中，山林或海边。", animal: "deer" },
            { text: "D. 自己的房间，最舒适的地方。", animal: "cat" }
        ]
    },
    {
        question: "朋友向你倾诉烦恼，你会？",
        options: [
            { text: "A. 认真倾听，给予情感支持。", animal: "dog" },
            { text: "B. 帮忙分析问题，提供建议。", animal: "owl" },
            { text: "C. 分享自己的类似经历。", animal: "deer" },
            { text: "D. 陪伴在旁，不多说话。", animal: "rabbit" }
        ]
    },
    {
        question: "面对一个重要的选择，你会？",
        options: [
            { text: "A. 列出利弊，理性分析。", animal: "owl" },
            { text: "B. 征求朋友和家人的意见。", animal: "dog" },
            { text: "C. 跟随内心的直觉。", animal: "cat" },
            { text: "D. 选择最安全稳妥的选项。", animal: "rabbit" }
        ]
    },
    {
        question: "你理想中的周末是？",
        options: [
            { text: "A. 和朋友聚会，热热闹闹。", animal: "dog" },
            { text: "B. 一个人做喜欢的事，充电放松。", animal: "cat" },
            { text: "C. 学习新技能，提升自己。", animal: "owl" },
            { text: "D. 在家休息，什么都不做。", animal: "rabbit" }
        ]
    },
    {
        question: "如果用一种天气形容你，你觉得是？",
        options: [
            { text: "A. 晴空万里，阳光明媚。", animal: "dog" },
            { text: "B. 月光如水，星空璀璨。", animal: "cat" },
            { text: "C. 云雾缭绕，神秘莫测。", animal: "fox" },
            { text: "D. 细雨绵绵，温柔安静。", animal: "rabbit" }
        ]
    },
    {
        question: "在团队合作中，你更倾向于？",
        options: [
            { text: "A. 领导者，统筹全局。", animal: "fox" },
            { text: "B. 协调者，促进沟通。", animal: "dog" },
            { text: "C. 执行者，完成任务。", animal: "deer" },
            { text: "D. 观察者，提供建议。", animal: "owl" }
        ]
    },
    {
        question: "遇到挫折时，你的第一反应是？",
        options: [
            { text: "A. 分析原因，寻找解决办法。", animal: "owl" },
            { text: "B. 找朋友倾诉，寻求支持。", animal: "dog" },
            { text: "C. 独自消化，慢慢调整。", animal: "cat" },
            { text: "D. 暂时逃避，需要时间缓冲。", animal: "rabbit" }
        ]
    },
    {
        question: "你最看重的品质是？",
        options: [
            { text: "A. 忠诚可靠。", animal: "dog" },
            { text: "B. 智慧聪明。", animal: "owl" },
            { text: "C. 独立自主。", animal: "cat" },
            { text: "D. 温柔善良。", animal: "rabbit" }
        ]
    }
];

// 动物结果数据
const animalResults = {
    cat: {
        emoji: "🐱",
        name: "神秘的猫",
        description: "你是一只优雅而独立的猫，拥有自己的节奏和领地。你不轻易向人敞开心扉，但一旦信任，便会展现最柔软的一面。你享受独处，在自己的世界里自在游走。",
        traits: [
            "独立自主，有强烈的个人空间需求",
            "神秘优雅，不轻易展露真实想法",
            "选择性社交，只对特定的人敞开心扉",
            "敏感细腻，能察觉到细微的情绪变化",
            "享受独处，在孤独中获得力量"
        ],
        advice: "你的独立是你的魅力，但偶尔也可以尝试放下防备，让更多人走进你的世界。记住，脆弱不是软弱，而是信任的开始。"
    },
    dog: {
        emoji: "🐶",
        name: "忠诚的犬",
        description: "你是一只热情忠诚的狗，对朋友和家人有着深厚的感情。你的世界里，陪伴和信任是最重要的。你总是第一个察觉到他人的需要，并毫不犹豫地伸出援手。",
        traits: [
            "忠诚可靠，是朋友最坚实的后盾",
            "热情开朗，能给周围人带来温暖",
            "善于社交，容易与人建立联系",
            "富有同理心，能感同身受他人的情绪",
            "重视关系，愿意为在乎的人付出"
        ],
        advice: "你的善良和热情是珍贵的品质，但也要学会保护自己的边界。不是所有人都值得你全心付出，记得把一些爱留给自己。"
    },
    fox: {
        emoji: "🦊",
        name: "机敏的狐",
        description: "你是一只聪慧机敏的狐狸，拥有敏锐的观察力和灵活的思维。你善于在复杂的环境中找到生存之道，总能以最优雅的方式解决问题。你的智慧让你在人群中独树一帜。",
        traits: [
            "聪明机智，思维敏捷灵活",
            "善于观察，能洞察事物本质",
            "适应力强，能快速调整策略",
            "有独特的视角和见解",
            "懂得保护自己，进退有度"
        ],
        advice: "你的智慧是你的武器，但有时候也可以放下算计，用心去感受。真诚的情感连接，往往比最精妙的策略更有力量。"
    },
    rabbit: {
        emoji: "🐰",
        name: "温柔的兔",
        description: "你是一只温柔敏感的兔子，拥有一颗柔软善良的心。你注重和谐，不喜欢冲突和争执。你的温柔如春风细雨，润物无声地温暖着周围的人。",
        traits: [
            "温柔善良，待人体贴周到",
            "敏感细腻，能感知细微的情绪",
            "避免冲突，追求和谐的关系",
            "谨慎小心，不轻易冒险",
            "富有同情心，容易被他人的情绪影响"
        ],
        advice: "你的温柔是你的美好，但也要学会为自己发声。不要因为害怕冲突而委屈自己，你的需求和感受同样重要，值得被看见和尊重。"
    },
    owl: {
        emoji: "🦉",
        name: "智慧的鸮",
        description: "你是一只睿智沉静的猫头鹰，在黑暗中也能看清真相。你喜欢思考，追求知识和真理。你的理性和洞察力让你成为他人寻求建议的对象。",
        traits: [
            "理性睿智，善于深度思考",
            "洞察力强，能看透事物本质",
            "独立思考，有自己的判断标准",
            "沉着冷静，不轻易被情绪左右",
            "追求知识，持续学习成长"
        ],
        advice: "你的理性是你的优势，但生活不只有逻辑。偶尔放下分析，跟随直觉和感受，你会发现另一种美好。情感和理性并不矛盾，它们可以共存。"
    },
    deer: {
        emoji: "🦌",
        name: "温和的鹿",
        description: "你是一只温和优雅的鹿，拥有纯净的心灵和敏锐的感知。你与自然和谐共处，能在喧嚣中保持内心的平静。你的存在本身就是一种治愈。",
        traits: [
            "温和平静，内心纯净",
            "敏感细腻，能感知自然的美好",
            "优雅从容，不急不躁",
            "富有同理心，善解人意",
            "追求内心的平和与自由"
        ],
        advice: "你的纯净是这个世界的珍贵礼物，但也要学会保护自己。不是所有人都能理解你的敏感，建立适当的边界，让自己在保持善良的同时不受伤害。"
    },
    bird: {
        emoji: "🐦",
        name: "自由的鸟",
        description: "你是一只自由飞翔的鸟，向往广阔的天空和无限的可能。你不喜欢被束缚，渴望探索未知的世界。你的乐观和活力感染着每一个遇见你的人。",
        traits: [
            "热爱自由，不喜欢被束缚",
            "乐观开朗，充满活力",
            "勇于探索，敢于尝试新事物",
            "适应力强，能快速融入新环境",
            "富有创造力，思维活跃"
        ],
        advice: "你的自由精神让你与众不同，但也要学会在飞翔和停留之间找到平衡。有时候，短暂的停留和深度的连接，能让你的飞翔更有意义。"
    }
};

// 当前状态
let currentQuestion = 0;
let answers = [];

// 开始测试
function startTest() {
    document.getElementById('home-page').classList.remove('active');
    document.getElementById('test-page').classList.add('active');
    currentQuestion = 0;
    answers = [];
    showQuestion();
}

// 显示问题
function showQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('question-text').textContent = question.question;
    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('total-questions').textContent = questions.length;
    
    // 更新进度条
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
    
    // 显示选项
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.onclick = () => selectOption(option.animal, button);
        optionsContainer.appendChild(button);
    });
}

// 选择选项
function selectOption(animal, button) {
    // 移除其他按钮的选中状态
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // 标记当前按钮为选中
    button.classList.add('selected');
    
    // 记录答案
    answers[currentQuestion] = animal;
    
    // 延迟后进入下一题
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 300);
}

// 显示结果
function showResult() {
    // 统计各动物出现次数
    const counts = {};
    answers.forEach(animal => {
        counts[animal] = (counts[animal] || 0) + 1;
    });
    
    // 找出最多的动物
    let maxCount = 0;
    let resultAnimal = 'cat';
    for (let animal in counts) {
        if (counts[animal] > maxCount) {
            maxCount = counts[animal];
            resultAnimal = animal;
        }
    }
    
    // 显示结果
    const result = animalResults[resultAnimal];
    document.getElementById('result-animal').textContent = result.emoji;
    document.getElementById('result-name').textContent = result.name;
    document.getElementById('result-description').textContent = result.description;
    
    // 显示性格特点
    const traitsList = document.getElementById('result-traits-list');
    traitsList.innerHTML = '';
    result.traits.forEach(trait => {
        const li = document.createElement('li');
        li.textContent = trait;
        traitsList.appendChild(li);
    });
    
    // 显示建议
    document.getElementById('result-advice-text').textContent = result.advice;
    
    // 切换页面
    document.getElementById('test-page').classList.remove('active');
    document.getElementById('result-page').classList.add('active');
}

// 重新测试
function restartTest() {
    document.getElementById('result-page').classList.remove('active');
    document.getElementById('home-page').classList.add('active');
}

// 分享结果
function shareResult() {
    const resultName = document.getElementById('result-name').textContent;
    const shareText = `我在动物塑性格测试中是：${resultName}！快来测测你是什么动物吧！`;
    
    if (navigator.share) {
        navigator.share({
            title: '动物塑性格测试',
            text: shareText
        }).catch(err => console.log('分享失败', err));
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(shareText).then(() => {
            alert('结果已复制到剪贴板！');
        }).catch(() => {
            alert(shareText);
        });
    }
}

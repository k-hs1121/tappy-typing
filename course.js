// Columns: illustration | Simplified Chinese | Japanese | keyword (en, ko, zh, ja)
// Level rows include the English and Korean sentence after the illustration.
const langs=['ko','en','zh','ja'], names=['한국어','English','简体中文','日本語'];
const levels=['A1','A2','B1','B2','C1','C2'];
const four=([en,ko,zh,ja])=>({ko,en,zh,ja});
const classic=`rice|一起吃饭吧！|一緒にご飯を食べよう！|together|함께|一起|一緒に
spoon|你还要点米饭吗？|ご飯のおかわりはいる？|some more|조금 더|再来一点|おかわり
sun|你今天过得怎么样？|今日はどうだった？|your day|너의 하루|你的一天|あなたの一日
bag|我已经在路上了。|今向かってるよ。|on my way|가는 중|在路上|向かっているところ
clock|慢慢来。|ゆっくりでいいよ。|take your time|천천히 해|慢慢来|ゆっくりでいいよ
phone|我晚点给你打电话可以吗？|後で電話してもいい？|call|전화하다|打电话|電話する
heart|听起来不错！|それはいいね！|great|멋진|很棒|すばらしい
moon|你今晚做什么？|今夜は何をするの？|tonight|오늘 밤|今晚|今夜
leaf|我们去散步吧。|散歩に行こう。|go for a walk|산책하러 가다|去散步|散歩に行く
wave|明天见！|また明日！|tomorrow|내일|明天|明日
mug|请给我一杯拿铁。|ラテを一杯お願いします。|latte|라테|拿铁|ラテ
ice|可以做成冰的吗？|アイスにできますか？|iced|얼음을 넣은|加冰的|アイスの
bag|在这里喝还是带走？|店内ですか、お持ち帰りですか？|to go|포장|带走|持ち帰り
bulb|你推荐什么？|おすすめは何ですか？|recommend|추천하다|推荐|おすすめする
mug|有燕麦奶吗？|オーツミルクはありますか？|oat milk|귀리 우유|燕麦奶|オーツミルク
wave|就这些。|以上です。|all|전부|全部|全部
card|可以刷卡吗？|カードで払えますか？|by card|카드로|刷卡|カードで
question|这个座位有人吗？|この席は空いていますか？|seat|자리|座位|席
mug|咖啡闻起来真香。|コーヒーのいい香りがしますね。|coffee|커피|咖啡|コーヒー
note|可以给我收据吗？|レシートをいただけますか？|receipt|영수증|收据|レシート
map|车站在哪里？|駅はどこですか？|station|역|车站|駅
note|我有预约。|予約しています。|reservation|예약|预约|予約
card|多少钱？|いくらですか？|how much|얼마|多少钱|いくら
leaf|走路能到吗？|歩いて行けますか？|walk|걷다|走路|歩く
question|我迷路了。|道に迷いました。|lost|길을 잃은|迷路了|道に迷った
clock|要多长时间？|どのくらいかかりますか？|how long|얼마나 오래|多长时间|どのくらい
camera|可以帮我拍张照吗？|写真を撮っていただけますか？|take a picture|사진을 찍다|拍照|写真を撮る
wave|请在这里停车。|ここで止めてください。|stop|멈추다|停下|止まる
clock|我们几点出发？|何時に出発しますか？|leave|출발하다|出发|出発する
bag|祝你旅途愉快！|よい旅を！|trip|여행|旅行|旅`.split('\n');
classic.forEach((line,i)=>{
 const [art,zh,ja,...terms]=line.split('|');
 Object.assign(lessons[i],{art,zh,ja,terms:four(terms),group:Math.floor(i/10)});
});
const courses=`sun|Good morning!|좋은 아침이야!|早上好！|おはよう！|morning|아침|早上|朝
book|This is my book.|이건 내 책이야.|这是我的书。|これは私の本です。|book|책|书|本
heart|I like cats.|고양이를 좋아해.|我喜欢猫。|猫が好きです。|cat|고양이|猫|猫
mug|Do you like tea?|차 좋아해?|你喜欢喝茶吗？|お茶は好き？|tea|차|茶|お茶
leaf|The park is near.|공원이 가까워.|公园很近。|公園は近いよ。|near|가까운|近|近い
bag|My bag is blue.|내 가방은 파란색이야.|我的包是蓝色的。|私のかばんは青いです。|blue|파란색|蓝色|青
rice|I am hungry.|배가 고파.|我饿了。|お腹がすいた。|hungry|배고픈|饿|お腹がすいた
moon|Good night!|잘 자!|晚安！|おやすみ！|night|밤|夜晚|夜

clock|I usually wake up at seven.|난 보통 일곱 시에 일어나.|我通常七点起床。|いつも七時に起きます。|usually|보통|通常|いつも
map|Is there a bus stop nearby?|근처에 버스 정류장이 있나요?|附近有公交车站吗？|近くにバス停はありますか？|nearby|근처에|附近|近くに
ice|Can I have some cold water?|시원한 물을 좀 주실래요?|能给我一些凉水吗？|冷たい水をいただけますか？|cold water|시원한 물|凉水|冷たい水
phone|I called my friend last night.|어젯밤에 친구에게 전화했어.|我昨晚给朋友打了电话。|昨夜、友達に電話しました。|last night|어젯밤|昨晚|昨夜
leaf|We often walk along the river.|우리는 강을 따라 자주 걸어.|我们常常沿着河边走。|よく川沿いを歩きます。|along the river|강을 따라|沿着河边|川沿いに
mug|This coffee is hotter than mine.|이 커피는 내 것보다 더 뜨거워.|这杯咖啡比我的热。|このコーヒーは私のより熱いよ。|hotter|더 뜨거운|更热|もっと熱い
camera|Where did you take this photo?|이 사진은 어디서 찍었어?|这张照片是在哪里拍的？|この写真はどこで撮ったの？|photo|사진|照片|写真
rice|Let's make dinner together this weekend.|이번 주말에 같이 저녁을 만들자.|这个周末我们一起做晚饭吧。|今週末は一緒に夕食を作ろう。|this weekend|이번 주말|这个周末|今週末

bag|If we leave now, we can catch the last train.|지금 출발하면 막차를 탈 수 있어.|如果现在出发，我们就能赶上末班车。|今出れば、終電に間に合うよ。|the last train|막차|末班车|終電
book|I have been learning Spanish for nearly a year.|스페인어를 배운 지 거의 일 년이 됐어.|我学西班牙语快一年了。|スペイン語を習い始めてもうすぐ一年です。|nearly|거의|将近|ほぼ
leaf|I prefer walking to work when the weather is nice.|날씨가 좋으면 걸어서 출근하는 게 더 좋아.|天气好的时候，我更喜欢走路上班。|天気がいい日は歩いて通勤するほうが好きです。|prefer|더 좋아하다|更喜欢|より好む
note|Could you explain how to fill out this form?|이 양식을 어떻게 작성하는지 설명해 주시겠어요?|您能说明一下这张表怎么填吗？|この用紙の書き方を説明していただけますか？|fill out|작성하다|填写|記入する
clock|The meeting was canceled because the manager was sick.|관리자가 아파서 회의가 취소됐어.|经理生病了，所以会议取消了。|責任者が病気で会議は中止になりました。|cancel|취소하다|取消|中止する
heart|She was nervous at first, but she soon felt comfortable.|그녀는 처음엔 긴장했지만 곧 편안해졌어.|她起初很紧张，但很快就放松了。|彼女は最初緊張していたけれど、すぐにくつろぎました。|at first|처음에는|起初|最初は
phone|Please let me know as soon as you arrive.|도착하자마자 알려 줘.|你一到就告诉我。|着いたらすぐに知らせてね。|as soon as|도착하자마자|一到就|着いたらすぐに
mug|The cafe where we met has moved across the street.|우리가 만났던 카페가 길 건너로 옮겼어.|我们见面的那家咖啡馆搬到街对面去了。|私たちが会ったカフェは通りの向かいに移転したよ。|across the street|길 건너|街对面|通りの向かい

bulb|Although the first attempt failed, it helped us identify the main problem.|첫 시도는 실패했지만 핵심 문제를 파악하는 데 도움이 됐어.|虽然第一次尝试失败了，却帮助我们找到了主要问题。|最初の試みは失敗したものの、主な問題を特定するのに役立った。|identify|파악하다|识别|特定する
card|We could cut costs by sharing equipment instead of buying new machines.|새 기계를 사는 대신 장비를 공유하면 비용을 줄일 수 있어.|我们可以共用设备来节省成本，而不必购买新机器。|新しい機械を買わずに設備を共有すれば、費用を削減できる。|cut costs|비용을 줄이다|节省成本|費用を削減する
map|The city plans to improve public transport so that fewer people drive to work.|시에서는 자동차로 출근하는 사람을 줄이기 위해 대중교통을 개선할 계획이다.|该市计划改善公共交通，让更少的人开车上班。|市は車で通勤する人を減らすため、公共交通を改善する予定だ。|public transport|대중교통|公共交通|公共交通
book|I would have applied for the course if I had known about the scholarship.|장학금에 대해 알았다면 그 과정에 지원했을 거야.|如果早知道有奖学金，我就申请那门课程了。|奨学金のことを知っていたら、その講座に申し込んでいただろう。|scholarship|장학금|奖学金|奨学金
phone|Working from home gives me more flexibility, but I miss talking to my colleagues.|재택근무를 하면 더 유연하게 일할 수 있지만 동료들과의 대화가 그립다.|在家办公让我更灵活，但我怀念和同事聊天的时光。|在宅勤務で働き方の自由度は増したが、同僚との会話が恋しい。|flexibility|유연성|灵活性|柔軟性
leaf|Even small changes in our daily habits can have a lasting impact on the environment.|일상 습관의 작은 변화도 환경에 지속적인 영향을 줄 수 있다.|日常习惯的细微改变也能对环境产生持久的影响。|日々の習慣の小さな変化も環境に長く影響を及ぼすことがある。|lasting impact|지속적인 영향|持久的影响|長期的な影響
clock|By the time the guests arrived, we had already dealt with the unexpected delay.|손님들이 도착했을 때는 이미 예상치 못한 지연에 대처한 뒤였다.|客人到达时，我们已经处理好了意外的延误。|客が到着した頃には、予期せぬ遅れにすでに対処していた。|unexpected|예상치 못한|意外的|予期せぬ
note|Before making a decision, we should consider whether the benefits outweigh the risks.|결정하기 전에 이점이 위험보다 큰지 고려해야 한다.|做决定之前，我们应该考虑收益是否大于风险。|決断する前に、利点がリスクを上回るかを考えるべきだ。|outweigh|능가하다|超过|上回る

book|Although the preliminary findings are encouraging, the researchers remain reluctant to draw firm conclusions until the results have been independently verified.|예비 연구 결과는 고무적이지만 연구진은 독립적인 검증이 끝날 때까지 확정적인 결론을 내리기를 꺼린다.|尽管初步研究结果令人鼓舞，研究人员仍不愿在结果得到独立验证之前下定论。|予備調査の結果は有望だが、研究者たちは第三者による検証が済むまで断定的な結論を出すことに慎重だ。|preliminary findings|예비 연구 결과|初步研究结果|予備調査の結果
card|Had the committee anticipated the long-term implications of its decision, it might have allocated the available resources more cautiously.|위원회가 결정의 장기적 파급 효과를 예상했더라면 가용 자원을 더 신중히 배분했을지도 모른다.|如果委员会当初预见到这项决定的长远影响，或许会更谨慎地分配现有资源。|委員会が決定の長期的な影響を予見していたら、利用可能な資源をもっと慎重に配分していたかもしれない。|implications|파급 효과|潜在影响|潜在的な影響
leaf|Despite widespread support for the initiative, local authorities have struggled to reconcile economic growth with the preservation of fragile ecosystems.|이 계획에 대한 폭넓은 지지에도 불구하고 지방 당국은 경제 성장과 취약한 생태계 보전을 조화시키는 데 어려움을 겪었다.|尽管这项举措获得广泛支持，地方政府仍难以兼顾经济增长与脆弱生态系统的保护。|この取り組みは広く支持されているが、地方自治体は経済成長と脆弱な生態系の保全との両立に苦慮している。|reconcile|조화시키다|协调|両立させる
clock|Only when the deadline was extended did we fully appreciate how severely the initial schedule had constrained our creativity.|마감이 연장되고 나서야 처음 일정이 우리의 창의성을 얼마나 심하게 제약했는지 온전히 깨달았다.|直到截止日期延后，我们才充分意识到最初的时间安排对创造力的限制有多大。|締め切りが延びて初めて、当初の日程が創造性をいかに強く制約していたかを十分に理解した。|constrain|제약하다|限制|制約する
bulb|What distinguishes an effective mentor is the ability to challenge assumptions without undermining the confidence of those seeking guidance.|유능한 멘토를 구별 짓는 것은 조언을 구하는 사람의 자신감을 꺾지 않으면서 기존의 가정에 의문을 제기하는 능력이다.|优秀导师的独特之处在于能够质疑既有假设，同时不削弱求教者的信心。|優れた指導者の特徴は、助言を求める人の自信を損なうことなく前提を問い直せる点にある。|undermine|약화시키다|削弱|損なう
map|The proposal hinges on the assumption that affordable housing will remain accessible to residents displaced by the redevelopment project.|이 제안은 재개발로 이주한 주민들이 계속 저렴한 주택을 구할 수 있다는 가정에 달려 있다.|这项提议的前提是，因重建项目而搬迁的居民仍能获得负担得起的住房。|この提案は、再開発で転居を余儀なくされた住民が引き続き手頃な住宅を確保できるという前提に依存している。|hinge on|달려 있다|取决于|左右される
note|Given the discrepancy between the two accounts, it would be premature to attribute the failure solely to a lack of funding.|두 설명이 일치하지 않는 점을 고려하면 실패를 오로지 자금 부족 탓으로 돌리는 것은 시기상조다.|鉴于两种说法存在出入，把失败完全归咎于资金不足还为时过早。|二つの説明の食い違いを考えると、失敗の原因を資金不足だけに求めるのは早計だ。|discrepancy|불일치|出入|食い違い
heart|While genuine consensus may prove elusive, acknowledging our shared concerns could pave the way for a more constructive dialogue.|진정한 합의가 쉽지 않더라도 공통의 우려를 인정하면 더 건설적인 대화의 길을 열 수 있다.|虽然真正的共识可能难以达成，但承认彼此共同的担忧或许能为更有建设性的对话铺平道路。|真の合意は難しいかもしれないが、共通の懸念を認めることで、より建設的な対話への道が開けるだろう。|elusive|얻기 힘든|难以实现的|得難い

note|So deftly does the author interweave conjecture with documented fact that even an attentive reader may struggle to discern where one ends and the other begins.|작가가 추측과 기록된 사실을 워낙 능숙하게 엮어 놓아 주의 깊은 독자조차 둘 사이의 경계를 가려내기 어렵다.|作者将推测与有据可查的事实巧妙交织，以至于细心的读者也很难辨清两者的界限。|著者が推測と記録上の事実をあまりに巧みに織り交ぜているため、注意深い読者でさえ両者の境目を見極めにくい。|conjecture|추측|推测|推測
book|Far from dispelling the ambiguity surrounding the original verdict, the newly unearthed correspondence lends credence to an interpretation previously dismissed as implausible.|새로 발견된 서신은 원래 판결을 둘러싼 모호함을 해소하기는커녕 그간 설득력이 없다고 일축된 해석에 신빙성을 더한다.|新发现的信件非但没有消除原判中的疑点，反而使一种先前被斥为不可信的解读更具说服力。|新たに発見された書簡は当初の判決を巡る曖昧さを払拭するどころか、かつてあり得ないと退けられた解釈に信憑性を与える。|lend credence to|신빙성을 더하다|使更可信|信憑性を与える
map|Were the proposed exemptions to be granted indiscriminately, the very safeguards intended to uphold the integrity of the process would be rendered largely ineffectual.|제안된 예외 조항이 무분별하게 허용된다면 절차의 온전성을 지키기 위한 보호 장치 자체가 대부분 무력해질 것이다.|倘若不加区分地批准拟议的豁免，原本旨在维护程序公正的保障措施本身就会大多失效。|提案された免除が無差別に認められれば、手続きの公正さを守るはずの仕組みそのものがほぼ骨抜きになるだろう。|indiscriminately|무분별하게|不加区分地|無差別に
clock|In retrospect, what appeared to be an abrupt reversal of policy was the culmination of a series of concessions negotiated behind closed doors over several decades.|돌이켜 보면 갑작스러운 정책 전환처럼 보였던 일은 수십 년간 물밑에서 협상한 일련의 양보가 누적된 결과였다.|回顾过去，看似突然的政策逆转，实则是数十年来闭门协商达成的一系列让步的最终结果。|振り返れば、突然の政策転換に見えたものは、数十年にわたる非公開の交渉で積み重ねられた一連の譲歩の帰結だった。|culmination|최종 결과|最终结果|帰結
bulb|The apparent simplicity of the mechanism belies the ingenuity required to devise a system capable of adapting to such wildly disparate conditions without external intervention.|겉보기에 단순한 이 장치에는 외부 개입 없이 극도로 상이한 조건에 적응하는 체계를 고안하는 데 필요한 독창성이 숨어 있다.|这一机制看似简单，却掩盖了设计这样一个无需外界干预就能适应迥异条件的系统所需的巧思。|この機構は一見単純だが、外部の介入なしに全く異なる条件に適応できる仕組みを考案するには並々ならぬ創意が必要だった。|disparate|매우 다른|迥异的|大きく異なる
leaf|To portray the dispute as a mere clash of personalities is to overlook the entrenched institutional rivalries that have thwarted successive attempts at reform.|이 분쟁을 단순한 성격 충돌로 묘사하면 거듭된 개혁 시도를 좌절시킨 뿌리 깊은 기관 간 경쟁을 간과하게 된다.|将这场争端说成单纯的个性冲突，就忽视了屡次阻碍改革的根深蒂固的机构间竞争。|この争いを単なる性格の不一致と見なせば、度重なる改革の試みを阻んできた根深い組織間の対立を見落とすことになる。|entrenched|뿌리 깊은|根深蒂固的|根深い
card|No sooner had the ink dried on the agreement than its most vocal proponents began to equivocate over the extent of their financial commitments.|협정서의 잉크가 마르기도 전에 가장 목소리 높여 지지하던 이들이 재정적 약속의 범위를 두고 말을 흐리기 시작했다.|协议墨迹未干，最积极的支持者就开始对其财务承诺的范围含糊其辞。|協定書のインクも乾かぬうちに、最も声高に支持していた人々が資金拠出の範囲について言葉を濁し始めた。|equivocate|말을 흐리다|含糊其辞|言葉を濁す
heart|However compelling the case for immediate action may seem, it would be remiss of us to disregard the misgivings voiced by those whose livelihoods are at stake.|즉각적인 조치의 근거가 아무리 설득력 있어 보여도 생계가 걸린 이들이 표한 우려를 무시한다면 우리의 직무 태만일 것이다.|无论立即行动的理由看起来多么充分，我们若无视那些生计攸关者表达的疑虑，便是失职。|即時の対応を求める根拠がいかに説得的でも、生活が懸かっている人々の懸念を無視するのは私たちの怠慢だ。|misgivings|우려|疑虑|懸念`;
courses.split('\n\n').forEach((block,i)=>block.split('\n').forEach(line=>{
 const [art,...cols]=line.split('|');
 lessons.push({art,...four(cols),terms:four(cols.slice(4)),group:i+3});
}));
